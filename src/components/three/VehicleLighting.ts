import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RectAreaLightUniformsLib } from 'three/addons/lights/RectAreaLightUniformsLib.js';

export interface StudioLightingRig {
  keyLight: THREE.DirectionalLight;
  rimLight: THREE.DirectionalLight;
  hemiLight: THREE.HemisphereLight;
  softbox?: THREE.RectAreaLight;
  dispose: () => void;
}

export function setupStudioLighting(
  scene: THREE.Scene,
  renderer: THREE.WebGLRenderer,
  isSoftwareGl: boolean
): StudioLightingRig {
  // Mandatory procedural studio environment map for metallic & clearcoat reflections
  const pmremGenerator = new THREE.PMREMGenerator(renderer);
  const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
  scene.environment = envTarget.texture;
  pmremGenerator.dispose();

  // Warm key directional light with tight shadow bounds on GPU
  const keyLight = new THREE.DirectionalLight(0xfff1dc, 2.3);
  keyLight.position.set(5.5, 7.5, 5.2);
  if (!isSoftwareGl) {
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 22;
    keyLight.shadow.camera.left = -4.5;
    keyLight.shadow.camera.right = 4.5;
    keyLight.shadow.camera.top = 4.5;
    keyLight.shadow.camera.bottom = -4.5;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
  }
  scene.add(keyLight);

  // Cool sky/ground hemisphere fill for crisp color-temperature separation
  const hemiLight = new THREE.HemisphereLight(0xaec8ff, 0x18181c, 0.72);
  scene.add(hemiLight);

  // Sharp rim light to sculpt rear shoulders & carbon roof crease
  const rimLight = new THREE.DirectionalLight(0xffcc88, 1.45);
  rimLight.position.set(-5.0, 3.8, -6.0);
  scene.add(rimLight);

  let softbox: THREE.RectAreaLight | undefined;
  if (!isSoftwareGl) {
    RectAreaLightUniformsLib.init();
    softbox = new THREE.RectAreaLight(0xfff7eb, 5.5, 6.2, 1.8);
    softbox.position.set(0, 4.4, 0.4);
    softbox.lookAt(0, 0.4, 0);
    scene.add(softbox);
  }

  return {
    keyLight,
    rimLight,
    hemiLight,
    softbox,
    dispose: () => {
      envTarget.dispose();
      keyLight.dispose();
      rimLight.dispose();
      hemiLight.dispose();
      softbox?.dispose();
    },
  };
}
