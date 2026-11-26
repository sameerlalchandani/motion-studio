import { useEffect, useState } from "react";
import { useDelayRender } from "remotion";
import { fontsReady } from "./fonts";

/**
 * Holds the render until every bundled font is loaded (canvas-drawn text needs this; CSS text too).
 * Releases one commit after fonts resolve so child delayRender handles (e.g. the 3D HDRI) are already
 * registered — otherwise a frame can be captured on the bare background.
 */
export const useFontsGate = () => {
  const { delayRender, continueRender, cancelRender } = useDelayRender();
  const [handle] = useState(() => delayRender("Waiting for lab fonts"));
  const [ok, setOk] = useState(false);
  useEffect(() => {
    fontsReady.then(() => setOk(true)).catch((e) => cancelRender(e));
  }, [cancelRender]);
  // release after the commit that mounts <Studio>, so its HDRI handle is already pending
  useEffect(() => {
    if (ok) continueRender(handle);
  }, [ok, handle, continueRender]);
  return ok;
};

