import { Specialist } from "@/components/services/Specialist";
import { pageMetadata } from "@/lib/seo";
const path = "/services/visualisation/interior-rendering";
export const metadata = pageMetadata({
  title: "3D Interior Rendering for Design Studios",
  description:
    "Interior renders for design approval. Compare a kitchen finish, check lighting or present a full set of room views from your plans and material schedule.",
  path,
});
export default function Page() {
  return (
    <Specialist
      path={path}
      intro="Review the light, sightlines and finishes of a room while there’s still time to change them."
      sections={[
        [
          "Choose the decision first",
          "To compare two stones, hold the camera and light steady. To check a restaurant layout, choose an entrance view and a reverse angle. For a hotel rollout, approve one typical room before adapting it to other floor plans.",
        ],
        [
          "Set up the room",
          "Send dimensioned plans, key elevations, ceiling heights and a finish schedule. Mark what is fixed and what you are still choosing. Tell us if you need a cutaway, a daylight and evening pair or a close-up of a particular junction.",
        ],
        [
          "Review the camera",
          "Start with a simple preview. Check scale, door swings and furniture placement before judging the finishes. We then apply the approved references and collect notes on one marked-up view per camera.",
        ],
        [
          "Hand over the set",
          "Agree the final crop, resolution, JPG or PNG delivery and revision rounds before production. Source scenes and print preparation are separate items. A visual is for design review. Confirm dimensions against the project drawings.",
        ],
      ]}
    />
  );
}
