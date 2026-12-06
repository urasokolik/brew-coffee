import { useEffect, useRef } from 'react';
import * as THREE from 'three';

function createCupBodyTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  // Warm roasted kraft-caramel gradient
  const grad = ctx.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0, '#C69466');
  grad.addColorStop(0.5, '#A97449');
  grad.addColorStop(1, '#8A5A36');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 512);

  // Evenly spaced coffee bean pattern (no seam overlap)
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

  // Deep dark chocolate sleeve
  ctx.fillStyle = '#18100C';
  ctx.fillRect(0, 0, 1024, 256);

  // Fine vertical corrugated ribs
  for (let x = 0; x < 1024; x += 8) {
    ctx.fillStyle = x % 16 === 0 ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.24)';
    ctx.fillRect(x, 0, 4, 256);
  }

  // Top and bottom subtle caramel trim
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

    // Coffee bean inside emblem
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

    // "brew." text
    ctx.fillStyle = '#F5ECE2';
    ctx.font = '600 44px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('brew.', 0, 56);

    ctx.restore();
  };

  // In Three.js CylinderGeometry, u=0.5 (x=512) faces +Z (camera) at rotation.y = 0
  drawBrand(512);
  drawBrand(0);
  drawBrand(1024);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export function FloatingCoffeeCup() {
  const containerRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      34,
      container.clientWidth / container.clientHeight,
      0.1,
      50
    );
    camera.position.set(0, 0.35, 7.6);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    container.appendChild(renderer.domElement);

    // Studio 3-point lighting
    const ambient = new THREE.AmbientLight(0xfff2e2, 0.95);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffe6cc, 2.35);
    keyLight.position.set(4, 5, 5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xd49b63, 2.15);
    rimLight.position.set(-5, 2, -3);
    scene.add(rimLight);

    const fillLight = new THREE.PointLight(0xe8b884, 1.15, 15);
    fillLight.position.set(0, -2.5, 3.5);
    scene.add(fillLight);

    // Build the 3D Coffee Cup Group
    const cupGroup = new THREE.Group();
    scene.add(cupGroup);

    const bodyTex = createCupBodyTexture();
    const bodyGeo = new THREE.CylinderGeometry(0.95, 0.66, 2.45, 64, 1, false);
    const bodyMat = new THREE.MeshStandardMaterial({
      map: bodyTex,
      roughness: 0.7,
      metalness: 0.04,
    });
    const bodyMesh = new THREE.Mesh(bodyGeo, bodyMat);
    cupGroup.add(bodyMesh);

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

    const lidMat = new THREE.MeshStandardMaterial({
      color: 0xf4eee6,
      roughness: 0.36,
      metalness: 0.04,
    });

    const lidRim = new THREE.Mesh(
      new THREE.CylinderGeometry(1.01, 1.02, 0.18, 64),
      lidMat
    );
    lidRim.position.y = 1.28;
    cupGroup.add(lidRim);

    const lidTop = new THREE.Mesh(
      new THREE.CylinderGeometry(0.91, 0.98, 0.15, 64),
      lidMat
    );
    lidTop.position.y = 1.43;
    cupGroup.add(lidTop);

    const lipRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.86, 0.048, 18, 64),
      lidMat
    );
    lipRing.rotation.x = Math.PI / 2;
    lipRing.position.y = 1.5;
    cupGroup.add(lipRing);

    const spout = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.12, 0.14), lidMat);
    spout.position.set(0, 1.53, 0.84);
    cupGroup.add(spout);

    let targetMouseX = 0;
    let targetMouseY = 0;
    let currentMouseX = 0;
    let currentMouseY = 0;
    let currentScroll = 0;

    const handleMouseMove = (e: MouseEvent) => {
      targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetMouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    const handleResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };
    window.addEventListener('resize', handleResize);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const rawProgress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      currentScroll += (rawProgress - currentScroll) * 0.08;

      currentMouseX += (targetMouseX - currentMouseX) * 0.06;
      currentMouseY += (targetMouseY - currentMouseY) * 0.06;

      // Full-page scroll choreography:
      // Starts facing forward (spinY = 0) and spins smoothly 360+ deg as you scroll
      const spinY = currentScroll * Math.PI * 2 + currentMouseX * 0.2;
      const tiltZ =
        Math.sin(currentScroll * Math.PI * 2) * -0.22 + currentMouseX * -0.05;
      const pitchX =
        0.1 + Math.sin(currentScroll * Math.PI) * 0.14 + currentMouseY * 0.07;

      const floatY = Math.sin(t * 1.5) * 0.05;
      const isDesktop = window.innerWidth >= 1024;

      const baseScale = isDesktop ? 1.02 : 0.6;
      const scrollScale = isDesktop
        ? baseScale * (1 - Math.min(0.18, currentScroll * 0.25))
        : baseScale;

      cupGroup.rotation.set(pitchX, spinY, tiltZ);
      cupGroup.position.set(0, floatY, 0);
      cupGroup.scale.setScalar(scrollScale);

      if (isDesktop) {
        // Dedicated right-hand showcase lane so left-side content stays 100% readable
        const xShift = 30.5 + Math.sin(currentScroll * Math.PI) * 2.5;
        container.style.transform = `translate3d(${xShift}vw, 0, 0)`;
        container.style.opacity = '1';
      } else {
        // Mobile: centered cleanly below Hero buttons at top, fades softly on scroll
        const mobileY = currentScroll < 0.08 ? 26 : 30;
        const mobileOpacity = Math.max(0, 1 - currentScroll * 7);
        container.style.transform = `translate3d(0, ${mobileY}vh, 0)`;
        container.style.opacity = String(mobileOpacity);
      }

      if (ringRef.current) {
        const ringOpacity = isDesktop
          ? 0.25 + Math.sin(currentScroll * Math.PI) * 0.45
          : 0.22;
        ringRef.current.style.opacity = String(ringOpacity);
        ringRef.current.style.transform = `rotate(${currentScroll * 180}deg) scale(${
          isDesktop ? 0.92 + Math.sin(currentScroll * Math.PI) * 0.1 : 0.72
        })`;
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      bodyGeo.dispose();
      bodyMat.dispose();
      bodyTex.dispose();
      sleeveGeo.dispose();
      sleeveMat.dispose();
      sleeveTex.dispose();
      lidRim.geometry.dispose();
      lidTop.geometry.dispose();
      lipRing.geometry.dispose();
      spout.geometry.dispose();
      lidMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-20 flex items-center justify-center transition-opacity duration-200"
    >
      <div
        ref={ringRef}
        className="pointer-events-none absolute h-[280px] w-[280px] rounded-full border border-[#D49B63]/45 shadow-[0_0_90px_rgba(212,155,99,0.22)] lg:h-[360px] lg:w-[360px]"
      />
    </div>
  );
}
