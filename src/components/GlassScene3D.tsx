import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { lerpNumber, sampleCameraKeyframe } from '../utils/cinematicLogic';

// Detect software WebGL (SwiftShader / llvmpipe / WARP) from renderer string only.
function detectSoftwareWebGL(): boolean {
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export function GlassScene3D() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [sceneReady, setSceneReady] = useState(false);
  const [fallbackOnly, setFallbackOnly] = useState(false);

  useEffect(() => {
    const host = mountRef.current;
    if (!host) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setFallbackOnly(true);
      return;
    }

    const isMobile = window.innerWidth < 768;
    const isSoftwareGl = detectSoftwareWebGL();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setFallbackOnly(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.92;
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2)
    );
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x08080b, 0.065);

    const initialZ = isMobile ? 9.8 : 7.4;
    const camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.1, 60);
    camera.position.set(0, 0.05, initialZ);

    // Zero-dependency procedural studio environment reflections (no external HDR)
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.06).texture;
    scene.environment = envTex;
    pmrem.dispose();

    // Moody obsidian + crimson studio lighting rig
    const hemiLight = new THREE.HemisphereLight(0x8a95b5, 0x1a0307, 0.45);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffebe6, 1.1);
    keyLight.position.set(5.0, 5.5, 4.0);
    scene.add(keyLight);

    const crimsonPoint = new THREE.PointLight(0xff1a35, isMobile ? 12 : 24, 24, 1.7);
    crimsonPoint.position.set(-3.2, 1.6, -2.2);
    scene.add(crimsonPoint);

    const rimPoint = new THREE.PointLight(0xff2d46, isMobile ? 9 : 16, 22, 1.8);
    rimPoint.position.set(3.4, -2.0, 1.4);
    scene.add(rimPoint);

    // Smoked obsidian real-glass material (reads cleanly in both GPU and software WebGL)
    const heroGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0x160c10,
      metalness: 0.25,
      roughness: 0.12,
      transmission: isSoftwareGl ? 0 : 0.92,
      transparent: true,
      opacity: isSoftwareGl ? 0.56 : 1,
      thickness: 1.5,
      ior: 1.48,
      clearcoat: isSoftwareGl ? 0.35 : 1,
      clearcoatRoughness: 0.08,
      iridescence: isSoftwareGl ? 0 : 0.22,
      iridescenceIOR: 1.35,
      attenuationColor: new THREE.Color(0x6e0819),
      attenuationDistance: 1.8,
      envMapIntensity: 1.15,
    });

    const coreMetalMat = new THREE.MeshStandardMaterial({
      color: 0x26050c,
      metalness: 0.95,
      roughness: 0.22,
      emissive: 0x520411,
      emissiveIntensity: 0.75,
    });

    const orbEmissiveMat = new THREE.MeshStandardMaterial({
      color: 0x6b0818,
      emissive: 0xff1e3a,
      emissiveIntensity: 0.95,
      roughness: 0.32,
      metalness: 0.2,
      transparent: true,
      opacity: 0.62,
    });

    const smallGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0x1b0b11,
      metalness: 0.22,
      roughness: 0.14,
      transmission: isSoftwareGl ? 0 : 0.85,
      transparent: true,
      opacity: isSoftwareGl ? 0.44 : 1,
      thickness: 0.75,
      ior: 1.46,
      clearcoat: 1,
      clearcoatRoughness: 0.08,
      attenuationColor: new THREE.Color(0x8f0c22),
      attenuationDistance: 1.5,
      envMapIntensity: 1.1,
    });

    // Composite hero assembly framed slightly right/deep so center typography stays razor-sharp
    const heroGroup = new THREE.Group();
    const knotGeo = new THREE.TorusKnotGeometry(
      1.18,
      0.29,
      isMobile || isSoftwareGl ? 76 : 144,
      isSoftwareGl ? 18 : 24,
      2,
      3
    );
    const knotMesh = new THREE.Mesh(knotGeo, heroGlassMat);
    knotMesh.renderOrder = 2;
    heroGroup.add(knotMesh);

    const coreRingGeo = new THREE.TorusGeometry(0.76, 0.042, 18, 72);
    const coreRingMesh = new THREE.Mesh(coreRingGeo, coreMetalMat);
    coreRingMesh.rotation.x = Math.PI / 2.8;
    coreRingMesh.renderOrder = 1;
    heroGroup.add(coreRingMesh);

    const innerSphereGeo = new THREE.SphereGeometry(0.24, 24, 24);
    const innerSphere = new THREE.Mesh(innerSphereGeo, coreMetalMat);
    innerSphere.position.set(0, 0, -0.35);
    heroGroup.add(innerSphere);

    scene.add(heroGroup);

    // Subtle deep-crimson accent spheres positioned far toward the edges for atmospheric depth
    const backOrbGeo = new THREE.SphereGeometry(0.72, 28, 28);
    const backOrbA = new THREE.Mesh(backOrbGeo, orbEmissiveMat);
    backOrbA.position.set(-4.1, 2.0, -5.8);
    scene.add(backOrbA);

    const backOrbB = new THREE.Mesh(backOrbGeo, orbEmissiveMat);
    backOrbB.scale.setScalar(0.82);
    backOrbB.position.set(4.3, -1.9, -6.2);
    scene.add(backOrbB);

    // Smaller floating obsidian glass shards toward the viewport margins
    const floaters: { mesh: THREE.Mesh; baseX: number; baseY: number; baseZ: number; speed: number }[] = [];
    const shardGeo = new THREE.OctahedronGeometry(0.32, 0);
    const floaterCount = isMobile ? 2 : 4;
    const floaterConfigs = [
      { x: -3.2, y: 1.75, z: -1.6, s: 0.85, speed: 0.52 },
      { x: 3.35, y: 1.4, z: -2.1, s: 0.72, speed: 0.44 },
      { x: 2.95, y: -1.85, z: -1.3, s: 0.65, speed: 0.64 },
      { x: -2.85, y: -1.65, z: -2.2, s: 0.82, speed: 0.48 },
    ];
    for (let i = 0; i < floaterCount; i++) {
      const cfg = floaterConfigs[i];
      const mesh = new THREE.Mesh(shardGeo, smallGlassMat);
      mesh.position.set(cfg.x, cfg.y, cfg.z);
      mesh.scale.setScalar(cfg.s);
      scene.add(mesh);
      floaters.push({ mesh, baseX: cfg.x, baseY: cfg.y, baseZ: cfg.z, speed: cfg.speed });
    }

    // State for damped scroll choreography & pointer tilt
    let targetPointerX = 0;
    let targetPointerY = 0;
    let pointerX = 0;
    let pointerY = 0;
    let camX = 0;
    let camY = 0.05;
    let camZ = initialZ;
    let rotX = 0.15;
    let rotY = 0.25;
    let scale = isMobile ? 0.82 : 1.0;
    let frameId = 0;
    let disposed = false;
    let isFirstFrame = true;

    const clock = new THREE.Clock();

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      targetPointerX = (event.clientX / window.innerWidth - 0.5) * 2;
      targetPointerY = (event.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const onResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    // Pause loop cleanly when tab is hidden
    const onVisibilityChange = () => {
      if (document.hidden) {
        window.cancelAnimationFrame(frameId);
        window.clearTimeout(frameId);
        frameId = 0;
      } else if (!disposed && !frameId) {
        clock.getDelta();
        scheduleNext();
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    // Frame pacing helper for software WebGL (prevents starving main thread)
    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync ? gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0) : null;
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync && gl.deleteSync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 8);
        } else {
          if (sync && gl.deleteSync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 220);
        }
      };
      frameId = window.setTimeout(poll, 8);
    };

    const scheduleNext = () => {
      if (disposed || document.hidden) return;
      if (isSoftwareGl) afterDraw(tick);
      else frameId = window.requestAnimationFrame(tick);
    };

    const tick = () => {
      if (disposed) return;
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const scrollProgress = Math.max(0, Math.min(1, window.scrollY / maxScroll));
      const kf = sampleCameraKeyframe(scrollProgress);
      const mobileNow = window.innerWidth < 768;

      const damping = 1 - Math.exp(-4.8 * dt);
      pointerX = lerpNumber(pointerX, targetPointerX, damping);
      pointerY = lerpNumber(pointerY, targetPointerY, damping);

      camX = lerpNumber(camX, kf.camX * (mobileNow ? 0.45 : 1) + pointerX * 0.25, damping);
      camY = lerpNumber(camY, kf.camY - pointerY * 0.18, damping);
      camZ = lerpNumber(camZ, kf.camZ + (mobileNow ? 3.2 : 1.0), damping);
      rotX = lerpNumber(rotX, kf.rotX + pointerY * 0.22, damping);
      rotY = lerpNumber(rotY, kf.rotY + pointerX * 0.28, damping);
      scale = lerpNumber(scale, kf.scale * (mobileNow ? 0.78 : 0.96), damping);

      camera.position.set(camX, camY, camZ);
      camera.lookAt(0, 0, 0);

      heroGroup.rotation.set(rotX + Math.sin(elapsed * 0.4) * 0.08, rotY + elapsed * 0.12, 0.08);
      heroGroup.scale.setScalar(scale);
      coreRingMesh.rotation.z = elapsed * 0.24;

      for (let i = 0; i < floaters.length; i++) {
        const f = floaters[i];
        f.mesh.position.y = f.baseY + Math.sin(elapsed * f.speed + i * 1.4) * 0.22;
        f.mesh.rotation.x = elapsed * f.speed * 0.5;
        f.mesh.rotation.y = elapsed * f.speed * 0.65;
      }

      renderer.render(scene, camera);

      if (isFirstFrame) {
        isFirstFrame = false;
        setSceneReady(true);
      }

      scheduleNext();
    };

    tick();

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibilityChange);

      knotGeo.dispose();
      coreRingGeo.dispose();
      innerSphereGeo.dispose();
      backOrbGeo.dispose();
      shardGeo.dispose();
      heroGlassMat.dispose();
      coreMetalMat.dispose();
      orbEmissiveMat.dispose();
      smallGlassMat.dispose();
      envTex.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (fallbackOnly) return null;

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className={`scene-canvas-host ${sceneReady ? 'is-ready' : ''}`}
    />
  );
}
