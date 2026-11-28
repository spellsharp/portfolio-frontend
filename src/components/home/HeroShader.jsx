import { useEffect, useRef } from "react";

/**
 * Full-bleed WebGL background for the home hero: a slow, domain-warped noise
 * field in the site's teal and indigo that bends toward the cursor. It stays
 * dark on the left so the name on top keeps its contrast.
 *
 * Renders at reduced resolution, pauses when off-screen or in a hidden tab,
 * and draws a single still frame for reduced-motion users. If WebGL is not
 * available the canvas stays empty and the CSS fallback on .hero shows.
 */

const VERT = `
attribute vec2 p;
void main() { gl_Position = vec4(p, 0.0, 1.0); }
`;

const FRAG = `
precision highp float;
uniform vec2 u_res;
uniform float u_time;
uniform vec2 u_mouse;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}

float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  mat2 r = mat2(0.8, -0.6, 0.6, 0.8);
  for (int i = 0; i < 5; i++) {
    v += a * noise(p);
    p = r * p * 2.02;
    a *= 0.5;
  }
  return v;
}

void main() {
  vec2 uv = gl_FragCoord.xy / u_res;
  vec2 p = (gl_FragCoord.xy - 0.5 * u_res) / u_res.y;
  float t = u_time * 0.045;

  // Pull the field gently toward the cursor.
  vec2 m = (u_mouse - 0.5) * vec2(u_res.x / u_res.y, 1.0);
  p += (m - p) * 0.08 * exp(-2.5 * length(m - p));

  // Domain warping: noise feeding noise gives the slow, liquid folds.
  vec2 q = vec2(fbm(p * 1.4 + t), fbm(p * 1.4 + vec2(5.2, 1.3) - t));
  vec2 r = vec2(fbm(p * 1.6 + 3.0 * q + vec2(1.7, 9.2) + t * 1.3),
                fbm(p * 1.6 + 3.0 * q + vec2(8.3, 2.8) - t * 1.1));
  float f = fbm(p * 1.8 + 3.2 * r);

  vec3 bg     = vec3(0.055, 0.059, 0.063);
  vec3 teal   = vec3(0.184, 0.620, 0.565);
  vec3 indigo = vec3(0.275, 0.318, 0.784);
  vec3 amber  = vec3(0.706, 0.471, 0.243);

  vec3 col = mix(bg, indigo, smoothstep(0.2, 0.8, length(q)) * 0.85);
  col = mix(col, teal, smoothstep(0.3, 0.9, f) * 0.95);
  col = mix(col, amber, smoothstep(0.7, 1.0, r.x) * 0.3);
  col += mix(teal, vec3(0.75, 0.95, 0.92), 0.35) * pow(f, 4.0) * 1.1;

  // Keep the text side and the bottom edge dark.
  float side = 0.25 + 0.75 * smoothstep(0.1, 0.7, uv.x);
  float bottom = smoothstep(0.0, 0.35, uv.y);
  float top = 1.0 - smoothstep(0.85, 1.0, uv.y) * 0.4;
  col = mix(bg, col, side * bottom * top);

  gl_FragColor = vec4(col, 1.0);
}
`;

const compile = (gl, type, src) => {
  const s = gl.createShader(type);
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    gl.deleteShader(s);
    return null;
  }
  return s;
};

const HeroShader = ({ className = "" }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const gl = canvas?.getContext("webgl", { antialias: false, alpha: false });
    if (!gl) return undefined;

    const vs = compile(gl, gl.VERTEX_SHADER, VERT);
    const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) return undefined;
    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return undefined;
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 3, -1, -1, 3]),
      gl.STATIC_DRAW,
    );
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(prog, "u_res");
    const uTime = gl.getUniformLocation(prog, "u_time");
    const uMouse = gl.getUniformLocation(prog, "u_mouse");

    const still = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const scale = 0.5 * Math.min(window.devicePixelRatio || 1, 2);
    const mouse = { x: 0.7, y: 0.55, tx: 0.7, ty: 0.55 };
    let raf = 0;
    let visible = true;
    const start = performance.now();

    const resize = () => {
      const w = Math.max(1, Math.round(canvas.clientWidth * scale));
      const h = Math.max(1, Math.round(canvas.clientHeight * scale));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
    };

    const draw = (now) => {
      resize();
      mouse.x += (mouse.tx - mouse.x) * 0.04;
      mouse.y += (mouse.ty - mouse.y) * 0.04;
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, still ? 20 : (now - start) / 1000 + 20);
      gl.uniform2f(uMouse, mouse.x, mouse.y);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const loop = (now) => {
      draw(now);
      if (visible && !document.hidden) raf = requestAnimationFrame(loop);
      else raf = 0;
    };
    const play = () => {
      if (!still && !raf && visible && !document.hidden)
        raf = requestAnimationFrame(loop);
    };

    const onMove = (e) => {
      const r = canvas.getBoundingClientRect();
      mouse.tx = (e.clientX - r.left) / r.width;
      mouse.ty = 1 - (e.clientY - r.top) / r.height;
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      play();
    });
    io.observe(canvas);
    document.addEventListener("visibilitychange", play);
    window.addEventListener("pointermove", onMove, { passive: true });
    const onResize = () => (still ? draw(performance.now()) : play());
    window.addEventListener("resize", onResize);

    if (still) draw(performance.now());
    else play();

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      document.removeEventListener("visibilitychange", play);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", onResize);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`absolute inset-0 h-full w-full ${className}`}
    />
  );
};

export default HeroShader;
