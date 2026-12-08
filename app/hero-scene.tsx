'use client';

import { useEffect } from 'react';
import type * as Three from 'three';

type ThreeModule = typeof import('three');

function createScene(THREE: ThreeModule, mount: HTMLElement): () => void {
  const frame = mount.parentElement;
  if (!frame) return () => {};

  let renderer: Three.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'low-power' });
  } catch {
    return () => {};
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.setClearColor(0x091029);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.domElement.setAttribute('aria-hidden', 'true');
  mount.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x091029, 0.045);
  const camera = new THREE.PerspectiveCamera(39, 1, 0.1, 100);
  camera.position.set(0, 0.15, 8.7);
  camera.lookAt(0, 0, 0);

  // The character art uses Sandesh's portrait and his Code-Verse design sheet.
  let disposed = false;
  let texturesLoaded = 0;
  const showSceneWhenReady = () => {
    if (disposed) return;
    texturesLoaded += 1;
    if (texturesLoaded !== 2) return;
    frame.classList.add('has-3d');
    renderer.render(scene, camera);
  };
  const characterTexture = new THREE.TextureLoader().load('/assets/the-coder-web-suit.webp', showSceneWhenReady);
  characterTexture.colorSpace = THREE.SRGBColorSpace;
  const character = new THREE.Group();
  character.add(new THREE.Mesh(
    new THREE.PlaneGeometry(2.93, 4.4),
    new THREE.MeshBasicMaterial({
      map: characterTexture, transparent: true, alphaTest: 0.02,
      depthWrite: false, side: THREE.DoubleSide
    })
  ));
  character.position.set(-1.04, 0.04, 1.4);
  scene.add(character);

  const companionTexture = new THREE.TextureLoader().load('/assets/web-slinger-companion.webp', showSceneWhenReady);
  companionTexture.colorSpace = THREE.SRGBColorSpace;
  const companion = new THREE.Group();
  const companionArt = new THREE.Mesh(
    new THREE.PlaneGeometry(2.9, 4.35),
    new THREE.MeshBasicMaterial({
      map: companionTexture, transparent: true, alphaTest: 0.02,
      depthWrite: false, side: THREE.DoubleSide
    })
  );
  companionArt.position.y = -2.175;
  companion.add(companionArt);
  companion.position.set(1.1, 2.27, 1.2);
  scene.add(companion);

  const portal = new THREE.Group();
  portal.position.set(0, 0.12, -1.5);
  scene.add(portal);
  const portalCoreMaterial = new THREE.MeshBasicMaterial({
    color: 0x2855ff, transparent: true, opacity: 0.22, side: THREE.DoubleSide
  });
  portal.add(new THREE.Mesh(
    new THREE.CircleGeometry(2.2, 64),
    portalCoreMaterial
  ));
  const rings: Three.Mesh[] = [];
  [0xff2e60, 0x33dfd0, 0x2855ff].forEach((color, index) => {
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(2.14 + index * 0.17, 0.045 + index * 0.012, 10, 90),
      new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.83 })
    );
    ring.rotation.z = index * 0.28;
    portal.add(ring);
    rings.push(ring);
  });
  const sparks = Array.from({ length: 12 }, (_, index) => {
    const spark = new THREE.Mesh(
      new THREE.SphereGeometry(0.026, 8, 6),
      new THREE.MeshBasicMaterial({
        color: index % 2 ? 0x33dfd0 : 0xff387c,
        transparent: true,
        opacity: 0.85
      })
    );
    portal.add(spark);
    return spark;
  });

  const cityMaterial = new THREE.MeshBasicMaterial({ color: 0x162644 });
  for (let side = -1; side <= 1; side += 2) {
    for (let index = 0; index < 9; index++) {
      const height = 0.7 + ((index * 7) % 5) * 0.22;
      const building = new THREE.Mesh(new THREE.BoxGeometry(0.32, height, 0.22), cityMaterial);
      building.position.set(side * (2.4 + index * 0.31), -1.8 + height / 2, -3.5);
      scene.add(building);
    }
  }
  let visible = true;
  let pointerX = 0;
  let pointerY = 0;
  const motionQuery = matchMedia('(prefers-reduced-motion: reduce)');
  const timer = new THREE.Timer();
  timer.connect(document);
  function resize() {
    const { width, height } = mount.getBoundingClientRect();
    if (!width || !height) return;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
  }
  function animate() {
    timer.update();
    const time = timer.getElapsed();
    character.position.y = 0.04 + Math.sin(time * 1.35) * 0.075;
    character.position.x += (-1.04 + pointerX * 0.08 - character.position.x) * 0.04;
    character.rotation.y += (pointerX * 0.025 - character.rotation.y) * 0.04;
    character.rotation.z = Math.sin(time * 1.35) * 0.008;
    character.scale.setScalar(1 + Math.sin(time * 1.35) * 0.006);
    companion.rotation.z = Math.sin(time * 0.95) * 0.075 + pointerX * 0.018;
    companion.rotation.y = Math.sin(time * 0.7) * 0.025;
    companion.position.x += (1.1 + pointerX * 0.06 - companion.position.x) * 0.04;
    camera.position.x += (pointerX * 0.18 - camera.position.x) * 0.035;
    camera.position.y += (0.15 + pointerY * 0.1 - camera.position.y) * 0.035;
    camera.lookAt(0, 0, 0);
    rings.forEach((ring, index) => {
      ring.rotation.z = time * (index % 2 ? -0.08 : 0.09) + index * 0.28;
      ring.scale.setScalar(1 + Math.sin(time * 1.8 + index) * 0.015);
      (ring.material as Three.MeshBasicMaterial).opacity = 0.73 + Math.sin(time * 1.8 + index) * 0.1;
    });
    portalCoreMaterial.opacity = 0.19 + Math.sin(time * 1.8) * 0.055;
    sparks.forEach((spark, index) => {
      const angle = time * (index % 2 ? 0.28 : -0.22) + index * Math.PI / 6;
      const radius = 2.24 + Math.sin(time * 1.5 + index) * 0.09;
      spark.position.set(Math.cos(angle) * radius, Math.sin(angle) * radius, 0.18);
      spark.scale.setScalar(0.75 + Math.sin(time * 2.2 + index) * 0.25);
    });
    renderer.render(scene, camera);
  }
  function syncMotion() {
    const active = visible && !document.hidden && !motionQuery.matches && !document.body.classList.contains('motion-off');
    renderer.setAnimationLoop(active ? animate : null);
    if (!active) renderer.render(scene, camera);
  }
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(mount);
  const visibilityObserver = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    syncMotion();
  }, { threshold: 0.05 });
  visibilityObserver.observe(frame);
  const classObserver = new MutationObserver(syncMotion);
  classObserver.observe(document.body, { attributes: true, attributeFilter: ['class'] });
  const pointerMove = (event: PointerEvent) => {
    const rect = frame.getBoundingClientRect();
    pointerX = Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width - 0.5) * 2));
    pointerY = Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height - 0.5) * 2));
  };
  const pointerLeave = () => { pointerX = 0; pointerY = 0; };
  frame.addEventListener('pointermove', pointerMove);
  frame.addEventListener('pointerleave', pointerLeave);
  document.addEventListener('visibilitychange', syncMotion);
  motionQuery.addEventListener('change', syncMotion);
  resize();
  syncMotion();

  return () => {
    disposed = true;
    renderer.setAnimationLoop(null);
    resizeObserver.disconnect();
    visibilityObserver.disconnect();
    classObserver.disconnect();
    frame.removeEventListener('pointermove', pointerMove);
    frame.removeEventListener('pointerleave', pointerLeave);
    document.removeEventListener('visibilitychange', syncMotion);
    motionQuery.removeEventListener('change', syncMotion);
    timer.disconnect();
    scene.traverse((object) => {
      if (object instanceof THREE.Mesh) {
        object.geometry.dispose();
        const materials = Array.isArray(object.material) ? object.material : [object.material];
        materials.forEach((material) => material.dispose());
      }
    });
    characterTexture.dispose();
    companionTexture.dispose();
    renderer.dispose();
    renderer.domElement.remove();
    frame.classList.remove('has-3d');
  };
}

export default function HeroScene() {
  useEffect(() => {
    const mount = document.getElementById('hero3d');
    if (!mount) return;
    let cancelled = false;
    let cleanup = () => {};
    void import('three').then((THREE) => {
      if (!cancelled) cleanup = createScene(THREE, mount);
    }).catch(() => {});
    return () => { cancelled = true; cleanup(); };
  }, []);
  return null;
}
