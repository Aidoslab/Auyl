import React from "react";
import { Composition, registerRoot } from "remotion";
import { Esek, BRIDGE_FRAMES } from "./v/Esek";
registerRoot(() => <Composition id="Esek" component={Esek} durationInFrames={BRIDGE_FRAMES} fps={30} width={1080} height={1920} />);
