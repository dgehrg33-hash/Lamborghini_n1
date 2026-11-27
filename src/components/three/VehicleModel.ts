import * as THREE from 'three';
import { PaintFinish } from '../../types/automotive';

export interface ProceduralVehicleHandles {
  root: THREE.Group;
  bodyPaintMaterial: THREE.MeshPhysicalMaterial;
  caliperMaterial: THREE.MeshStandardMaterial;
  headlightMaterial: THREE.MeshStandardMaterial;
  taillightMaterial: THREE.MeshStandardMaterial;
  rearWingGroup: THREE.Group;
  engineCoverGroup: THREE.Group;
  frontSplitterGroup: THREE.Group;
  wheels: THREE.Group[];
  dispose: () => void;
}

function createCarbonTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#121316';
    ctx.fillRect(0, 0, 128, 128);
    for (let y = 0; y < 128; y += 8) {
      for (let x = 0; x < 128; x += 8) {
        const offset = (y / 8) % 2 === 0 ? 0 : 4;
        ctx.fillStyle = '#1c1e23';
        ctx.fillRect((x + offset) % 128, y, 4, 4);
        ctx.fillStyle = '#0c0d10';
        ctx.fillRect((x + offset + 4) % 128, y + 4, 4, 4);
      }
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(16, 16);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createWheelAssembly(
  side: 'left' | 'right',
  rimMat: THREE.Material,
  tireMat: THREE.Material,
  discMat: THREE.Material,
  caliperMat: THREE.Material,
  geometriesToDispose: THREE.BufferGeometry[]
): THREE.Group {
  const wheelGroup = new THREE.Group();

  const tirePoints = [
    new THREE.Vector2(0.245, -0.145),
    new THREE.Vector2(0.34, -0.145),
    new THREE.Vector2(0.36, -0.115),
    new THREE.Vector2(0.36, 0.115),
    new THREE.Vector2(0.34, 0.145),
    new THREE.Vector2(0.245, 0.145),
  ];
  const tireGeo = new THREE.LatheGeometry(tirePoints, 28);
  tireGeo.rotateZ(Math.PI / 2);
  geometriesToDispose.push(tireGeo);
  const tireMesh = new THREE.Mesh(tireGeo, tireMat);
  tireMesh.castShadow = true;
  tireMesh.receiveShadow = true;
  wheelGroup.add(tireMesh);

  const barrelGeo = new THREE.CylinderGeometry(0.248, 0.248, 0.24, 24, 1, true);
  barrelGeo.rotateZ(Math.PI / 2);
  geometriesToDispose.push(barrelGeo);
  wheelGroup.add(new THREE.Mesh(barrelGeo, rimMat));

  const discGeo = new THREE.CylinderGeometry(0.195, 0.195, 0.028, 24);
  discGeo.rotateZ(Math.PI / 2);
  geometriesToDispose.push(discGeo);
  wheelGroup.add(new THREE.Mesh(discGeo, discMat));

  const caliperGeo = new THREE.BoxGeometry(0.055, 0.14, 0.085);
  geometriesToDispose.push(caliperGeo);
  const caliperMesh = new THREE.Mesh(caliperGeo, caliperMat);
  const sign = side === 'left' ? 1 : -1;
  caliperMesh.position.set(sign * 0.015, 0.06, -0.13);
  wheelGroup.add(caliperMesh);

  const spokeGeo = new THREE.BoxGeometry(0.02, 0.23, 0.02);
  geometriesToDispose.push(spokeGeo);
  for (let i = 0; i < 5; i++) {
    const baseAngle = (i / 5) * Math.PI * 2;
    for (const splay of [-0.18, 0.18]) {
      const spoke = new THREE.Mesh(spokeGeo, rimMat);
      const r = 0.125;
      const angle = baseAngle + splay;
      spoke.position.set(sign * 0.115, Math.cos(angle) * r, Math.sin(angle) * r);
      spoke.rotation.x = angle;
      wheelGroup.add(spoke);
    }
  }

  const hubGeo = new THREE.CylinderGeometry(0.044, 0.052, 0.04, 12);
  hubGeo.rotateZ(Math.PI / 2);
  geometriesToDispose.push(hubGeo);
  const hubMesh = new THREE.Mesh(hubGeo, caliperMat);
  hubMesh.position.x = sign * 0.125;
  wheelGroup.add(hubMesh);

  return wheelGroup;
}

export function createProceduralSupercar(initialFinish: PaintFinish): ProceduralVehicleHandles {
  const root = new THREE.Group();
  root.name = 'ValmoraV12Stradale';

  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];
  const textures: THREE.Texture[] = [];

  const carbonTex = createCarbonTexture();
  textures.push(carbonTex);

  const bodyPaintMaterial = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(initialFinish.hex),
    metalness: initialFinish.metalness,
    roughness: initialFinish.roughness,
    clearcoat: initialFinish.clearcoat,
    clearcoatRoughness: 0.08,
    envMapIntensity: 1.45,
  });

  const carbonMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    map: carbonTex,
    roughness: 0.58,
    metalness: 0.22,
  });

  const darkCavityMat = new THREE.MeshStandardMaterial({
    color: 0x070709,
    roughness: 0.85,
    metalness: 0.1,
  });

  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0x080a0f,
    metalness: 0.15,
    roughness: 0.05,
    clearcoat: 1.0,
    clearcoatRoughness: 0.03,
    envMapIntensity: 1.65,
  });

  const rimMat = new THREE.MeshStandardMaterial({
    color: 0x202228,
    metalness: 0.92,
    roughness: 0.22,
  });

  const tireMat = new THREE.MeshStandardMaterial({
    color: 0x0f1013,
    metalness: 0.02,
    roughness: 0.9,
  });

  const discMat = new THREE.MeshStandardMaterial({
    color: 0x525660,
    metalness: 0.72,
    roughness: 0.35,
  });

  const caliperMaterial = new THREE.MeshStandardMaterial({
    color: 0xe5a93c,
    metalness: 0.65,
    roughness: 0.25,
  });

  const headlightMaterial = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    emissive: 0xfff5e0,
    emissiveIntensity: 3.4,
    roughness: 0.1,
  });

  const taillightMaterial = new THREE.MeshStandardMaterial({
    color: 0xff2b1a,
    emissive: 0xff2412,
    emissiveIntensity: 3.6,
    roughness: 0.15,
  });

  const engineGoldMat = new THREE.MeshStandardMaterial({
    color: 0xd49b35,
    metalness: 0.92,
    roughness: 0.22,
  });

  const exhaustTitaniumMat = new THREE.MeshStandardMaterial({
    color: 0x8b929e,
    metalness: 0.95,
    roughness: 0.2,
  });

  materials.push(
    bodyPaintMaterial,
    carbonMat,
    darkCavityMat,
    glassMat,
    rimMat,
    tireMat,
    discMat,
    caliperMaterial,
    headlightMaterial,
    taillightMaterial,
    engineGoldMat,
    exhaustTitaniumMat
  );

  // 1. Sleek Central Wedge Monocoque Body (Extrude along X, lower, sharper Italian wedge)
  const hullShape = new THREE.Shape();
  hullShape.moveTo(-2.36, 0.34); // Rear tail bottom
  hullShape.lineTo(-2.4, 0.82);  // Rear Kamm tail edge
  hullShape.lineTo(-1.35, 0.92); // Engine shoulder
  hullShape.lineTo(-0.38, 1.07); // Roof crest
  hullShape.lineTo(0.42, 0.84);  // Windshield base
  hullShape.lineTo(1.75, 0.54);  // Front hood crease
  hullShape.lineTo(2.38, 0.29);  // Razor front nose
  hullShape.lineTo(2.26, 0.16);  // Chin undertray
  hullShape.lineTo(1.4, 0.16);
  hullShape.lineTo(-1.95, 0.16);
  hullShape.lineTo(-2.36, 0.34);

  const hullGeo = new THREE.ExtrudeGeometry(hullShape, {
    depth: 1.92,
    bevelEnabled: true,
    bevelThickness: 0.08,
    bevelSize: 0.06,
    bevelSegments: 3,
  });
  hullGeo.center();
  hullGeo.rotateY(-Math.PI / 2);
  geometries.push(hullGeo);

  const mainHull = new THREE.Mesh(hullGeo, bodyPaintMaterial);
  mainHull.position.set(0, 0.61, 0);
  mainHull.castShadow = true;
  mainHull.receiveShadow = true;
  root.add(mainHull);

  // 2. Sculpted Tapered Side Buttresses & Aerodynamic Haunches (Extruded smoothly, no boxy edges)
  const haunchShape = new THREE.Shape();
  haunchShape.moveTo(-2.22, 0.24);
  haunchShape.lineTo(-2.28, 0.78);
  haunchShape.lineTo(-1.25, 0.90);
  haunchShape.lineTo(-0.45, 0.78);
  haunchShape.lineTo(-0.35, 0.22);
  haunchShape.lineTo(-2.22, 0.24);

  const haunchGeo = new THREE.ExtrudeGeometry(haunchShape, {
    depth: 0.16,
    bevelEnabled: true,
    bevelThickness: 0.04,
    bevelSize: 0.03,
    bevelSegments: 2,
  });
  haunchGeo.center();
  haunchGeo.rotateY(-Math.PI / 2);
  geometries.push(haunchGeo);

  for (const side of [-1, 1]) {
    const haunch = new THREE.Mesh(haunchGeo, bodyPaintMaterial);
    haunch.position.set(side * 0.96, 0.56, -1.32);
    haunch.rotation.y = side * -0.04;
    haunch.castShadow = true;
    root.add(haunch);
  }

  // 3. Recessed Y-Side Intake Cavities & Carbon Aero Blades
  const intakeRecessGeo = new THREE.BoxGeometry(0.14, 0.34, 0.85);
  const intakeBladeGeo = new THREE.BoxGeometry(0.06, 0.32, 0.78);
  geometries.push(intakeRecessGeo, intakeBladeGeo);
  for (const side of [-1, 1]) {
    const cavity = new THREE.Mesh(intakeRecessGeo, darkCavityMat);
    cavity.position.set(side * 0.96, 0.48, -0.45);
    root.add(cavity);

    const blade = new THREE.Mesh(intakeBladeGeo, carbonMat);
    blade.position.set(side * 1.02, 0.48, -0.48);
    blade.rotation.y = side * 0.1;
    root.add(blade);
  }

  // 4. Wheel-Well Dark Inner Liners (hides wheel cavity cleanly)
  const archLinerGeo = new THREE.CylinderGeometry(0.41, 0.41, 0.34, 24);
  archLinerGeo.rotateZ(Math.PI / 2);
  geometries.push(archLinerGeo);
  const archCoords = [
    { x: 0.88, y: 0.37, z: 1.44 },
    { x: -0.88, y: 0.37, z: 1.44 },
    { x: 0.9, y: 0.39, z: -1.38 },
    { x: -0.9, y: 0.39, z: -1.38 },
  ];
  for (const ac of archCoords) {
    const liner = new THREE.Mesh(archLinerGeo, darkCavityMat);
    liner.position.set(ac.x, ac.y, ac.z);
    root.add(liner);
  }

  // 5. Sleek Tinted Cockpit Windshield & Fastback Canopy
  const canopyShape = new THREE.Shape();
  canopyShape.moveTo(-1.02, 0.0);
  canopyShape.lineTo(-0.32, 0.21);
  canopyShape.lineTo(0.42, 0.19);
  canopyShape.lineTo(1.22, -0.04);
  canopyShape.lineTo(-1.02, 0.0);

  const canopyGeo = new THREE.ExtrudeGeometry(canopyShape, {
    depth: 1.28,
    bevelEnabled: true,
    bevelThickness: 0.035,
    bevelSize: 0.035,
    bevelSegments: 2,
  });
  canopyGeo.center();
  canopyGeo.rotateY(-Math.PI / 2);
  geometries.push(canopyGeo);

  const canopyMesh = new THREE.Mesh(canopyGeo, glassMat);
  canopyMesh.position.set(0, 0.94, 0.14);
  root.add(canopyMesh);

  // 6. Front Carbon Splitter & Side Aero Skirts (Explodable Group)
  const frontSplitterGroup = new THREE.Group();
  const splitterGeo = new THREE.BoxGeometry(2.08, 0.045, 0.58);
  geometries.push(splitterGeo);
  const splitterMesh = new THREE.Mesh(splitterGeo, carbonMat);
  splitterMesh.position.set(0, 0.13, 2.24);
  splitterMesh.castShadow = true;
  frontSplitterGroup.add(splitterMesh);

  const skirtGeo = new THREE.BoxGeometry(2.08, 0.05, 2.58);
  geometries.push(skirtGeo);
  const skirtMesh = new THREE.Mesh(skirtGeo, carbonMat);
  skirtMesh.position.set(0, 0.13, 0);
  skirtMesh.receiveShadow = true;
  frontSplitterGroup.add(skirtMesh);
  root.add(frontSplitterGroup);

  // 7. Rear Venturi Diffuser Fins
  const diffuserBaseGeo = new THREE.BoxGeometry(1.98, 0.2, 0.42);
  geometries.push(diffuserBaseGeo);
  const diffuserBase = new THREE.Mesh(diffuserBaseGeo, darkCavityMat);
  diffuserBase.position.set(0, 0.22, -2.28);
  diffuserBase.rotation.x = 0.2;
  root.add(diffuserBase);

  const finGeo = new THREE.BoxGeometry(0.028, 0.21, 0.42);
  geometries.push(finGeo);
  for (let i = -3; i <= 3; i++) {
    const fin = new THREE.Mesh(finGeo, carbonMat);
    fin.position.set(i * 0.25, 0.21, -2.32);
    fin.rotation.x = 0.15;
    root.add(fin);
  }

  // 8. Exposed V12 Engine Bay + Panoramic Louver Deck (Explodable Group)
  const engineCoverGroup = new THREE.Group();
  const plenumGeo = new THREE.BoxGeometry(0.22, 0.12, 0.78);
  geometries.push(plenumGeo);
  for (const side of [-0.18, 0.18]) {
    const bank = new THREE.Mesh(plenumGeo, engineGoldMat);
    bank.position.set(side, 0.86, -1.25);
    bank.rotation.z = side > 0 ? -0.25 : 0.25;
    root.add(bank);
  }

  const braceGeo = new THREE.BoxGeometry(0.032, 0.032, 0.9);
  geometries.push(braceGeo);
  for (const angle of [-0.42, 0.42]) {
    const brace = new THREE.Mesh(braceGeo, carbonMat);
    brace.position.set(0, 0.93, -1.25);
    brace.rotation.y = angle;
    engineCoverGroup.add(brace);
  }

  const louverGeo = new THREE.BoxGeometry(1.06, 0.02, 0.12);
  geometries.push(louverGeo);
  for (let i = 0; i < 4; i++) {
    const louver = new THREE.Mesh(louverGeo, glassMat);
    louver.position.set(0, 0.96 - i * 0.024, -0.95 - i * 0.22);
    louver.rotation.x = -0.18;
    engineCoverGroup.add(louver);
  }
  root.add(engineCoverGroup);

  // 9. Active Rear Carbon Aero Wing
  const rearWingGroup = new THREE.Group();
  rearWingGroup.position.set(0, 0.99, -2.18);

  const wingMainGeo = new THREE.BoxGeometry(1.98, 0.04, 0.34);
  geometries.push(wingMainGeo);
  const wingBlade = new THREE.Mesh(wingMainGeo, carbonMat);
  wingBlade.castShadow = true;
  rearWingGroup.add(wingBlade);

  const endplateGeo = new THREE.BoxGeometry(0.03, 0.19, 0.4);
  geometries.push(endplateGeo);
  for (const side of [-0.99, 0.99]) {
    const plate = new THREE.Mesh(endplateGeo, bodyPaintMaterial);
    plate.position.set(side, -0.02, 0);
    rearWingGroup.add(plate);
  }

  const pylonGeo = new THREE.BoxGeometry(0.032, 0.22, 0.14);
  geometries.push(pylonGeo);
  for (const side of [-0.42, 0.42]) {
    const pylon = new THREE.Mesh(pylonGeo, carbonMat);
    pylon.position.set(side, -0.11, 0.04);
    pylon.rotation.x = -0.25;
    rearWingGroup.add(pylon);
  }
  root.add(rearWingGroup);

  // 10. Flush Recessed Y-Shaped LED Headlights & Taillights
  const pocketGeo = new THREE.BoxGeometry(0.32, 0.09, 0.26);
  const ledMainGeo = new THREE.BoxGeometry(0.22, 0.02, 0.03);
  const ledBranchGeo = new THREE.BoxGeometry(0.13, 0.018, 0.025);
  geometries.push(pocketGeo, ledMainGeo, ledBranchGeo);

  for (const side of [-1, 1]) {
    const pocket = new THREE.Mesh(pocketGeo, darkCavityMat);
    pocket.position.set(side * 0.72, 0.42, 2.08);
    pocket.rotation.x = 0.32;
    pocket.rotation.y = side * -0.22;
    root.add(pocket);

    const frontStem = new THREE.Mesh(ledMainGeo, headlightMaterial);
    frontStem.position.set(side * 0.72, 0.44, 2.16);
    frontStem.rotation.y = side * -0.35;
    frontStem.rotation.x = 0.25;
    root.add(frontStem);

    const frontUpper = new THREE.Mesh(ledBranchGeo, headlightMaterial);
    frontUpper.position.set(side * 0.81, 0.46, 2.09);
    frontUpper.rotation.z = side * 0.48;
    frontUpper.rotation.y = side * -0.32;
    root.add(frontUpper);

    const rearStem = new THREE.Mesh(ledMainGeo, taillightMaterial);
    rearStem.position.set(side * 0.68, 0.68, -2.42);
    rearStem.rotation.y = side * 0.12;
    root.add(rearStem);

    const rearBranch = new THREE.Mesh(ledBranchGeo, taillightMaterial);
    rearBranch.position.set(side * 0.82, 0.71, -2.4);
    rearBranch.rotation.z = side * -0.45;
    root.add(rearBranch);
  }

  // 11. Quad Hexagonal Titanium Exhausts
  const exhaustGeo = new THREE.CylinderGeometry(0.068, 0.068, 0.18, 6);
  exhaustGeo.rotateX(Math.PI / 2);
  geometries.push(exhaustGeo);
  for (const xOffset of [-0.26, -0.1, 0.1, 0.26]) {
    const tip = new THREE.Mesh(exhaustGeo, exhaustTitaniumMat);
    tip.position.set(xOffset, 0.56, -2.44);
    root.add(tip);
  }

  // 12. 4 Grounded Wheel Assemblies flush inside sculpted fender track
  const wheels: THREE.Group[] = [];
  const wheelCoords: { x: number; z: number; side: 'left' | 'right' }[] = [
    { x: 0.99, z: 1.44, side: 'left' },
    { x: -0.99, z: 1.44, side: 'right' },
    { x: 1.03, z: -1.38, side: 'left' },
    { x: -1.03, z: -1.38, side: 'right' },
  ];

  for (const wc of wheelCoords) {
    const w = createWheelAssembly(
      wc.side,
      rimMat,
      tireMat,
      discMat,
      caliperMaterial,
      geometries
    );
    w.position.set(wc.x, 0.36, wc.z);
    if (wc.z < 0) {
      w.scale.set(1.06, 1.04, 1.04);
      w.position.y = 0.374;
    }
    root.add(w);
    wheels.push(w);
  }

  const dispose = () => {
    geometries.forEach((g) => g.dispose());
    materials.forEach((m) => m.dispose());
    textures.forEach((t) => t.dispose());
  };

  return {
    root,
    bodyPaintMaterial,
    caliperMaterial,
    headlightMaterial,
    taillightMaterial,
    rearWingGroup,
    engineCoverGroup,
    frontSplitterGroup,
    wheels,
    dispose,
  };
}
