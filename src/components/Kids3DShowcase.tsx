import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Hand, Music, Sparkles, Move3d, ArrowUpCircle } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

type KidAction = 'wave' | 'jump' | 'dance';

interface KidRig {
  root: THREE.Group;
  head: THREE.Group;
  leftArm: THREE.Group;
  rightArm: THREE.Group;
  leftLeg: THREE.Group;
  rightLeg: THREE.Group;
  baseX: number;
  baseY: number;
  phase: number;
}

const LABELS = {
  th: {
    eyebrow: '3D Interactive Playground',
    heading: 'โลกแห่งจินตนาการ 3 มิติของเด็กๆ KF Bangkok',
    subtitle:
      'ลองขยับเมาส์หรือลากเพื่อหมุนมุมมอง 3 มิติ และกดปุ่มด้านล่างเพื่อชวนน้องๆ โบกมือ กระโดด หรือเต้นรำไปด้วยกัน!',
    hint: 'ลากหรือขยับเมาส์เพื่อหมุนมุมมอง 3D • คลิกที่ฉากเพื่อให้น้องๆ กระโดด!',
    wave: 'โบกมือทักทาย',
    jump: 'กระโดดดีใจ',
    dance: 'เต้นรำสุดสนุก',
    kidsNames: ['น้องวิลเลียม (K1)', 'น้องมายด์ (K3)', 'น้องเอมม่า (G1)'],
  },
  en: {
    eyebrow: '3D Interactive Playground',
    heading: 'Meet Our Playful 3D KF Kids',
    subtitle:
      'Move your mouse or drag to orbit the 3D Nordic playground, and tap the buttons below to make the kids wave, jump, or dance!',
    hint: 'Drag or move pointer to orbit 3D view • Click stage for a happy jump!',
    wave: 'Wave & Say Hi',
    jump: 'Happy Jump',
    dance: 'Nordic Dance',
    kidsNames: ['Liam (K1)', 'Maya (K3)', 'Emma (G1)'],
  },
  no: {
    eyebrow: '3D Interaktiv Lekeplass',
    heading: 'Møt våre lekne 3D KF-barn',
    subtitle:
      'Beveg musen eller dra for å rotere den nordiske 3D-lekeplassen, og trykk på knappene under for å få barna til å vinke, hoppe eller danse!',
    hint: 'Dra eller beveg pekeren for 3D-visning • Klikk på scenen for et glad hopp!',
    wave: 'Vink og si hei',
    jump: 'Glad hopp',
    dance: 'Nordisk dans',
    kidsNames: ['Liam (K1)', 'Maya (K3)', 'Emma (1. trinn)'],
  },
  zh: {
    eyebrow: '3D 互动游乐场',
    heading: '认识活泼可爱的 KF 3D 小伙伴',
    subtitle:
      '拖动或移动鼠标即可旋转北欧 3D 雪地游乐场，点击下方按钮让小朋友们挥手、跳跃或欢快起舞！',
    hint: '拖动或移动指针旋转 3D 视角 • 点击舞台让小朋友跳起来！',
    wave: '挥手打招呼',
    jump: '开心跳跃',
    dance: '北欧欢舞',
    kidsNames: ['Liam (K1)', 'Maya (K3)', 'Emma (G1)'],
  },
};

function createKidCharacter(config: {
  shirtColor: number;
  hatColor: number;
  scarfColor: number;
  pantsColor: number;
  skinColor: number;
  hairColor: number;
  hasStarBalloon?: boolean;
}): { rig: KidRig; balloon?: THREE.Group } {
  const root = new THREE.Group();

  const skinMat = new THREE.MeshStandardMaterial({ color: config.skinColor, roughness: 0.65 });
  const shirtMat = new THREE.MeshStandardMaterial({ color: config.shirtColor, roughness: 0.55 });
  const hatMat = new THREE.MeshStandardMaterial({ color: config.hatColor, roughness: 0.6 });
  const scarfMat = new THREE.MeshStandardMaterial({ color: config.scarfColor, roughness: 0.6 });
  const pantsMat = new THREE.MeshStandardMaterial({ color: config.pantsColor, roughness: 0.7 });
  const shoeMat = new THREE.MeshStandardMaterial({ color: 0x1c538a, roughness: 0.5 });
  const eyeMat = new THREE.MeshStandardMaterial({ color: 0x1a202c, roughness: 0.2 });
  const cheekMat = new THREE.MeshStandardMaterial({
    color: 0xff8fa3,
    roughness: 0.6,
    transparent: true,
    opacity: 0.75,
  });
  const whiteMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.5 });

  // Torso (rounded capsule)
  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.32, 0.42, 10, 18), shirtMat);
  torso.position.y = 0.88;
  torso.castShadow = true;
  root.add(torso);

  // Cozy Nordic Scarf
  const scarf = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.085, 10, 22), scarfMat);
  scarf.rotation.x = Math.PI / 2;
  scarf.position.y = 1.24;
  scarf.castShadow = true;
  root.add(scarf);

  const scarfTail = new THREE.Mesh(new THREE.CapsuleGeometry(0.065, 0.22, 6, 10), scarfMat);
  scarfTail.position.set(0.18, 1.07, 0.24);
  scarfTail.rotation.z = -0.22;
  scarfTail.castShadow = true;
  root.add(scarfTail);

  // Head Group
  const head = new THREE.Group();
  head.position.y = 1.56;

  const headMesh = new THREE.Mesh(new THREE.SphereGeometry(0.35, 24, 24), skinMat);
  headMesh.castShadow = true;
  head.add(headMesh);

  // Eyes
  const leftEye = new THREE.Mesh(new THREE.SphereGeometry(0.042, 12, 12), eyeMat);
  leftEye.position.set(-0.115, 0.03, 0.315);
  const rightEye = leftEye.clone();
  rightEye.position.x = 0.115;
  head.add(leftEye, rightEye);

  // Eye sparkles
  const sparkleLeft = new THREE.Mesh(new THREE.SphereGeometry(0.015, 8, 8), whiteMat);
  sparkleLeft.position.set(-0.1, 0.045, 0.35);
  const sparkleRight = sparkleLeft.clone();
  sparkleRight.position.x = 0.13;
  head.add(sparkleLeft, sparkleRight);

  // Rosy cheeks
  const cheekL = new THREE.Mesh(new THREE.SphereGeometry(0.055, 12, 12), cheekMat);
  cheekL.scale.set(1.2, 0.7, 0.5);
  cheekL.position.set(-0.2, -0.05, 0.27);
  const cheekR = cheekL.clone();
  cheekR.position.x = 0.2;
  head.add(cheekL, cheekR);

  // Happy smile (curved torus arc)
  const smile = new THREE.Mesh(
    new THREE.TorusGeometry(0.08, 0.018, 8, 16, Math.PI),
    new THREE.MeshStandardMaterial({ color: 0xd91c5c, roughness: 0.4 })
  );
  smile.rotation.z = Math.PI;
  smile.position.set(0, -0.06, 0.32);
  head.add(smile);

  // Hair fringe peeking under beanie
  const hairMat = new THREE.MeshStandardMaterial({ color: config.hairColor, roughness: 0.7 });
  const fringe = new THREE.Mesh(new THREE.SphereGeometry(0.34, 18, 14, 0, Math.PI * 2, 0, Math.PI * 0.48), hairMat);
  fringe.position.y = 0.04;
  head.add(fringe);

  // Nordic Beanie Hat
  const hatDome = new THREE.Mesh(
    new THREE.SphereGeometry(0.37, 20, 16, 0, Math.PI * 2, 0, Math.PI * 0.55),
    hatMat
  );
  hatDome.position.y = 0.08;
  hatDome.castShadow = true;
  head.add(hatDome);

  const hatBrim = new THREE.Mesh(new THREE.TorusGeometry(0.35, 0.065, 10, 24), whiteMat);
  hatBrim.rotation.x = Math.PI / 2;
  hatBrim.position.y = 0.11;
  head.add(hatBrim);

  const pomPom = new THREE.Mesh(new THREE.SphereGeometry(0.11, 14, 14), whiteMat);
  pomPom.position.set(0, 0.48, -0.03);
  pomPom.castShadow = true;
  head.add(pomPom);

  root.add(head);

  // Arms
  const createArm = (side: -1 | 1) => {
    const armGroup = new THREE.Group();
    armGroup.position.set(side * 0.36, 1.15, 0);

    const armMesh = new THREE.Mesh(new THREE.CapsuleGeometry(0.095, 0.32, 8, 12), shirtMat);
    armMesh.position.y = -0.18;
    armMesh.castShadow = true;
    armGroup.add(armMesh);

    const mitten = new THREE.Mesh(new THREE.SphereGeometry(0.105, 12, 12), hatMat);
    mitten.position.y = -0.39;
    mitten.castShadow = true;
    armGroup.add(mitten);

    return armGroup;
  };

  const leftArm = createArm(-1);
  const rightArm = createArm(1);
  root.add(leftArm, rightArm);

  // Legs
  const createLeg = (side: -1 | 1) => {
    const legGroup = new THREE.Group();
    legGroup.position.set(side * 0.16, 0.48, 0);

    const legMesh = new THREE.Mesh(new THREE.CapsuleGeometry(0.105, 0.26, 8, 12), pantsMat);
    legMesh.position.y = -0.16;
    legMesh.castShadow = true;
    legGroup.add(legMesh);

    const boot = new THREE.Mesh(new THREE.BoxGeometry(0.19, 0.14, 0.28), shoeMat);
    boot.position.set(0, -0.36, 0.05);
    boot.castShadow = true;
    legGroup.add(boot);

    return legGroup;
  };

  const leftLeg = createLeg(-1);
  const rightLeg = createLeg(1);
  root.add(leftLeg, rightLeg);

  let balloon: THREE.Group | undefined;
  if (config.hasStarBalloon) {
    balloon = new THREE.Group();
    const stringMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(0.008, 0.008, 0.9, 6),
      whiteMat
    );
    stringMesh.position.y = 0.45;
    balloon.add(stringMesh);

    const starMat = new THREE.MeshStandardMaterial({
      color: 0xfaa819,
      emissive: 0xfaa819,
      emissiveIntensity: 0.28,
      roughness: 0.25,
      metalness: 0.2,
    });
    const starCore = new THREE.Mesh(new THREE.OctahedronGeometry(0.24, 0), starMat);
    starCore.position.y = 0.96;
    starCore.castShadow = true;
    balloon.add(starCore);

    balloon.position.set(0.55, 1.0, 0.15);
    root.add(balloon);
  }

  return {
    rig: {
      root,
      head,
      leftArm,
      rightArm,
      leftLeg,
      rightLeg,
      baseX: 0,
      baseY: 0,
      phase: 0,
    },
    balloon,
  };
}

function createNordicPine(scale = 1): THREE.Group {
  const tree = new THREE.Group();
  const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(0.1, 0.14, 0.45, 10),
    new THREE.MeshStandardMaterial({ color: 0x7c4a2d, roughness: 0.85 })
  );
  trunk.position.y = 0.22;
  trunk.castShadow = true;
  tree.add(trunk);

  const foliageMat = new THREE.MeshStandardMaterial({ color: 0x00958c, roughness: 0.75 });
  const snowCapMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.5 });

  const tiers = [
    { r: 0.65, h: 0.85, y: 0.78 },
    { r: 0.5, h: 0.75, y: 1.28 },
    { r: 0.34, h: 0.6, y: 1.72 },
  ];

  tiers.forEach((t, idx) => {
    const cone = new THREE.Mesh(new THREE.ConeGeometry(t.r, t.h, 12), foliageMat);
    cone.position.y = t.y;
    cone.castShadow = true;
    tree.add(cone);

    if (idx === 2) {
      const cap = new THREE.Mesh(new THREE.ConeGeometry(t.r * 0.6, t.h * 0.48, 12), snowCapMat);
      cap.position.y = t.y + 0.18;
      tree.add(cap);
    }
  });

  tree.scale.setScalar(scale);
  return tree;
}

export const Kids3DShowcase: React.FC = () => {
  const { lang } = useLanguage();
  const copy = LABELS[lang];
  const mountRef = useRef<HTMLDivElement | null>(null);
  const actionRef = useRef<KidAction>('wave');
  const burstRef = useRef<number>(0);
  const [action, setAction] = useState<KidAction>('wave');

  const handleSetAction = (next: KidAction) => {
    setAction(next);
    actionRef.current = next;
    burstRef.current = 1;
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch {
      return;
    }

    const width = container.clientWidth || 800;
    const height = container.clientHeight || 420;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 2.35, 7.2);
    camera.lookAt(0, 1.05, 0);

    // Lighting
    const hemiLight = new THREE.HemisphereLight(0xe5f5fa, 0x1c538a, 1.15);
    scene.add(hemiLight);

    const dirLight = new THREE.DirectionalLight(0xfff8eb, 1.35);
    dirLight.position.set(4.5, 7.5, 5.5);
    dirLight.castShadow = true;
    dirLight.shadow.mapSize.set(1024, 1024);
    dirLight.shadow.camera.near = 1;
    dirLight.shadow.camera.far = 20;
    dirLight.shadow.camera.left = -5;
    dirLight.shadow.camera.right = 5;
    dirLight.shadow.camera.top = 5;
    dirLight.shadow.camera.bottom = -5;
    scene.add(dirLight);

    const rimLight = new THREE.DirectionalLight(0x80cce4, 0.75);
    rimLight.position.set(-5, 3, -4);
    scene.add(rimLight);

    // Stage Root (for interactive orbit)
    const stageGroup = new THREE.Group();
    scene.add(stageGroup);

    // Snowy Nordic Island Platform
    const snowHill = new THREE.Mesh(
      new THREE.CylinderGeometry(3.45, 3.85, 0.55, 40),
      new THREE.MeshStandardMaterial({ color: 0xf4fbff, roughness: 0.7 })
    );
    snowHill.position.y = -0.28;
    snowHill.receiveShadow = true;
    stageGroup.add(snowHill);

    const hillRim = new THREE.Mesh(
      new THREE.TorusGeometry(3.5, 0.08, 12, 48),
      new THREE.MeshStandardMaterial({ color: 0x80cce4, roughness: 0.45 })
    );
    hillRim.rotation.x = Math.PI / 2;
    hillRim.position.y = -0.02;
    stageGroup.add(hillRim);

    // Mini Nordic Pine Trees
    const pineLeft = createNordicPine(0.95);
    pineLeft.position.set(-2.55, 0, -1.15);
    const pineRight = createNordicPine(1.1);
    pineRight.position.set(2.55, 0, -1.25);
    const pineBack = createNordicPine(0.75);
    pineBack.position.set(0.15, 0, -2.05);
    stageGroup.add(pineLeft, pineRight, pineBack);

    // 3 Stylized 3D Kids
    const kid1Data = createKidCharacter({
      shirtColor: 0x2397c8,
      hatColor: 0xfaa819,
      scarfColor: 0xd91c5c,
      pantsColor: 0x1c538a,
      skinColor: 0xffd7ba,
      hairColor: 0x5c3a21,
    });
    kid1Data.rig.root.position.set(-1.55, 0, 0.35);
    kid1Data.rig.baseX = -1.55;
    kid1Data.rig.phase = 0;

    const kid2Data = createKidCharacter({
      shirtColor: 0xd91c5c,
      hatColor: 0x00958c,
      scarfColor: 0xfaa819,
      pantsColor: 0x1c538a,
      skinColor: 0xf6c7a6,
      hairColor: 0x2b2118,
      hasStarBalloon: true,
    });
    kid2Data.rig.root.position.set(0, 0, 0.65);
    kid2Data.rig.baseX = 0;
    kid2Data.rig.phase = 1.6;

    const kid3Data = createKidCharacter({
      shirtColor: 0x00958c,
      hatColor: 0xd91c5c,
      scarfColor: 0xfaa819,
      pantsColor: 0x1c538a,
      skinColor: 0xffe0c6,
      hairColor: 0x8d5524,
    });
    kid3Data.rig.root.position.set(1.55, 0, 0.35);
    kid3Data.rig.baseX = 1.55;
    kid3Data.rig.phase = 3.1;

    const kids = [kid1Data.rig, kid2Data.rig, kid3Data.rig];
    kids.forEach((k) => stageGroup.add(k.root));

    // Floating 3D Snow Particles inside Scene
    const particleCount = 130;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 9;
      positions[i * 3 + 1] = Math.random() * 5.2;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 7;
    }
    const snowGeo = new THREE.BufferGeometry();
    snowGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const snowMat = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.085,
      transparent: true,
      opacity: 0.85,
    });
    const snowPoints = new THREE.Points(snowGeo, snowMat);
    scene.add(snowPoints);

    // Floating decorative golden stars
    const stars: THREE.Mesh[] = [];
    const starGeo = new THREE.OctahedronGeometry(0.1, 0);
    const starMat = new THREE.MeshStandardMaterial({
      color: 0xfaa819,
      emissive: 0xfaa819,
      emissiveIntensity: 0.35,
      roughness: 0.2,
    });
    for (let i = 0; i < 6; i++) {
      const s = new THREE.Mesh(starGeo, starMat);
      const angle = (i / 6) * Math.PI * 2;
      s.position.set(Math.cos(angle) * 2.6, 2.2 + (i % 2) * 0.45, Math.sin(angle) * 1.8 - 0.4);
      stageGroup.add(s);
      stars.push(s);
    }

    // Pointer interaction (orbit + click jump burst)
    let targetRotY = 0;
    let targetRotX = 0;
    let isDragging = false;
    let prevX = 0;

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      if (isDragging) {
        const dx = e.clientX - prevX;
        targetRotY += dx * 0.01;
        prevX = e.clientX;
      } else {
        targetRotY = nx * 0.38;
        targetRotX = ny * 0.1;
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      prevX = e.clientX;
      burstRef.current = 1;
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    const onResize = () => {
      const w = container.clientWidth || 800;
      const h = container.clientHeight || 420;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    container.addEventListener('pointermove', onPointerMove);
    container.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('resize', onResize);

    // Animation loop
    const clock = new THREE.Clock();
    let animId = 0;

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      const mode = actionRef.current;

      // Smoothly decay click jump burst
      if (burstRef.current > 0) {
        burstRef.current = Math.max(0, burstRef.current - 0.025);
      }
      const burstBounce = Math.sin(burstRef.current * Math.PI) * 0.48;

      // Smooth camera/stage orbit
      stageGroup.rotation.y += (targetRotY - stageGroup.rotation.y) * 0.06;
      stageGroup.rotation.x += (targetRotX - stageGroup.rotation.x) * 0.06;

      // Animate each 3D kid
      kids.forEach((kid, idx) => {
        const p = t * 3.2 + kid.phase;

        if (mode === 'wave') {
          kid.root.position.y = Math.abs(Math.sin(p * 0.8)) * 0.12 + burstBounce;
          kid.root.rotation.y = Math.sin(t * 1.1 + idx) * 0.18;
          kid.head.rotation.z = Math.sin(p * 0.7) * 0.1;
          kid.rightArm.rotation.z = 2.45 + Math.sin(t * 7.5 + idx) * 0.45;
          kid.leftArm.rotation.z = -0.35 - Math.sin(p * 0.8) * 0.15;
          kid.leftLeg.rotation.x = Math.sin(p * 0.8) * 0.12;
          kid.rightLeg.rotation.x = -Math.sin(p * 0.8) * 0.12;
        } else if (mode === 'jump') {
          const hop = Math.abs(Math.sin(t * 4.6 + idx * 0.85));
          kid.root.position.y = hop * 0.62 + burstBounce * 0.5;
          kid.root.rotation.y = Math.sin(t * 2.2 + idx) * 0.25;
          kid.head.rotation.z = Math.sin(t * 4.6 + idx) * 0.12;
          kid.leftArm.rotation.z = -2.2 - hop * 0.55;
          kid.rightArm.rotation.z = 2.2 + hop * 0.55;
          kid.leftLeg.rotation.x = hop * 0.35;
          kid.rightLeg.rotation.x = -hop * 0.25;
        } else {
          // dance
          kid.root.position.y = Math.abs(Math.sin(t * 5.2 + idx)) * 0.2 + burstBounce;
          kid.root.rotation.y = Math.sin(t * 2.8 + idx * 1.2) * 0.65;
          kid.head.rotation.z = Math.sin(t * 5.2 + idx) * 0.18;
          kid.leftArm.rotation.z = -1.4 + Math.sin(t * 6.5 + idx) * 0.85;
          kid.rightArm.rotation.z = 1.4 + Math.cos(t * 6.5 + idx) * 0.85;
          kid.leftLeg.rotation.x = Math.sin(t * 5.2 + idx) * 0.35;
          kid.rightLeg.rotation.x = -Math.sin(t * 5.2 + idx) * 0.35;
        }
      });

      // Float star balloon
      if (kid2Data.balloon) {
        kid2Data.balloon.rotation.y = t * 1.8;
        kid2Data.balloon.position.y = 1.0 + Math.sin(t * 3.0) * 0.12;
      }

      // Spin decorative stars
      stars.forEach((s, i) => {
        s.rotation.y = t * 1.6 + i;
        s.rotation.x = t * 0.8 + i;
        s.position.y = 2.25 + (i % 2) * 0.4 + Math.sin(t * 2.2 + i) * 0.16;
      });

      // Fall 3D snow particles
      const posArr = snowGeo.attributes.position.array as Float32Array;
      for (let i = 0; i < particleCount; i++) {
        posArr[i * 3 + 1] -= 0.014;
        posArr[i * 3] += Math.sin(t + i) * 0.003;
        if (posArr[i * 3 + 1] < -0.2) {
          posArr[i * 3 + 1] = 5.0;
        }
      }
      snowGeo.attributes.position.needsUpdate = true;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
    };
  }, []);

  return (
    <section className="relative bg-gradient-to-b from-[#E5F5FA] via-[#D8EFFA] to-white py-16 sm:py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-8">
          <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold uppercase tracking-widest text-[#2397C8] bg-white px-4 py-1.5 rounded-full mb-3 shadow-2xs">
            <Sparkles className="w-4 h-4 text-[#FAA819]" />
            <span>{copy.eyebrow}</span>
          </span>
          <h2 className="text-2xl sm:text-4xl font-bold text-[#1C538A] mb-3">{copy.heading}</h2>
          <p className="text-sm sm:text-base text-slate-600">{copy.subtitle}</p>
        </div>

        {/* Interactive 3D Stage Card */}
        <div className="relative rounded-[2rem] bg-gradient-to-b from-[#1C538A] via-[#2397C8] to-[#80CCE4] p-2 sm:p-3 shadow-xl border border-white/60 overflow-hidden">
          {/* WebGL Canvas Mount */}
          <div
            ref={mountRef}
            className="w-full h-[360px] sm:h-[430px] rounded-[1.5rem] cursor-grab active:cursor-grabbing select-none"
            aria-label="Interactive 3D KF Bangkok Kids Scene"
          />

          {/* Top Floating Hint Pill */}
          <div className="pointer-events-none absolute top-5 left-1/2 -translate-x-1/2 hidden sm:inline-flex items-center gap-2 bg-[#133B63]/65 backdrop-blur-md text-white text-xs font-medium px-4 py-1.5 rounded-full border border-white/20">
            <Move3d className="w-3.5 h-3.5 text-[#FAA819]" />
            <span>{copy.hint}</span>
          </div>

          {/* Bottom Interactive Action Bar */}
          <div className="mt-3 flex flex-wrap items-center justify-center gap-2.5 pb-1">
            {(
              [
                { id: 'wave', label: copy.wave, icon: Hand },
                { id: 'jump', label: copy.jump, icon: ArrowUpCircle },
                { id: 'dance', label: copy.dance, icon: Music },
              ] as const
            ).map((btn) => {
              const Icon = btn.icon;
              const active = action === btn.id;
              return (
                <button
                  key={btn.id}
                  type="button"
                  onClick={() => handleSetAction(btn.id)}
                  className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                    active
                      ? 'bg-[#FAA819] text-white shadow-md scale-105'
                      : 'bg-white/90 text-[#1C538A] hover:bg-white shadow-xs'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{btn.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
