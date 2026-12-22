import { Composition } from "remotion";
import { HeroCinematicComposition } from "./scenes/HeroCinematicComposition";
import { OrbitalPreviewComposition } from "./scenes/OrbitalPreviewComposition";

export function RemotionRoot() {
  return (
    <>
      <Composition
        id="UnifiedHeroCinematic"
        component={HeroCinematicComposition}
        durationInFrames={900}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="OrbitalPreview"
        component={OrbitalPreviewComposition}
        durationInFrames={360}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
}
