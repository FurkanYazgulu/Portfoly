import { useEffect, useRef } from 'react';

export const HORIZON = { x: 553, y: 326, radius: 181, width: 1120, height: 650 };
export const DISK_ORBIT_MS = 46_000;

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

  // 3D hash ve gradient-benzeri yumuşak gürültü (cos/sin ile kusursuz dairesel akış)
  float hash3(vec3 p) {
    p = fract(p * 0.3183099 + vec3(0.1, 0.2, 0.3));
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }

  float noise3(vec3 x) {
    vec3 i = floor(x);
    vec3 f = fract(x);
    f = f * f * (3.0 - 2.0 * f);

    return mix(
      mix(
        mix(hash3(i + vec3(0, 0, 0)), hash3(i + vec3(1, 0, 0)), f.x),
        mix(hash3(i + vec3(0, 1, 0)), hash3(i + vec3(1, 1, 0)), f.x),
        f.y
      ),
      mix(
        mix(hash3(i + vec3(0, 0, 1)), hash3(i + vec3(1, 0, 1)), f.x),
        mix(hash3(i + vec3(0, 1, 1)), hash3(i + vec3(1, 1, 1)), f.x),
        f.y
      ),
      f.z
    );
  }

  float fbm(vec3 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * noise3(p);
      p = p * 2.03 + vec3(13.1, 7.7, 5.3);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    // HORIZON koordinatlarına hizalı piksel konumu (y yukarıdan aşağı çevrilir)
    vec2 px = vec2(v_uv.x * 1120.0, (1.0 - v_uv.y) * 650.0);
    vec2 center = vec2(553.0, 326.0);
    float R = 181.0;

    vec2 rel = px - center;

    // -14 derece disk eğimi
    float tilt = -0.244346;
    float ct = cos(tilt);
    float st = sin(tilt);
    vec2 p = vec2(rel.x * ct - rel.y * st, rel.x * st + rel.y * ct);

    float r = length(p) / R;

    // 1. KÜTLEÇEKİMSEL MERCEK HALKASI (Yuvarlağı içine alan lifli beyaz halka)
    float theta = atan(p.y, p.x);
    float haloOmega = 0.24;
    float ha = theta - haloOmega * u_time;
    vec3 haloCoord = vec3(cos(ha) * 2.2, sin(ha) * 2.2, r * 5.2);
    float haloNoise = fbm(haloCoord);
    float haloStreaks = fbm(vec3(cos(ha * 2.0) * 3.6, sin(ha * 2.0) * 3.6, r * 11.0));

    float haloBand = smoothstep(0.96, 1.04, r) * exp(-max(0.0, r - 1.06) * 2.45);
    float photonEdge = exp(-pow((r - 1.02) * 20.0, 2.0)) * 0.65;
    float haloVal = haloBand * (0.45 + 0.95 * haloNoise * 0.65 + 0.85 * haloStreaks) + photonEdge;

    // 2. EĞİMLİ TOPLANMA DİSKİ (Yuvarlağı çevreleyen geniş sağ-sol kanatlar ve ön geçiş)
    vec2 d = vec2(p.x, p.y / 0.32);
    float rd = length(d) / R;
    float diskOmega = 0.38 / pow(max(rd, 0.95), 1.35);
    float da = atan(d.y, d.x) - diskOmega * u_time;

    float cloudNoise = fbm(vec3(cos(da) * 2.0, sin(da) * 2.0, rd * 2.8));
    float fineStreaks = fbm(vec3(cos(da * 2.0) * 4.5, sin(da * 2.0) * 4.5, rd * 8.5));

    float diskRadial = smoothstep(0.96, 1.24, rd) * exp(-max(0.0, rd - 1.35) * 0.92);
    // Olay ufku maskesi: arka yarı gizlenir, ön yarıdan ince plazma çizgileri geçer
    float isFront = smoothstep(-20.0, 26.0, d.y);
    float shadowMask = r < 1.0 ? mix(0.0, 0.36, isFront) : 1.0;

    float diskVal = diskRadial * shadowMask * (0.32 + 0.85 * cloudNoise + 0.72 * pow(fineStreaks, 1.35));

    // Doppler ışınımı (sol kanat da görünür kalacak şekilde dengeli parlaklık)
    float doppler = clamp(0.76 + 0.24 * (p.x / (R * 2.2)), 0.52, 1.15);

    float total = (haloVal * 0.88 + diskVal * 1.08) * doppler;

    // Kenar taşmalarını ve alt çizgiyi tamamen önleyen yumuşak kenar sönümlenmesi
    float uvFade =
      smoothstep(0.0, 0.06, v_uv.x) *
      smoothstep(1.0, 0.94, v_uv.x) *
      smoothstep(0.0, 0.08, v_uv.y) *
      smoothstep(1.0, 0.92, v_uv.y);
    float radialFade = smoothstep(3.6, 2.1, rd) * smoothstep(2.6, 1.35, r * 0.78);
    total *= clamp(radialFade + haloBand, 0.0, 1.0) * uvFade;

    // Tamamen siyah-beyaz monokrom çıkış
    float intensity = clamp(total * 0.98, 0.0, 1.0);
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
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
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
