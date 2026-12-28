/* Interactive 3D Sculptural Porcelain & Lavender-Visor Cyber-Bust (Three.js ES Module)
 * Ultra-sleek Awwwards-grade smooth glossy porcelain bust with curved obsidian glass visor,
 * luminous cursor-tracking lavender eyes, natural blinking, violet studio rim lighting,
 * and smooth scroll-linked Hero -> About Me choreography.
 */
import * as THREE from './vendor/three.module.min.js';

function initHero3D() {
  const canvas = document.getElementById('hero3dCanvas');
  const modelWrap = document.getElementById('characterModel');
  const rimEl = document.getElementById('characterRim');
  if (!canvas || !modelWrap) return;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch (_) {
    modelWrap.style.display = 'none';
    return;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.14;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, window.innerWidth / window.innerHeight, 0.1, 40);
  camera.position.set(0, 0.25, 6.0);

  // Glossy studio reflections via lightweight procedural PMREM environment
  try {
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color(0x120b1c);
    const s1 = new THREE.Mesh(new THREE.PlaneGeometry(12, 5), new THREE.MeshBasicMaterial({ color: 0xe6d4ff, side: THREE.DoubleSide }));
    s1.position.set(0, 7, 5); s1.rotation.x = Math.PI / 2.3; envScene.add(s1);
    const s2 = new THREE.Mesh(new THREE.PlaneGeometry(10, 5), new THREE.MeshBasicMaterial({ color: 0xf59bf8, side: THREE.DoubleSide }));
    s2.position.set(8, 2, -2); s2.rotation.y = -Math.PI / 2.2; envScene.add(s2);
    const s3 = new THREE.Mesh(new THREE.PlaneGeometry(10, 5), new THREE.MeshBasicMaterial({ color: 0x7f40ff, side: THREE.DoubleSide }));
    s3.position.set(-8, 1, -2); s3.rotation.y = Math.PI / 2.2; envScene.add(s3);
    scene.environment = pmrem.fromScene(envScene, 0.04).texture;
    pmrem.dispose();
  } catch (_) {}

  // Neon-violet & soft porcelain studio lights
  scene.add(new THREE.AmbientLight(0xd8c8f2, 0.55));
  const keyLight = new THREE.DirectionalLight(0xffffff, 1.45);
  keyLight.position.set(2.8, 3.8, 4.5);
  scene.add(keyLight);

  const rimMagenta = new THREE.PointLight(0xf59bf8, 8.5, 14, 1.5);
  rimMagenta.position.set(2.4, 1.8, -1.8);
  scene.add(rimMagenta);

  const rimViolet = new THREE.PointLight(0x7f40ff, 10.5, 15, 1.4);
  rimViolet.position.set(-2.5, -0.3, -1.4);
  scene.add(rimViolet);

  const chinGlow = new THREE.PointLight(0xc2a4ff, 2.4, 10, 1.8);
  chinGlow.position.set(0, -1.6, 2.6);
  scene.add(chinGlow);

  // Premium glossy ceramic, smoked obsidian glass, and glowing lavender materials
  const ceramicMat = new THREE.MeshPhysicalMaterial({
    color: 0xf4f0fa,
    roughness: 0.16,
    metalness: 0.08,
    clearcoat: 0.9,
    clearcoatRoughness: 0.12,
  });
  const satinDarkMat = new THREE.MeshPhysicalMaterial({
    color: 0x1a1324,
    roughness: 0.28,
    metalness: 0.55,
    clearcoat: 0.4,
  });
  const visorMat = new THREE.MeshPhysicalMaterial({
    color: 0x09060e,
    roughness: 0.05,
    metalness: 0.25,
    clearcoat: 1.0,
    clearcoatRoughness: 0.04,
  });
  const eyeGlowMat = new THREE.MeshStandardMaterial({
    color: 0xe6d4ff,
    emissive: 0xc2a4ff,
    emissiveIntensity: 2.2,
    roughness: 0.1,
  });
  const accentRingMat = new THREE.MeshStandardMaterial({
    color: 0xc2a4ff,
    emissive: 0x8b4dff,
    emissiveIntensity: 1.35,
    roughness: 0.15,
    metalness: 0.4,
  });

  const rig = new THREE.Group();
  rig.scale.setScalar(0.84);
  rig.position.set(0, -0.78, 0);
  scene.add(rig);

  // 1. Sleek Rounded Sculptural Torso & Collar
  const torso = new THREE.Group();
  rig.add(torso);

  const chest = new THREE.Mesh(new THREE.SphereGeometry(1.06, 48, 36), ceramicMat);
  chest.scale.set(1.16, 0.92, 0.68);
  chest.position.set(0, -0.36, -0.04);
  torso.add(chest);

  const collarRing = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.055, 18, 48), satinDarkMat);
  collarRing.rotation.x = Math.PI / 2.08;
  collarRing.position.set(0, 0.40, 0.02);
  torso.add(collarRing);

  const collarGlow = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.016, 12, 48), accentRingMat);
  collarGlow.rotation.x = Math.PI / 2.08;
  collarGlow.position.set(0, 0.36, 0.03);
  torso.add(collarGlow);

  // Subtle glowing chest core arc
  const chestCore = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.018, 14, 40), accentRingMat);
  chestCore.position.set(0, -0.02, 0.66);
  torso.add(chestCore);

  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.27, 0.40, 32), satinDarkMat);
  neck.position.set(0, 0.58, 0);
  torso.add(neck);

  // 2. Head Group — Smooth Glossy Rounded Astro-Visor Helmet (Zero boxy edges!)
  const head = new THREE.Group();
  head.position.set(0, 1.24, 0.04);
  rig.add(head);

  const helmet = new THREE.Mesh(new THREE.SphereGeometry(0.76, 56, 44), ceramicMat);
  helmet.scale.set(1.04, 0.94, 0.96);
  head.add(helmet);

  // Sleek dark obsidian curved faceplate inset on front
  const visor = new THREE.Mesh(new THREE.SphereGeometry(0.70, 48, 36), visorMat);
  visor.scale.set(0.95, 0.72, 0.88);
  visor.position.set(0, -0.02, 0.14);
  head.add(visor);

  // Subtle glowing lavender trim bezel around visor rim
  const visorBezel = new THREE.Mesh(new THREE.TorusGeometry(0.56, 0.015, 14, 56), accentRingMat);
  visorBezel.scale.set(1.10, 0.78, 1.0);
  visorBezel.position.set(0, -0.02, 0.56);
  head.add(visorBezel);

  // Glossy acoustic ear-pods with glowing lavender halo rings
  [-1, 1].forEach(side => {
    const pod = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.13, 32), satinDarkMat);
    pod.rotation.z = Math.PI / 2;
    pod.position.set(side * 0.79, 0.0, -0.02);
    head.add(pod);

    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.18, 24, 18), ceramicMat);
    cap.scale.set(0.45, 1, 1);
    cap.position.set(side * 0.84, 0.0, -0.02);
    head.add(cap);

    const earGlow = new THREE.Mesh(new THREE.TorusGeometry(0.20, 0.016, 12, 36), accentRingMat);
    earGlow.rotation.y = Math.PI / 2;
    earGlow.position.set(side * 0.85, 0.0, -0.02);
    head.add(earGlow);
  });

  // Curved headphone arch subtly embracing top crown
  const crownArch = new THREE.Mesh(new THREE.TorusGeometry(0.77, 0.042, 16, 48, Math.PI), satinDarkMat);
  crownArch.position.set(0, 0.02, -0.02);
  head.add(crownArch);

  // Luminous rounded expressive pill eyes inside the glossy obsidian visor!
  const eyesGroup = new THREE.Group();
  eyesGroup.position.set(0, 0.01, 0.74);
  head.add(eyesGroup);

  const eyeMeshes = [];
  [-1, 1].forEach(side => {
    const eye = new THREE.Mesh(new THREE.CapsuleGeometry(0.068, 0.078, 12, 20), eyeGlowMat);
    eye.position.set(side * 0.21, 0.02, 0);
    eye.scale.set(1.0, 1.0, 0.35);
    eyesGroup.add(eye);
    eyeMeshes.push(eye);
  });

  // Subtle curved holographic smile line under the eyes
  const smileCurve = new THREE.QuadraticBezierCurve3(
    new THREE.Vector3(-0.10, -0.14, 0.02),
    new THREE.Vector3(0.0, -0.19, 0.04),
    new THREE.Vector3(0.10, -0.14, 0.02)
  );
  const smileMesh = new THREE.Mesh(new THREE.TubeGeometry(smileCurve, 16, 0.012, 8, false), accentRingMat);
  eyesGroup.add(smileMesh);

  // Subtle floating wireframe orbital accents behind shoulders
  const icoMat = new THREE.MeshBasicMaterial({ color: 0xc2a4ff, wireframe: true, transparent: true, opacity: 0.20 });
  const ico1 = new THREE.Mesh(new THREE.IcosahedronGeometry(0.24, 0), icoMat);
  ico1.position.set(-1.35, 1.50, -1.0);
  rig.add(ico1);

  const ico2 = new THREE.Mesh(new THREE.OctahedronGeometry(0.19, 0), icoMat);
  ico2.position.set(1.38, 0.20, -0.9);
  rig.add(ico2);

  // Pointer & Scroll Choreography
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  window.addEventListener('pointermove', e => {
    pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.ty = -((e.clientY / window.innerHeight) * 2 - 1);
  }, { passive: true });

  function onResize() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  window.addEventListener('resize', onResize);
  onResize();

  let blinkTimer = 3.0;
  let prev = performance.now() * 0.001;

  function animate() {
    requestAnimationFrame(animate);
    const now = performance.now() * 0.001;
    const dt = Math.min(0.05, Math.max(0.001, now - prev));
    prev = now;

    pointer.x += (pointer.tx - pointer.x) * 0.075;
    pointer.y += (pointer.ty - pointer.y) * 0.075;

    const vh = Math.max(600, window.innerHeight);
    const sy = window.scrollY || 0;
    const heroToAbout = Math.min(1, Math.max(0, sy / vh));
    const fadeOut = Math.min(1, Math.max(0, (sy - vh * 1.45) / (vh * 0.45)));

    const isMobile = window.innerWidth < 1024;
    const targetX = isMobile ? 0 : (-1.38 * heroToAbout);
    const targetY = -0.74 + Math.sin(now * 1.55) * 0.045;
    const targetZ = isMobile ? -0.9 : (0.12 * heroToAbout);

    rig.position.x += (targetX - rig.position.x) * 0.08;
    rig.position.y += (targetY - rig.position.y) * 0.08;
    rig.position.z += (targetZ - rig.position.z) * 0.08;
    rig.rotation.y += ((heroToAbout * 0.34) - rig.rotation.y) * 0.06;

    const vis = Math.max(0, 1 - fadeOut);
    modelWrap.style.opacity = String(vis);
    if (rimEl) {
      rimEl.style.opacity = String(0.46 * vis);
      rimEl.style.left = isMobile ? '50%' : `${50 - 22 * heroToAbout}%`;
    }
    if (vis <= 0.01) return;

    // Head & expressive glowing eyes track the user's cursor smoothly
    head.rotation.y = THREE.MathUtils.clamp(pointer.x * 0.42, -0.46, 0.46);
    head.rotation.x = THREE.MathUtils.clamp(-pointer.y * 0.24, -0.24, 0.24);
    head.rotation.z = -pointer.x * 0.06;

    eyesGroup.position.x = THREE.MathUtils.clamp(pointer.x * 0.055, -0.06, 0.06);
    eyesGroup.position.y = 0.01 + THREE.MathUtils.clamp(pointer.y * 0.04, -0.045, 0.045);

    // Smooth friendly blink
    blinkTimer -= dt;
    let syEye = 1.0;
    if (blinkTimer < 0.14) {
      syEye = Math.max(0.08, 1.0 - Math.sin(Math.max(0, blinkTimer / 0.14) * Math.PI) * 0.92);
    }
    if (blinkTimer <= 0) blinkTimer = 2.6 + Math.random() * 2.8;
    eyeMeshes.forEach(m => { m.scale.y = syEye; });

    ico1.rotation.x = now * 0.32; ico1.rotation.y = now * 0.44;
    ico2.rotation.x = -now * 0.38; ico2.rotation.z = now * 0.28;

    renderer.render(scene, camera);
  }

  animate();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initHero3D);
} else {
  initHero3D();
}
