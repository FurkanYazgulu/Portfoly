import { useEffect, useRef } from 'react';
import { DISK_ORBIT_MS, HORIZON } from './spaceConfig';

const TURN = Math.PI * 2;
const ORBIT_MS = DISK_ORBIT_MS * 6.5;
const POINTER_RADIUS = 150;

// Keskin ve yüksek kaliteli nokta yıldız katmanları
const SPECS = [
  { radius: 0.78, size: 4, opacity: 0.84 },
  { radius: 1.15, size: 6, opacity: 0.94 },
  { radius: 1.65, size: 16, opacity: 1 },
];

function starSprites() {
  return SPECS.map(({ radius, size, opacity }, index) => {
    const sprite = document.createElement('canvas');
    const scale = 4;
    sprite.width = sprite.height = size * scale;
    const ctx = sprite.getContext('2d');
    ctx.scale(scale, scale);
    const center = size / 2;

    if (index === 2) {
      const halo = ctx.createRadialGradient(center, center, 0, center, center, center);
      halo.addColorStop(0, 'rgba(255,255,255,0.45)');
      halo.addColorStop(0.24, 'rgba(255,255,255,0.14)');
      halo.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, size, size);

      // En parlak yıldızlarda ince 4 uçlu astrofotografi parıltısı
      ctx.strokeStyle = 'rgba(255,255,255,0.35)';
      ctx.lineWidth = 0.55;
      ctx.beginPath();
      ctx.moveTo(center - 4.5, center);
      ctx.lineTo(center + 4.5, center);
      ctx.moveTo(center, center - 4.5);
      ctx.lineTo(center, center + 4.5);
      ctx.stroke();
    }

    ctx.fillStyle = `rgba(255,255,255,${opacity})`;
    ctx.beginPath();
    ctx.arc(center, center, radius, 0, TURN);
    ctx.fill();
    return sprite;
  });
}

export default function Starfield() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const artworkCenter = document.getElementById('space-orbit-center');
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sprites = starSprites();

    let stars = [];
    let width = 0;
    let height = 0;
    let cx = 0;
    let cy = 0;
    let horizonRadiusPx = 0;
    let dpr = 1;
    let frame = 0;
    let angle = 0;
    let lastTime = 0;
    let pointer = null;
    let shootTimer = 3500;
    let shootingStar = null;

    function spawnShootingStar() {
      if (!width || !height) return;
      const fromLeft = Math.random() < 0.65;
      const dirAngle = fromLeft
        ? ((22 + Math.random() * 22) * Math.PI) / 180
        : ((136 + Math.random() * 22) * Math.PI) / 180;
      const speed = 0.85 + Math.random() * 0.25;
      shootingStar = {
        x: fromLeft ? width * (0.08 + Math.random() * 0.45) : width * (0.5 + Math.random() * 0.42),
        y: height * (0.05 + Math.random() * 0.42),
        vx: Math.cos(dirAngle) * speed,
        vy: Math.sin(dirAngle) * speed,
        elapsed: 0,
        duration: 780,
        tailLength: 135,
      };
    }

    function draw(step) {
      ctx.clearRect(0, 0, width, height);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      const ease = 1 - Math.exp(-step / 175);

      for (const star of stars) {
        const x = cx + star.x * cos - star.y * sin;
        const y = cy + star.x * sin + star.y * cos;
        if (x < -42 || x > width + 42 || y < -42 || y > height + 42) {
          star.dx = star.dy = 0;
          continue;
        }

        // Kara deliğin merkezinin içinde yıldız görünmesini engelle
        const distSq = (x - cx) * (x - cx) + (y - cy) * (y - cy);
        if (distSq < horizonRadiusPx * horizonRadiusPx) {
          continue;
        }

        let tx = 0;
        let ty = 0;
        let targetGlow = 0;
        if (pointer && !motion.matches) {
          const vx = x - pointer.x;
          const vy = y - pointer.y;
          const distance = Math.hypot(vx, vy);
          if (distance < POINTER_RADIUS) {
            const proximity = 1 - distance / POINTER_RADIUS;
            // Yıldızları büyütmeden hafifçe yana kaydır ve parlat
            const strength = 20 * proximity;
            const unit = Math.max(distance, 8);
            tx = (strength * vx) / unit;
            ty = (strength * vy) / unit;
            targetGlow = Math.pow(proximity, 1.3);
          }
        }

        star.dx += (tx - star.dx) * ease;
        star.dy += (ty - star.dy) * ease;
        star.glow += (targetGlow - star.glow) * ease;

        const sx = x + star.dx;
        const sy = y + star.dy;
        const { size } = SPECS[star.tier];

        if (star.glow > 0.04) {
          const haloSize = SPECS[2].size;
          ctx.globalAlpha = Math.min(1, star.glow * 0.85);
          ctx.drawImage(
            sprites[2],
            sx - haloSize / 2,
            sy - haloSize / 2,
            haloSize,
            haloSize
          );
        }

        ctx.globalAlpha = Math.min(1, star.opacity + star.glow * (1 - star.opacity));
        ctx.drawImage(
          sprites[star.tier],
          sx - size / 2,
          sy - size / 2,
          size,
          size
        );
      }

      // Her 5 saniyede bir kayan yıldız animasyonu
      if (!motion.matches && step > 0) {
        shootTimer += step;
        if (shootTimer >= 5000) {
          shootTimer = 0;
          spawnShootingStar();
        }
      }

      if (shootingStar && !motion.matches) {
        shootingStar.elapsed += step;
        const progress = shootingStar.elapsed / shootingStar.duration;
        if (progress >= 1) {
          shootingStar = null;
        } else {
          const hx = shootingStar.x + shootingStar.vx * shootingStar.elapsed;
          const hy = shootingStar.y + shootingStar.vy * shootingStar.elapsed;
          const norm = Math.hypot(shootingStar.vx, shootingStar.vy) || 1;
          const tx = hx - (shootingStar.vx / norm) * shootingStar.tailLength;
          const ty = hy - (shootingStar.vy / norm) * shootingStar.tailLength;
          const fade = Math.sin(progress * Math.PI);

          const grad = ctx.createLinearGradient(tx, ty, hx, hy);
          grad.addColorStop(0, 'rgba(255, 255, 255, 0)');
          grad.addColorStop(0.7, `rgba(255, 255, 255, ${0.45 * fade})`);
          grad.addColorStop(1, `rgba(255, 255, 255, ${0.95 * fade})`);

          ctx.globalAlpha = 1;
          ctx.lineCap = 'round';
          ctx.lineWidth = 1.6;
          ctx.strokeStyle = grad;
          ctx.beginPath();
          ctx.moveTo(tx, ty);
          ctx.lineTo(hx, hy);
          ctx.stroke();

          ctx.fillStyle = `rgba(255, 255, 255, ${0.95 * fade})`;
          ctx.beginPath();
          ctx.arc(hx, hy, 1.6, 0, TURN);
          ctx.fill();
        }
      }
    }

    function resize() {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      if (!width || !height) return;

      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const pivot = artworkCenter?.getBoundingClientRect();
      const artworkRect = artworkCenter?.parentElement?.getBoundingClientRect();
      cx = pivot?.left ?? width * 0.7;
      cy = pivot?.top ?? height * 0.4;
      horizonRadiusPx = artworkRect
        ? artworkRect.width * (HORIZON.radius / HORIZON.width) * 0.96
        : Math.min(width, height) * 0.14;

      const radius =
        Math.hypot(Math.max(cx, width - cx), Math.max(cy, height - cy)) + 42;
      const count = Math.ceil((Math.PI * radius * radius) / 4200);

      let seed = 7290483;
      const random = () => {
        seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
        return seed / 4294967296;
      };

      stars = Array.from({ length: count }, () => {
        const r = radius * Math.sqrt(random());
        const t = random() * TURN;
        const chance = random();
        const tier = chance < 0.76 ? 0 : chance < 0.965 ? 1 : 2;
        const opacity =
          [0.32, 0.44, 0.68][tier] + random() * [0.38, 0.36, 0.24][tier];
        return {
          x: r * Math.cos(t),
          y: r * Math.sin(t),
          dx: 0,
          dy: 0,
          glow: 0,
          tier,
          opacity,
        };
      });

      draw(0);
    }

    function tick(time) {
      const step = lastTime ? Math.min(time - lastTime, 34) : 0;
      lastTime = time;
      angle = (angle + (TURN * step) / ORBIT_MS) % TURN;
      draw(step);
      frame = requestAnimationFrame(tick);
    }

    function syncMotion() {
      cancelAnimationFrame(frame);
      lastTime = 0;
      if (!motion.matches) frame = requestAnimationFrame(tick);
      else {
        angle = 0;
        pointer = null;
        for (const star of stars) star.dx = star.dy = star.glow = 0;
        draw(0);
      }
    }

    function move(event) {
      if (event.pointerType !== 'touch' && !motion.matches) {
        pointer = { x: event.clientX, y: event.clientY };
      }
    }

    function leave() {
      pointer = null;
    }

    resize();
    syncMotion();
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    if (artworkCenter?.parentElement) {
      observer.observe(artworkCenter.parentElement);
    }
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('blur', leave);
    document.documentElement.addEventListener('pointerleave', leave);
    motion.addEventListener('change', syncMotion);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('blur', leave);
      document.documentElement.removeEventListener('pointerleave', leave);
      motion.removeEventListener('change', syncMotion);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1] h-full w-full print:hidden"
    />
  );
}
