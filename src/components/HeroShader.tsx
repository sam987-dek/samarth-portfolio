"use client";

import { useEffect, useRef } from "react";

/*
  A slow, dark "aurora" behind the hero, drawn with plain WebGL (no library).
  It mixes the three lane colours through a noise field and glows a little near the mouse.
  Starts when the browser is idle, renders at half resolution, and pauses when the hero
  is off screen or the tab is hidden. Skipped entirely for reduced motion.
*/

const VERT = `attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`;

const FRAG = `
precision mediump float;
uniform vec2 r;   // canvas size in px
uniform float t;  // time in seconds
uniform vec2 m;   // mouse, 0..1
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p*=2.;a*=.5;}return v;}
void main(){
  vec2 uv=gl_FragCoord.xy/r;
  vec2 p=uv*vec2(r.x/r.y,1.)*1.6;
  float q=fbm(p+vec2(t*.04,-t*.02));
  float w=fbm(p+q*1.8-vec2(t*.03,0.));
  vec3 bg=vec3(.043,.059,.051);
  vec3 green=vec3(.235,.769,.549), blue=vec3(.525,.667,.941), amber=vec3(.89,.635,.361);
  vec3 c=mix(green,blue,smoothstep(.35,.75,w));
  c=mix(c,amber,smoothstep(.62,.9,q)*.55);
  float glow=smoothstep(.42,.95,w)*.26;
  glow+=(1.-smoothstep(0.,.45,distance(uv,m)))*.07;
  float vignette=smoothstep(1.25,.15,distance(uv,vec2(.72,.62)));
  gl_FragColor=vec4(bg+c*glow*vignette,1.);
}`;

export default function HeroShader() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || !document.documentElement.classList.contains("js-motion")) return;
    let stop = () => {};

    const start = () => {
      const gl = canvas.getContext("webgl", { antialias: false, alpha: false, powerPreference: "low-power" });
      if (!gl) return; // no WebGL: the CSS glow underneath stays

      const compile = (type: number, src: string) => {
        const s = gl.createShader(type)!;
        gl.shaderSource(s, src);
        gl.compileShader(s);
        return s;
      };
      const prog = gl.createProgram()!;
      gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
      gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
      gl.useProgram(prog);

      // One big triangle that covers the screen.
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      const loc = gl.getAttribLocation(prog, "p");
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
      const uR = gl.getUniformLocation(prog, "r");
      const uT = gl.getUniformLocation(prog, "t");
      const uM = gl.getUniformLocation(prog, "m");

      const mouse = { x: 0.7, y: 0.6, tx: 0.7, ty: 0.6 };
      const onMove = (e: PointerEvent) => {
        mouse.tx = e.clientX / window.innerWidth;
        mouse.ty = 1 - e.clientY / window.innerHeight;
      };

      const resize = () => {
        const scale = 0.5; // half resolution: it's a soft blur anyway, and much cheaper
        canvas.width = Math.max(1, Math.round(canvas.clientWidth * scale));
        canvas.height = Math.max(1, Math.round(canvas.clientHeight * scale));
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.uniform2f(uR, canvas.width, canvas.height);
      };
      resize();

      let raf = 0;
      let visible = true;
      const t0 = performance.now();
      const frame = (now: number) => {
        mouse.x += (mouse.tx - mouse.x) * 0.05; // ease the glow towards the pointer
        mouse.y += (mouse.ty - mouse.y) * 0.05;
        gl.uniform1f(uT, (now - t0) / 1000);
        gl.uniform2f(uM, mouse.x, mouse.y);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        raf = requestAnimationFrame(frame);
      };
      const play = () => {
        cancelAnimationFrame(raf);
        if (visible && !document.hidden) raf = requestAnimationFrame(frame);
      };
      const io = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        play();
      });
      io.observe(canvas);
      document.addEventListener("visibilitychange", play);
      window.addEventListener("resize", resize);
      window.addEventListener("pointermove", onMove);
      canvas.style.opacity = "1";
      play();

      stop = () => {
        cancelAnimationFrame(raf);
        io.disconnect();
        document.removeEventListener("visibilitychange", play);
        window.removeEventListener("resize", resize);
        window.removeEventListener("pointermove", onMove);
      };
    };

    // Wait for the entry gate to open (nothing to see behind it), then start when idle.
    const idle = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 300));
    let id = 0;
    const begin = () => {
      id = idle(start) as number;
    };
    const gateUp = !document.documentElement.classList.contains("gate-done");
    if (gateUp) window.addEventListener("gate:done", begin, { once: true });
    else begin();
    return () => {
      window.removeEventListener("gate:done", begin);
      window.cancelIdleCallback?.(id);
      stop();
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="absolute inset-0 -z-10 size-full opacity-0 transition-opacity duration-[2000ms]"
    />
  );
}
