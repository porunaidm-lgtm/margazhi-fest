import React, { useRef, useEffect } from "react";
import { initScene } from "../three/initScene";

export default function Background3D() {
  const mountRef = useRef(null);

  useEffect(() => {
    const cleanup = initScene(mountRef.current);
    return cleanup;
  }, []);

  return (
    <div
      ref={mountRef}
      className="bg3d"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: -1,
      }}
    ></div>
  );
}
