import { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * HolographicOrbitalUniverse
 * 
 * Enhanced 3D Hero Objects & Single Orbit System:
 * 1. Single elegant, futuristic 3D circular holographic structure (floating orb above palm).
 * 2. Exactly ONE clearly defined circular orbital path.
 * 3. 5 Detailed, highly visible, immediately recognizable 3D objects:
 *    - Cinema Camera Rig (with stepped cine lens, gold focus rings, matte box, and glowing red tally LED)
 *    - RISC-V Semiconductor Processor (with mirror-gold IHS, etched silicon die, and 32 radiating gold pins)
 *    - 3-Axis Motorized Gimbal (with articulated arms, motor joints, and mounted camera)
 *    - Standalone Cine Prime Lens (with knurled geared rings, multi-coated glass, and bayonet mount)
 *    - Dual In-Line Package (DIP) IC Chip (with dark epoxy body, notch, and dual rows of metallic through-hole pins)
 * 4. High-contrast lighting, metallic reflections, and increased scale for immediate readability.
 * 5. Sequentially spaced at 72° (2π/5) along the single orbit with slow, controlled, cinematic motion.
 * 6. ZERO unwanted labels, HUDs, or watermark text.
 */
export default function HolographicOrbitalUniverse({
  introStage = 'ready', // 'darkness' | 'portrait' | 'orb' | 'objects' | 'ready'
  revealedCount = 5,
}) {
  const mountRef = useRef(null);
  const introStageRef = useRef(introStage);
  const revealedCountRef = useRef(revealedCount);

  useEffect(() => {
    introStageRef.current = introStage;
    revealedCountRef.current = revealedCount;
  }, [introStage, revealedCount]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Dimensions
    const width = container.clientWidth || 380;
    const height = container.clientHeight || 380;

    // Scene, Camera, Renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 50);
    camera.position.set(0, 0.48, 4.95);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // =========================================================================
    // LIGHTING: High-Contrast Cinematic Illumination
    // =========================================================================
    const ambientLight = new THREE.AmbientLight(0x2a221a, 1.4);
    scene.add(ambientLight);

    // Primary Sun / Key Light (Crisp Warm Gold Highlights)
    const keyLight = new THREE.DirectionalLight(0xffecd0, 3.8);
    keyLight.position.set(4, 5, 4);
    scene.add(keyLight);

    // Warm Gold Fill Light
    const goldFill = new THREE.DirectionalLight(0xc69b51, 2.4);
    goldFill.position.set(-4, 2, 3);
    scene.add(goldFill);

    // Cool Rim Light (Sharp Edge Separation Against Dark Background)
    const coolRimLight = new THREE.DirectionalLight(0x70a0d0, 2.2);
    coolRimLight.position.set(0, -4, -3);
    scene.add(coolRimLight);

    // Downward Palm Illuminator (Simulates warm light cast onto the hand below)
    const palmLight = new THREE.PointLight(0xc69b51, 3.2, 4.0);
    palmLight.position.set(0, -0.65, 0);
    scene.add(palmLight);

    // Center Orb Radiator (Illuminates satellites as they orbit)
    const orbCenterLight = new THREE.PointLight(0xffdfa0, 3.0, 3.5);
    orbCenterLight.position.set(0, 0, 0);
    scene.add(orbCenterLight);

    // =========================================================================
    // 1. FUTURISTIC 3D CIRCULAR HOLOGRAPHIC STRUCTURE (FLOATING ORB)
    // =========================================================================
    const hologramGroup = new THREE.Group();
    scene.add(hologramGroup);

    // Shared High-Contrast Materials
    const goldBrushedMat = new THREE.MeshStandardMaterial({
      color: 0xc69b51,
      metalness: 0.95,
      roughness: 0.18,
    });
    const goldMirrorMat = new THREE.MeshStandardMaterial({
      color: 0xdfb76c,
      metalness: 0.98,
      roughness: 0.10,
    });
    const goldLightMat = new THREE.MeshStandardMaterial({
      color: 0xfae2b4,
      metalness: 0.96,
      roughness: 0.15,
    });
    const titaniumChassisMat = new THREE.MeshStandardMaterial({
      color: 0x221d19,
      metalness: 0.88,
      roughness: 0.25,
    });
    const opticGlassMat = new THREE.MeshStandardMaterial({
      color: 0x0c2538,
      metalness: 0.96,
      roughness: 0.04,
      emissive: 0x081f30,
      emissiveIntensity: 0.4,
    });
    const tallyRedMat = new THREE.MeshStandardMaterial({
      color: 0xff1e1e,
      emissive: 0xff0000,
      emissiveIntensity: 2.2,
    });

    // A. Inner Obsidian / Bronze Core Sphere
    const coreGeo = new THREE.SphereGeometry(0.48, 32, 32);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x16120e,
      roughness: 0.35,
      metalness: 0.92,
      emissive: 0x4d3216,
      emissiveIntensity: 0.5,
    });
    const coreSphere = new THREE.Mesh(coreGeo, coreMat);
    hologramGroup.add(coreSphere);

    // B. Holographic Geodesic Lattice Shell
    const latticeGeo = new THREE.IcosahedronGeometry(0.53, 2);
    const latticeMat = new THREE.MeshBasicMaterial({
      color: 0xc69b51,
      wireframe: true,
      transparent: true,
      opacity: 0.45,
    });
    const latticeMesh = new THREE.Mesh(latticeGeo, latticeMat);
    hologramGroup.add(latticeMesh);

    // C. Concentric Gyroscopic Tech Rings
    const gyroRing1 = new THREE.Mesh(
      new THREE.TorusGeometry(0.62, 0.010, 16, 64),
      goldBrushedMat
    );
    hologramGroup.add(gyroRing1);

    const gyroRing2 = new THREE.Mesh(
      new THREE.TorusGeometry(0.58, 0.008, 16, 64),
      goldLightMat
    );
    gyroRing2.rotation.x = Math.PI / 3.5;
    hologramGroup.add(gyroRing2);

    const gyroRing3 = new THREE.Mesh(
      new THREE.TorusGeometry(0.58, 0.008, 16, 64),
      goldLightMat
    );
    gyroRing3.rotation.y = Math.PI / 3;
    gyroRing3.rotation.x = -Math.PI / 4;
    hologramGroup.add(gyroRing3);

    // D. Soft Holographic Ambient Glow Ring
    const haloGeo = new THREE.RingGeometry(0.50, 0.72, 48);
    const haloMat = new THREE.MeshBasicMaterial({
      color: 0xc69b51,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.20,
      blending: THREE.AdditiveBlending,
    });
    const haloMesh = new THREE.Mesh(haloGeo, haloMat);
    haloMesh.rotation.x = Math.PI / 2;
    hologramGroup.add(haloMesh);

    // =========================================================================
    // 2. EXACTLY ONE SINGLE CIRCULAR ORBITAL PATH
    // =========================================================================
    const orbitRadius = 1.48;
    const orbitIncX = 18; // 18° pitch
    const orbitIncZ = -8; // -8° roll

    const orbitCurve = new THREE.EllipseCurve(
      0, 0,
      orbitRadius, orbitRadius,
      0, Math.PI * 2,
      false, 0
    );
    const orbitPoints = orbitCurve.getPoints(120).map((p) => new THREE.Vector3(p.x, 0, p.y));
    const orbitGeo = new THREE.BufferGeometry().setFromPoints(orbitPoints);
    const orbitMat = new THREE.LineBasicMaterial({
      color: 0xc69b51,
      transparent: true,
      opacity: 0.55,
    });
    const orbitLine = new THREE.Line(orbitGeo, orbitMat);

    const orbitContainer = new THREE.Group();
    orbitContainer.rotation.x = THREE.MathUtils.degToRad(orbitIncX);
    orbitContainer.rotation.z = THREE.MathUtils.degToRad(orbitIncZ);
    orbitContainer.add(orbitLine);
    scene.add(orbitContainer);

    // =========================================================================
    // 3. FIVE DETAILED 3D OBJECT MODELS (ENGINEERING & CREATIVE ICONS)
    // =========================================================================

    // -------------------------------------------------------------------------
    // A. Professional Cinema Camera Rig (Creative / Cinematography)
    // -------------------------------------------------------------------------
    const createCameraSatellite = () => {
      const cam = new THREE.Group();

      // Main Camera Body (Chassis)
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.26, 0.34), titaniumChassisMat);
      cam.add(body);

      // Top Carry Handle with Gold Grip
      const handleArm1 = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.11, 0.04), goldBrushedMat);
      handleArm1.position.set(0, 0.17, 0.08);
      cam.add(handleArm1);

      const handleArm2 = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.11, 0.04), goldBrushedMat);
      handleArm2.position.set(0, 0.17, -0.08);
      cam.add(handleArm2);

      const handleTop = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.04, 0.26), goldBrushedMat);
      handleTop.position.set(0, 0.22, 0);
      cam.add(handleTop);

      // Stepped Cine Lens Barrel
      const lensBase = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.14, 0.18, 24), titaniumChassisMat);
      lensBase.rotation.x = Math.PI / 2;
      lensBase.position.z = 0.23;
      cam.add(lensBase);

      // Gold Knurled Focus & Aperture Geared Rings
      const focusRing = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.016, 8, 24), goldMirrorMat);
      focusRing.position.z = 0.22;
      cam.add(focusRing);

      const irisRing = new THREE.Mesh(new THREE.TorusGeometry(0.125, 0.014, 8, 24), goldBrushedMat);
      irisRing.position.z = 0.28;
      cam.add(irisRing);

      // Front Matte Box / Lens Hood with Gold Trim
      const matteBox = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.26, 0.08), titaniumChassisMat);
      matteBox.position.z = 0.35;
      cam.add(matteBox);

      // Optical Glass Element with Anti-Reflective Sheen
      const optic = new THREE.Mesh(new THREE.CircleGeometry(0.10, 24), opticGlassMat);
      optic.position.z = 0.395;
      cam.add(optic);

      // Front & Rear Red Recording Tally LEDs
      const tallyFront = new THREE.Mesh(new THREE.SphereGeometry(0.028, 12, 12), tallyRedMat);
      tallyFront.position.set(0.12, 0.12, 0.37);
      cam.add(tallyFront);

      const tallyRear = new THREE.Mesh(new THREE.SphereGeometry(0.022, 10, 10), tallyRedMat);
      tallyRear.position.set(-0.12, 0.12, -0.22);
      cam.add(tallyRear);

      // Side LCD Monitor Screen
      const monitor = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.16, 0.22), goldBrushedMat);
      monitor.position.set(0.20, 0.02, 0);
      cam.add(monitor);

      const screen = new THREE.Mesh(
        new THREE.PlaneGeometry(0.14, 0.20),
        new THREE.MeshBasicMaterial({ color: 0x182a1c })
      );
      screen.rotation.y = Math.PI / 2;
      screen.position.set(0.215, 0.02, 0);
      cam.add(screen);

      // Rear V-Mount Dual Battery
      const battery = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.22, 0.10), titaniumChassisMat);
      battery.position.z = -0.22;
      cam.add(battery);

      // Gold 15mm Baseplate Support Rods
      const rodL = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.52, 12), goldBrushedMat);
      rodL.rotation.x = Math.PI / 2;
      rodL.position.set(-0.10, -0.16, 0.08);
      cam.add(rodL);

      const rodR = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.52, 12), goldBrushedMat);
      rodR.rotation.x = Math.PI / 2;
      rodR.position.set(0.10, -0.16, 0.08);
      cam.add(rodR);

      cam.scale.setScalar(0.74);
      return cam;
    };

    // -------------------------------------------------------------------------
    // B. RISC-V Semiconductor Microprocessor (Engineering / Architecture)
    // -------------------------------------------------------------------------
    const createChipSatellite = () => {
      const chip = new THREE.Group();

      // Multi-layer Ceramic BGA Substrate
      const substrate = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.065, 0.58), titaniumChassisMat);
      chip.add(substrate);

      // Polished Mirror Gold Integrated Heat Spreader (IHS)
      const heatSpreader = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.085, 0.42), goldMirrorMat);
      heatSpreader.position.y = 0.025;
      chip.add(heatSpreader);

      // Central Silicon Die / Micro-architecture Core Plate
      const diePlate = new THREE.Mesh(
        new THREE.BoxGeometry(0.24, 0.09, 0.24),
        new THREE.MeshStandardMaterial({
          color: 0xfae2b4,
          metalness: 0.98,
          roughness: 0.08,
          emissive: 0x8f6828,
          emissiveIntensity: 0.6,
        })
      );
      diePlate.position.y = 0.03;
      chip.add(diePlate);

      // Radiating Precision Gold Contact Pin Leads (32 Pins Total)
      const pinLength = 0.14;
      const pinWidth = 0.022;

      for (let i = -0.22; i <= 0.22; i += 0.062) {
        // North & South
        const pinN = new THREE.Mesh(new THREE.BoxGeometry(pinWidth, 0.022, pinLength), goldLightMat);
        pinN.position.set(i, 0, 0.33);
        chip.add(pinN);

        const pinS = new THREE.Mesh(new THREE.BoxGeometry(pinWidth, 0.022, pinLength), goldLightMat);
        pinS.position.set(i, 0, -0.33);
        chip.add(pinS);

        // East & West
        const pinE = new THREE.Mesh(new THREE.BoxGeometry(pinLength, 0.022, pinWidth), goldLightMat);
        pinE.position.set(0.33, 0, i);
        chip.add(pinE);

        const pinW = new THREE.Mesh(new THREE.BoxGeometry(pinLength, 0.022, pinWidth), goldLightMat);
        pinW.position.set(-0.33, 0, i);
        chip.add(pinW);
      }

      // Miniature SMD Decoupling Capacitors
      const smdMat = new THREE.MeshStandardMaterial({ color: 0xcaa360, roughness: 0.25 });
      [
        [-0.15, -0.15], [-0.15, 0.15], [0.15, -0.15], [0.15, 0.15]
      ].forEach(([sx, sz]) => {
        const smd = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.055, 0.065), smdMat);
        smd.position.set(sx, 0.045, sz);
        chip.add(smd);
      });

      chip.scale.setScalar(0.75);
      return chip;
    };

    // -------------------------------------------------------------------------
    // C. 3-Axis Camera Stabilizer / Gimbal (Creative / Camera Stabilization)
    // -------------------------------------------------------------------------
    const createGimbalSatellite = () => {
      const gimbal = new THREE.Group();

      // Handheld Battery Grip Handle
      const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 0.38, 16), titaniumChassisMat);
      handle.position.y = -0.28;
      gimbal.add(handle);

      // Joystick & Mode Buttons
      const joystick = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.032, 8), goldMirrorMat);
      joystick.rotation.x = Math.PI / 2;
      joystick.position.set(0, -0.18, 0.045);
      gimbal.add(joystick);

      // Motor Joint 1: Pan / Yaw Axis
      const yawMotor = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.07, 20), goldMirrorMat);
      yawMotor.position.y = -0.06;
      gimbal.add(yawMotor);

      // Curved Aluminum Yaw Arm
      const yawArm = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.24, 0.04), titaniumChassisMat);
      yawArm.position.set(0.16, 0.06, 0);
      gimbal.add(yawArm);

      const yawConnector = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.04, 0.04), goldBrushedMat);
      yawConnector.position.set(0.08, -0.04, 0);
      gimbal.add(yawConnector);

      // Motor Joint 2: Roll Axis
      const rollMotor = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.06, 18), goldMirrorMat);
      rollMotor.rotation.z = Math.PI / 2;
      rollMotor.position.set(0.18, 0.18, 0);
      gimbal.add(rollMotor);

      const rollArm = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.04, 0.22), titaniumChassisMat);
      rollArm.position.set(0.18, 0.18, -0.11);
      gimbal.add(rollArm);

      // Motor Joint 3: Pitch Axis
      const pitchMotor = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.052, 18), goldMirrorMat);
      pitchMotor.rotation.x = Math.PI / 2;
      pitchMotor.position.set(0.18, 0.18, -0.22);
      gimbal.add(pitchMotor);

      // Docked Camera on Cradle
      const dockedCam = new THREE.Group();
      const dBody = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.14, 0.16), titaniumChassisMat);
      dockedCam.add(dBody);

      const dLens = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 0.14, 16), goldMirrorMat);
      dLens.rotation.x = Math.PI / 2;
      dLens.position.z = 0.13;
      dockedCam.add(dLens);

      const dTally = new THREE.Mesh(new THREE.SphereGeometry(0.016, 8, 8), tallyRedMat);
      dTally.position.set(0.06, 0.05, 0.15);
      dockedCam.add(dTally);

      dockedCam.position.set(0.06, 0.19, -0.15);
      gimbal.add(dockedCam);

      gimbal.scale.setScalar(0.74);
      return gimbal;
    };

    // -------------------------------------------------------------------------
    // D. Standalone Cine Prime Lens (Creative / Optics & Visual Storytelling)
    // -------------------------------------------------------------------------
    const createLensSatellite = () => {
      const lens = new THREE.Group();

      // Main Outer Barrel Body
      const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.19, 0.34, 28), titaniumChassisMat);
      barrel.rotation.x = Math.PI / 2;
      lens.add(barrel);

      // Front Beveled Hood
      const hood = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.18, 0.08, 28), titaniumChassisMat);
      hood.rotation.x = Math.PI / 2;
      hood.position.z = 0.19;
      lens.add(hood);

      // Knurled Gold Focus Geared Ring (Cine Pitch)
      const focusRing = new THREE.Mesh(new THREE.TorusGeometry(0.192, 0.016, 8, 28), goldMirrorMat);
      focusRing.position.z = 0.08;
      lens.add(focusRing);

      // Knurled Gold Aperture (Iris) Ring
      const irisRing = new THREE.Mesh(new THREE.TorusGeometry(0.188, 0.014, 8, 28), goldBrushedMat);
      irisRing.position.z = -0.06;
      lens.add(irisRing);

      // Multi-Coated Large Front Optical Glass Element
      const frontGlass = new THREE.Mesh(new THREE.CircleGeometry(0.17, 28), opticGlassMat);
      frontGlass.position.z = 0.225;
      lens.add(frontGlass);

      // Rear Metal Bayonet PL/EF Mount Ring
      const mountRing = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.06, 24), goldLightMat);
      mountRing.rotation.x = Math.PI / 2;
      mountRing.position.z = -0.19;
      lens.add(mountRing);

      lens.scale.setScalar(0.74);
      return lens;
    };

    // -------------------------------------------------------------------------
    // E. Dual In-Line Package (DIP) IC Chip (Engineering / Digital Electronics)
    // -------------------------------------------------------------------------
    const createDIPChipSatellite = () => {
      const dip = new THREE.Group();

      // Black Epoxy Molded Dual-In-Line Body
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.11, 0.22), titaniumChassisMat);
      dip.add(body);

      // Index Notch (Pin 1 Indicator)
      const notch = new THREE.Mesh(
        new THREE.CylinderGeometry(0.04, 0.04, 0.12, 12, 1, false, 0, Math.PI),
        goldBrushedMat
      );
      notch.rotation.y = Math.PI / 2;
      notch.position.set(-0.24, 0, 0);
      dip.add(notch);

      // Gold Laser Marked Center Strip
      const centerStrip = new THREE.Mesh(
        new THREE.BoxGeometry(0.36, 0.01, 0.06),
        goldMirrorMat
      );
      centerStrip.position.set(0, 0.06, 0);
      dip.add(centerStrip);

      // Through-Hole Contact Pins (8 on each side = 16 Pin DIP)
      const pinMat = goldLightMat;
      for (let i = -0.20; i <= 0.20; i += 0.057) {
        // Side 1 Pins (bended down)
        const p1 = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.14, 0.016), pinMat);
        p1.position.set(i, -0.07, 0.12);
        dip.add(p1);

        // Side 2 Pins (bended down)
        const p2 = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.14, 0.016), pinMat);
        p2.position.set(i, -0.07, -0.12);
        dip.add(p2);
      }

      dip.scale.setScalar(0.75);
      return dip;
    };

    const satCamera = createCameraSatellite();
    const satChip = createChipSatellite();
    const satGimbal = createGimbalSatellite();
    const satLens = createLensSatellite();
    const satDIP = createDIPChipSatellite();

    scene.add(satCamera);
    scene.add(satChip);
    scene.add(satGimbal);
    scene.add(satLens);
    scene.add(satDIP);

    // =========================================================================
    // 4. ANIMATION LOOP: SEQUENTIAL 72° MOTION ON SINGLE CIRCULAR ORBIT
    // =========================================================================
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const handleMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      targetX = x * 0.22;
      targetY = y * 0.18;
    };

    container.addEventListener('mousemove', handleMouseMove);

    // Scaled states for cinematic opening transitions
    let currentOrbScale = introStageRef.current === 'ready' ? 1 : 0;
    const currentSatScales = [
      introStageRef.current === 'ready' ? 1 : 0,
      introStageRef.current === 'ready' ? 1 : 0,
      introStageRef.current === 'ready' ? 1 : 0,
      introStageRef.current === 'ready' ? 1 : 0,
      introStageRef.current === 'ready' ? 1 : 0,
    ];

    // Position calculator for an object on the single orbital plane
    const placeOnSingleOrbit = (object, angle, satIndex = 0, selfRollSpeed = 0.008) => {
      // Point on 2D circle
      const x = orbitRadius * Math.cos(angle);
      const z = orbitRadius * Math.sin(angle);
      const pos = new THREE.Vector3(x, 0, z);

      // Rotate by the single orbit's inclination
      const rx = THREE.MathUtils.degToRad(orbitIncX);
      const rz = THREE.MathUtils.degToRad(orbitIncZ);
      pos.applyAxisAngle(new THREE.Vector3(1, 0, 0), rx);
      pos.applyAxisAngle(new THREE.Vector3(0, 0, 1), rz);

      object.position.copy(pos);

      // Tangent direction along orbit for natural forward orientation
      const tangent = new THREE.Vector3(-Math.sin(angle), 0, Math.cos(angle));
      tangent.applyAxisAngle(new THREE.Vector3(1, 0, 0), rx);
      tangent.applyAxisAngle(new THREE.Vector3(0, 0, 1), rz);

      object.lookAt(pos.clone().add(tangent));
      object.rotation.z += selfRollSpeed;

      // Realistic depth perspective scaling (front vs back of orbit)
      const depthFactor = THREE.MathUtils.mapLinear(pos.z, -1.6, 1.6, 0.88, 1.15);
      const satScale = currentSatScales[satIndex] !== undefined ? currentSatScales[satIndex] : 1;
      object.scale.setScalar(0.74 * depthFactor * Math.max(0.0001, satScale));
      object.visible = satScale > 0.02;
    };

    let animationFrameId;
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      // Cinematic intro scale interpolations
      const stage = introStageRef.current;
      const isOrbActive = stage !== 'darkness' && stage !== 'portrait';
      const targetOrbScale = isOrbActive ? 1 : 0;
      currentOrbScale += (targetOrbScale - currentOrbScale) * 0.09;
      hologramGroup.scale.setScalar(Math.max(0.0001, currentOrbScale));
      hologramGroup.visible = currentOrbScale > 0.02;

      // Dynamic light response to orb activation
      orbCenterLight.intensity = 3.0 * currentOrbScale;
      palmLight.intensity = 3.2 * currentOrbScale;

      const targetCount = stage === 'ready' ? 5 : (stage === 'objects' ? revealedCountRef.current : 0);
      for (let i = 0; i < 5; i++) {
        const target = i < targetCount ? 1 : 0;
        currentSatScales[i] += (target - currentSatScales[i]) * 0.12;
      }

      // Subtle levitation float of the holographic structure (anti-gravity hover above palm)
      hologramGroup.position.y = Math.sin(elapsed * 1.5) * 0.045;

      // Slow continuous core rotation
      coreSphere.rotation.y = elapsed * 0.14;
      latticeMesh.rotation.y = -elapsed * 0.10;
      latticeMesh.rotation.x = Math.sin(elapsed * 0.5) * 0.1;
      gyroRing1.rotation.z = elapsed * 0.12;
      gyroRing2.rotation.y = elapsed * 0.08;
      gyroRing3.rotation.x = -elapsed * 0.09;

      // =======================================================================
      // SEQUENTIAL 72° (2π/5) SPACING ON SINGLE ORBIT
      // Revolution period: ~52 seconds (angular velocity: 2pi / 52 ~= 0.12 rad/s)
      // =======================================================================
      const baseSpeed = 0.12;
      const angle1 = elapsed * baseSpeed;                             // Object 1: Camera
      const angle2 = elapsed * baseSpeed + (Math.PI * 2) * (1 / 5);   // Object 2: RISC-V CPU (72° apart)
      const angle3 = elapsed * baseSpeed + (Math.PI * 2) * (2 / 5);   // Object 3: 3-Axis Gimbal (144° apart)
      const angle4 = elapsed * baseSpeed + (Math.PI * 2) * (3 / 5);   // Object 4: Cine Prime Lens (216° apart)
      const angle5 = elapsed * baseSpeed + (Math.PI * 2) * (4 / 5);   // Object 5: DIP IC Chip (288° apart)

      placeOnSingleOrbit(satCamera, angle1, 0, 0.005);
      placeOnSingleOrbit(satChip, angle2, 1, 0.008);
      placeOnSingleOrbit(satGimbal, angle3, 2, 0.005);
      placeOnSingleOrbit(satLens, angle4, 3, 0.006);
      placeOnSingleOrbit(satDIP, angle5, 4, 0.007);

      // Smooth mouse parallax damping
      mouseX += (targetX - mouseX) * 0.05;
      mouseY += (targetY - mouseY) * 0.05;

      camera.position.x = mouseX;
      camera.position.y = 0.45 + mouseY;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    };

    animate();

    // Resize Handler
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      container.removeEventListener('mousemove', handleMouseMove);
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
      coreGeo.dispose();
      coreMat.dispose();
      latticeGeo.dispose();
      latticeMat.dispose();
      orbitGeo.dispose();
      orbitMat.dispose();
    };
  }, []);

  return (
    <div className="holographic-universe-container">
      {/* 3D WebGL Canvas */}
      <div ref={mountRef} className="three-universe-canvas" />
    </div>
  );
}
