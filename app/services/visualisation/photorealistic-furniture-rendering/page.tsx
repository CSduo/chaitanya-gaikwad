import { Specialist } from "@/components/services/Specialist";
import { pageMetadata } from "@/lib/seo";
const path = "/services/visualisation/photorealistic-furniture-rendering";
export const metadata = pageMetadata({
  title: "3D Furniture Rendering for Product Catalogues",
  description:
    "Furniture CGI for catalogues and online stores. Compare upholstery, commission a room setting or request a matching series of product views.",
  path,
});
export default function Page() {
  return (
    <Specialist
      path={path}
      intro="Show the same chair across a fabric range, or place it in a room so a buyer can judge its proportions."
      sections={[
        [
          "Start with one piece",
          "Choose the most difficult model in the range. A curved seam, exposed joint or woven back makes a useful first test. Send overall dimensions, front and side references, construction details and finish swatches.",
        ],
        [
          "Set a catalogue standard",
          "Agree the camera height, crop, background and shadow for one piece. For a collection we keep those settings consistent and map each fabric and frame combination to its product code.",
        ],
        [
          "Check the detail",
          "Review silhouette and scale first. Then check the fabric repeat, grain direction, edge profile and highlights against your samples. Screen colour varies, so use physical swatches for final material approval.",
        ],
        [
          "Prepare the files",
          "Specify transparent PNG cutouts, web-ready JPGs or a room setting with space for a headline. Confirm dimensions, file naming, retouching and usage rights. We quote separately for new models, scenes and close-ups.",
        ],
      ]}
    />
  );
}
