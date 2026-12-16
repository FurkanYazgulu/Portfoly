import { useEffect, useRef } from 'react';

const VERTEX_SHADER = `
  attribute vec2 a_pos;
  varying vec2 v_uv;
  void main() {
    v_uv = a_pos * 0.5 + 0.5;
    gl_Position = vec4(a_pos, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision highp float;
  varying vec2 v_uv;
  uniform float u_time;

  float hash2(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float noise2(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash2(i);
    float b = hash2(i + vec2(1.0, 0.0));
    float c = hash2(i + vec2(0.0, 1.0));
    float d = hash2(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  float fbm2(vec2 p) {
    return 0.65 * noise2(p) + 0.35 * noise2(p * 2.15 + vec2(7.3, 11.9));
  }

  void main() {
    vec2 px = vec2(v_uv.x * 1120.0, (1.0 - v_uv.y) * 650.0);
    vec2 center = vec2(553.0, 326.0);
    float R = 181.0;

    vec2 rel = px - center;
    // Satürn halkası eğimi (-16 derece)
    float tilt = -0.279253;
    float ct = cos(tilt);
    float st = sin(tilt);
    vec2 p = vec2(rel.x * ct - rel.y * st, rel.x * st + rel.y * ct);

    float r = length(p) / R;
    if (r > 3.6) {
      gl_FragColor = vec4(0.0);
      return;
    }

    // 1. ULTRA KESKİN & PARLAK FOTON KENARI
    float rimGlow = exp(-pow((r - 1.005) * 60.0, 2.0)) * 0.95;
    float subtleHalo = smoothstep(0.99, 1.015, r) * exp(-max(0.0, r - 1.015) * 8.0) * 0.30;
    float sphereRim = rimGlow + subtleHalo;

    // 2. SATÜRN BENZERİ YÜKSEK ÇÖZÜNÜRLÜKLÜ & PARLAK HALKALAR
    vec2 d = vec2(p.x, p.y / 0.29);
    float rd = length(d) / R;
    float da = atan(d.y, d.x) - (0.32 / pow(max(rd, 1.0), 1.35)) * u_time;

    // Keskin kenarlı iç halka, ana halka, Cassini boşluğu ve dış halka
    float innerRing = smoothstep(1.18, 1.20, rd) * smoothstep(1.61, 1.59, rd);
    float mainRing = smoothstep(1.65, 1.67, rd) * smoothstep(2.25, 2.22, rd);
    float outerRing = smoothstep(2.36, 2.38, rd) * smoothstep(2.90, 2.84, rd);

    float ringBands = innerRing * 0.68 + mainRing * 1.25 + outerRing * 0.85;

    // İnce ve keskin eşmerkezli halka olukları + parlak dönen akış dokusu
    float grooves =
      0.58 +
      0.26 * sin(rd * 78.0) +
      0.16 * sin(rd * 148.0);
    float flowTex = fbm2(vec2(cos(da * 2.0) * 5.0, rd * 22.0 + sin(da * 2.0) * 1.6));
    float crispFlow = pow(clamp(flowTex, 0.0, 1.0), 1.25);
    float ringDetail = ringBands * grooves * (0.55 + 0.85 * crispFlow);

    // Ön yarı kürenin önünden keskin şekilde geçer, arka yarı kürenin arkasında gizlenir
    float isFront = smoothstep(-6.0, 8.0, d.y);
    float occlusion = r < 1.0 ? isFront : 1.0;

    // Küre kenarında ön halkanın net geçişi ve Doppler parlaklığı
    float doppler = clamp(0.88 + 0.22 * (p.x / (R * 2.4)), 0.72, 1.18);
    float total = (sphereRim * (1.0 - isFront * 0.30) + ringDetail * occlusion) * doppler;

    // Küre içinde arka sızıntıyı keskin şekilde engelle
    float innerClean = r < 0.995 ? isFront : 1.0;
    total *= innerClean;

    float uvFade =
      smoothstep(0.0, 0.05, v_uv.x) *
      smoothstep(1.0, 0.95, v_uv.x) *
      smoothstep(0.0, 0.06, v_uv.y) *
      smoothstep(1.0, 0.94, v_uv.y);

    float intensity = clamp(total * uvFade * 1.12, 0.0, 1.0);
    gl_FragColor = vec4(vec3(intensity), intensity);
  }
`;

export default function AccretionFlow() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl', {
      alpha: true,
      premultipliedAlpha: false,
      antialias: true,
    });
    if (!gl) return;

    function compile(type, source) {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      return shader;
    }

    const vs = compile(gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compile(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    const program = gl.createProgram();
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW
    );

    const aPos = gl.getAttribLocation(program, 'a_pos');
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const uTime = gl.getUniformLocation(program, 'u_time');
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');

    let rafId = 0;
    let lastTime = 0;
    let simTime = 0;

    function renderFrame() {
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(uTime, simTime);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }

    function resize() {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      // 1x ekranlarda bile keskin görünüm için en az 1.5x, en fazla 2.5x supersampling
      const dpr = Math.min(Math.max(window.devicePixelRatio || 1, 1.5), 2.5);
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
      renderFrame();
    }

    function tick(now) {
      if (document.hidden) {
        lastTime = 0;
        return;
      }
      const dt = lastTime ? Math.min(0.05, (now - lastTime) / 1000) : 0;
      lastTime = now;
      simTime += dt;
      renderFrame();
      rafId = requestAnimationFrame(tick);
    }

    function syncMotion() {
      cancelAnimationFrame(rafId);
      lastTime = 0;
      if (motion.matches || document.hidden) {
        renderFrame();
      } else {
        rafId = requestAnimationFrame(tick);
      }
    }

    function handleVisibility() {
      if (document.hidden) {
        cancelAnimationFrame(rafId);
        lastTime = 0;
      } else {
        syncMotion();
      }
    }

    resize();
    syncMotion();

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    document.addEventListener('visibilitychange', handleVisibility);
    motion.addEventListener('change', syncMotion);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      document.removeEventListener('visibilitychange', handleVisibility);
      motion.removeEventListener('change', syncMotion);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 size-full mix-blend-screen" />;
}
