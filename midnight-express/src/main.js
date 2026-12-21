// The Midnight Express: a 60-second looping walk through a dining carriage on a winter night.
// ?live plays it in real time; otherwise the page waits for the frame renderer (tools/render.mjs).
import * as THREE from 'three';
import { C, TAU } from './layout.js';
import { U } from './materials.js';
import { buildCarriage } from './carriage.js';
import { buildProps } from './props.js';
import { buildLights, captureProbes } from './lights.js';
import { buildExterior, EXT } from './exterior.js';
import { buildSnow, buildSteam, buildFlames, buildDust } from './fx.js';
import { cameraPose, carriageMotion } from './camera.js';
import { Pipeline } from './post.js';

const params = new URLSearchParams(location.search);
const live = params.has('live');
const W = +(params.get('w') || (live ? Math.round(innerWidth * 0.75) : 960));
const H = +(params.get('h') || (live ? Math.round(innerHeight * 0.75) : 540));

const renderer = new THREE.WebGLRenderer({ antialias: false, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
renderer.setPixelRatio(1); renderer.setSize(W, H, false);
document.body.appendChild(renderer.domElement);

const scene = new THREE.Scene();
const t0 = performance.now();
const car = buildCarriage();
const props = buildProps(car);
car.group.add(props.group);
const lights = buildLights(car, props);
car.group.add(buildSteam(props.steams), buildFlames(props.candles), buildDust());
car.group.traverse(o => { if (o.isMesh && o.material.transparent) o.layers.set(1); });

const PIVOT_Y = -0.9;
const rootA = new THREE.Group(), innerA = new THREE.Group();
innerA.position.y = -PIVOT_Y; innerA.add(car.group); rootA.add(innerA); rootA.position.y = PIVOT_Y;
scene.add(rootA);
const rootB = rootA.clone(true); rootB.position.x = C.P; scene.add(rootB);
const innerB = rootB.children[0];
const doors = [];
for (const [root, off] of [[rootA, 0], [rootB, C.P]]) root.traverse(o => { if (o.name === 'doorRear') doors.push({ o, x: off }); if (o.name === 'doorFront') doors.push({ o, x: off + C.L }); });

if (params.has('noglass')) car.group.traverse(o => { if (o.isMesh && o.material.uniforms?.uG) o.visible = false; });
const ext = buildExterior(renderer);
if (params.has('noext')) ext.group.visible = false;
scene.add(ext.group); scene.add(ext.sky);
const snow = buildSnow(); scene.add(snow);
U.uP.value = C.P; U.uS.value = C.S;

const camera = new THREE.PerspectiveCamera(44, W / H, 0.04, 30000);
const NEAR = 0.04, FAR = 30000;

// ---------------------------------------------------------------- state at time t
function innerMatrix(t, target = new THREE.Matrix4()) {
  const cm = carriageMotion(t);
  const m = new THREE.Matrix4().makeTranslation(0, PIVOT_Y + cm.bump, cm.sway);
  m.multiply(new THREE.Matrix4().makeRotationX(cm.roll));
  m.multiply(new THREE.Matrix4().makeTranslation(0, -PIVOT_Y, 0));
  return target.copy(m);
}
const doorOpen = d => THREE.MathUtils.smoothstep(d, -2.3, -0.95);
function setState(t) {
  U.uTime.value = t;
  U.uTrainD.value = C.v * t;
  const cm = carriageMotion(t);
  for (const [root, x] of [[rootA, 0], [rootB, C.P]]) { root.position.set(x, PIVOT_Y + cm.bump, cm.sway); root.rotation.x = cm.roll; }
  const cp = cameraPose(t);
  const camX = cp.pos.x;
  for (const d of doors) d.o.rotation.y = doorOpen(camX - d.x) * THREE.MathUtils.degToRad(98);
  const camL = camX - C.P * Math.floor((camX + 1.1) / C.P);
  U.uDoorA.value = doorOpen(camL); U.uDoorB.value = doorOpen(camL - C.L);
  scene.updateMatrixWorld(true);
  U.uW2C.value.copy(innerA.matrixWorld).invert();
  lights.update(t);
  ext.update(C.v * t, camX); if (params.has('noext')) ext.group.visible = false;
  if (params.has('hideord')) { const ho = params.get('hideord').split(',').map(Number); ext.group.children.forEach(o => { if (ho.includes(o.renderOrder)) o.visible = false; }); }
}
// camera at time t with a lens offset (depth of field) and a sub-pixel jitter
const camO = params.get('cam')?.split(',').map(Number);
if (params.has('dbg')) U.uDbg.value = +params.get('dbg');
function placeCamera(t, lens = { x: 0, y: 0 }, jit = { x: 0, y: 0 }, cam = camera) {
  const cp = cameraPose(t);
  if (camO) { cp.pos.set(camO[0], camO[1], camO[2]); cp.tgt.set(camO[3], camO[4], camO[5]); cp.fov = camO[6] || 40; cp.yaw = cp.pitch = cp.roll = 0; cp.focus = cp.pos.distanceTo(cp.tgt); }
  const M = innerMatrix(t);
  const pw = cp.pos.clone().applyMatrix4(M), tw = cp.tgt.clone().applyMatrix4(M);
  const cm = carriageMotion(t);
  const fwd = new THREE.Vector3().subVectors(tw, pw).normalize();
  cam.position.copy(pw);
  cam.up.set(0, 1, 0).applyAxisAngle(fwd, -(cm.roll * 0.45 + cp.roll));
  cam.lookAt(tw);
  cam.rotateY(cp.yaw); cam.rotateX(cp.pitch);
  cam.updateMatrixWorld();
  const right = new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld, 0), up = new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld, 1);
  const ox = lens.x * cp.ap, oy = lens.y * cp.ap;
  cam.position.addScaledVector(right, ox).addScaledVector(up, oy);
  cam.updateMatrixWorld();
  const th = NEAR * Math.tan(THREE.MathUtils.degToRad(cp.fov) / 2), tw2 = th * (W / H);
  const sx = -ox * NEAR / cp.focus + jit.x * 2 * tw2 / W, sy = -oy * NEAR / cp.focus + jit.y * 2 * th / H;
  cam.projectionMatrix.makePerspective(-tw2 + sx, tw2 + sx, th + sy, -th + sy, NEAR, FAR);
  cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
  cam.matrixWorldInverse.copy(cam.matrixWorld).invert();
  return cp;
}
const tmpCam = new THREE.PerspectiveCamera();
function cameraVP(t, lens, jit) { placeCamera(t, lens, jit, tmpCam); return new THREE.Matrix4().multiplyMatrices(tmpCam.projectionMatrix, tmpCam.matrixWorldInverse); }

// ---------------------------------------------------------------- probes
setState(0);
rootA.rotation.x = 0; rootA.position.set(0, PIVOT_Y, 0); for (const d of doors) d.o.rotation.y = 0;
scene.updateMatrixWorld(true); U.uW2C.value.identity();
captureProbes(renderer, scene, [ext.group, ext.sky, snow, rootB]);

const pipe = new Pipeline(renderer, W, H);
const halton = (i, b) => { let f = 1, r = 0; while (i > 0) { f /= b; r += f * (i % b); i = Math.floor(i / b); } return r; };
const exposure = +(params.get('exp') || 1.0);

function renderFrame(f, n = 2) {
  const t = f / C.fps;
  setState(t);
  placeCamera(t);
  ext.updateSky(camera, W >> 1, H >> 1);
  pipe.clearAcc();
  const shutter = 0.5 / C.fps, dt = shutter / n;
  const rot = (f * 0.618034 % 1) * TAU;
  for (let s = 0; s < n; s++) {
    const ts = t - shutter / 2 + (s + 0.5) * dt;
    const lens = { x: 0, y: 0 };
    const jit = { x: halton(s + 1 + f * 17, 2) - 0.5, y: halton(s + 1 + f * 17, 3) - 0.5 };
    setState(ts);
    placeCamera(ts, lens, jit);
    U.uCamW.value.copy(camera.position);
    EXT.uSampleJ.value = s + f * 0.37;
    const vp1 = cameraVP(ts + dt, lens, jit);
    snow.material.uniforms.uShut.value = dt;
    pipe.sample({ scene, camera, vp1, disp: new THREE.Vector3(-C.v * dt, 0, 0), weight: 1 / n, jitter: (s + 0.5) / n + f * 0.1, hide: [ext.sky] });
  }
  const cp = cameraPose(t);
  const fl = 0.012 / Math.tan(THREE.MathUtils.degToRad(cp.fov) / 2);
  const dof = { focus: cp.focus, k: 2 * cp.ap * fl / 0.024 * H, max: Math.round(H / 2160 * 30), near: NEAR, far: FAR };
  pipe.finish({ exposure, seed: f % 997, dof: camO ? null : dof });
  renderer.setRenderTarget(null);
}

function profile(f) {
  const gl = renderer.getContext(); const px = new Uint8Array(4);
  const b16 = new Uint16Array(4); const fin = () => { renderer.readRenderTargetPixels(pipe.rtAcc, 0, 0, 1, 1, b16); renderer.readRenderTargetPixels(pipe.rtA, 0, 0, 1, 1, b16); };
  const t = f / C.fps; setState(t); placeCamera(t); U.uCamW.value.copy(camera.position); ext.updateSky(camera, W >> 1, H >> 1);
  const time = (fn) => { fin(); const a = performance.now(); fn(); fin(); return Math.round(performance.now() - a); };
  const r = {};
  const opaque = () => { renderer.setRenderTarget(pipe.rtA); renderer.clear(); camera.layers.set(0); ext.sky.visible = false; scene.overrideMaterial = pipe.depthMat; renderer.autoClear = false; renderer.render(scene, camera); scene.overrideMaterial = null; ext.sky.visible = true; renderer.render(scene, camera); renderer.autoClear = true; };
  r.opaque = time(opaque);
  for (const d of [1, 2, 3]) { U.uDbg.value = d; r['noPart' + d] = time(opaque); } U.uDbg.value = 0;
  ext.group.visible = false; ext.sky.visible = false; r.noExterior = time(opaque); ext.group.visible = true; ext.sky.visible = true;
  rootA.visible = false; rootB.visible = false; r.exteriorOnly = time(opaque); rootA.visible = true; rootB.visible = true;
  r.sky = time(() => ext.updateSky(camera, W >> 1, H >> 1));
  r.fullSample = time(() => { pipe.clearAcc(); pipe.sample({ scene, camera, vp1: new THREE.Matrix4().multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse), disp: new THREE.Vector3(-0.3, 0, 0), weight: 1, jitter: 0 }); });
  r.finish = time(() => { pipe.finish({ target: pipe.rtB }); });
  return r;
}
window.ME = {
  profile,
  ready: true, W, H, fps: C.fps, frames: C.T * C.fps, setupMs: performance.now() - t0,
  renderFrame: (f, n) => { const a = performance.now(); renderFrame(f, n); const px = new Uint8Array(4); const gl = renderer.getContext(); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); return performance.now() - a; },
  grab: (q = 0.95) => new Promise(res => renderer.domElement.toBlob(b => { const fr = new FileReader(); fr.onload = () => res(fr.result.split(',')[1]); fr.readAsDataURL(b); }, 'image/jpeg', q)),
};

if (live) {
  const start = performance.now();
  const loop = () => { const t = ((performance.now() - start) / 1000) % C.T; renderFrame(Math.floor(t * C.fps), 1); requestAnimationFrame(loop); };
  loop();
}
