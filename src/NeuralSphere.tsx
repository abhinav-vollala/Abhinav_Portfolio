import { useEffect, useRef } from 'react';

type Node = { x: number; y: number; z: number };

/** Evenly spread points on two spheres (an outer shell and a smaller core). */
function makeNodes() {
  const shell = (count: number, radius: number): Node[] =>
    Array.from({ length: count }, (_, i) => {
      const y = 1 - (2 * (i + 0.5)) / count;
      const ring = Math.sqrt(1 - y * y);
      const angle = i * Math.PI * (3 - Math.sqrt(5));
      return { x: Math.cos(angle) * ring * radius, y: y * radius, z: Math.sin(angle) * ring * radius };
    });
  return [...shell(90, 1), ...shell(30, 0.55)];
}

const gap = (a: Node, b: Node) => Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z);

/** A slowly turning 3D neural network. */
export default function NeuralSphere() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext('2d')!;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const nodes = makeNodes();

    // join every node to its three nearest neighbours
    const edges: [number, number][] = [];
    const seen = new Set<string>();
    nodes.forEach((a, i) => {
      nodes
        .map((b, j) => ({ j, d: gap(a, b) }))
        .filter(({ j }) => j !== i)
        .sort((p, q) => p.d - q.d)
        .slice(0, 3)
        .forEach(({ j }) => {
          const key = i < j ? `${i}-${j}` : `${j}-${i}`;
          if (!seen.has(key)) {
            seen.add(key);
            edges.push([i, j]);
          }
        });
    });

    const mouse = { x: 0, y: 0 };
    const tilt = { x: 0, y: 0 };
    let size = 0;
    let frame = 0;
    let turn = 0;

    const draw = () => {
      const dark = document.documentElement.dataset.theme !== 'light';
      const colour = dark ? '255,138,40' : '200,84,0';
      turn += still ? 0 : 0.0028;
      tilt.x += (mouse.x - tilt.x) * 0.04;
      tilt.y += (mouse.y - tilt.y) * 0.04;

      const spinY = turn + tilt.x * 0.6;
      const spinX = -0.25 + tilt.y * 0.4;
      const points = nodes.map(({ x, y, z }) => {
        const rx = x * Math.cos(spinY) - z * Math.sin(spinY);
        const rz = x * Math.sin(spinY) + z * Math.cos(spinY);
        const ry = y * Math.cos(spinX) - rz * Math.sin(spinX);
        const depth = y * Math.sin(spinX) + rz * Math.cos(spinX);
        const scale = 2.6 / (2.6 - depth); // closer points look bigger
        return {
          x: size / 2 + rx * scale * size * 0.37,
          y: size / 2 + ry * scale * size * 0.37,
          near: (depth + 1) / 2, // 0 = back, 1 = front
        };
      });

      ctx.clearRect(0, 0, size, size);
      ctx.globalCompositeOperation = dark ? 'lighter' : 'source-over';

      const core = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size * 0.5);
      core.addColorStop(0, `rgba(${colour},0.18)`);
      core.addColorStop(1, `rgba(${colour},0)`);
      ctx.fillStyle = core;
      ctx.fillRect(0, 0, size, size);

      ctx.lineWidth = 1;
      edges.forEach(([i, j]) => {
        const a = points[i];
        const b = points[j];
        ctx.strokeStyle = `rgba(${colour},${0.06 + ((a.near + b.near) / 2) ** 2 * 0.42})`;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      });

      points.forEach((p) => {
        const radius = 1 + p.near * 2.4;
        ctx.fillStyle = `rgba(${colour},${0.12 * p.near})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, radius * 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = `rgba(${colour},${0.3 + p.near * 0.7})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
        ctx.fill();
      });

      if (!still) frame = requestAnimationFrame(draw);
    };

    const resize = () => {
      cancelAnimationFrame(frame);
      const ratio = devicePixelRatio || 1;
      size = canvas.offsetWidth;
      canvas.width = canvas.height = size * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      draw();
    };
    const move = (e: globalThis.PointerEvent) => {
      mouse.x = e.clientX / innerWidth - 0.5;
      mouse.y = e.clientY / innerHeight - 0.5;
    };

    resize();
    addEventListener('resize', resize);
    addEventListener('pointermove', move);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener('resize', resize);
      removeEventListener('pointermove', move);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="aspect-square h-full max-w-full" />;
}
