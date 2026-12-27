import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { ChevronDown, ChevronUp, Compass, Eye, Sparkles } from 'lucide-react';
import type { TranslationContent } from '../data/translations';
import { groundHeightAt } from '../utils/parkLogic';

interface Udawalawe3DSceneProps {
  t: TranslationContent['world3d'];
}

type PresetId = 'overview' | 'herd' | 'reservoir' | 'ridge';

interface CameraPreset {
  id: PresetId;
  position: [number, number, number];
  target: [number, number, number];
  hotspotKey: keyof TranslationContent['world3d']['hotspots'];
  hotspotDescKey: keyof TranslationContent['world3d']['hotspots'];
}

const CAMERA_PRESETS: CameraPreset[] = [
  {
    id: 'overview',
    position: [24, 15, 32],
    target: [0, 1.5, -2],
    hotspotKey: 'grasslandTitle',
    hotspotDescKey: 'grasslandDesc',
  },
  {
    id: 'herd',
    position: [13, 6.2, 17],
    target: [4.5, 1.8, 5.5],
    hotspotKey: 'herdTitle',
    hotspotDescKey: 'herdDesc',
  },
  {
    id: 'reservoir',
    position: [-4, 8.5, 14],
    target: [-14, 0.2, -6],
    hotspotKey: 'reservoirTitle',
    hotspotDescKey: 'reservoirDesc',
  },
  {
    id: 'ridge',
    position: [-14, 14, 24],
    target: [12, 2.5, -14],
    hotspotKey: 'woodlandTitle',
    hotspotDescKey: 'woodlandDesc',
  },
];

// Reusable scratch vectors outside render loop (zero GC)
const _camGoal = new THREE.Vector3();
const _targetGoal = new THREE.Vector3();
const _pointer = new THREE.Vector2();

function createTerrainTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createLinearGradient(0, 0, 512, 512);
  grad.addColorStop(0, '#3D4D2B');
  grad.addColorStop(0.5, '#596335');
  grad.addColorStop(1, '#756D3B');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

  // Subtle organic savannah grass flecks
  for (let i = 0; i < 4200; i++) {
    const x = (Math.sin(i * 12.9898) * 43758.5453 % 1 + 1) % 1 * 512;
    const y = (Math.sin(i * 78.233) * 19341.123 % 1 + 1) % 1 * 512;
    const shade = i % 3 === 0 ? 'rgba(217,181,107,0.14)' : i % 2 === 0 ? 'rgba(22,75,53,0.18)' : 'rgba(130,150,106,0.16)';
    ctx.fillStyle = shade;
    ctx.fillRect(x, y, 2, 4);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(8, 8);
  return tex;
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(64, 64, 8, 64, 64, 60);
  grad.addColorStop(0, 'rgba(7, 16, 12, 0.65)');
  grad.addColorStop(0.55, 'rgba(7, 16, 12, 0.28)');
  grad.addColorStop(1, 'rgba(7, 16, 12, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(canvas);
}

/**
 * Composite 10-part procedural Sri Lankan Elephant THREE.Group pivoted at bottom-center (y = 0).
 */
function buildElephantGroup(
  scale: number,
  hasTusks: boolean,
  hideMat: THREE.MeshStandardMaterial,
  ivoryMat: THREE.MeshStandardMaterial,
  shadowTex: THREE.CanvasTexture
): { group: THREE.Group; earLeft: THREE.Mesh; earRight: THREE.Mesh; trunk: THREE.Mesh } {
  const group = new THREE.Group();

  // Soft grounded contact shadow
  const shadowDisc = new THREE.Mesh(
    new THREE.CircleGeometry(1.75, 24),
    new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.55,
    })
  );
  shadowDisc.rotation.x = -Math.PI / 2;
  shadowDisc.position.y = 0.02;
  group.add(shadowDisc);

  // 1. Primary torso
  const torso = new THREE.Mesh(new THREE.SphereGeometry(1.05, 20, 16), hideMat);
  torso.scale.set(0.95, 0.92, 1.48);
  torso.position.set(0, 1.68, 0);
  torso.castShadow = true;
  torso.receiveShadow = true;
  group.add(torso);

  // 2. Shoulder ridge
  const shoulder = new THREE.Mesh(new THREE.SphereGeometry(0.82, 16, 14), hideMat);
  shoulder.scale.set(0.92, 1.0, 0.92);
  shoulder.position.set(0, 1.88, 0.72);
  shoulder.castShadow = true;
  group.add(shoulder);

  // 3. Head dome (distinct twin-boss Sri Lankan silhouette)
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.62, 18, 14), hideMat);
  head.scale.set(0.92, 1.05, 0.98);
  head.position.set(0, 2.15, 1.42);
  head.castShadow = true;
  group.add(head);

  // 4 & 5. Beveled ears
  const earShape = new THREE.Shape();
  earShape.moveTo(0, 0.45);
  earShape.quadraticCurveTo(0.68, 0.55, 0.62, -0.1);
  earShape.quadraticCurveTo(0.5, -0.58, 0.05, -0.45);
  earShape.closePath();
  const earGeo = new THREE.ExtrudeGeometry(earShape, {
    depth: 0.06,
    bevelEnabled: true,
    bevelThickness: 0.03,
    bevelSize: 0.03,
    bevelSegments: 2,
  });

  const earMat = new THREE.MeshStandardMaterial({
    color: 0x3b3835,
    roughness: 0.88,
    metalness: 0.02,
  });

  const earLeft = new THREE.Mesh(earGeo, earMat);
  earLeft.position.set(0.46, 2.12, 1.25);
  earLeft.rotation.y = -0.35;
  earLeft.castShadow = true;
  group.add(earLeft);

  const earRight = new THREE.Mesh(earGeo, earMat);
  earRight.scale.x = -1;
  earRight.position.set(-0.46, 2.12, 1.25);
  earRight.rotation.y = 0.35;
  earRight.castShadow = true;
  group.add(earRight);

  // 6. Articulated curved trunk (TubeGeometry)
  const trunkCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 2.0, 1.88),
    new THREE.Vector3(0, 1.48, 2.15),
    new THREE.Vector3(0, 0.88, 2.05),
    new THREE.Vector3(0, 0.45, 2.24),
  ]);
  const trunk = new THREE.Mesh(new THREE.TubeGeometry(trunkCurve, 18, 0.14, 10, false), hideMat);
  trunk.castShadow = true;
  group.add(trunk);

  // 7–10. Four grounded columnar legs
  const legGeo = new THREE.CylinderGeometry(0.26, 0.23, 1.38, 12);
  const legPositions: Array<[number, number, number]> = [
    [0.52, 0.69, 0.82],
    [-0.52, 0.69, 0.82],
    [0.5, 0.69, -0.78],
    [-0.5, 0.69, -0.78],
  ];
  for (const [lx, ly, lz] of legPositions) {
    const leg = new THREE.Mesh(legGeo, hideMat);
    leg.position.set(lx, ly, lz);
    leg.castShadow = true;
    leg.receiveShadow = true;
    group.add(leg);
  }

  // Tail
  const tailCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 1.75, -1.42),
    new THREE.Vector3(0.05, 1.25, -1.62),
    new THREE.Vector3(0.02, 0.82, -1.58),
  ]);
  const tail = new THREE.Mesh(new THREE.TubeGeometry(tailCurve, 8, 0.04, 6, false), hideMat);
  group.add(tail);

  // Optional ivory tusks (varied glossy roughness vs matte hide)
  if (hasTusks) {
    const tuskCurveL = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.24, 1.84, 1.78),
      new THREE.Vector3(0.32, 1.62, 2.22),
      new THREE.Vector3(0.26, 1.72, 2.58),
    ]);
    const tuskCurveR = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.24, 1.84, 1.78),
      new THREE.Vector3(-0.32, 1.62, 2.22),
      new THREE.Vector3(-0.26, 1.72, 2.58),
    ]);
    group.add(new THREE.Mesh(new THREE.TubeGeometry(tuskCurveL, 12, 0.065, 8, false), ivoryMat));
    group.add(new THREE.Mesh(new THREE.TubeGeometry(tuskCurveR, 12, 0.065, 8, false), ivoryMat));
  }

  group.scale.setScalar(scale);
  return { group, earLeft, earRight, trunk };
}

/**
 * Composite multi-part dry-zone Acacia umbrella tree pivoted at bottom-center (y = 0).
 */
function buildAcaciaTree(
  scale: number,
  trunkMat: THREE.MeshStandardMaterial,
  canopyMat: THREE.MeshStandardMaterial
): THREE.Group {
  const tree = new THREE.Group();

  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.34, 3.2, 8), trunkMat);
  trunk.position.y = 1.6;
  trunk.rotation.z = 0.05;
  trunk.castShadow = true;
  tree.add(trunk);

  const limb1 = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.14, 2.1, 7), trunkMat);
  limb1.position.set(0.55, 3.2, 0.25);
  limb1.rotation.z = -0.58;
  limb1.rotation.x = 0.22;
  tree.add(limb1);

  const limb2 = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.13, 1.9, 7), trunkMat);
  limb2.position.set(-0.5, 3.1, -0.2);
  limb2.rotation.z = 0.55;
  limb2.rotation.x = -0.2;
  tree.add(limb2);

  // Broad umbrella canopy tiers
  const crownMain = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 1.6, 0.85, 14), canopyMat);
  crownMain.position.set(0.1, 4.15, 0);
  crownMain.castShadow = true;
  tree.add(crownMain);

  const crownUpper = new THREE.Mesh(new THREE.CylinderGeometry(1.75, 2.2, 0.65, 12), canopyMat);
  crownUpper.position.set(-0.4, 4.55, 0.3);
  crownUpper.castShadow = true;
  tree.add(crownUpper);

  tree.scale.setScalar(scale);
  return tree;
}

export const Udawalawe3DScene: React.FC<Udawalawe3DSceneProps> = ({ t }) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [activePreset, setActivePreset] = useState<PresetId>('overview');
  const [controlsCollapsed, setControlsCollapsed] = useState(false);
  const [contextLost, setContextLost] = useState(false);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  const cameraGoalRef = useRef<{
    active: boolean;
    pos: THREE.Vector3;
    target: THREE.Vector3;
  }>({
    active: false,
    pos: new THREE.Vector3(...CAMERA_PRESETS[0].position),
    target: new THREE.Vector3(...CAMERA_PRESETS[0].target),
  });

  const selectPreset = (presetId: PresetId) => {
    setActivePreset(presetId);
    const found = CAMERA_PRESETS.find((p) => p.id === presetId);
    if (found) {
      cameraGoalRef.current.pos.set(...found.position);
      cameraGoalRef.current.target.set(...found.target);
      cameraGoalRef.current.active = true;
    }
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Detect software WebGL via renderer string
    const isSoftwareGl = (() => {
      try {
        const probe = document.createElement('canvas').getContext('webgl2');
        if (!probe) return true;
        const ext = probe.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : probe.RENDERER;
        const gpu = String(probe.getParameter(param));
        probe.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglUnavailable(true);
      return;
    }

    const width = container.clientWidth || 1200;
    const height = container.clientHeight || 620;

    renderer.setSize(width, height);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setContextLost(true);
    };
    const onContextRestored = () => {
      setContextLost(false);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    const scene = new THREE.Scene();
    const horizonColor = new THREE.Color(0x1f281f);
    scene.background = horizonColor;
    scene.fog = new THREE.FogExp2(0x1f281f, 0.0125);

    // Studio environment reflection on all devices
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTex = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.5, 220);
    camera.position.set(...CAMERA_PRESETS[0].position);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(...CAMERA_PRESETS[0].target);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.maxPolarAngle = Math.PI / 2 - 0.06;
    controls.minPolarAngle = 0.22;
    controls.minDistance = 8;
    controls.maxDistance = 58;
    controls.addEventListener('start', () => {
      cameraGoalRef.current.active = false;
    });

    // Warm sunset key + cool sky/ground hemisphere + subtle rim fill
    const hemiLight = new THREE.HemisphereLight(0x88a8c4, 0x2f291c, 0.85);
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight(0xffcb80, 2.4);
    sunLight.position.set(-28, 22, -24);
    sunLight.castShadow = !isSoftwareGl;
    sunLight.shadow.mapSize.set(1024, 1024);
    sunLight.shadow.camera.near = 2;
    sunLight.shadow.camera.far = 90;
    const d = 32;
    sunLight.shadow.camera.left = -d;
    sunLight.shadow.camera.right = d;
    sunLight.shadow.camera.top = d;
    sunLight.shadow.camera.bottom = -d;
    sunLight.shadow.bias = -0.0005;
    sunLight.shadow.normalBias = 0.02;
    scene.add(sunLight);

    const rimLight = new THREE.DirectionalLight(0x6fa88d, 0.65);
    rimLight.position.set(24, 12, 22);
    scene.add(rimLight);

    // Subtle sunset sun disc on distant horizon
    const sunDisc = new THREE.Mesh(
      new THREE.CircleGeometry(4.8, 32),
      new THREE.MeshBasicMaterial({ color: 0xf4c97a, fog: false })
    );
    sunDisc.position.set(-55, 11.5, -65);
    sunDisc.lookAt(0, 0, 0);
    scene.add(sunDisc);

    // Sculpted terrain
    const terrainGeo = new THREE.PlaneGeometry(130, 130, 88, 88);
    terrainGeo.rotateX(-Math.PI / 2);
    const posAttr = terrainGeo.attributes.position;
    for (let i = 0; i < posAttr.count; i++) {
      const vx = posAttr.getX(i);
      const vz = posAttr.getZ(i);
      posAttr.setY(i, groundHeightAt(vx, vz));
    }
    terrainGeo.computeVertexNormals();

    const terrainTex = createTerrainTexture();
    terrainTex.anisotropy = renderer.capabilities.getMaxAnisotropy();
    const terrainMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: terrainTex,
      roughness: 0.92,
      metalness: 0.02,
    });
    const terrainMesh = new THREE.Mesh(terrainGeo, terrainMat);
    terrainMesh.receiveShadow = true;
    scene.add(terrainMesh);

    // Udawalawe Reservoir water surface with onBeforeCompile ripples
    const waterUniforms = { uTime: { value: 0 } };
    const waterMat = new THREE.MeshStandardMaterial({
      color: 0x1a3f3a,
      roughness: 0.16,
      metalness: 0.62,
      transparent: true,
      opacity: 0.9,
    });
    waterMat.onBeforeCompile = (shader) => {
      shader.uniforms.uTime = waterUniforms.uTime;
      shader.vertexShader = shader.vertexShader
        .replace(
          '#include <common>',
          `#include <common>\nuniform float uTime;`
        )
        .replace(
          '#include <begin_vertex>',
          `#include <begin_vertex>
           transformed.y += sin(transformed.x * 0.6 + uTime * 1.4) * 0.035 + cos(transformed.z * 0.7 + uTime * 1.1) * 0.03;`
        );
    };
    const waterGeo = new THREE.PlaneGeometry(46, 46, 32, 32);
    waterGeo.rotateX(-Math.PI / 2);
    const waterMesh = new THREE.Mesh(waterGeo, waterMat);
    waterMesh.position.set(-14, 0.06, -6);
    waterMesh.receiveShadow = true;
    scene.add(waterMesh);

    // Submerged deadwood snags in reservoir
    const snagMat = new THREE.MeshStandardMaterial({ color: 0x6f675b, roughness: 0.94, metalness: 0.02 });
    const snagCoords: Array<[number, number, number]> = [
      [-10, -4, 2.8],
      [-17, -9, 3.4],
      [-12, -12, 2.2],
      [-19, -2, 2.6],
    ];
    for (const [sx, sz, sh] of snagCoords) {
      const snag = new THREE.Group();
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.18, sh, 7), snagMat);
      trunk.position.y = sh * 0.5 - 0.5;
      trunk.rotation.z = (sx % 2 === 0 ? 1 : -1) * 0.12;
      snag.add(trunk);
      const branch = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.08, 1.1, 6), snagMat);
      branch.position.set(0.28, sh * 0.65 - 0.3, 0);
      branch.rotation.z = -0.65;
      snag.add(branch);
      snag.position.set(sx, 0, sz);
      scene.add(snag);
    }

    // Elephant herd (Matriarch + Bull with tusks + Calf), grounded on groundHeightAt
    const hideMat = new THREE.MeshStandardMaterial({ color: 0x4a4540, roughness: 0.88, metalness: 0.04 });
    const ivoryMat = new THREE.MeshStandardMaterial({ color: 0xf0e4c8, roughness: 0.28, metalness: 0.05 });
    const shadowTex = createContactShadowTexture();

    const herdConfigs: Array<{ x: number; z: number; rotY: number; scale: number; tusks: boolean }> = [
      { x: 4.5, z: 5.5, rotY: -0.65, scale: 1.08, tusks: true },
      { x: 8.4, z: 3.2, rotY: -0.82, scale: 0.94, tusks: false },
      { x: 6.2, z: 8.0, rotY: -0.58, scale: 0.58, tusks: false },
    ];
    const animatedElephants: Array<{ earLeft: THREE.Mesh; earRight: THREE.Mesh; trunk: THREE.Mesh; phase: number }> = [];
    for (let i = 0; i < herdConfigs.length; i++) {
      const cfg = herdConfigs[i];
      const el = buildElephantGroup(cfg.scale, cfg.tusks, hideMat, ivoryMat, shadowTex);
      el.group.position.set(cfg.x, groundHeightAt(cfg.x, cfg.z), cfg.z);
      el.group.rotation.y = cfg.rotY;
      scene.add(el.group);
      animatedElephants.push({ earLeft: el.earLeft, earRight: el.earRight, trunk: el.trunk, phase: i * 1.9 });
    }

    // Acacia trees around savannah perimeter
    const treeTrunkMat = new THREE.MeshStandardMaterial({ color: 0x4b3b2c, roughness: 0.92, metalness: 0.02 });
    const treeCanopyMat = new THREE.MeshStandardMaterial({ color: 0x2e4d30, roughness: 0.68, metalness: 0.03 });
    const treeCoords: Array<[number, number, number]> = [
      [15, -6, 1.15],
      [-2, 16, 0.95],
      [18, 12, 1.05],
      [11, -18, 1.2],
      [-22, 14, 1.0],
      [24, -12, 1.25],
      [-8, -24, 1.1],
    ];
    for (const [tx, tz, ts] of treeCoords) {
      const tree = buildAcaciaTree(ts, treeTrunkMat, treeCanopyMat);
      tree.position.set(tx, groundHeightAt(tx, tz) - 0.1, tz);
      scene.add(tree);
    }

    // Instanced low savannah boulders & scrub shrubs (>20 instances, organic non-cone shapes)
    const tuftGeo = new THREE.DodecahedronGeometry(0.45, 1);
    tuftGeo.scale(1.25, 0.52, 1.1);
    tuftGeo.translate(0, 0.16, 0);
    const tuftMat = new THREE.MeshStandardMaterial({
      color: 0x5c6438,
      roughness: 0.94,
      metalness: 0.02,
    });
    const tuftCount = 110;
    const grassInstances = new THREE.InstancedMesh(tuftGeo, tuftMat, tuftCount);
    const dummy = new THREE.Object3D();
    const tint = new THREE.Color();
    let placed = 0;
    for (let i = 0; i < 240 && placed < tuftCount; i++) {
      const gx = Math.sin(i * 41.3) * 0.5 * 52;
      const gz = Math.cos(i * 27.7) * 0.5 * 52;
      const gy = groundHeightAt(gx, gz);
      if (gy < 0.32) continue; // skip underwater basin
      dummy.position.set(gx, gy - 0.06, gz);
      dummy.rotation.set((i % 5) * 0.05, i * 1.1, 0);
      const sc = 0.65 + ((i * 17) % 10) * 0.08;
      dummy.scale.set(sc, sc * 0.85, sc);
      dummy.updateMatrix();
      grassInstances.setMatrixAt(placed, dummy.matrix);
      if (i % 4 === 0) {
        tint.setHex(0x6e695c); // weathered granite outcrop
      } else {
        tint.setHSL(0.16 + (i % 5) * 0.015, 0.34, 0.24 + (i % 3) * 0.05); // warm olive scrub
      }
      grassInstances.setColorAt(placed, tint);
      placed++;
    }
    grassInstances.count = placed;
    grassInstances.instanceMatrix.needsUpdate = true;
    if (grassInstances.instanceColor) grassInstances.instanceColor.needsUpdate = true;
    grassInstances.computeBoundingSphere();
    scene.add(grassInstances);

    // Interactive hotspot markers (Layer 1 for clean raycasting)
    const beaconGeo = new THREE.OctahedronGeometry(0.42, 0);
    const beaconMat = new THREE.MeshStandardMaterial({
      color: 0xd9b56b,
      emissive: 0x8a6522,
      emissiveIntensity: 0.7,
      roughness: 0.25,
      metalness: 0.85,
    });
    const hotspotDefs: Array<{ id: PresetId; x: number; z: number; yOffset: number }> = [
      { id: 'herd', x: 5.8, z: 5.8, yOffset: 4.2 },
      { id: 'reservoir', x: -13.5, z: -5.5, yOffset: 2.3 },
      { id: 'overview', x: 0, z: 0, yOffset: 3.4 },
      { id: 'ridge', x: 15, z: -6, yOffset: 5.8 },
    ];
    const beaconMeshes: THREE.Mesh[] = [];
    for (const h of hotspotDefs) {
      const m = new THREE.Mesh(beaconGeo, beaconMat);
      m.position.set(h.x, Math.max(0.2, groundHeightAt(h.x, h.z)) + h.yOffset, h.z);
      m.userData.presetId = h.id;
      m.layers.set(0);
      scene.add(m);
      beaconMeshes.push(m);
    }

    // Golden sunset dust motes
    const moteCount = 90;
    const motePositions = new Float32Array(moteCount * 3);
    for (let i = 0; i < moteCount; i++) {
      motePositions[i * 3] = (Math.sin(i * 19.3) * 0.5) * 44;
      motePositions[i * 3 + 1] = 1.5 + ((i * 7) % 10) * 0.75;
      motePositions[i * 3 + 2] = (Math.cos(i * 13.7) * 0.5) * 44;
    }
    const moteGeo = new THREE.BufferGeometry();
    moteGeo.setAttribute('position', new THREE.BufferAttribute(motePositions, 3));
    const moteMat = new THREE.PointsMaterial({
      color: 0xd9b56b,
      size: 0.16,
      transparent: true,
      opacity: 0.55,
    });
    const motes = new THREE.Points(moteGeo, moteMat);
    scene.add(motes);

    // Raycast click on 3D hotspot beacons
    const raycaster = new THREE.Raycaster();
    let pointerDownPos = { x: 0, y: 0 };
    const onPointerDown = (ev: PointerEvent) => {
      pointerDownPos = { x: ev.clientX, y: ev.clientY };
    };
    const onPointerUp = (ev: PointerEvent) => {
      if (Math.hypot(ev.clientX - pointerDownPos.x, ev.clientY - pointerDownPos.y) > 6) return;
      const rect = renderer.domElement.getBoundingClientRect();
      _pointer.x = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
      _pointer.y = -((ev.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(_pointer, camera);
      const hits = raycaster.intersectObjects(beaconMeshes, false);
      if (hits.length > 0) {
        const pid = hits[0].object.userData.presetId as PresetId | undefined;
        if (pid) selectPreset(pid);
      }
    };
    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointerup', onPointerUp);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || 560;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    const startMs = performance.now();
    let lastMs = startMs;
    let frameId = 0;
    let disposed = false;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function tick() {
      if (disposed) return;
      const nowMs = performance.now();
      const dt = Math.min((nowMs - lastMs) / 1000, 0.1);
      lastMs = nowMs;
      const elapsed = (nowMs - startMs) / 1000;

      waterUniforms.uTime.value = elapsed;

      for (const el of animatedElephants) {
        const sway = Math.sin(elapsed * 1.3 + el.phase) * 0.08;
        el.earLeft.rotation.y = -0.35 + sway;
        el.earRight.rotation.y = 0.35 - sway;
        el.trunk.rotation.x = Math.sin(elapsed * 0.9 + el.phase) * 0.04;
      }

      for (let i = 0; i < beaconMeshes.length; i++) {
        beaconMeshes[i].rotation.y = elapsed * 0.8 + i;
      }
      motes.rotation.y = elapsed * 0.025;

      if (cameraGoalRef.current.active) {
        _camGoal.copy(cameraGoalRef.current.pos);
        _targetGoal.copy(cameraGoalRef.current.target);
        camera.position.x = THREE.MathUtils.damp(camera.position.x, _camGoal.x, 4.2, dt);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, _camGoal.y, 4.2, dt);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, _camGoal.z, 4.2, dt);
        controls.target.x = THREE.MathUtils.damp(controls.target.x, _targetGoal.x, 4.5, dt);
        controls.target.y = THREE.MathUtils.damp(controls.target.y, _targetGoal.y, 4.5, dt);
        controls.target.z = THREE.MathUtils.damp(controls.target.z, _targetGoal.z, 4.5, dt);

        if (
          camera.position.distanceTo(_camGoal) < 0.08 &&
          controls.target.distanceTo(_targetGoal) < 0.08
        ) {
          cameraGoalRef.current.active = false;
        }
      }

      controls.update();
      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('resize', onResize);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);
      controls.dispose();
      terrainGeo.dispose();
      terrainTex.dispose();
      terrainMat.dispose();
      waterGeo.dispose();
      waterMat.dispose();
      hideMat.dispose();
      ivoryMat.dispose();
      shadowTex.dispose();
      tuftGeo.dispose();
      tuftMat.dispose();
      beaconGeo.dispose();
      beaconMat.dispose();
      moteGeo.dispose();
      moteMat.dispose();
      envTex.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const currentPresetMeta = CAMERA_PRESETS.find((p) => p.id === activePreset) ?? CAMERA_PRESETS[0];

  return (
    <section
      id="sanctuary-3d"
      aria-labelledby="sanctuary-3d-heading"
      className="relative py-20 lg:py-28 bg-[#07100C] border-y border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.22em] uppercase text-[#D9B56B] mb-3">
              {t.eyebrow}
            </p>
            <h2
              id="sanctuary-3d-heading"
              className="font-editorial text-3xl sm:text-5xl font-semibold text-[#F5F5EF] leading-tight"
            >
              {t.title}
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#F5F5EF]/75 max-w-md leading-relaxed">
            {t.subtitle}
          </p>
        </div>
      </div>

      {/* Dedicated unobstructed 3D Viewport */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative w-full h-[500px] sm:h-[600px] lg:h-[660px] rounded-2xl overflow-hidden border border-white/15 bg-[#071B13] shadow-2xl">
          {/* Isolated WebGL mount container */}
          <div
            ref={mountRef}
            data-testid="udawalawe-3d-canvas"
            className="w-full h-full"
          />

          {/* Fallback if WebGL unavailable or context lost */}
          {(webglUnavailable || contextLost) && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#071B13]/95 text-center p-8">
              <Compass className="w-10 h-10 text-[#D9B56B] mb-4" aria-hidden="true" />
              <p className="font-editorial text-2xl text-[#F5F5EF] mb-2">
                {t.hotspots[currentPresetMeta.hotspotKey]}
              </p>
              <p className="text-sm text-[#F5F5EF]/75 max-w-md">
                {t.hotspots[currentPresetMeta.hotspotDescKey]}
              </p>
            </div>
          )}

          {/* Subtle top-left active zone label (no backdrop-blur over WebGL) */}
          <div className="pointer-events-none absolute top-4 left-4 right-4 sm:right-auto sm:max-w-sm webgl-hud-surface rounded-xl px-4 py-3">
            <div className="flex items-center gap-2 text-xs text-[#D9B56B] mb-1">
              <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span className="font-medium tracking-wide">
                {t.hotspots[currentPresetMeta.hotspotKey]}
              </span>
            </div>
            <p className="text-xs text-[#F5F5EF]/80 leading-relaxed">
              {t.hotspots[currentPresetMeta.hotspotDescKey]}
            </p>
          </div>

          {/* Collapsible Bottom Control Dock (Zero center viewport occlusion, no backdrop-blur) */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-[94%] max-w-3xl flex flex-col items-center pointer-events-none">
            <button
              type="button"
              onClick={() => setControlsCollapsed((prev) => !prev)}
              className="pointer-events-auto mb-2 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium text-[#F5F5EF] webgl-hud-surface hover:border-[#D9B56B]/60 transition-colors cursor-pointer whitespace-nowrap"
            >
              {controlsCollapsed ? (
                <>
                  <ChevronUp className="w-3.5 h-3.5 text-[#D9B56B]" aria-hidden="true" />
                  <span>{t.showControls}</span>
                </>
              ) : (
                <>
                  <ChevronDown className="w-3.5 h-3.5 text-[#D9B56B]" aria-hidden="true" />
                  <span>{t.hideControls}</span>
                </>
              )}
            </button>

            {!controlsCollapsed && (
              <div className="pointer-events-auto w-full webgl-hud-surface rounded-2xl px-4 py-3 shadow-xl">
                <div className="flex flex-wrap items-center justify-center gap-2">
                  {CAMERA_PRESETS.map((preset) => {
                    const isActive = activePreset === preset.id;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => selectPreset(preset.id)}
                        className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                          isActive
                            ? 'bg-[#D9B56B] text-[#07100C]'
                            : 'bg-[#164B35]/50 text-[#F5F5EF]/85 hover:bg-[#164B35] hover:text-[#F5F5EF]'
                        }`}
                      >
                        <Eye className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{t.presets[preset.id]}</span>
                      </button>
                    );
                  })}
                </div>
                <p className="mt-2.5 text-center text-[11px] text-[#82966A]">
                  {t.dragHint}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
