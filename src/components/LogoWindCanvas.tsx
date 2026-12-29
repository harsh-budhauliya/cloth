import { useEffect, useRef, useState } from 'react';

interface LogoWindCanvasProps {
  src: string;
  alt: string;
  className?: string;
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
  varying vec2 v_uv;

  void main() {
    // 6% inner margin so billowing cloth spikes never clip at canvas edges
    vec2 padUv = (v_uv - 0.5) / 0.88 + 0.5;

    // Synchronized wind ripple harmonics matching the studio black linen behind it
    float w1 = sin(padUv.x * 5.2 - padUv.y * 2.1 - u_time * 1.45);
    float w2 = cos(padUv.x * 9.5 + padUv.y * 3.8 - u_time * 2.15);
    float w3 = sin(padUv.x * 15.0 - padUv.y * 5.5 - u_time * 2.9);

    vec2 wind = vec2(
      w1 * 0.0055 + w2 * 0.0024,
      w1 * 0.0115 + w2 * 0.0052 + w3 * 0.0020
    );

    vec2 sampleUv = padUv + wind;
    if (sampleUv.x < 0.0 || sampleUv.x > 1.0 || sampleUv.y < 0.0 || sampleUv.y > 1.0) {
      gl_FragColor = vec4(0.0);
      return;
    }

    vec4 tex = texture2D(u_tex, sampleUv);
    if (tex.a < 0.02) {
      gl_FragColor = vec4(0.0);
      return;
    }

    // Fine woven linen cross-thread texture + subtle fabric fold sheen so logo reads like woven cloth
    vec2 px = sampleUv * u_res;
    float weaveX = sin(px.x * 2.6 + wind.x * 180.0);
    float weaveY = sin(px.y * 2.6 + wind.y * 180.0);
    float weave = (weaveX * weaveY) * 0.032;

    float foldLight = w1 * 0.042 + w2 * 0.022;
    vec3 col = clamp(tex.rgb + vec3(weave + foldLight), 0.0, 1.0);

    gl_FragColor = vec4(col, tex.a);
  }
`;

export function LogoWindCanvas({ src, alt, className = '' }: LogoWindCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [glActive, setGlActive] = useState(false);
  const [aspectRatio, setAspectRatio] = useState('2000 / 680');

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) return;

    const gl = canvas.getContext('webgl', {
      alpha: true,
      premultipliedAlpha: false,
      antialias: true,
      powerPreference: 'high-performance',
    });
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
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

    const posLoc = gl.getAttribLocation(prog, 'a_pos');
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const uTex = gl.getUniformLocation(prog, 'u_tex');
    const uTime = gl.getUniformLocation(prog, 'u_time');
    const uRes = gl.getUniformLocation(prog, 'u_res');

    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

    let disposed = false;
    let raf = 0;

    const resize = () => {
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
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
      if (img.naturalWidth && img.naturalHeight) {
        setAspectRatio(`${img.naturalWidth} / ${img.naturalHeight}`);
      }
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      setGlActive(true);

      const start = performance.now();
      const render = (now: number) => {
        if (disposed) return;
        const t = (now - start) * 0.001;
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.useProgram(prog);
        gl.uniform1i(uTex, 0);
        gl.uniform1f(uTime, t);
        gl.uniform2f(uRes, canvas.width, canvas.height);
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
    <div className={`relative ${className}`} style={{ aspectRatio }}>
      {/* Fallback / initial paint static image (hidden seamlessly once WebGL cloth shader activates) */}
      <img
        src={src}
        alt={alt}
        draggable={false}
        loading="eager"
        decoding="async"
        className={`size-full object-contain select-none transition-opacity duration-300 ${
          glActive ? 'opacity-0' : 'opacity-100'
        }`}
      />
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className={`pointer-events-none absolute -inset-[6.8%] size-[113.6%] transition-opacity duration-300 ${
          glActive ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
}
