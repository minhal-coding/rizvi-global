'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';

export function AmbientHills() {
  const host = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(false);
  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);
  useEffect(() => {
    const element = host.current;
    const target = canvas.current;
    if (!element || !target) return;
    if (window.matchMedia('(pointer: coarse)').matches) {
      element.dataset.rendered = 'fallback';
      let visible = false;
      const sync = () => {
        element.dataset.inView = String(visible && !document.hidden);
      };
      const observer = new IntersectionObserver((entries) => {
        visible = entries.some((entry) => entry.isIntersecting);
        sync();
      });
      observer.observe(element);
      document.addEventListener('visibilitychange', sync);
      return () => {
        observer.disconnect();
        document.removeEventListener('visibilitychange', sync);
      };
    }
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let disposed = false;
    let inView = false;
    let started = false;
    let cleanup: (() => void) | undefined;
    async function start() {
      if (started || preference.matches || disposed) return;
      started = true;
      try {
        const THREE = await import('three');
        if (disposed || preference.matches) {
          started = false;
          return;
        }
        const renderer = new THREE.WebGLRenderer({
          canvas: target!,
          alpha: true,
          antialias: false,
          powerPreference: 'low-power',
        });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.4));
        renderer.setClearColor(0x0d1723, 0);
        const lost = () => {
          element!.dataset.rendered = 'fallback';
        };
        target!.addEventListener('webglcontextlost', lost);
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(42, 1, 1, 1000);
        camera.position.set(5, 57, 165);
        camera.lookAt(0, 0, 0);
        const geometry = new THREE.PlaneGeometry(310, 200, 78, 48);
        geometry.rotateX(-Math.PI / 2);
        const uniforms = { time: { value: 0 } };
        const material = new THREE.ShaderMaterial({
          uniforms,
          wireframe: true,
          transparent: true,
          depthWrite: false,
          vertexShader: `uniform float time; varying float fade; void main(){ vec3 p=position; p.y+=sin(p.x*.027+time*.14)*12.+cos(p.z*.032-time*.10)*9.+sin((p.x+p.z)*.018+time*.08)*8.; fade=1.-smoothstep(60.,185.,length(p.xz)); gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }`,
          fragmentShader: `varying float fade; void main(){ gl_FragColor=vec4(.24,.48,.69,fade*.52); }`,
        });
        scene.add(new THREE.Mesh(geometry, material));
        const resize = new ResizeObserver(() => {
          const bounds = element!.getBoundingClientRect();
          if (!bounds.width || !bounds.height) return;
          renderer.setSize(bounds.width, bounds.height, false);
          camera.aspect = bounds.width / bounds.height;
          camera.updateProjectionMatrix();
        });
        resize.observe(element!);
        let last = 0;
        let elapsed = 0;
        renderer.setAnimationLoop((now) => {
          if (disposed || !inView || document.hidden || preference.matches || pausedRef.current) {
            last = now;
            return;
          }
          if (now - last < 1000 / 24) return;
          elapsed += Math.min((now - last) / 1000, 0.06);
          last = now;
          uniforms.time.value = elapsed;
          renderer.render(scene, camera);
          element!.dataset.rendered = 'true';
        });
        cleanup = () => {
          renderer.setAnimationLoop(null);
          target!.removeEventListener('webglcontextlost', lost);
          resize.disconnect();
          geometry.dispose();
          material.dispose();
          renderer.dispose();
        };
      } catch {
        element!.dataset.rendered = 'fallback';
      }
    }
    const observer = new IntersectionObserver(
      (entries) => {
        inView = entries.some((entry) => entry.isIntersecting);
        if (inView) void start();
      },
      { rootMargin: '80px' },
    );
    observer.observe(element);
    const change = () => {
      if (!preference.matches && inView) void start();
    };
    preference.addEventListener('change', change);
    return () => {
      disposed = true;
      observer.disconnect();
      preference.removeEventListener('change', change);
      cleanup?.();
    };
  }, []);
  return (
    <div ref={host} className="ambient-hills" data-paused={paused ? 'true' : 'false'}>
      <svg className="hills-fallback" viewBox="0 0 900 400" fill="none" aria-hidden="true">
        {Array.from({ length: 17 }, (_, i) => (
          <path
            key={i}
            d={`M0 ${280 + i * 6} C220 ${90 + i * 9} 360 ${410 - i * 5} 540 ${205 + i * 4} S750 ${80 + i * 10} 900 ${150 + i * 7}`}
            stroke="currentColor"
            strokeWidth=".7"
          />
        ))}
      </svg>
      <canvas ref={canvas} aria-hidden="true" />
      <div className="ambient-sparkles" aria-hidden="true">
        {Array.from({ length: 18 }, (_, i) => (
          <span
            key={i}
            style={
              {
                '--spark-x': `${(i * 37 + 11) % 100}%`,
                '--spark-y': `${(i * 23 + 17) % 100}%`,
                '--spark-delay': `${i * -0.37}s`,
              } as CSSProperties
            }
          />
        ))}
      </div>
      <button
        className="motion-toggle"
        type="button"
        aria-pressed={paused}
        onClick={() => setPaused((value) => !value)}
        aria-label={paused ? 'Play background animation' : 'Pause background animation'}
      >
        <svg width="14" height="14" viewBox="0 0 20 20" aria-hidden="true">
          {paused ? (
            <path d="m6 4 10 6-10 6Z" fill="currentColor" />
          ) : (
            <path d="M6 4v12M14 4v12" stroke="currentColor" strokeWidth="2" />
          )}
        </svg>
        <span>{paused ? 'Play motion' : 'Pause motion'}</span>
      </button>
    </div>
  );
}
