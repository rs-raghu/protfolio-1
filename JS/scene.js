import { buildModels } from "./models.js";
import * as T from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

export function createLab(stage, state) {
  const renderer = new T.WebGLRenderer({
    alpha: true,
    antialias: true,
    powerPreference: "low-power",
  });
  stage.append(renderer.domElement);
  renderer.setClearColor(0, 0);
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.98;
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(33, 1, 0.1, 100);
  const pmrem = new T.PMREMGenerator(renderer),
    room = new RoomEnvironment();
  const lighting = pmrem.fromScene(room, 0.03);
  scene.environment = lighting.texture;
  room.dispose();
  pmrem.dispose();
  const models = Array.from({ length: 4 }, (_, i) => {
    const g = new T.Group();
    scene.add(g);
    g.position.x = i * 8;
    return g;
  });
  const updateModels = buildModels(models);
  scene.add(new T.HemisphereLight(0xf3ecdc, 0x454a40, 0.85));
  const light = new T.DirectionalLight(0xffe1c0, 2.1);
  light.position.set(-3, 6, 4);
  scene.add(light);
  let yaw = 0,
    tilt = 0,
    drag = 0,
    start = null,
    time = 0,
    last = 0,
    active = true,
    frame;
  stage.onpointerdown = (e) => {
    start = { x: e.clientX, y: e.clientY, drag };
  };
  stage.onpointermove = (e) => {
    const rect = stage.getBoundingClientRect();
    yaw = (e.clientX - rect.left) / rect.width - 0.5;
    tilt = (e.clientY - rect.top) / rect.height - 0.5;
    if (start) drag = start.drag + (e.clientX - start.x) * 0.012;
  };
  stage.onpointerup = stage.onpointercancel = () => {
    start = null;
  };
  stage.onpointerleave = () => {
    yaw = tilt = 0;
    start = null;
  };
  function resize() {
    const { width, height } = stage.getBoundingClientRect();
    if (!width || !height) return;
    renderer.setPixelRatio(
      Math.min(devicePixelRatio, innerWidth < 768 ? 1.25 : 1.75),
    );
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  }
  const observer = new ResizeObserver(resize);
  observer.observe(stage);
  resize();
  function render(now) {
    frame = requestAnimationFrame(render);
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    if (!active || document.hidden) return;
    const p = state.progress,
      reduced = state.paused;
    if (!reduced) time += dt;
    models.forEach((m, i) => {
      m.visible = Math.abs(i - p) < 1.13;
      m.rotation.y =
        (i === 2 ? -0.18 : 0.2) +
        drag +
        (reduced ? 0 : yaw * 0.19) +
        Math.sin(time * 0.33) * 0.16;
      m.position.y = Math.sin(time * 0.9) * 0.035;
    });
    const x = p * 8;
    camera.position.set(
      x + 2.1 + (reduced ? 0 : yaw * 0.18),
      2.4 + (reduced ? 0 : tilt * 0.12),
      4.9,
    );
    camera.lookAt(x, 0, 0);
    updateModels(state, time);
    renderer.render(scene, camera);
  }
  const visible = new IntersectionObserver(([entry]) => {
    active = entry.isIntersecting;
  });
  visible.observe(stage);
  stage.addEventListener(
    "webglcontextlost",
    () => {
      cancelAnimationFrame(frame);
      renderer.domElement.hidden = true;
      observer.disconnect();
      visible.disconnect();
      state.fallback();
    },
    { once: true },
  );
  render(performance.now());
}
