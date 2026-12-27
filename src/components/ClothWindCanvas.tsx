import { useEffect, useRef, useState } from 'react';

interface ClothWindCanvasProps {
  src: string;
}

const VERT_SRC = `
  attribute vec2 a_pos;
  varying vec2 v_uv;
  void main() {
    v_uv = a_pos * 0.5 + 0.5;
    v_uv.y = 1.0 - v_uv.y;
    gl_Position = vec4(a_pos, 0.0, 1.0);
  }
`;

const FRAG_SRC = `
  precision mediump float;
  uniform sampler2D u_tex;
  uniform float u_time;
  uniform vec2 u_res;
  uniform vec2 u_imgRes;
  varying vec2 v_uv;

  // Match CSS object-cover object-bottom
  vec2 coverBottomUv(vec2 uv, vec2 res, vec2 imgRes) {
    float rAspect = res.x / max(1.0, res.y);
    float iAspect = imgRes.x / max(1.0, imgRes.y);
    vec2 scale = vec2(1.0);
    if (rAspect > iAspect) {
      scale.y = iAspect / rAspect;
      return vec2(uv.x, 1.0 - (1.0 - uv.y) * scale.y);
    } else {
      scale.x = rAspect / iAspect;
      return vec2((uv.x - 0.5) * scale.x + 0.5, uv.y);
    }
  }

  void main() {
    vec2 baseUv = coverBottomUv(v_uv, u_res, u_imgRes);

    // Keep the bottom basalt stone pedestal completely stationary
    float rockDistX = abs(baseUv.x - 0.5);
    float inRockZone = smoothstep(0.77, 0.86, baseUv.y) * (1.0 - smoothstep(0.22, 0.36, rockDistX));
    float rockLock = 1.0 - inRockZone;

    // Smooth spatial corridor covering the diagonal flowing cloth & frayed edges (keeps upper-left wall shadow still)
    float clothTop = 0.84 - 0.78 * pow(clamp(baseUv.x, 0.0, 1.0), 1.55);
    float clothZone = smoothstep(clothTop - 0.24, clothTop - 0.05, baseUv.y) * rockLock;

    // Multi-harmonic traveling breeze across the diagonal fabric drape
    float flowCoord = baseUv.x * 5.2 - baseUv.y * 2.4;
    float w1 = sin(flowCoord - u_time * 1.45);
    float w2 = cos(baseUv.x * 9.5 + baseUv.y * 4.2 - u_time * 2.15);
    float w3 = sin(baseUv.x * 15.0 - baseUv.y * 6.5 - u_time * 2.9);

    // Smoothly taper displacement at image borders to prevent CLAMP_TO_EDGE streaking
    float edgeDamp = smoothstep(0.0, 0.09, baseUv.x) * smoothstep(1.0, 0.91, baseUv.x)
                   * smoothstep(0.0, 0.07, baseUv.y) * smoothstep(1.0, 0.93, baseUv.y);

    vec2 windOffset = vec2(
      w1 * 0.0048 + w2 * 0.0022,
      w1 * 0.0082 + w2 * 0.0038 + w3 * 0.0016
    ) * clothZone * edgeDamp;

    vec2 displacedUv = clamp(baseUv + windOffset, 0.001, 0.999);
    vec4 col = texture2D(u_tex, displacedUv);

    // Subtle moving fabric fold sheen matching the wind phase
    float foldLuma = dot(col.rgb, vec3(0.299, 0.587, 0.114));
    float sheenMask = (1.0 - smoothstep(0.18, 0.45, foldLuma)) * rockLock;
    float sheen = (w2 * 0.5 + 0.5) * 0.036 * sheenMask;
    col.rgb += vec3(sheen);

    gl_FragColor = vec4(col.rgb, 1.0);
  }
`;

export function ClothWindCanvas({ src }: ClothWindCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) return;

    const gl = canvas.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'high-performance' });
    if (!gl) return;

    const compile = (type: number, source: string) => {
      const s = gl.createShader(type);
      if (!s) return null;
      gl.shaderSource(s, source);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
        gl.deleteShader(s);
        return null;
      }
      return s;
    };

    const vs = compile(gl.VERTEX_SHADER, VERT_SRC);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG_SRC);
    if (!vs || !fs) return;

    const prog = gl.createProgram();
    if (!prog) return;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;

    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

    const posLoc = gl.getAttribLocation(prog, 'a_pos');
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const uTex = gl.getUniformLocation(prog, 'u_tex');
    const uTime = gl.getUniformLocation(prog, 'u_time');
    const uRes = gl.getUniformLocation(prog, 'u_res');
    const uImgRes = gl.getUniformLocation(prog, 'u_imgRes');

    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

    let disposed = false;
    let raf = 0;
    let imgW = 1344;
    let imgH = 756;

    const resize = () => {
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      const w = Math.max(1, Math.round(canvas.clientWidth * dpr));
      const h = Math.max(1, Math.round(canvas.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, w, h);
    };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();

    const img = new Image();
    img.src = src;
    img.onload = () => {
      if (disposed) return;
      imgW = img.naturalWidth || 1344;
      imgH = img.naturalHeight || 756;
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      setReady(true);

      const start = performance.now();
      const render = (now: number) => {
        if (disposed) return;
        const t = (now - start) * 0.001;
        gl.useProgram(prog);
        gl.uniform1i(uTex, 0);
        gl.uniform1f(uTime, t);
        gl.uniform2f(uRes, canvas.width, canvas.height);
        gl.uniform2f(uImgRes, imgW, imgH);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        raf = requestAnimationFrame(render);
      };
      raf = requestAnimationFrame(render);
    };

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      gl.deleteTexture(tex);
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [src]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 size-full transition-opacity duration-300 ${
        ready ? 'opacity-100' : 'opacity-0'
      }`}
    />
  );
}
