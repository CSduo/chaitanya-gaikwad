import { Specialist } from "@/components/services/Specialist";
import { pageMetadata } from "@/lib/seo";
const path = "/services/growth/middle-east-market-intelligence";
export const metadata = pageMetadata({
  title: "Gulf B2B Research for Interior Suppliers",
  description:
    "Map buyers and practices in the UAE, Saudi Arabia and Qatar. Review sourced company records, fit criteria and exceptions before expanding the search.",
  path,
});
export default function Page() {
  return (
    <Specialist
      path={path}
      intro="Find the Gulf practices, contractors and procurement teams relevant to your product. Start with a sample for one market."
      sections={[
        [
          "Define a buyer",
          "A furniture maker seeking hotel work needs a different list from a lighting distributor looking for retail stockists. Tell us which country, project types, roles and purchasing stage matter. Include exclusions and accounts you already cover.",
        ],
        [
          "Check the evidence",
          "Agree the permitted public or licensed sources. A company portfolio can demonstrate relevant work. It cannot prove buying intent. We record the source, review date and the reason a company matches, and flag uncertain roles separately.",
        ],
        [
          "Review a sample",
          "Check a short list for the UAE, Saudi Arabia or Qatar before widening it. Return rejected examples with reasons. We agree the remaining volume, language requirements, duplicate rules and evidence standard from that review.",
        ],
        [
          "Receive a working list",
          "Choose CSV or XLSX with company names, locations, source links and fit notes. We separate unknowns and duplicate candidates. Outreach, private data collection and guaranteed introductions are outside this research scope.",
        ],
      ]}
    />
  );
}
