import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { ASSETS, CAMERA_PRESETS, PAINT_FINISHES } from '../../lib/data/vehicles';
import {
  evaluateScrollChoreography,
  sphericalToCartesian,
} from '../../lib/three/scrollChoreography';
import { CameraPresetId, PaintFinish } from '../../types/automotive';
import { createShowroomEnvironment } from './EnvironmentScene';
import { setupStudioLighting } from './VehicleLighting';
import { createProceduralSupercar } from './VehicleModel';

interface VehicleSceneProps {
  paintFinish: PaintFinish;
  activePreset: CameraPresetId | null;
  scrollProgress: number;
  explodeAmount: number;
  headlightsOn: boolean;
  onUserOrbitStart?: () => void;
}

// Pre-allocated math helpers outside render loop (zero GC)
const _desiredPos = new THREE.Vector3();
const _desiredTarget = new THREE.Vector3();

function detectSoftwareGl(): boolean {
  try {
    const probe = document.createElement('canvas');
    const gl = probe.getContext('webgl2') || probe.getContext('webgl');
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

function isWebGlSupported(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

export function VehicleScene({
  paintFinish,
  activePreset,
  scrollProgress,
  explodeAmount,
  headlightsOn,
  onUserOrbitStart,
}: VehicleSceneProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  // Store reactive state in refs so HUD controls never tear down WebGLRenderer
  const stateRef = useRef({
    paintFinish,
    activePreset,
    scrollProgress,
    explodeAmount,
    headlightsOn,
    manualOrbit: false,
    transitionActive: false,
  });

  const callbacksRef = useRef({ onUserOrbitStart });
  callbacksRef.current = { onUserOrbitStart };

  const triggerRenderRef = useRef<(() => void) | null>(null);
  const applyFinishRef = useRef<((finish: PaintFinish) => void) | null>(null);
  const applyLightsRef = useRef<((on: boolean) => void) | null>(null);

  useEffect(() => {
    stateRef.current.paintFinish = paintFinish;
    applyFinishRef.current?.(paintFinish);
    triggerRenderRef.current?.();
  }, [paintFinish]);

  useEffect(() => {
    stateRef.current.headlightsOn = headlightsOn;
    applyLightsRef.current?.(headlightsOn);
    triggerRenderRef.current?.();
  }, [headlightsOn]);

  useEffect(() => {
    stateRef.current.activePreset = activePreset;
    if (activePreset !== null) {
      stateRef.current.manualOrbit = false;
      stateRef.current.transitionActive = true;
      triggerRenderRef.current?.();
    }
  }, [activePreset]);

  useEffect(() => {
    stateRef.current.scrollProgress = scrollProgress;
    if (!stateRef.current.manualOrbit && stateRef.current.activePreset === null) {
      stateRef.current.transitionActive = true;
    }
    triggerRenderRef.current?.();
  }, [scrollProgress]);

  useEffect(() => {
    stateRef.current.explodeAmount = explodeAmount;
    stateRef.current.transitionActive = true;
    triggerRenderRef.current?.();
  }, [explodeAmount]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    if (!isWebGlSupported()) {
      setWebglUnavailable(true);
      return;
    }

    const isSoftwareGl = detectSoftwareGl();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
        alpha: false,
      });
    } catch {
      setWebglUnavailable(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || 620;
    renderer.setSize(width, height);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 80);

    const initialFrame = evaluateScrollChoreography(stateRef.current.scrollProgress);
    const initialPos = sphericalToCartesian(
      initialFrame.azimuth,
      initialFrame.elevation,
      initialFrame.distance,
      initialFrame.targetY
    );
    camera.position.set(initialPos.x, initialPos.y, initialPos.z);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(0, initialFrame.targetY, 0);
    controls.enablePan = false;
    controls.minDistance = 3.4;
    controls.maxDistance = 10.5;
    controls.minPolarAngle = 0.18;
    controls.maxPolarAngle = Math.PI / 2 - 0.04;
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.update();

    const lighting = setupStudioLighting(scene, renderer, isSoftwareGl);
    const showroom = createShowroomEnvironment(scene, renderer);
    const car = createProceduralSupercar(stateRef.current.paintFinish || PAINT_FINISHES[0]);
    scene.add(car.root);

    // Optional external GLTF/GLB model override via VITE_GLTF_MODEL_URL
    let customModelGroup: THREE.Object3D | null = null;
    const customGltfUrl = import.meta.env.VITE_GLTF_MODEL_URL as string | undefined;
    if (customGltfUrl && customGltfUrl.trim().length > 0) {
      const loader = new GLTFLoader();
      loader.load(
        customGltfUrl.trim(),
        (gltf) => {
          car.root.visible = false;
          customModelGroup = gltf.scene;
          const box = new THREE.Box3().setFromObject(customModelGroup);
          const size = new THREE.Vector3();
          box.getSize(size);
          const maxDim = Math.max(size.x, size.y, size.z) || 1;
          const scale = 4.6 / maxDim;
          customModelGroup.scale.setScalar(scale);
          const scaledBox = new THREE.Box3().setFromObject(customModelGroup);
          const center = new THREE.Vector3();
          scaledBox.getCenter(center);
          customModelGroup.position.set(-center.x, -scaledBox.min.y, -center.z);
          scene.add(customModelGroup);
          requestRender();
        },
        undefined,
        () => {
          car.root.visible = true;
        }
      );
    }

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const handleContextLost = (event: Event) => {
      event.preventDefault();
      setWebglUnavailable(true);
    };
    const handleContextRestored = () => {
      setWebglUnavailable(false);
      requestRender();
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored);

    applyFinishRef.current = (finish: PaintFinish) => {
      car.bodyPaintMaterial.color.set(finish.hex);
      car.bodyPaintMaterial.metalness = finish.metalness;
      car.bodyPaintMaterial.roughness = finish.roughness;
      car.bodyPaintMaterial.clearcoat = finish.clearcoat;
      car.caliperMaterial.color.set(
        finish.id === 'rosso-efesto' ? '#f4f4f5' : '#e5a93c'
      );
    };

    applyLightsRef.current = (on: boolean) => {
      car.headlightMaterial.emissiveIntensity = on ? 3.4 : 0.15;
      car.taillightMaterial.emissiveIntensity = on ? 3.6 : 0.2;
    };

    let frameId = 0;
    let disposed = false;
    let renderBusy = false;
    let renderDirty = false;
    let lastTime = performance.now();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const status = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (status === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function stepKinematics(dt: number): boolean {
      const state = stateRef.current;
      const choreo = evaluateScrollChoreography(state.scrollProgress);
      let needsAnotherFrame = false;

      // Wing & explode kinematics
      const explode = state.explodeAmount;
      const targetWingY = 1.02 + choreo.wingLift + explode * 0.48;
      const targetWingPitch = -choreo.wingAngle - explode * 0.18;
      const targetEngineY = explode * 0.42;
      const targetSplitterZ = explode * 0.35;

      const dampFactor = isSoftwareGl ? 1 : 6.5;
      car.rearWingGroup.position.y = THREE.MathUtils.damp(
        car.rearWingGroup.position.y,
        targetWingY,
        dampFactor,
        dt
      );
      car.rearWingGroup.rotation.x = THREE.MathUtils.damp(
        car.rearWingGroup.rotation.x,
        targetWingPitch,
        dampFactor,
        dt
      );
      car.engineCoverGroup.position.y = THREE.MathUtils.damp(
        car.engineCoverGroup.position.y,
        targetEngineY,
        dampFactor,
        dt
      );
      car.frontSplitterGroup.position.z = THREE.MathUtils.damp(
        car.frontSplitterGroup.position.z,
        targetSplitterZ,
        dampFactor,
        dt
      );

      if (
        Math.abs(car.rearWingGroup.position.y - targetWingY) > 0.002 ||
        Math.abs(car.engineCoverGroup.position.y - targetEngineY) > 0.002
      ) {
        needsAnotherFrame = true;
      }

      // Scripted camera transition (either preset or scroll choreography)
      if (!state.manualOrbit && state.transitionActive) {
        let azimuth = choreo.azimuth;
        let elevation = choreo.elevation;
        let distance = choreo.distance;
        let targetY = choreo.targetY;

        if (state.activePreset) {
          const preset = CAMERA_PRESETS.find((p) => p.id === state.activePreset);
          if (preset) {
            azimuth = preset.azimuth;
            elevation = preset.elevation;
            distance = preset.distance;
            targetY = preset.targetY;
          }
        }

        const p = sphericalToCartesian(azimuth, elevation, distance, targetY);
        _desiredPos.set(p.x, p.y, p.z);
        _desiredTarget.set(0, targetY, 0);

        if (isSoftwareGl) {
          camera.position.copy(_desiredPos);
          controls.target.copy(_desiredTarget);
          state.transitionActive = false;
        } else {
          const k = 1 - Math.exp(-5.5 * dt);
          camera.position.lerp(_desiredPos, k);
          controls.target.lerp(_desiredTarget, k);
          if (camera.position.distanceTo(_desiredPos) > 0.015) {
            needsAnotherFrame = true;
          } else {
            camera.position.copy(_desiredPos);
            controls.target.copy(_desiredTarget);
            state.transitionActive = false;
          }
        }
      }

      lighting.keyLight.intensity = 2.1 * choreo.lightIntensity;
      return needsAnotherFrame;
    }

    function requestRender() {
      if (disposed) return;
      if (renderBusy) {
        renderDirty = true;
        return;
      }
      renderBusy = true;
      frameId = requestAnimationFrame(() => {
        if (disposed) return;
        renderDirty = false;
        const now = performance.now();
        const dt = Math.min((now - lastTime) / 1000, 0.05);
        lastTime = now;

        const keepAnimating = stepKinematics(dt);
        controls.update();
        renderer.render(scene, camera);

        const done = () => {
          renderBusy = false;
          if (!disposed && (renderDirty || keepAnimating)) {
            requestRender();
          }
        };
        if (isSoftwareGl) {
          afterDraw(done);
        } else {
          done();
        }
      });
    }

    triggerRenderRef.current = requestRender;

    const handleControlStart = () => {
      stateRef.current.manualOrbit = true;
      stateRef.current.transitionActive = false;
      callbacksRef.current.onUserOrbitStart?.();
    };

    const handleControlChange = () => {
      requestRender();
    };

    controls.addEventListener('start', handleControlStart);
    controls.addEventListener('change', handleControlChange);

    const handleResize = () => {
      if (!container || disposed) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || 620;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      requestRender();
    };

    window.addEventListener('resize', handleResize);
    requestRender();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('resize', handleResize);
      controls.removeEventListener('start', handleControlStart);
      controls.removeEventListener('change', handleControlChange);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);
      controls.dispose();
      car.dispose();
      lighting.dispose();
      showroom.dispose();
      if (customModelGroup) {
        scene.remove(customModelGroup);
      }
      renderer.dispose();
      if (renderer.domElement.parentElement === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (webglUnavailable) {
    return (
      <div
        data-testid="webgl-fallback"
        className="relative w-full h-full flex items-center justify-center bg-[#070708] overflow-hidden"
      >
        <img
          src={ASSETS.heroFlagship}
          alt="Valmora V12 Stradale studio presentation"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#070708] via-black/30 to-transparent" />
        <div className="absolute bottom-24 left-6 md:left-12 max-w-md">
          <p className="font-mono text-xs uppercase tracking-widest text-[#E5A93C] mb-2">
            Studio Visual Mode
          </p>
          <p className="text-sm text-zinc-300">
            Interactive WebGL acceleration is disabled on this device. Displaying high-resolution
            atelier render.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      data-testid="vehicle-webgl-canvas"
      className="w-full h-full cursor-grab active:cursor-grabbing select-none"
      aria-label="Interactive 3D Valmora V12 Stradale viewport"
    />
  );
}
