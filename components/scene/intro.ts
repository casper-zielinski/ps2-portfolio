import {
  AdditiveBlending,
  BoxGeometry,
  Color,
  InstancedBufferAttribute,
  InstancedMesh,
  Matrix4,
  Mesh,
  PerspectiveCamera,
  Scene,
  ShaderMaterial,
  Sprite,
  SpriteMaterial,
  type Vector3,
  type WebGLRenderer,
} from "three";
import { blockField, ease, INTRO, mix } from "@/lib/intro";
import { ORB_COUNT } from "@/lib/orbit";
import { glassMaterial } from "./glass";
import { orbTexture } from "./glow";

const DEPTH = 16;
const TRAIL = 30;

const blockMaterial = () =>
  new ShaderMaterial({
    uniforms: { uFade: { value: 0 } },
    vertexShader: /* glsl */ `
      attribute float aLight;
      varying vec3 vNormal2;
      varying vec3 vWorld;
      varying vec2 vUv2;
      varying float vDepth;
      varying float vLight;
      void main() {
        vec4 p = instanceMatrix * vec4(position, 1.0);
        vNormal2 = normal;
        vWorld = p.xyz;
        vUv2 = uv;
        vDepth = -position.y * ${DEPTH.toFixed(1)};
        vLight = aLight;
        gl_Position = projectionMatrix * modelViewMatrix * p;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uFade;
      varying vec3 vNormal2;
      varying vec3 vWorld;
      varying vec2 vUv2;
      varying float vDepth;
      varying float vLight;
      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(12.9, 78.2))) * 43758.5);
      }
      void main() {
        float radius = length(vWorld.xz);
        float glow = exp(-radius * radius * 0.045);
        vec3 color;
        if (vNormal2.y > 0.5) {
          // Oberseite: gebürstetes Metall mit dunkler Kante
          vec2 grain = floor(vWorld.xz * 22.0);
          float edge = min(min(vUv2.x, 1.0 - vUv2.x), min(vUv2.y, 1.0 - vUv2.y));
          color = vec3(0.76, 0.80, 0.93) * vLight
            * (0.86 + 0.2 * hash(grain) + 0.12 * hash(vec2(grain.y, 3.0)));
          color *= 0.82 + 0.18 * smoothstep(0.0, 0.09, edge);
          color += vec3(0.05, 0.10, 0.34) * glow;
        } else {
          // Seiten: werden nach unten dunkel, in der Mitte leuchtet es blau
          float side = abs(vNormal2.x) > 0.5 ? 0.78 : 0.52;
          color = vec3(0.42, 0.46, 0.60) * (vLight * 0.8 + 0.15) * side
            * exp(-vDepth * 0.24);
          color += vec3(0.05, 0.15, 0.72) * glow
            * (1.0 - exp(-vDepth * 0.55)) * exp(-vDepth * 0.09);
        }
        gl_FragColor = vec4(color * uFade * smoothstep(17.0, 7.0, radius), 1.0);
      }
    `,
  });

/** Kameraflug über das Blockfeld. Hat keinen eigenen Zustand außer der Zeit. */
export function createIntro() {
  const scene = new Scene();
  scene.background = new Color("#000");
  const camera = new PerspectiveCamera(45, 1, 0.05, 120);
  const material = blockMaterial();
  const geometry = new BoxGeometry(0.9, 1, 0.9).translate(0, -0.5, 0);
  let blocks: InstancedMesh | undefined;
  let builtFor: boolean | undefined;

  function build(portrait: boolean) {
    if (blocks) {
      scene.remove(blocks);
      blocks.geometry.dispose();
      blocks.dispose();
    }
    const field = blockField(portrait);
    const shape = geometry.clone();
    shape.setAttribute(
      "aLight",
      new InstancedBufferAttribute(
        new Float32Array(field.map((b) => b.light)),
        1,
      ),
    );
    blocks = new InstancedMesh(shape, material, field.length);
    blocks.frustumCulled = false;
    const matrix = new Matrix4();
    field.forEach((b, i) => {
      matrix.makeScale(1, DEPTH, 1).setPosition(b.x, b.top, b.z);
      blocks!.setMatrixAt(i, matrix);
    });
    scene.add(blocks);
    builtFor = portrait;
  }

  const glass = glassMaterial("#5a9eff");
  const cubes = [
    { size: 1.5, x: -1, z: -0.75 },
    { size: 1.15, x: 1, z: -0.8 },
    { size: 1.3, x: -0.75, z: 0.85 },
  ].map((cube) => {
    const mesh = new Mesh(
      new BoxGeometry(cube.size, cube.size, cube.size),
      glass,
    );
    scene.add(mesh);
    return { ...cube, mesh };
  });

  // Dieselben sieben Lichter, die danach im Menü kreisen
  const lights = Array.from({ length: ORB_COUNT * TRAIL }, () => {
    const sprite = new Sprite(
      new SpriteMaterial({
        map: orbTexture(),
        blending: AdditiveBlending,
        depthWrite: false,
        transparent: true,
      }),
    );
    scene.add(sprite);
    return sprite;
  });

  function placeLight(
    target: Vector3,
    index: number,
    time: number,
    portrait: boolean,
  ) {
    // Zum Schluss fallen alle gemeinsam vor der Kamera ins Loch
    const fall = ease(INTRO.dive - 1.2, INTRO.end - 0.35, time);
    const angle =
      time * (0.75 + index * 0.06) * (index % 2 ? 1 : -1) + index * 2.4;
    const radius =
      mix(3.2 + index * 0.85, 0.04 + index * 0.012, fall) *
      (1 + 0.25 * Math.sin(time * 0.9 + index));
    target.set(
      Math.cos(angle) * radius * (portrait ? 0.6 : 1.25),
      mix(3.9 + Math.sin(time * 1.3 + index * 2) * 0.9, -20, fall),
      Math.sin(angle) * radius * (portrait ? 1.2 : 0.7),
    );
  }

  return {
    render(gl: WebGLRenderer, width: number, height: number, time: number) {
      const aspect = width / height;
      const portrait = aspect < 0.8;
      if (portrait !== builtFor) build(portrait);

      const distance = portrait
        ? Math.max(19 / 0.83, 7.5 / (0.83 * aspect))
        : Math.max(10.6 / 0.83, 15 / (0.83 * aspect));
      const dive =
        Math.max(0, (time - INTRO.dive) / (INTRO.end - INTRO.dive)) ** 2.6;
      const glide = Math.min(1, time / INTRO.dive);
      const yaw = -0.05 + 0.0062 * time * time + dive * 1.1;

      camera.aspect = aspect;
      camera.updateProjectionMatrix();
      camera.position.set(
        Math.sin(time * 0.5) * 0.25 * (1 - dive),
        mix(3 + distance * (1.14 - 0.2 * glide), -11.5, dive),
        Math.cos(time * 0.4) * 0.2 * (1 - dive),
      );
      camera.up.set(Math.sin(yaw), 0, -Math.cos(yaw));
      camera.lookAt(camera.position.x * 0.9, -100, camera.position.z * 0.9);

      const fade =
        ease(0, 0.7, time) *
        (1 - ease(INTRO.end - 0.55, INTRO.end - 0.1, time));
      material.uniforms.uFade.value = fade;
      glass.uniforms.uFade.value = fade;

      cubes.forEach(({ mesh, x, z }, i) => {
        const [spanX, spanZ] = portrait ? [3.4, 8] : [7, 4];
        mesh.position.set(
          x * spanX + Math.sin(time * 0.5 + i) * 0.5,
          5 + i * 0.4,
          z * spanZ + Math.cos(time * 0.4 + i) * 0.4,
        );
        mesh.rotation.set(time * 0.5 + i, time * 0.37 + i * 2, time * 0.2);
      });

      const seen = ease(1.6, 3.4, time);
      const shrink = mix(1, 0.42, ease(INTRO.end - 1.1, INTRO.end, time));
      lights.forEach((sprite, n) => {
        const step = n % TRAIL;
        const tail = 1 - step / TRAIL;
        placeLight(
          sprite.position,
          Math.floor(n / TRAIL),
          time - step * 0.014,
          portrait,
        );
        sprite.material.opacity = tail ** 2 * (step ? 0.3 : 1) * seen;
        sprite.scale.setScalar((step ? 0.09 + 0.21 * tail : 0.5) * shrink);
      });

      gl.render(scene, camera);
    },

    dispose() {
      blocks?.geometry.dispose();
      blocks?.dispose();
      geometry.dispose();
      material.dispose();
      glass.dispose();
      cubes.forEach(({ mesh }) => mesh.geometry.dispose());
      lights.forEach((sprite) => sprite.material.dispose());
    },
  };
}
