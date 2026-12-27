import { useEffect, useRef } from 'react';
import { THEME_OPTIONS, type ThemeId } from '../data/profile';

interface NodePoint {
  bx: number;
  by: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  phase: number;
  isSignal: boolean;
}

interface Ripple {
  x: number;
  y: number;
  r: number;
  life: number;
}

export function NeuralField({ theme }: { theme: ThemeId }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const themeRef = useRef(theme);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let width = 0;
    let height = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const mouse = { x: -9999, y: -9999, active: false };
    let nodes: NodePoint[] = [];
    const ripples: Ripple[] = [];

    const buildNodes = () => {
      nodes = [];
      const cols = Math.max(8, Math.floor(width / 62));
      const rows = Math.max(6, Math.floor(height / 62));
      const stepX = width / (cols - 1 || 1);
      const stepY = height / (rows - 1 || 1);

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const bx = c * stepX + (Math.random() - 0.5) * 16;
          const by = r * stepY + (Math.random() - 0.5) * 16;
          nodes.push({
            bx,
            by,
            x: bx,
            y: by,
            vx: 0,
            vy: 0,
            phase: Math.random() * Math.PI * 2,
            isSignal: Math.random() < 0.16,
          });
        }
      }
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildNodes();
    };

    resize();
    window.addEventListener('resize', resize);

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active =
        mouse.x >= -30 && mouse.x <= width + 30 && mouse.y >= -30 && mouse.y <= height + 30;
    };

    const onClick = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      ripples.push({ x, y, r: 4, life: 1 });
      // impulse on nearby nodes
      for (const n of nodes) {
        const dx = n.x - x;
        const dy = n.y - y;
        const dist = Math.hypot(dx, dy);
        if (dist < 180 && dist > 0.001) {
          const kick = (1 - dist / 180) * 11;
          n.vx += (dx / dist) * kick;
          n.vy += (dy / dist) * kick;
        }
      }
    };

    const onLeave = () => {
      mouse.active = false;
    };

    window.addEventListener('mousemove', onMove);
    canvas.addEventListener('click', onClick);
    canvas.addEventListener('mouseleave', onLeave);

    let t = 0;
    const render = () => {
      t += 0.013;
      ctx.clearRect(0, 0, width, height);

      const palette = THEME_OPTIONS.find((o) => o.id === themeRef.current) || THEME_OPTIONS[0];
      const inkRGB = palette.canvasInkRGB;
      const accentRGB = palette.canvasAccentRGB;

      // Update ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.r += 4.6;
        rp.life -= 0.022;
        if (rp.life <= 0) {
          ripples.splice(i, 1);
          continue;
        }
        ctx.strokeStyle = `rgba(${accentRGB},${rp.life * 0.6})`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Physics update
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        let tx = n.bx + Math.sin(t + n.phase) * 7;
        let ty = n.by + Math.cos(t * 0.85 + n.phase) * 7;

        if (mouse.active) {
          const dx = n.x - mouse.x;
          const dy = n.y - mouse.y;
          const dist = Math.hypot(dx, dy);
          const radius = 155;
          if (dist < radius && dist > 0.001) {
            const force = (1 - dist / radius) * 30;
            tx += (dx / dist) * force;
            ty += (dy / dist) * force;
          }
        }

        n.vx += (tx - n.x) * 0.085;
        n.vy += (ty - n.y) * 0.085;
        n.vx *= 0.82;
        n.vy *= 0.82;
        n.x += n.vx;
        n.y += n.vy;
      }

      // Edges
      const maxDist = 98;
      ctx.lineWidth = 1;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < maxDist) {
            const nearMouse =
              mouse.active &&
              (Math.hypot(a.x - mouse.x, a.y - mouse.y) < 135 ||
                Math.hypot(b.x - mouse.x, b.y - mouse.y) < 135);
            const alpha = (1 - d / maxDist) * (nearMouse ? 0.65 : 0.16);
            ctx.strokeStyle = nearMouse
              ? `rgba(${accentRGB},${alpha})`
              : `rgba(${inkRGB},${alpha})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // Nodes
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const distM = mouse.active ? Math.hypot(n.x - mouse.x, n.y - mouse.y) : 9999;
        const hot = distM < 135;
        const pulse = n.isSignal ? 0.5 + 0.5 * Math.sin(t * 2.8 + n.phase) : 0;

        ctx.beginPath();
        ctx.arc(n.x, n.y, hot ? 3.4 : n.isSignal ? 2.5 + pulse * 1.2 : 1.7, 0, Math.PI * 2);
        if (hot || n.isSignal) {
          ctx.fillStyle = hot
            ? `rgba(${accentRGB},0.96)`
            : `rgba(${accentRGB},${0.35 + pulse * 0.5})`;
        } else {
          ctx.fillStyle = `rgba(${inkRGB},0.36)`;
        }
        ctx.fill();
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
      canvas.removeEventListener('click', onClick);
      canvas.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="h-full w-full block cursor-crosshair"
      aria-label="Interactive neural graph — move cursor or click to emit signal ripple"
    />
  );
}
