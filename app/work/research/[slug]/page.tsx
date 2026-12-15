import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  Container,
  Breadcrumbs,
  JsonLd,
} from "@/components/ui/primitives";
import { DataViewer } from "@/components/media/DataViewer";
import { WORKBOOKS, getWorkbook } from "@/lib/portfolio";
import { pageMetadata, breadcrumbSchema, caseStudySchema } from "@/lib/seo";

export function generateStaticParams() {
  return WORKBOOKS.map((w) => ({ slug: w.slug }));
}

export const dynamicParams = false;

/** The workbook summary, plus a short label when it still fits in 155 characters. */
function researchDescription(summary: string): string {
  const label = " A redacted research sample.";
  return summary.length + label.length <= 155 ? `${summary}${label}` : summary;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const w = getWorkbook(slug);
  if (!w) return {};
  return pageMetadata({
    // "<workbook> | XIYÀTO": within 60 characters and the site's single separator.
    title: w.title.replaceAll(" — ", ": "),
    description: researchDescription(w.summary),
    path: `/work/research/${w.slug}`,
    type: "article",
    /*
      Kept live for prospects who are sent here and linked from the research
      and B2B service pages, but out of the index: the seven pages share ~85%
      of their template text, attract off-niche company-name queries and carry
      third-party company data. Excluded from the sitemap for the same reason.
    */
    noIndex: true,
  });
}

export default async function Archive({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params;const w=getWorkbook(slug);if(!w)notFound();
 const path="/work/research/"+slug;
 const trail=[{name:"Home",path:"/"},{name:"Work",path:"/work"},{name:w.title,path}];
 return <Container className="studio-page"><JsonLd data={breadcrumbSchema(trail)}/><JsonLd data={caseStudySchema({name:w.title,description:w.summary,path})}/><Breadcrumbs trail={trail}/>
 <p className="label">Archive · Redacted sample · {w.region}</p><h1>{w.title}</h1><p className="intro">{w.summary}</p>
 <p className="my-6 text-sm">Review the structure and fields. This archived sample does not establish current contact details or purchasing intent.</p>
 <DataViewer title={w.title} dataUrl={w.dataUrl} downloadUrl={w.downloadUrl}/>
 <Link href="/services/b2b-lead-generation" className="studio-link mt-8">Scope a current prospect list →</Link></Container>
}
