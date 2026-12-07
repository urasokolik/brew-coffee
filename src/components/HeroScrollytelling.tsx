import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowDownRight, Sparkles } from 'lucide-react';
import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface HeroScrollytellingProps {
  onOpenBooking: () => void;
}

function createCupBodyTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0, '#C69466');
  grad.addColorStop(0.5, '#A97449');
  grad.addColorStop(1, '#8A5A36');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 512);

  const cols = 12;
  const rows = 5;
  const cellW = 1024 / cols;
  const cellH = 512 / rows;

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const x = (col + 0.5) * cellW + (row % 2 === 0 ? 0 : cellW * 0.25);
      const y = (row + 0.5) * cellH;
      const angle = ((row * 3 + col * 5) % 6) * 0.52;

      ctx.save();
      ctx.translate(x % 1024, y);
      ctx.rotate(angle);

      ctx.fillStyle = 'rgba(42, 24, 14, 0.2)';
      ctx.beginPath();
      ctx.ellipse(0, 0, 13, 19, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = 'rgba(245, 236, 226, 0.12)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, -13);
      ctx.bezierCurveTo(4, -5, -4, 5, 0, 13);
      ctx.stroke();

      ctx.restore();
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  return texture;
}

function createSleeveTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#18100C';
  ctx.fillRect(0, 0, 1024, 256);

  for (let x = 0; x < 1024; x += 8) {
    ctx.fillStyle = x % 16 === 0 ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.24)';
    ctx.fillRect(x, 0, 4, 256);
  }

  ctx.fillStyle = 'rgba(212, 155, 99, 0.45)';
  ctx.fillRect(0, 0, 1024, 4);
  ctx.fillRect(0, 252, 1024, 4);

  const drawBrand = (cx: number) => {
    ctx.save();
    ctx.translate(cx, 128);

    ctx.strokeStyle = '#D49B63';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(0, -20, 42, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = '#241711';
    ctx.beginPath();
    ctx.arc(0, -20, 39, 0, Math.PI * 2);
    ctx.fill();

    ctx.save();
    ctx.translate(0, -20);
    ctx.rotate(-0.35);
    ctx.fillStyle = '#D49B63';
    ctx.beginPath();
    ctx.ellipse(0, 0, 15, 22, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#18100C';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, -17);
    ctx.bezierCurveTo(5, -6, -5, 6, 0, 17);
    ctx.stroke();
    ctx.restore();

    ctx.fillStyle = '#F5ECE2';
    ctx.font = '600 44px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('brew.', 0, 56);

    ctx.restore();
  };

  drawBrand(512);
  drawBrand(0);
  drawBrand(1024);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function createLatteArtTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d')!;
  const cx = 512;
  const cy = 512;

  // Rich golden-caramel espresso crema base (matching the photo)
  const cremaGrad = ctx.createRadialGradient(cx, cy, 40, cx, cy, 512);
  cremaGrad.addColorStop(0, '#C78A4B');
  cremaGrad.addColorStop(0.55, '#B27235');
  cremaGrad.addColorStop(0.85, '#8F5422');
  cremaGrad.addColorStop(1, '#6E3D16');
  ctx.fillStyle = cremaGrad;
  ctx.fillRect(0, 0, 1024, 1024);

  // Subtle crema ring highlight near paper rim
  ctx.strokeStyle = 'rgba(245, 224, 195, 0.22)';
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.arc(cx, cy, 486, 0, Math.PI * 2);
  ctx.stroke();

  // Helper to draw a smooth heart lobe shape converging to a pointed bottom tip
  const drawHeartLayer = (
    scale: number,
    yOffset: number,
    fillStyle: string | CanvasGradient
  ) => {
    ctx.save();
    ctx.translate(cx, cy + yOffset);
    ctx.scale(scale, scale);

    ctx.fillStyle = fillStyle;
    ctx.beginPath();
    // Pointed bottom tip of the heart
    ctx.moveTo(0, 320);
    // Left curve up to rounded left lobe
    ctx.bezierCurveTo(-190, 220, -340, 60, -310, -120);
    ctx.bezierCurveTo(-285, -260, -120, -295, 0, -145);
    // Right rounded lobe down to bottom tip
    ctx.bezierCurveTo(120, -295, 285, -260, 310, -120);
    ctx.bezierCurveTo(340, 60, 190, 220, 0, 320);
    ctx.closePath();
    ctx.fill();

    ctx.restore();
  };

  // Layered concentric ripples of white microfoam & golden caramel crema
  const layers = [
    { scale: 1.0, y: 12, color: '#FAF3E8' },
    { scale: 0.88, y: 26, color: '#BA7A3B' },
    { scale: 0.77, y: 38, color: '#FCF7EF' },
    { scale: 0.65, y: 50, color: '#B57436' },
    { scale: 0.54, y: 60, color: '#FFFDF9' },
    { scale: 0.42, y: 70, color: '#AD6B2E' },
    { scale: 0.31, y: 78, color: '#FFFDF9' },
    { scale: 0.19, y: 84, color: '#9E5D23' },
    { scale: 0.1, y: 88, color: '#FFFDF9' },
  ];

  // Slight organic rotation like a real barista free-pour
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(-0.18);
  ctx.translate(-cx, -cy);

  for (const layer of layers) {
    drawHeartLayer(layer.scale, layer.y, layer.color);
  }

  // Soft pull-through cleft at the top of the heart
  const cleftGrad = ctx.createLinearGradient(cx, cy - 220, cx, cy - 40);
  cleftGrad.addColorStop(0, '#9E5D23');
  cleftGrad.addColorStop(1, 'rgba(158, 93, 35, 0)');
  ctx.strokeStyle = cleftGrad;
  ctx.lineWidth = 10;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(cx, cy - 230);
  ctx.lineTo(cx, cy - 55);
  ctx.stroke();

  ctx.restore();

  // Delicate microfoam sheen around edges
  for (let i = 0; i < 90; i++) {
    const angle = (i * 137.5 * Math.PI) / 180;
    const r = 380 + (i % 7) * 16;
    const bx = cx + Math.cos(angle) * r;
    const by = cy + Math.sin(angle) * r;
    ctx.fillStyle = 'rgba(255, 244, 226, 0.12)';
    ctx.beginPath();
    ctx.arc(bx, by, 2 + (i % 3), 0, Math.PI * 2);
    ctx.fill();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export function HeroScrollytelling({ onOpenBooking }: HeroScrollytellingProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasHostRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  // Hero intro text fades out as you start scrolling into the cup showcase
  const introOpacity = useTransform(scrollYProgress, [0, 0.22], [1, 0]);
  const introY = useTransform(scrollYProgress, [0, 0.22], [0, -40]);

  // Flying words from the spinning cup (Phase 2: 0.18 -> 0.62)
  const word1Opacity = useTransform(scrollYProgress, [0.16, 0.28, 0.52, 0.64], [0, 1, 1, 0]);
  const word1X = useTransform(scrollYProgress, [0.16, 0.32, 0.64], [40, -20, -60]);
  const word1Y = useTransform(scrollYProgress, [0.16, 0.32, 0.64], [30, -10, -40]);

  const word2Opacity = useTransform(scrollYProgress, [0.22, 0.34, 0.56, 0.68], [0, 1, 1, 0]);
  const word2X = useTransform(scrollYProgress, [0.22, 0.38, 0.68], [-40, 20, 50]);
  const word2Y = useTransform(scrollYProgress, [0.22, 0.38, 0.68], [20, -15, -35]);

  const word3Opacity = useTransform(scrollYProgress, [0.3, 0.42, 0.62, 0.74], [0, 1, 1, 0]);
  const word3X = useTransform(scrollYProgress, [0.3, 0.46, 0.74], [30, -15, -45]);

  // Phase 3: Lid opens & Latte Art reveal (0.62 -> 0.96)
  const revealOpacity = useTransform(scrollYProgress, [0.62, 0.76, 0.95, 1], [0, 1, 1, 0.85]);
  const revealY = useTransform(scrollYProgress, [0.62, 0.78], [28, 0]);

  const scrollToMenu = () => {
    document.querySelector('#menu')?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    const host = canvasHostRef.current;
    const section = sectionRef.current;
    if (!host || !section) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      34,
      host.clientWidth / host.clientHeight,
      0.1,
      50
    );
    camera.position.set(0, 0.4, 7.8);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(host.clientWidth, host.clientHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    host.appendChild(renderer.domElement);

    // Studio Lighting
    const ambient = new THREE.AmbientLight(0xfff4e6, 1.0);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffe6cc, 2.3);
    keyLight.position.set(4, 6, 5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xd49b63, 2.0);
    rimLight.position.set(-5, 3, -3);
    scene.add(rimLight);

    const topSpot = new THREE.PointLight(0xfff1de, 1.8, 12);
    topSpot.position.set(0, 4, 2.5);
    scene.add(topSpot);

    const cupGroup = new THREE.Group();
    scene.add(cupGroup);

    // 1. Cup Body (open-ended so you can see inside when lid opens!)
    const bodyTex = createCupBodyTexture();
    const bodyGeo = new THREE.CylinderGeometry(0.95, 0.66, 2.45, 64, 1, true);
    const bodyMat = new THREE.MeshStandardMaterial({
      map: bodyTex,
      roughness: 0.7,
      metalness: 0.04,
      side: THREE.DoubleSide,
    });
    cupGroup.add(new THREE.Mesh(bodyGeo, bodyMat));

    // Bottom cap
    const bottomGeo = new THREE.CircleGeometry(0.66, 64);
    const bottomMat = new THREE.MeshStandardMaterial({ color: 0x6b4226, roughness: 0.9 });
    const bottomMesh = new THREE.Mesh(bottomGeo, bottomMat);
    bottomMesh.rotation.x = Math.PI / 2;
    bottomMesh.position.y = -1.225;
    cupGroup.add(bottomMesh);

    // Inner dark paper rim lining
    const innerRimGeo = new THREE.TorusGeometry(0.94, 0.025, 12, 64);
    const innerRimMat = new THREE.MeshStandardMaterial({ color: 0xefe3d5, roughness: 0.6 });
    const innerRim = new THREE.Mesh(innerRimGeo, innerRimMat);
    innerRim.rotation.x = Math.PI / 2;
    innerRim.position.y = 1.22;
    cupGroup.add(innerRim);

    // 2. Latte Art Coffee Surface inside the cup!
    const latteTex = createLatteArtTexture();
    const coffeeGeo = new THREE.CircleGeometry(0.92, 64);
    const coffeeMat = new THREE.MeshStandardMaterial({
      map: latteTex,
      roughness: 0.26,
      metalness: 0.04,
    });
    const coffeeSurface = new THREE.Mesh(coffeeGeo, coffeeMat);
    coffeeSurface.rotation.x = -Math.PI / 2;
    coffeeSurface.position.y = 1.13;
    cupGroup.add(coffeeSurface);

    // 3. Dark Chocolate Sleeve
    const sleeveTex = createSleeveTexture();
    const sleeveGeo = new THREE.CylinderGeometry(0.9, 0.77, 1.08, 64, 1, true);
    const sleeveMat = new THREE.MeshStandardMaterial({
      map: sleeveTex,
      roughness: 0.82,
      metalness: 0.05,
    });
    const sleeveMesh = new THREE.Mesh(sleeveGeo, sleeveMat);
    sleeveMesh.position.y = -0.04;
    cupGroup.add(sleeveMesh);

    // 4. Removable Lid Group (lifts off when scrolled!)
    const lidGroup = new THREE.Group();
    cupGroup.add(lidGroup);

    const lidMat = new THREE.MeshStandardMaterial({
      color: 0xf4eee6,
      roughness: 0.35,
      metalness: 0.04,
    });

    const lidRim = new THREE.Mesh(
      new THREE.CylinderGeometry(1.01, 1.02, 0.18, 64),
      lidMat
    );
    lidRim.position.y = 1.28;
    lidGroup.add(lidRim);

    const lidTop = new THREE.Mesh(
      new THREE.CylinderGeometry(0.91, 0.98, 0.15, 64),
      lidMat
    );
    lidTop.position.y = 1.43;
    lidGroup.add(lidTop);

    const lipRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.86, 0.048, 18, 64),
      lidMat
    );
    lipRing.rotation.x = Math.PI / 2;
    lipRing.position.y = 1.5;
    lidGroup.add(lipRing);

    const spout = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.12, 0.14), lidMat);
    spout.position.set(0, 1.53, 0.84);
    lidGroup.add(spout);

    let smoothProgress = 0;
    let rafId = 0;
    const clock = new THREE.Clock();

    const handleResize = () => {
      if (!host) return;
      camera.aspect = host.clientWidth / host.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(host.clientWidth, host.clientHeight);
    };
    window.addEventListener('resize', handleResize);

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      const rect = section.getBoundingClientRect();
      const scrollable = Math.max(1, section.offsetHeight - window.innerHeight);
      const raw = Math.min(1, Math.max(0, -rect.top / scrollable));
      smoothProgress += (raw - smoothProgress) * 0.09;

      const isDesktop = window.innerWidth >= 1024;

      // Horizontal position: starts slightly right in Hero (when intro text is visible),
      // then glides to center stage as you scroll!
      const heroOffset = isDesktop ? 1.35 : 0;
      const centerBlend = Math.min(1, smoothProgress / 0.28);
      const cupX = heroOffset * (1 - centerBlend);

      // Rotation choreography:
      // 0 -> 0.58: spins 360 deg + tilts playfully
      // 0.58 -> 1.0: tilts forward (~48 deg) so you see inside the cup!
      const spinY = smoothProgress * Math.PI * 2.1;
      const openPhase = Math.max(0, Math.min(1, (smoothProgress - 0.56) / 0.28));
      const tiltZ =
        Math.sin(Math.min(0.6, smoothProgress) * Math.PI * 2.5) * -0.18 * (1 - openPhase);
      const pitchX = 0.08 + openPhase * 0.96;

      // Lid opens & floats upward/away during openPhase
      lidGroup.position.y = openPhase * 2.6;
      lidGroup.position.x = openPhase * 0.65;
      lidGroup.rotation.z = openPhase * -0.45;
      lidGroup.rotation.x = openPhase * -0.25;

      // Scale: big showcase!
      const baseScale = isDesktop ? 1.25 : 0.86;
      const revealZoom = 1 + openPhase * 0.14;
      cupGroup.scale.setScalar(baseScale * revealZoom);

      const floatY = Math.sin(t * 1.5) * 0.04;
      const verticalShift = isDesktop ? -0.1 - openPhase * 0.35 : -0.45 + centerBlend * 0.35;

      cupGroup.position.set(cupX, verticalShift + floatY, 0);
      cupGroup.rotation.set(pitchX, spinY, tiltZ);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      bodyGeo.dispose();
      bodyMat.dispose();
      bodyTex.dispose();
      bottomGeo.dispose();
      bottomMat.dispose();
      innerRimGeo.dispose();
      innerRimMat.dispose();
      coffeeGeo.dispose();
      coffeeMat.dispose();
      latteTex.dispose();
      sleeveGeo.dispose();
      sleeveMat.dispose();
      sleeveTex.dispose();
      lidRim.geometry.dispose();
      lidTop.geometry.dispose();
      lipRing.geometry.dispose();
      spout.geometry.dispose();
      lidMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative h-[280vh] bg-[#0B0705]"
    >
      {/* Sticky Viewport Stage */}
      <div className="sticky top-0 flex h-screen w-full items-center overflow-hidden">
        {/* Background Glow & Subtle Photo */}
        <div className="pointer-events-none absolute inset-0 z-0">
          <img
            src="./images/hero-coffee.jpg"
            alt=""
            aria-hidden="true"
            className="h-full w-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0B0705]/90 via-[#0B0705]/75 to-[#0B0705]" />
          <div className="absolute top-1/2 left-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D49B63]/14 blur-[130px]" />
        </div>

        {/* Full-screen 3D Cup Canvas */}
        <div
          ref={canvasHostRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10"
        />

        {/* Phase 1: Opening Hero Content */}
        <motion.div
          style={{ opacity: introOpacity, y: introY }}
          className="relative z-20 mx-auto w-full max-w-7xl px-5 sm:px-8"
        >
          <div className="max-w-xl pb-44 lg:pb-0">
            <h1 className="font-display text-5xl leading-[1.02] font-medium tracking-tight text-[#F5ECE2] sm:text-6xl lg:text-7xl">
              Кофе, который вдохновляет
            </h1>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-[#A89788] sm:text-lg">
              Атмосфера уюта, вкус, который остаётся с вами надолго.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={scrollToMenu}
                className="group inline-flex items-center gap-2.5 rounded-xl bg-[#D49B63] px-7 py-4 text-sm font-semibold text-[#0B0705] shadow-[0_10px_30px_rgba(212,155,99,0.25)] transition-all hover:bg-[#E8B884] active:scale-[0.98]"
              >
                <span>Перейти в меню</span>
                <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </button>
              <button
                type="button"
                onClick={onOpenBooking}
                className="inline-flex items-center rounded-xl border border-[#D49B63]/30 bg-[#140E0A]/80 px-6 py-4 text-sm font-medium text-[#F5ECE2] backdrop-blur-md transition-colors hover:border-[#D49B63]/70 hover:bg-[#1C140F]"
              >
                Забронировать столик
              </button>
            </div>
          </div>
        </motion.div>

        {/* Phase 2: Flying Words around the Spinning Cup */}
        <div className="pointer-events-none absolute inset-0 z-20 mx-auto max-w-7xl px-5 sm:px-8">
          <motion.div
            style={{ opacity: word1Opacity, x: word1X, y: word1Y }}
            className="absolute top-[24%] left-[6%] rounded-2xl border border-[#D49B63]/30 bg-[#140E0A]/85 px-5 py-3 shadow-2xl backdrop-blur-md sm:left-[10%]"
          >
            <span className="font-display text-2xl font-medium text-[#F5ECE2] sm:text-3xl">
              Вкусный кофе
            </span>
            <span className="mt-0.5 block text-xs text-[#D49B63]">
              Свежая обжарка каждую неделю
            </span>
          </motion.div>

          <motion.div
            style={{ opacity: word2Opacity, x: word2X, y: word2Y }}
            className="absolute top-[30%] right-[6%] rounded-2xl border border-[#D49B63]/30 bg-[#140E0A]/85 px-5 py-3 shadow-2xl backdrop-blur-md sm:right-[10%]"
          >
            <span className="font-display text-2xl font-medium text-[#E8B884] sm:text-3xl">
              100% Арабика
            </span>
            <span className="mt-0.5 block text-xs text-[#A89788]">
              Эфиопия • Бразилия • Колумбия
            </span>
          </motion.div>

          <motion.div
            style={{ opacity: word3Opacity, x: word3X }}
            className="absolute bottom-[18%] left-[8%] rounded-2xl border border-[#D49B63]/30 bg-[#140E0A]/85 px-5 py-3 shadow-2xl backdrop-blur-md sm:left-[14%]"
          >
            <span className="font-display text-2xl font-medium text-[#F5ECE2] sm:text-3xl">
              Ноты карамели и шоколада
            </span>
            <span className="mt-0.5 block text-xs text-[#A89788]">
              Идеальный баланс кислотности и сладости
            </span>
          </motion.div>
        </div>

        {/* Phase 3: Open Cup Latte Art Reveal Caption */}
        <motion.div
          style={{ opacity: revealOpacity, y: revealY }}
          className="pointer-events-none absolute inset-x-0 bottom-12 z-20 mx-auto max-w-xl px-5 text-center sm:bottom-14"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[#D49B63]/35 bg-[#140E0A]/90 px-4 py-1.5 text-xs font-medium text-[#E8B884] backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Шёлковая молочная пенка</span>
          </div>
          <h2 className="mt-3 font-display text-3xl font-medium text-[#F5ECE2] sm:text-4xl">
            Авторский латте-арт в каждой чашке
          </h2>
        </motion.div>

        {/* Scroll Cue */}
        <motion.div
          style={{ opacity: introOpacity }}
          className="pointer-events-none absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 text-xs font-medium text-[#A89788]"
        >
          <span>Листайте вниз, чтобы открыть кофе</span>
          <ArrowDown className="h-3.5 w-3.5 animate-bounce text-[#D49B63]" />
        </motion.div>
      </div>
    </section>
  );
}
