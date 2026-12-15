import React, { useEffect, useRef } from 'react';

const BlackHoleBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let animationFrameId;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const updateCanvasSize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    updateCanvasSize();

    const mouse = { x: -9999, y: -9999, active: false };
    const repelRadius = 120;
    const maxShift = 20;

    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
    };

    window.addEventListener('resize', updateCanvasSize);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseleave', handleMouseLeave);

    // Yörünge parçacıkları (net siyah-beyaz toplanma diski)
    const particleCount = 300;
    const particles = Array.from({ length: particleCount }, (_, i) => {
      const isInner = i < 180;
      const radius = isInner
        ? 150 + Math.random() * 260
        : 290 + Math.random() * 420;
      return {
        angle: Math.random() * Math.PI * 2,
        radius,
        speed: (isInner ? 0.0022 : 0.00075) * (240 / radius),
        size: isInner ? 1.0 + Math.random() * 1.4 : 0.75 + Math.random() * 1.1,
        alpha: isInner ? 0.45 + Math.random() * 0.45 : 0.25 + Math.random() * 0.35,
        tilt: 0.34,
      };
    });

    // Tüm ekrana (köşeler ve kenarlar dahil) eşit dağılımlı yıldız ızgarası (24x24 = 576 yıldız)
    const gridSize = 24;
    const uniformStars = [];
    for (let row = 0; row < gridSize; row++) {
      for (let col = 0; col < gridSize; col++) {
        const nx = (col + 0.15 + Math.random() * 0.7) / gridSize - 0.5;
        const ny = (row + 0.15 + Math.random() * 0.7) / gridSize - 0.5;
        uniformStars.push({
          nx,
          ny,
          size: 0.9 + Math.random() * 1.4,
          alpha: 0.7 + Math.random() * 0.3,
          twinkleSpeed: 0.01 + Math.random() * 0.022,
          phase: Math.random() * Math.PI * 2,
          ox: 0,
          oy: 0,
        });
      }
    }

    const applyMouseShift = (star, baseX, baseY) => {
      let targetOx = 0;
      let targetOy = 0;

      if (mouse.active) {
        const dx = baseX - mouse.x;
        const dy = baseY - mouse.y;
        const dist = Math.hypot(dx, dy);

        if (dist < repelRadius && dist > 0.001) {
          const force = 1 - dist / repelRadius;
          targetOx = (dx / dist) * force * maxShift;
          targetOy = (dy / dist) * force * maxShift;
        }
      }

      star.ox += (targetOx - star.ox) * 0.1;
      star.oy += (targetOy - star.oy) * 0.1;

      return { x: baseX + star.ox, y: baseY + star.oy };
    };

    const drawStar = (x, y, size, alpha) => {
      ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
      ctx.beginPath();
      ctx.arc(x, y, size, 0, Math.PI * 2);
      ctx.fill();
    };

    let time = 0;
    let fieldAngle = 0;

    const render = () => {
      time += 1;
      fieldAngle += 0.00018;
      ctx.clearRect(0, 0, width, height);

      const cx = width >= 768 ? width * 0.58 : width * 0.5;
      const cy = height * 0.44;
      const horizonRadius = Math.min(width, height) * 0.16;

      const span = Math.hypot(width, height) * 1.45;
      const cosA = Math.cos(fieldAngle);
      const sinA = Math.sin(fieldAngle);

      for (const star of uniformStars) {
        const lx = star.nx * span;
        const ly = star.ny * span;
        const rx = lx * cosA - ly * sinA;
        const ry = lx * sinA + ly * cosA;

        const baseX = cx + rx;
        const baseY = cy + ry;

        if (baseX < -20 || baseX > width + 20 || baseY < -20 || baseY > height + 20) {
          continue;
        }

        if (rx * rx + ry * ry < horizonRadius * horizonRadius * 1.06) {
          continue;
        }

        const pos = applyMouseShift(star, baseX, baseY);
        const flicker = 0.8 + 0.2 * Math.sin(time * star.twinkleSpeed + star.phase);
        drawStar(pos.x, pos.y, star.size, star.alpha * flicker);
      }

      // Dış kütleçekimsel mercek halosu (daha keskin ve kontrollü)
      const outerGlow = ctx.createRadialGradient(
        cx,
        cy,
        horizonRadius * 0.96,
        cx,
        cy,
        horizonRadius * 3.6
      );
      outerGlow.addColorStop(0, 'rgba(255, 255, 255, 0.26)');
      outerGlow.addColorStop(0.2, 'rgba(228, 228, 231, 0.12)');
      outerGlow.addColorStop(0.5, 'rgba(161, 161, 170, 0.04)');
      outerGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');

      ctx.fillStyle = outerGlow;
      ctx.beginPath();
      ctx.arc(cx, cy, horizonRadius * 3.6, 0, Math.PI * 2);
      ctx.fill();

      // Üstten ve alttan bükülen net ışık halkaları
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-0.18);

      for (let ring = 0; ring < 3; ring++) {
        const r = horizonRadius * (1.14 + ring * 0.2);
        ctx.strokeStyle = `rgba(255, 255, 255, ${0.32 - ring * 0.07})`;
        ctx.lineWidth = 1.5 - ring * 0.25;
        ctx.beginPath();
        ctx.ellipse(0, 0, r * 1.45, r * 0.42, 0, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Toplanma diski parçacıkları (arka yarı)
      for (const p of particles) {
        p.angle += p.speed;
        const x = Math.cos(p.angle) * p.radius;
        const y = Math.sin(p.angle) * p.radius * p.tilt;

        if (y < 0) {
          ctx.fillStyle = `rgba(244, 244, 245, ${p.alpha * 0.9})`;
          ctx.beginPath();
          ctx.arc(x, y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Olay ufku (Event Horizon) — keskin saf siyah çekirdek + net foton halkası
      ctx.fillStyle = '#000000';
      ctx.beginPath();
      ctx.arc(0, 0, horizonRadius, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = 'rgba(255, 255, 255, 0.72)';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(0, 0, horizonRadius, 0, Math.PI * 2);
      ctx.stroke();

      // Toplanma diski parçacıkları (ön yarı)
      for (const p of particles) {
        const x = Math.cos(p.angle) * p.radius;
        const y = Math.sin(p.angle) * p.radius * p.tilt;

        if (y >= 0) {
          ctx.fillStyle = `rgba(255, 255, 255, ${p.alpha})`;
          ctx.beginPath();
          ctx.arc(x, y, p.size * 1.05, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.restore();

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', updateCanvasSize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-black">
      <canvas ref={canvasRef} className="w-full h-full" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/45" />
    </div>
  );
};

export default BlackHoleBackground;

/*
  KOD ÖZETİ (BlackHoleBackground.jsx):
  - `window.devicePixelRatio` desteğiyle Canvas'ı yüksek DPI ekranlarda keskin (HiDPI) çözer; bulanıklığı ortadan kaldırır.
  - `uniformStars` (20x20 katmanlı ızgara) yıldızları merkezden köşelere ve kenarlara kadar eşit yoğunlukta dağıtır; her karede `fieldAngle` ile kara delikle aynı yönde yavaşça döner.
  - `applyMouseShift` fonksiyonu, imleç `repelRadius` (120px) içine girdiğinde yıldızlara ters yönde hedef kayma (`maxShift = 20px`) verir ve `lerp` ile yumuşak geçiş sağlar.
  - Kara delik çekirdeği keskin `#000000` daire ve `1.8px` beyaz foton halkasıyla netleştirilmiştir.
*/
