import { AdditiveBlending, Color, DoubleSide, ShaderMaterial } from "three";

const vertexShader = /* glsl */ `
  varying vec3 vNormal2;
  varying vec3 vView;
  varying vec2 vUv2;
  void main() {
    vec4 p = modelViewMatrix * vec4(position, 1.0);
    vNormal2 = normalize(normalMatrix * normal);
    vView = normalize(-p.xyz);
    vUv2 = uv;
    gl_Position = projectionMatrix * p;
  }
`;

// Kanten leuchten stärker als Flächen, dadurch wirkt es wie Glas
const fragmentShader = /* glsl */ `
  uniform vec3 uColor;
  uniform float uAlpha;
  uniform float uFade;
  varying vec3 vNormal2;
  varying vec3 vView;
  varying vec2 vUv2;
  void main() {
    float fresnel = pow(1.0 - abs(dot(vNormal2, vView)), 2.0);
    vec2 edge = min(vUv2, 1.0 - vUv2);
    float rim = smoothstep(0.045, 0.0, min(edge.x, edge.y));
    float shine = max(0.0, dot(vNormal2, normalize(vec3(-0.5, 0.8, 0.6))));
    gl_FragColor = vec4(
      uColor * (0.75 + shine) + rim * 0.35,
      (uAlpha + fresnel * 0.34 + rim * 0.3 + shine * 0.12) * uFade
    );
  }
`;

export const glassMaterial = (color: string, alpha = 0.12) =>
  new ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: DoubleSide,
    blending: AdditiveBlending,
    uniforms: {
      uColor: { value: new Color(color) },
      uAlpha: { value: alpha },
      uFade: { value: 1 },
    },
    vertexShader,
    fragmentShader,
  });
