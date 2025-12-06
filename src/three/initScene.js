import * as THREE from "three";
import { createParticles } from "./particles";
import { createLightWaves } from "./lightWave";

export function initScene(mount) {
  const scene = new THREE.Scene();
  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true,
  });

  renderer.setSize(window.innerWidth, window.innerHeight);
  mount.appendChild(renderer.domElement);

  const camera = new THREE.PerspectiveCamera(
    55,
    window.innerWidth / window.innerHeight,
    0.1,
    100
  );
  camera.position.z = 14;

  // Elements
  const particles = createParticles(scene);
  const waves = createLightWaves(scene);

  function animate() {
    requestAnimationFrame(animate);

    particles.rotation.y += 0.0006;
    waves.material.uniforms.uTime.value += 0.01;

    renderer.render(scene, camera);
  }
  animate();

  function onResize() {
    renderer.setSize(window.innerWidth, window.innerHeight);
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
  }
  window.addEventListener("resize", onResize);

  return () => {
    renderer.dispose();
    window.removeEventListener("resize", onResize);
  };
}
