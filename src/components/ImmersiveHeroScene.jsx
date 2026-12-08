import { useEffect, useRef } from 'react';
import gsap from 'gsap';

const GOLD = 0xc69b51;
const CRIMSON = 0x8d2929;

function hasWebGL() {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      canvas.getContext('webgl2', { failIfMajorPerformanceCaveat: true }) ||
        canvas.getContext('webgl', { failIfMajorPerformanceCaveat: true })
    );
  } catch {
    return false;
  }
}

function shouldUseFallback() {
  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const isMobile = window.matchMedia?.('(max-width: 767px)').matches || 'ontouchstart' in window;
  const hasLowMemory = typeof navigator.deviceMemory === 'number' && navigator.deviceMemory <= 4;
  const savesData = navigator.connection?.saveData === true;

  return reducedMotion || isMobile || hasLowMemory || savesData || !hasWebGL();
}

function createDepthLines(THREE) {
  const group = new THREE.Group();
  const lineMaterial = new THREE.LineBasicMaterial({
    color: GOLD,
    transparent: true,
    opacity: 0.16,
    depthWrite: false,
  });

  for (let index = 0; index < 8; index += 1) {
    const geometry = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(-5.6, -2.5 + index * 0.54, -1.4 - index * 0.5),
      new THREE.Vector3(5.6, -2.5 + index * 0.54, -1.4 - index * 0.5),
    ]);
    group.add(new THREE.Line(geometry, lineMaterial));
  }

  return group;
}

function createDepthFrames(THREE) {
  const group = new THREE.Group();
  const frameMaterial = new THREE.LineBasicMaterial({
    color: CRIMSON,
    transparent: true,
    opacity: 0.2,
    depthWrite: false,
  });
  const frameSizes = [
    { width: 4.8, height: 4.4, z: -3.2, opacity: 0.14 },
    { width: 3.4, height: 3.2, z: -1.8, opacity: 0.2 },
  ];

  frameSizes.forEach(({ width, height, z, opacity }) => {
    const material = frameMaterial.clone();
    material.opacity = opacity;
    const geometry = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(-width, -height, z),
      new THREE.Vector3(width, -height, z),
      new THREE.Vector3(width, height, z),
      new THREE.Vector3(-width, height, z),
      new THREE.Vector3(-width, -height, z),
    ]);
    group.add(new THREE.Line(geometry, material));
  });

  frameMaterial.dispose();
  return group;
}

function createParticleField(THREE) {
  const count = 96;
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const goldColor = new THREE.Color(GOLD);
  const crimsonColor = new THREE.Color(CRIMSON);

  for (let index = 0; index < count; index += 1) {
    const offset = index * 3;
    positions[offset] = (Math.random() - 0.5) * 10;
    positions[offset + 1] = (Math.random() - 0.5) * 6.5;
    positions[offset + 2] = -0.8 - Math.random() * 7;

    const color = index % 5 === 0 ? crimsonColor : goldColor;
    colors[offset] = color.r;
    colors[offset + 1] = color.g;
    colors[offset + 2] = color.b;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  const material = new THREE.PointsMaterial({
    size: 0.035,
    vertexColors: true,
    transparent: true,
    opacity: 0.62,
    depthWrite: false,
    sizeAttenuation: true,
  });

  return new THREE.Points(geometry, material);
}

function disposeScene(scene) {
  scene.traverse((object) => {
    if (object.geometry) object.geometry.dispose();
    if (object.material) {
      const materials = Array.isArray(object.material) ? object.material : [object.material];
      materials.forEach((material) => material.dispose());
    }
  });
}

export default function ImmersiveHeroScene() {
  const sceneRootRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const root = sceneRootRef.current;
    const canvas = canvasRef.current;
    if (!root || !canvas || shouldUseFallback()) {
      root?.classList.add('is-static');
      return undefined;
    }

    root.classList.remove('is-static');

    let frameId = 0;
    let isVisible = true;
    let isPageVisible = document.visibilityState === 'visible';
    let destroyed = false;
    let renderer = null;
    let scene = null;
    let camera = null;
    let depthField = null;
    let particleField = null;
    let visibilityObserver = null;
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };

    const startRendering = () => {
      if (frameId || destroyed || !isVisible || !isPageVisible) return;
      frameId = requestAnimationFrame(renderFrame);
    };

    const stopRendering = () => {
      if (frameId) {
        cancelAnimationFrame(frameId);
        frameId = 0;
      }
    };

    const renderFrame = (time) => {
      frameId = 0;
      if (destroyed || !isVisible || !isPageVisible || !renderer || !camera || !depthField) return;

      const elapsed = time * 0.00018;
      pointer.x += (pointer.targetX - pointer.x) * 0.045;
      pointer.y += (pointer.targetY - pointer.y) * 0.045;
      camera.position.x += (pointer.x * 0.22 - camera.position.x) * 0.035;
      camera.position.y += (-pointer.y * 0.14 - camera.position.y) * 0.035;
      camera.lookAt(pointer.x * 0.08, pointer.y * 0.04, -1.8);

      depthField.rotation.y += (pointer.x * 0.012 - depthField.rotation.y) * 0.04;
      depthField.rotation.x += (-pointer.y * 0.008 - depthField.rotation.x) * 0.04;
      particleField.rotation.z = Math.sin(elapsed * 3) * 0.002;
      particleField.position.y = Math.sin(elapsed * 2.2) * 0.025;

      renderer.render(scene, camera);
      startRendering();
    };

    const resize = () => {
      if (!camera || !renderer) return;
      const { width, height } = root.getBoundingClientRect();
      if (!width || !height) return;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    };

    const handlePointerMove = (event) => {
      const bounds = root.getBoundingClientRect();
      pointer.targetX = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2;
      pointer.targetY = ((event.clientY - bounds.top) / bounds.height - 0.5) * 2;
      startRendering();
    };

    const handleVisibilityChange = () => {
      isPageVisible = document.visibilityState === 'visible';
      if (isPageVisible) startRendering();
      else stopRendering();
    };

    const initialize = async () => {
      const THREE = await import('three');
      if (destroyed) return;

      scene = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
      camera.position.set(0, 0, 7);

      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: false,
        powerPreference: 'high-performance',
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      renderer.setClearColor(0x000000, 0);

      depthField = new THREE.Group();
      const depthLines = createDepthLines(THREE);
      const depthFrames = createDepthFrames(THREE);
      particleField = createParticleField(THREE);
      depthField.add(depthLines, depthFrames, particleField);
      scene.add(depthField);

      visibilityObserver = new IntersectionObserver(([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) startRendering();
        else stopRendering();
      });

      resize();
      visibilityObserver.observe(root);
      window.addEventListener('pointermove', handlePointerMove, { passive: true });
      document.addEventListener('visibilitychange', handleVisibilityChange);
      window.addEventListener('resize', resize);
      gsap.fromTo(
        root,
        { opacity: 0, scale: 1.025 },
        { opacity: 1, scale: 1, duration: 1.4, delay: 0.22, ease: 'power3.out' }
      );
      startRendering();
    };

    initialize().catch(() => {
      if (!destroyed) root.classList.add('is-static');
    });

    return () => {
      destroyed = true;
      stopRendering();
      visibilityObserver?.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('resize', resize);
      gsap.killTweensOf(root);
      if (scene) disposeScene(scene);
      renderer?.dispose();
      renderer?.forceContextLoss();
    };
  }, []);

  return (
    <div ref={sceneRootRef} className="immersive-hero-scene is-static" aria-hidden="true">
      <canvas ref={canvasRef} className="immersive-hero-canvas" />
      <div className="immersive-hero-fallback" />
    </div>
  );
}
