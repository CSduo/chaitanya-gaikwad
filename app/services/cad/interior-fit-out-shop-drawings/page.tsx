import { Specialist } from "@/components/services/Specialist";
import { pageMetadata } from "@/lib/seo";
const path = "/services/cad/interior-fit-out-shop-drawings";
export const metadata = pageMetadata({
  title: "Interior Fit-Out & Joinery Shop Drawings",
  description:
    "Outsourced fit-out and joinery drafting for design practices and contractors. Get editable DWGs and revision-marked PDF sheets for review.",
  path,
});
export default function Page() {
  return (
    <Specialist
      path={path}
      intro="Turn design elevations and site markups into a coordinated set of shop drawings for your joinery or fit-out team."
      sections={[
        [
          "Agree the sheet list",
          "Mark the drawing areas on the current plan and send the latest site survey. Identify the approved finish schedule, hardware references, setting-out datum, title block, layer standard and preferred plot scales.",
        ],
        [
          "Detail the junctions",
          "For a vanity unit, we can show elevations, sections, drawer clearances and how the stone meets the carcass. For a ceiling package, agree who supplies the coordinated lighting and services positions. We flag missing dimensions for review.",
        ],
        [
          "Return a redline set",
          "Review a plotted PDF at the agreed sheet size. Send one coordinated markup per revision. We return updated DWGs and PDFs with matching drawing numbers, dates and revision references. Request DXF exchange at the start.",
        ],
        [
          "Before fabrication",
          "Your appointed designer or contractor confirms site dimensions, materials, interfaces, compliance and final issue. We supply drafting support. Allow time for that approval before booking fabrication or installation.",
        ],
      ]}
    />
  );
}
