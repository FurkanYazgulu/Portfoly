import React, { useEffect, useRef } from 'react';

const BlackHoleBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let animationFrameId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const mouse = { x: -9999, y: -9999, active: false };
    const repelRadius = 115;
    const maxShift = 18;

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseleave', handleMouseLeave);

    // Yörünge parçacıkları (siyah-beyaz toplanma diski)
    const particleCount = 260;
    const particles = Array.from({ length: particleCount }, (_, i) => {
      const isInner = i < 160;
      const radius = isInner
        ? 95 + Math.random() * 190
        : 220 + Math.random() * 340;
      return {
        angle: Math.random() * Math.PI * 2,
        radius,
        speed: (isInner ? 0.0022 : 0.0007) * (180 / radius),
        size: isInner ? 0.9 + Math.random() * 1.5 : 0.6 + Math.random() * 1.2,
        alpha: isInner ? 0.25 + Math.random() * 0.5 : 0.12 + Math.random() * 0.3,
        tilt: 0.34,
      };
    });

    // Genel ekran geneli nokta yıldızlar
    const bgStars = Array.from({ length: 140 }, () => ({
      x: Math.random(),
      y: Math.random(),
      size: 0.9 + Math.random() * 1.4,
      alpha: 0.4 + Math.random() * 0.5,
      twinkleSpeed: 0.01 + Math.random() * 0.02,
      phase: Math.random() * Math.PI * 2,
      ox: 0,
      oy: 0,
    }));

    // Kara deliğin etrafında yoğunlaşan belirgin nokta yıldızlar
    const haloStars = Array.from({ length: 120 }, () => ({
      angle: Math.random() * Math.PI * 2,
      distFactor: 1.35 + Math.pow(Math.random(), 0.75) * 4.2,
      size: 1.0 + Math.random() * 1.6,
      alpha: 0.55 + Math.random() * 0.45,
      twinkleSpeed: 0.012 + Math.random() * 0.025,
      phase: Math.random() * Math.PI * 2,
      drift: (Math.random() - 0.5) * 0.00025,
      ox: 0,
      oy: 0,
    }));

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

    let time = 0;

    const render = () => {
      time += 1;
      ctx.clearRect(0, 0, width, height);

      // Kara delik merkezi
      const cx = width >= 768 ? width * 0.58 : width * 0.5;
      const cy = height * 0.44;
      const horizonRadius = Math.min(width, height) * 0.105;

      // Ekran geneli nokta yıldızlar (olay ufkunun içi hariç)
      for (const star of bgStars) {
        const baseX = star.x * width;
        const baseY = star.y * height;
        const dxCenter = baseX - cx;
        const dyCenter = baseY - cy;
        if (dxCenter * dxCenter + dyCenter * dyCenter < horizonRadius * horizonRadius * 1.15) {
          continue;
        }

        const pos = applyMouseShift(star, baseX, baseY);
        const flicker = 0.7 + 0.3 * Math.sin(time * star.twinkleSpeed + star.phase);
        ctx.fillStyle = `rgba(255, 255, 255, ${star.alpha * flicker})`;
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, star.size, 0, Math.PI * 2);
        ctx.fill();
      }

      // Kara deliğin etrafındaki belirgin nokta yıldızlar
      for (const star of haloStars) {
        star.angle += star.drift;
        const r = horizonRadius * star.distFactor;
        const baseX = cx + Math.cos(star.angle) * r * 1.35;
        const baseY = cy + Math.sin(star.angle) * r * 0.95;
        const pos = applyMouseShift(star, baseX, baseY);

        const flicker = 0.72 + 0.28 * Math.sin(time * star.twinkleSpeed + star.phase);
        const alpha = star.alpha * flicker;

        if (star.size > 1.7) {
          ctx.fillStyle = `rgba(255, 255, 255, ${alpha * 0.22})`;
          ctx.beginPath();
          ctx.arc(pos.x, pos.y, star.size * 2.1, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, star.size, 0, Math.PI * 2);
        ctx.fill();
      }

      // Dış kütleçekimsel mercek halosu (monokrom)
      const outerGlow = ctx.createRadialGradient(
        cx,
        cy,
        horizonRadius * 0.9,
        cx,
        cy,
        horizonRadius * 4.2
      );
      outerGlow.addColorStop(0, 'rgba(255, 255, 255, 0.16)');
      outerGlow.addColorStop(0.22, 'rgba(212, 212, 216, 0.08)');
      outerGlow.addColorStop(0.55, 'rgba(113, 113, 122, 0.03)');
      outerGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');

      ctx.fillStyle = outerGlow;
      ctx.beginPath();
      ctx.arc(cx, cy, horizonRadius * 4.2, 0, Math.PI * 2);
      ctx.fill();

      // Üstten ve alttan bükülen ışık halkası (gravitational lensing)
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-0.18);

      for (let ring = 0; ring < 3; ring++) {
        const r = horizonRadius * (1.16 + ring * 0.22);
        ctx.strokeStyle = `rgba(255, 255, 255, ${0.16 - ring * 0.04})`;
        ctx.lineWidth = 1.25 - ring * 0.25;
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
          ctx.fillStyle = `rgba(244, 244, 245, ${p.alpha * 0.8})`;
          ctx.beginPath();
          ctx.arc(x, y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Olay ufku (Event Horizon) — saf siyah çekirdek + ince foton halkası
      const coreGrad = ctx.createRadialGradient(
        0,
        0,
        horizonRadius * 0.72,
        0,
        0,
        horizonRadius * 1.15
      );
      coreGrad.addColorStop(0, 'rgba(0, 0, 0, 1)');
      coreGrad.addColorStop(0.84, 'rgba(0, 0, 0, 1)');
      coreGrad.addColorStop(0.95, 'rgba(255, 255, 255, 0.4)');
      coreGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');

      ctx.fillStyle = coreGrad;
      ctx.beginPath();
      ctx.arc(0, 0, horizonRadius * 1.15, 0, Math.PI * 2);
      ctx.fill();

      // Toplanma diski parçacıkları (ön yarı)
      for (const p of particles) {
        const x = Math.cos(p.angle) * p.radius;
        const y = Math.sin(p.angle) * p.radius * p.tilt;

        if (y >= 0) {
          ctx.fillStyle = `rgba(255, 255, 255, ${p.alpha})`;
          ctx.beginPath();
          ctx.arc(x, y, p.size * 1.1, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.restore();

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-black">
      <canvas ref={canvasRef} className="w-full h-full opacity-95" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/15 via-black/25 to-black/70" />
    </div>
  );
};

export default BlackHoleBackground;
