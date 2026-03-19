import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  radius: number;
  opacity: number;
  speed: number;
  dx: number;
  dy: number;
  phase: number;
  pulse: number;
}

export function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let particles: Particle[] = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = document.body.scrollHeight;
    };

    const createParticles = () => {
      const count = Math.floor((canvas.width * canvas.height) / 8000);
      particles = Array.from({ length: Math.min(count, 180) }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 1.5 + 0.3,
        opacity: Math.random() * 0.6 + 0.2,
        speed: Math.random() * 0.3 + 0.05,
        dx: (Math.random() - 0.5) * 0.4,
        dy: -(Math.random() * 0.2 + 0.05),
        phase: Math.random() * Math.PI * 2,
        pulse: Math.random() * 0.02 + 0.005,
      }));
    };

    const draw = (_time: number) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (const p of particles) {
        p.phase += p.pulse;
        const currentOpacity = p.opacity * (0.6 + 0.4 * Math.sin(p.phase));

        // Soft glow for larger stars
        if (p.radius > 1.2) {
          const grd = ctx.createRadialGradient(
            p.x,
            p.y,
            0,
            p.x,
            p.y,
            p.radius * 5,
          );
          grd.addColorStop(0, `rgba(247, 232, 199, ${currentOpacity})`);
          grd.addColorStop(1, "rgba(247, 232, 199, 0)");
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius * 5, 0, Math.PI * 2);
          ctx.fillStyle = grd;
          ctx.fill();
        }

        // Core star dot
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(247, 232, 199, ${currentOpacity})`;
        ctx.fill();

        // Drift
        p.x += p.dx;
        p.y += p.dy;

        // Wrap around
        if (p.y < -10) p.y = canvas.height + 10;
        if (p.x < -10) p.x = canvas.width + 10;
        if (p.x > canvas.width + 10) p.x = -10;
      }

      animId = requestAnimationFrame(draw);
    };

    resize();
    createParticles();
    animId = requestAnimationFrame(draw);

    const observer = new ResizeObserver(() => {
      resize();
      createParticles();
    });
    observer.observe(document.body);

    return () => {
      cancelAnimationFrame(animId);
      observer.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 0,
      }}
    />
  );
}
