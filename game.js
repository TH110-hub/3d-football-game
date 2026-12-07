
import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js";

// SAHNE
const game = document.getElementById("game");

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x182c25);
scene.fog = new THREE.Fog(0x182c25, 100, 190);

// KAMERA
const camera = new THREE.PerspectiveCamera(
  48,
  window.innerWidth / window.innerHeight,
  0.1,
  300
);

camera.position.set(0, 62, 78);
camera.lookAt(0, 0, 0);

// RENDERER
const renderer = new THREE.WebGLRenderer({
  antialias: true
});

renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
game.appendChild(renderer.domElement);

// IŞIKLAR
scene.add(new THREE.HemisphereLight(0xffffff, 0x34502b, 2));

const sun = new THREE.DirectionalLight(0xffffff, 2.5);
sun.position.set(-30, 60, 25);
sun.castShadow = true;
scene.add(sun);

// SAHA
const field = new THREE.Mesh(
  new THREE.PlaneGeometry(68, 105),
  new THREE.MeshStandardMaterial({ color: 0x278b42 })
);

field.rotation.x = -Math.PI / 2;
field.receiveShadow = true;
scene.add(field);

// ÇİM ŞERİTLERİ
for (let i = 0; i < 10; i++) {
  const stripe = new THREE.Mesh(
    new THREE.PlaneGeometry(68, 10.5),
    new THREE.MeshStandardMaterial({
      color: i % 2 === 0 ? 0x278b42 : 0x207b38
    })
  );

  stripe.rotation.x = -Math.PI / 2;
  stripe.position.set(0, 0.015, -47.25 + i * 10.5);
  scene.add(stripe);
}

// SAHA ÇİZGİLERİ
const white = new THREE.MeshBasicMaterial({ color: 0xffffff });

function line(x, z, width, depth) {
  const mesh = new THREE.Mesh(
    new THREE.BoxGeometry(width, 0.045, depth),
    white
  );

  mesh.position.set(x, 0.04, z);
  scene.add(mesh);
}

line(0, -52, 68, 0.15);
line(0, 52, 68, 0.15);
line(-34, 0, 0.15, 105);
line(34, 0, 0.15, 105);
line(0, 0, 68, 0.15);

// ORTA DAİRE
function circle(radius, x, z) {
  const mesh = new THREE.Mesh(
    new THREE.TorusGeometry(radius, 0.07, 8, 100),
    white
  );

  mesh.rotation.x = Math.PI / 2;
  mesh.position.set(x, 0.05, z);
  scene.add(mesh);
}

circle(9.15, 0, 0);
circle(0.35, 0, 0);

// CEZA SAHALARI
function boxLine(x, z, w, d) {
  line(x, z, w, d);
}

for (const sign of [-1, 1]) {
  const z = sign * 43;

  boxLine(0, z, 40.3, 0.12);
  boxLine(-20.15, sign * 43.5, 0.12, 17);
  boxLine(20.15, sign * 43.5, 0.12, 17);
  boxLine(0, sign * 35, 40.3, 0.12);
}

// KALELER
function createGoal(z) {
  const goal = new THREE.Group();

  const postMaterial = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    metalness: 0.25,
    roughness: 0.4
  });

  function post(x, y, zz, w, h, d) {
    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(w, h, d),
      postMaterial
    );

    mesh.position.set(x, y, zz);
    mesh.castShadow = true;
    goal.add(mesh);
  }

  post(-3.66, 1.22, z, 0.18, 2.44, 0.18);
  post(3.66, 1.22, z, 0.18, 2.44, 0.18);
  post(0, 2.44, z, 7.5, 0.18, 0.18);

  scene.add(goal);
}

createGoal(-52);
createGoal(52);

// FUTBOLCU
const player = new THREE.Group();

const shirt = new THREE.MeshStandardMaterial({
  color: 0x1769d2,
  roughness: 0.65
});

const shorts = new THREE.MeshStandardMaterial({
  color: 0x102c60
});

const skin = new THREE.MeshStandardMaterial({
  color: 0xc9916b
});

const body = new THREE.Mesh(
  new THREE.CapsuleGeometry(0.55, 0.9, 5, 12),
  shirt
);

body.position.y = 1.35;
body.castShadow = true;
player.add(body);

const head = new THREE.Mesh(
  new THREE.SphereGeometry(0.34, 16, 16),
  skin
);

head.position.y = 2.35;
head.castShadow = true;
player.add(head);

const legs = new THREE.Mesh(
  new THREE.BoxGeometry(0.85, 0.48, 0.5),
  shorts
);

legs.position.y = 0.65;
player.add(legs);

scene.add(player);
player.position.set(0, 0, 12);

// FUTBOL TOPU
const ball = new THREE.Mesh(
  new THREE.SphereGeometry(0.42, 24, 24),
  new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.45
  })
);

ball.position.set(1.5, 0.42, 10);
ball.castShadow = true;
scene.add(ball);

// KLAVYE KONTROLLERİ
const keys = {};

window.addEventListener("keydown", e => {
  keys[e.key.toLowerCase()] = true;
});

window.addEventListener("keyup", e => {
  keys[e.key.toLowerCase()] = false;
});

// MOBİL JOYSTICK
const joystick = document.createElement("div");
joystick.style.cssText = `
  position:absolute;
  bottom:35px;
  left:30px;
  width:115px;
  height:115px;
  border-radius:50%;
  background:rgba(255,255,255,0.18);
  border:2px solid rgba(255,255,255,0.5);
  display:none;
  touch-action:none;
  z-index:5;
`;

const stick = document.createElement("div");
stick.style.cssText = `
  position:absolute;
  width:48px;
  height:48px;
  border-radius:50%;
  background:rgba(255,255,255,0.8);
  left:31px;
  top:31px;
`;

joystick.appendChild(stick);
game.appendChild(joystick);

if ("ontouchstart" in window) {
  joystick.style.display = "block";
}

let joyX = 0;
let joyY = 0;

function moveJoystick(e) {
  const rect = joystick.getBoundingClientRect();

  const dx = e.clientX - (rect.left + rect.width / 2);
  const dy = e.clientY - (rect.top + rect.height / 2);

  const distance = Math.min(34, Math.hypot(dx, dy));
  const angle = Math.atan2(dy, dx);

  joyX = Math.cos(angle) * distance / 34;
  joyY = Math.sin(angle) * distance / 34;

  stick.style.left = `${31 + joyX * 34}px`;
  stick.style.top = `${31 + joyY * 34}px`;
}

joystick.addEventListener("pointerdown", e => {
  joystick.setPointerCapture(e.pointerId);
  moveJoystick(e);
});

joystick.addEventListener("pointermove", e => {
  if (e.buttons) moveJoystick(e);
});

function resetJoystick() {
  joyX = 0;
  joyY = 0;
  stick.style.left = "31px";
  stick.style.top = "31px";
}

joystick.addEventListener("pointerup", resetJoystick);
joystick.addEventListener("pointercancel", resetJoystick);

// OYUN DÖNGÜSÜ
const clock = new THREE.Clock();

function animate() {
  requestAnimationFrame(animate);

  const delta = Math.min(clock.getDelta(), 0.05);

  let x = 0;
  let z = 0;

  if (keys["w"] || keys["arrowup"]) z -= 1;
  if (keys["s"] || keys["arrowdown"]) z += 1;
  if (keys["a"] || keys["arrowleft"]) x -= 1;
  if (keys["d"] || keys["arrowright"]) x += 1;

  x += joyX;
  z += joyY;

  const length = Math.hypot(x, z);

  if (length > 1) {
    x /= length;
    z /= length;
  }

  const speed = keys[" "] ? 13 : 7;

  player.position.x += x * speed * delta;
  player.position.z += z * speed * delta;

  player.position.x = THREE.MathUtils.clamp(
    player.position.x, -33, 33
  );

  player.position.z = THREE.MathUtils.clamp(
    player.position.z, -51, 51
  );

  if (length > 0.05) {
    player.rotation.y = Math.atan2(x, z);
  }

  ball.rotation.x += delta * 2;
  ball.rotation.z += delta;

  // KAMERA TAKİBİ
  camera.position.x = THREE.MathUtils.lerp(
    camera.position.x, player.position.x, delta * 2
  );

  camera.position.z = THREE.MathUtils.lerp(
    camera.position.z, player.position.z + 78, delta * 2
  );

  camera.lookAt(
    player.position.x * 0.45,
    0,
    player.position.z * 0.45
  );

  renderer.render(scene, camera);
}

animate();

// EKRAN BOYUTU
window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();

  renderer.setSize(window.innerWidth, window.innerHeight);
});
