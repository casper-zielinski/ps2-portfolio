"use client";

import dynamic from "next/dynamic";
import { Component, useEffect, useState } from "react";

// three.js erst im Browser laden, das HTML bleibt ohne 3D voll nutzbar
const Scene = dynamic(() => import("./Scene"), { ssr: false });

function supportsWebGL() {
  try {
    return Boolean(document.createElement("canvas").getContext("webgl2"));
  } catch {
    return false;
  }
}

const markMissing = () => {
  document.documentElement.dataset.webgl = "off";
};

class Boundary extends Component<{ children: React.ReactNode }> {
  state = { failed: false };
  static getDerivedStateFromError = () => ({ failed: true });
  componentDidCatch = markMissing;
  render = () => (this.state.failed ? null : this.props.children);
}

export function SceneRoot() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const supported = supportsWebGL();
    if (!supported) markMissing();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- nur im Browser bekannt
    setEnabled(supported);
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0">
      {enabled && (
        <Boundary>
          <Scene />
        </Boundary>
      )}
    </div>
  );
}
