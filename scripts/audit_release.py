"""Audit pre-rendered XIYATO routes without traffic, credentials or external packages."""
from collections import Counter, defaultdict, deque
from datetime import datetime, timezone
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urljoin, urlsplit, parse_qs, unquote
import argparse
import json
import re
import sys
import xml.etree.ElementTree as ET

ORIGIN = "https://xiyato.uk"
NS = {"s": "http://www.sitemaps.org/schemas/sitemap/0.9",
      "v": "http://www.google.com/schemas/sitemap-video/1.1",
      "i": "http://www.google.com/schemas/sitemap-image/1.1",
      "h": "http://www.w3.org/1999/xhtml"}
WEB = "/services/website-design-development"


def canonical_url(value):
    # The HTTPS origin and its root slash serialize to the same URL.
    return ORIGIN + "/" if value == ORIGIN else value
LINES = {"/447882746212", "/917028311226"}
LOCALES = {"en-GB", "de", "ar", "fr", "x-default"}
REMOTE_MARKETS = {"IN", "GB", "AE", "SA", "QA", "BH", "OM", "DE", "FR", "IT", "NL", "US", "CA", "SG", "AU"}


class Document(HTMLParser):
    def __init__(self, markup):
        super().__init__()
        self.tags = defaultdict(list)
        self.ids = []
        self.schemas = []
        self.text = defaultdict(list)
        self.section = ""
        self.feed(markup)
        self.close()

    def handle_starttag(self, tag, attrs):
        a = {k: v or "" for k, v in attrs}
        self.tags[tag].append(a)
        if "id" in a:
            self.ids.append(a["id"])
        if tag in ("h1", "title", "script", "style"):
            self.section = tag

    def handle_endtag(self, tag):
        if self.section == tag:
            self.section = ""

    def handle_data(self, text):
        if self.section == "script":
            if self.tags["script"][-1].get("type") == "application/ld+json":
                obj = json.loads(text)
                self.schemas.extend(obj.get("@graph", [obj]) if isinstance(obj, dict) else obj)
        elif self.section != "style" and text.strip():
            self.text[self.section].append(text.strip())

    def content(self, section=""):
        return " ".join(self.text[section])

    def nodes(self, kind):
        return [s for s in self.schemas if s.get("@type") == kind]

    def links(self, rel):
        return [t for t in self.tags["link"] if t.get("rel") == rel]

    def meta(self, key):
        return [t.get("content", "") for t in self.tags["meta"] if key in (t.get("property"), t.get("name"))]


class Checks:
    def __init__(self):
        self.count = Counter()
        self.failures = defaultdict(list)

    def __call__(self, label, condition, context="site"):
        self.count[label] += 1
        if not condition:
            self.failures[label].append(context)

    def result(self):
        return [{"rule": rule, "evaluations": n, "failures": self.failures.get(rule, [])}
                for rule, n in self.count.items()]


def is_date(s):
    try:
        value = datetime.fromisoformat(s.replace("Z", "+00:00"))
        return value.tzinfo is not None and value <= datetime.now(timezone.utc)
    except ValueError:
        return False


def audit(root):
    check = Checks()
    server = root / ".next/server"
    public = (root / "public").resolve()
    def asset(url):
        filename = (public / unquote(urlsplit(url).path).lstrip("/")).resolve()
        return filename.is_relative_to(public) and filename.is_file() and filename.stat().st_size > 0

    def body(name):
        return (server / ("app/" + name + ".body")).read_text("utf-8")

    robots = body("robots.txt").splitlines()
    guide = body("llms.txt")
    tree = ET.fromstring(body("sitemap.xml"))
    records = tree.findall("s:url", NS)
    urls = [r.findtext("s:loc", "", NS) for r in records]
    paths = {urlsplit(url).path for url in urls}
    check("Sitemap uses the URL set namespace", tree.tag == "{"+NS["s"]+"}urlset")
    check("Sitemap is populated", bool(records))
    check("Unique sitemap URLs", len(urls) == len(set(urls)))
    check("Home is listed", ORIGIN + "/" in urls)
    check("Buyer contact is listed", "/contact" in paths)
    check("Service directory is listed", "/services" in paths)
    check("Work directory is listed", "/work" in paths)
    check("No removed creator URLs", all("/creators/" not in u for u in urls))
    check("Retired comparison guide stays excluded", "/guides/freelancer-vs-3d-visualisation-studio" not in paths)
    check("Private research aliases stay outside the sitemap", not any(p.startswith("/work/research/") for p in paths))
    check("Robots advertises one current sitemap", [x for x in robots if x.lower().startswith("sitemap:")] == ["Sitemap: "+ORIGIN+"/sitemap.xml"])
    check("Robots applies one default group", [x for x in robots if x.lower().startswith("user-agent:")] == ["User-Agent: *"])
    check("Root crawl allowed", "Allow: /" in robots and "Disallow: /" not in robots)
    check("Assets have a static crawl rule", "Allow: /_next/static/" in robots)
    check("Image optimisation URLs have a crawl rule", "Allow: /_next/image" in robots)
    check("API paths excluded from crawl", "Disallow: /api/" in robots)
    check("Admin paths excluded from crawl", "Disallow: /admin" in robots)
    check("No additional disallowed public paths", all(x in ("Disallow: /api/", "Disallow: /admin") for x in robots if x.lower().startswith("disallow:")))
    check("Site guide identifies the studio", guide.startswith("# XIYÀTO"))
    check("Site guide includes the India sales line", "+91 70283 11226" in guide)
    check("Site guide includes the international sales line", "+44 7882 746212" in guide)
    check("Site guide includes the project mailbox", "hello@xiyato.uk" in guide)
    check("Site guide links to website proof", ORIGIN+"/work/websites" in guide)
    check("Site guide states redesign pricing", "Website redesign from USD $250" in guide)
    check("Site guide states new site pricing", "Website design & development from USD $500" in guide)
    docs, edges, translated = {}, defaultdict(set), {}
    titles, descriptions = [], []
    images, video_urls = [], []
    for node, url in zip(records, urls):
        loc = urlsplit(url)
        path = loc.path
        check("Exactly one location per sitemap record", len(node.findall("s:loc", NS)) == 1, url)
        check("Canonical HTTPS origin", loc.scheme == "https" and loc.netloc == "xiyato.uk", url)
        check("Canonical URLs have no query", not loc.query, url)
        check("Canonical URLs have no fragment", not loc.fragment, url)
        check("Canonical paths use normalised slashes", path == "/" or (not path.endswith("/") and "//" not in path), url)
        check("Canonical paths are lowercase", path.lower() == path, url)
        check("Last modification present and unique", len(node.findall("s:lastmod", NS)) == 1, path)
        check("Last modification dated no later than build", is_date(node.findtext("s:lastmod", "", NS)), path)
        match = re.match("^/(ar|de|fr)/services/", path)
        lang = match[1] if match else "en-GB"
        file = server / ("pages" if match else "app") / ((path.strip("/") or "index") + ".html")
        check("Static page generated for crawler", file.resolve().is_relative_to(server.resolve()) and file.is_file(), path)
        if not file.resolve().is_relative_to(server.resolve()) or not file.is_file():
            continue
        html = file.read_text("utf-8")
        d = docs[path] = Document(html)
        tags = d.tags
        check("HTML doctype", html.lower().startswith("<!doctype html>"), path)
        check("No replacement characters in copy", "�" not in d.content(), path)
        check("One HTML root", len(tags["html"]) == 1, path)
        check("Language agrees with URL", tags["html"][0].get("lang") == lang, path)
        check("Arabic direction and other locales", tags["html"][0].get("dir","ltr") == ("rtl" if lang=="ar" else "ltr"), path)
        check("Single main landmark", len(tags["main"]) == 1, path)
        check("Unique element IDs", len(d.ids) == len(set(d.ids)), path)
        check("One title tag", len(tags["title"]) == 1, path)
        check("Title contains text", bool(d.content("title")), path)
        check("Title matches studio style", d.content("title").endswith(" | XIYÀTO"), path)
        check("Title respects editorial length", len(d.content("title")) <= 60, path)
        titles.append(d.content("title"))
        check("Exactly one description", len(d.meta("description")) == 1, path)
        desc = next(iter(d.meta("description")), "")
        descriptions.append(desc)
        check("Description has useful context per house style", len(desc.strip()) >= 100, path)
        check("Description respects editorial length", len(desc) <= 155, path)
        check("One H1", len(tags["h1"]) == 1, path)
        check("Primary heading is textual", bool(d.content("h1")), path)
        check("One preferred URL", len(d.links("canonical")) == 1, path)
        check("Self canonical", [canonical_url(c.get("href")) for c in d.links("canonical")] == [url], path)
        check("Responsive viewport", any("width=device-width" in s for s in d.meta("viewport")), path)
        check("No explicit zoom lock", not any("user-scalable=no" in s or "maximum-scale=1" in s for s in d.meta("viewport")), path)
        rules = ",".join(d.meta("robots")+d.meta("googlebot")+d.meta("bingbot")).lower()
        check("Page indexing allowed", not re.search(r"\b(noindex|none)\b",rules), path)
        check("Link following allowed", "nofollow" not in rules, path)
        check("Search snippets allowed", not re.search(r"nosnippet|max-snippet:\s*0\b",rules), path)
        check("Large image preview enabled", "max-image-preview:large" in rules, path)
        check("Share URL agrees with preferred address", list(map(canonical_url,d.meta("og:url"))) == [url], path)
        check("Social preview title supplied", any(d.meta("og:title")), path)
        check("Social description follows copy", d.meta("og:description") == [desc], path)
        check("HTTPS preview image", any(v.startswith("https://") for v in d.meta("og:image")), path)
        check("Structured data present", bool(d.schemas), path)
        check("Organisation references use canonical origin", all(s.get("url","").rstrip("/") == ORIGIN for s in d.nodes("Organization")), path)
        check("No job advert markup on buyer site", not d.nodes("JobPosting"), path)
        check("No retired creator links in rendered markup", not re.search(r"behance\.net|/work/creators/", html, re.I), path)
        check("No positive focus order overrides", all(int(a.get("tabindex","0") or 0)<=0 for group in tags.values() for a in group), path)
        check("Labels target real elements", all(a["for"] in d.ids for a in tags["label"] if "for" in a), path)
        for img in tags["img"]:
            check("Every image has alt", "alt" in img, path)
            check("Image has a source", bool(img.get("src")), path)
            check("Image uses a secure or relative URL", not img.get("src","").startswith("http:"), path)
            check("Eager images are not marked lazy with high priority", not (img.get("loading")=="lazy" and img.get("fetchpriority")=="high"), path)
            src = img.get("src", "")
            if src.startswith("/_next/image?"):
                source = parse_qs(urlsplit(src).query).get("url",[""])[0]
                check("Optimised image has a source URL", bool(source), path)
                if source.startswith(("/media/", "/brand/")):
                    check("Optimised local source file exists", asset(source), source)
        for anchor in tags["a"]:
            ref = anchor.get("href", "")
            check("Links have destinations", bool(ref.strip()), path)
            check("Links do not execute inline script", not ref.strip().lower().startswith("javascript:"), path)
            check("New tabs isolate opener", anchor.get("target")!="_blank" or bool({"noopener","noreferrer"} & set(anchor.get("rel","").split())), path)
            target = urlsplit(canonical_url(urljoin(url, ref)))
            if target.netloc=="xiyato.uk" and not target.path.startswith(("/media/", "/api/", "/brand/")):
                check("Internal navigation uses canonical paths", target.path in paths, (path,ref))
                edges[path].add((target.path,unquote(target.fragment)))
        wa = [urlsplit(t["href"]) for t in tags["a"] if t.get("href","").startswith("https://wa.me/")]
        check("WhatsApp reachable", bool(wa), path)
        for w in wa:
            check("WhatsApp points to a published number", w.path in LINES, path)
            check("WhatsApp has no broken draft", not re.search(r"\b(undefined|null)\b", unquote(w.query)), path)
        for im in node.findall("i:image",NS):
            src = im.findtext("i:loc","",NS)
            images.append(src)
            check("Listed image belongs to studio media host", src.startswith(ORIGIN+"/media/"), src)
            check("Listed image exists and is nonempty",asset(src),src)
        languages = {a.get("hreflang"):a.get("href") for a in d.links("alternate") if a.get("hreflang")}
        sitemap_lang = {a.get("hreflang"):a.get("href") for a in node.findall("h:link",NS)}
        check("Sitemap alternates match page", languages == sitemap_lang, path)
        if languages or match:
            translated[url]=languages
            check("Translation includes all reviewed languages", set(languages)==LOCALES, path)
            check("Language self-reference", languages.get(lang)==url,path)
            check("Default language goes to English",languages.get("x-default")==languages.get("en-GB"),path)
            check("Alternate destinations are canonical",set(languages.values())<=set(urls),path)
            check("Language versions preserve the service",all(x.endswith("/services/"+path.split("/")[-1]) for x in languages.values()),path)
        if match:
            check("Translation includes project email",any(t.get("href","").startswith("mailto:hello@xiyato.uk") for t in tags["a"]),path)
            check("Localised enquiry section exists","contact" in d.ids,path)
            check("Translated service present in guide",url in guide,path)

        if re.fullmatch(r"/(?:(?:ar|fr|de)/)?services/[^/]+",path):
            services = d.nodes("Service")
            check("One service description per offer", len(services)==1,path)
            service = next(iter(services),{})
            check("Service ID matches page", service.get("@id")==url+"#service",path)
            check("Service identifies provider",service.get("provider",{}).get("@id")==ORIGIN+"/#organization",path)
            check("Service includes India",any(c.get("identifier")=="IN" for c in service.get("areaServed",[])),path)
            served = [c.get("identifier") for c in service.get("areaServed", [])]
            check("All priority remote markets are served", REMOTE_MARKETS.issubset(served), path)
            check("Service countries are unique", len(set(served)) == len(served), path)
            check("Offer has a buyer channel",service.get("availableChannel",{}).get("serviceUrl")== (url+"#contact" if match else ORIGIN+"/contact?service="+path.split("/")[-1]),path)
            check("Service description is populated",bool(service.get("description")),path)
            offers = service.get("offers", [])
            for item in offers:
                check("Offer links to its published pricing", item["url"]==url+"#pricing" and "pricing" in d.ids,path)
                check("Offer currency is USD",item["priceSpecification"]["priceCurrency"]=="USD",path)
                check("Starting rate is positive",item["priceSpecification"]["minPrice"]>0,path)
            if path.endswith(WEB):
                check("Website rates reflect both scopes",sorted(o["priceSpecification"]["minPrice"] for o in offers)==[250,500],path)
                check("Each website offer has its own name",len({o.get("name") for o in offers if o.get("name")})==2,path)
            if not match:
                check("Guide has service enquiry URL",ORIGIN+"/contact?service="+path.split("/")[-1] in guide,path)
                check("Service has a human audience",bool(service.get("audience",{}).get("audienceType")),path)
        if path==WEB:
            check("Website copy addresses India","India" in d.content(),path)
            check("Website offer supports worldwide clients","worldwide" in d.content(),path)
            check("Website scope choices", {x.get("value") for x in tags["input"] if x.get("name")=="website-type"}=={"web-build","web-redesign"},path)
            check("Buyer goal selector","website-goal" in d.ids and len(tags["option"])>=4,path)
            check("Written quote preselects website scope",any("service=website-design-development&type=web-build&project=" in t.get("href","") for t in tags["a"]),path)
            check("Both phone lines receive a website quote", {w.path for w in wa if "USD 500" in unquote(w.query)}==LINES,path)
            check("Website proof linked",any(t.get("href")=="/work/websites" for t in tags["a"]),path)
            check("Store pricing boundary",any(t.get("href")=="/services/ecommerce-development" for t in tags["a"]),path)
        if path.startswith("/work/films/"):
            vlist=node.findall("v:video",NS)
            check("Single sitemap video",len(vlist)==1,path)
            if not vlist:
                continue
            def value(k):
                return vlist[0].findtext("v:"+k,"",NS)
            src=value("content_loc")
            poster=value("thumbnail_loc")
            video_urls.append(src)
            check("Video hosted on studio domain",src.startswith(ORIGIN+"/media/video/"),path)
            check("Video file exists",asset(src),path)
            check("Poster file exists",asset(poster),path)
            check("Watch page discoverable in guide",url in guide,path)
            check("Sitemap duration is positive",value("duration").isdigit() and int(value("duration"))>0,path)
            check("Video publication date is valid",is_date(value("publication_date")),path)
            check("Sitemap video includes title",bool(value("title")),path)
            check("Sitemap video includes a description",bool(value("description")),path)
            check("One primary film player",len(tags["video"])==1,path)
            player = next(iter(tags["video"]),{})
            check("Player exposes native controls","controls" in player,path)
            check("Watch page avoids autoplay","autoplay" not in player,path)
            check("Player loads metadata",player.get("preload")=="metadata",path)
            check("Player supports inline viewing","playsinline" in player,path)
            check("Player source matches sitemap",player.get("src")==src,path)
            check("Player poster matches sitemap",player.get("poster")==poster,path)
            check("Caption track linked",any(t.get("kind")=="captions" and t.get("srclang") for t in tags["track"]),path)
            check("WebVTT caption file exists",any(asset(t.get("src","")) and t["src"].endswith(".vtt") for t in tags["track"]),path)
            check("VideoObject present once",len(d.nodes("VideoObject"))==1,path)
            obj = next(iter(d.nodes("VideoObject")),{})
            check("VideoObject source agrees",obj.get("contentUrl")==src,path)
            check("VideoObject thumbnail agrees",obj.get("thumbnailUrl")==poster,path)
            check("VideoObject identifies primary page",obj.get("mainEntityOfPage",{}).get("@id")==url+"#webpage",path)
            check("Social preview uses MP4",d.meta("og:video")==[src],path)
            check("Social preview uses film poster",poster in d.meta("og:image"),path)
        else:
            check("Only watch pages list primary videos",not node.findall("v:video",NS) and not d.nodes("VideoObject"),path)

    check("Unique page titles",len(set(titles))==len(titles))
    check("Unique page descriptions",len(set(descriptions))==len(descriptions))
    check("Website service retained",WEB in docs)
    check("Image sitemap retains approved coverage",len(images)>=347)
    check("Watch pages retain approved coverage",len(video_urls)>=13)
    check("Distinct primary video files",len(video_urls)==len(set(video_urls)))
    check("Four language families retained",len(translated)>=16)
    for url, alternatives in translated.items():
        for alt in alternatives.values():
            check("Language references reciprocal",translated.get(alt)==alternatives,url)
    for source, destinations in edges.items():
        for target, fragment in destinations:
            if fragment:
                check("Anchor lands on the intended section",target in docs and fragment in docs[target].ids,(source,target,fragment))
    distance={"/":0}
    queue=deque(["/"])
    while queue:
        path=queue.popleft()
        for target,_ in edges[path]:
            if target not in distance and target in docs:
                distance[target]=distance[path]+1
                queue.append(target)
    for path in paths:
        check("Every listed page reachable",path in distance,path)
        check("Buyer content within two clicks",distance.get(path,100)<=2,path)
    check("No unannounced rule loss",len(check.count)>=100)
    return {"pages":len(docs),"images":len(images),"films":len(video_urls),"rules":check.result()}


if __name__=="__main__":
    parser=argparse.ArgumentParser()
    parser.add_argument("--report",type=Path)
    args=parser.parse_args()
    result=audit(Path(__file__).resolve().parent.parent)
    if args.report:
        args.report.write_text(json.dumps(result, ensure_ascii=False,indent=2),encoding="utf-8")
    failed=[r for r in result["rules"] if r["failures"]]
    for r in failed:
        print(r["rule"],len(r["failures"]),r["failures"][:2])
    print(len(result["rules"]),"distinct rules,",sum(r["evaluations"] for r in result["rules"]),
          "evaluations,",len(failed),"rules with findings")
    sys.exit(bool(failed))
