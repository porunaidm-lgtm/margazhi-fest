import * as THREE from "three";

export function createLightWaves(scene) {
  const geometry = new THREE.PlaneGeometry(28, 16, 64, 64);

  const material = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: {
      uTime: { value: 0 },
      uColor: { value: new THREE.Color("#ffdd55") }
    },
    vertexShader: `
      uniform float uTime;
      void main() {
        vec3 p = position;
        p.z += sin(p.x * 0.6 + uTime * 0.8) * 0.3;
        p.z += cos(p.y * 0.4 + uTime * 0.6) * 0.3;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
      }
    `,
    fragmentShader: `
      uniform vec3 uColor;
      void main() {
        gl_FragColor = vec4(uColor, 0.08);
      }
    `,
  });

  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.z = -6;
  scene.add(mesh);

  return mesh;
}
