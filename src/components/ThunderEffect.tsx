import { useEffect, useRef } from "react";

interface BoltSegment {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  width: number;
  alpha: number;
}

interface LightningBolt {
  segments: BoltSegment[];
  life: number;
  maxLife: number;
  flashAlpha: number;
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  decay: number;
  color: string;
}

function generateBoltSegments(
  startX: number,
  startY: number,
  endX: number,
  endY: number,
  displace: number,
  width: number,
  depth = 0
): BoltSegment[] {
  if (displace < 4 || depth > 5) {
    return [{ x1: startX, y1: startY, x2: endX, y2: endY, width, alpha: 1 }];
  }

  const midX = (startX + endX) / 2 + (Math.random() - 0.5) * displace;
  const midY = (startY + endY) / 2 + (Math.random() - 0.5) * displace * 0.45;

  const left = generateBoltSegments(
    startX,
    startY,
    midX,
    midY,
    displace * 0.55,
    width,
    depth + 1
  );
  const right = generateBoltSegments(
    midX,
    midY,
    endX,
    endY,
    displace * 0.55,
    width,
    depth + 1
  );

  // Occasional fork branch
  if (depth < 3 && Math.random() < 0.38) {
    const branchAngle = (Math.random() - 0.5) * 1.4;
    const branchLen = displace * (1.2 + Math.random() * 0.9);
    const bx = midX + Math.sin(branchAngle) * branchLen;
    const by = midY + Math.abs(Math.cos(branchAngle)) * branchLen * 0.85;
    const branch = generateBoltSegments(
      midX,
      midY,
      bx,
      by,
      displace * 0.45,
      Math.max(0.7, width * 0.55),
      depth + 2
    );
    return [...left, ...right, ...branch];
  }

  return [...left, ...right];
}

export default function ThunderEffect() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    let animationFrameId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const bolts: LightningBolt[] = [];
    const sparks: Spark[] = [];

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const spawnSparks = (x: number, y: number, count: number) => {
      const colors = ["#38BDF8", "#00D4FF", "#E0F2FE", "#F59E0B"];
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 1.2 + Math.random() * 4.2;
        sparks.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.6,
          size: 1 + Math.random() * 2.2,
          alpha: 0.9,
          decay: 0.02 + Math.random() * 0.03,
          color: colors[Math.floor(Math.random() * colors.length)],
        });
      }
    };

    const spawnSkyBolt = (targetX?: number, targetY?: number, intense = false) => {
      const boltCount = intense ? 2 : 1;
      for (let b = 0; b < boltCount; b++) {
        const startX =
          targetX !== undefined
            ? targetX + (Math.random() - 0.5) * 180
            : width * (0.15 + Math.random() * 0.7);
        const startY = 0;
        const endX = targetX ?? startX + (Math.random() - 0.5) * 260;
        const endY = targetY ?? height * (0.45 + Math.random() * 0.4);

        const segments = generateBoltSegments(
          startX,
          startY,
          endX,
          endY,
          intense ? 150 : 110,
          intense ? 3.4 : 2.3
        );

        bolts.push({
          segments,
          life: 0,
          maxLife: intense ? 34 : 22,
          flashAlpha: intense ? 0.16 : 0.06,
        });
      }

      spawnSparks(
        targetX ?? width * 0.5,
        targetY ?? height * 0.5,
        intense ? 30 : 12
      );
    };

    const spawnClickArc = (x: number, y: number) => {
      // Short radial electric arcs from click point
      const arcCount = 2 + Math.floor(Math.random() * 2);
      for (let i = 0; i < arcCount; i++) {
        const angle = Math.random() * Math.PI * 2;
        const len = 45 + Math.random() * 75;
        const endX = x + Math.cos(angle) * len;
        const endY = y + Math.sin(angle) * len;
        bolts.push({
          segments: generateBoltSegments(x, y, endX, endY, 32, 1.6, 1),
          life: 0,
          maxLife: 14,
          flashAlpha: 0.03,
        });
      }
      spawnSparks(x, y, 12);
    };

    const handleClick = (e: MouseEvent) => {
      spawnClickArc(e.clientX, e.clientY);
    };

    const handleCustomStrike = (e: Event) => {
      const detail = (e as CustomEvent<{ x?: number; y?: number }>).detail;
      spawnSkyBolt(
        detail?.x ?? width * 0.5,
        detail?.y ?? height * 0.65,
        true
      );
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("click", handleClick);
    window.addEventListener("thor-thunder-strike", handleCustomStrike);

    // Initial subtle welcome strike shortly after load
    const initialTimer = window.setTimeout(() => {
      spawnSkyBolt(width * 0.72, height * 0.55, false);
    }, 1400);

    let nextAmbientTime = performance.now() + 4200;

    const render = (now: number) => {
      ctx.clearRect(0, 0, width, height);

      if (now >= nextAmbientTime) {
        spawnSkyBolt();
        nextAmbientTime = now + 4500 + Math.random() * 4500;
      }

      // Draw active lightning bolts
      for (let i = bolts.length - 1; i >= 0; i--) {
        const bolt = bolts[i];
        bolt.life += 1;
        const progress = bolt.life / bolt.maxLife;
        const opacity = Math.max(0, 1 - progress);

        // Subtle storm sky flash
        if (bolt.life <= 4 && bolt.flashAlpha > 0) {
          ctx.fillStyle = `rgba(56, 189, 248, ${bolt.flashAlpha * (1 - bolt.life / 5)})`;
          ctx.fillRect(0, 0, width, height);
        }

        ctx.save();
        ctx.lineCap = "round";
        ctx.lineJoin = "round";

        // Outer electric cyan glow
        ctx.shadowColor = "#00D4FF";
        ctx.shadowBlur = 18;
        ctx.strokeStyle = `rgba(56, 189, 248, ${opacity * 0.85})`;
        for (const seg of bolt.segments) {
          ctx.lineWidth = seg.width * 2.1;
          ctx.beginPath();
          ctx.moveTo(seg.x1, seg.y1);
          ctx.lineTo(seg.x2, seg.y2);
          ctx.stroke();
        }

        // Inner white-hot plasma core
        ctx.shadowBlur = 6;
        ctx.strokeStyle = `rgba(240, 249, 255, ${opacity})`;
        for (const seg of bolt.segments) {
          ctx.lineWidth = Math.max(0.6, seg.width * 0.75);
          ctx.beginPath();
          ctx.moveTo(seg.x1, seg.y1);
          ctx.lineTo(seg.x2, seg.y2);
          ctx.stroke();
        }
        ctx.restore();

        if (bolt.life >= bolt.maxLife) {
          bolts.splice(i, 1);
        }
      }

      // Draw crackling sparks
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vy += 0.04;
        s.alpha -= s.decay;

        if (s.alpha <= 0) {
          sparks.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = s.alpha;
        ctx.fillStyle = s.color;
        ctx.shadowColor = s.color;
        ctx.shadowBlur = 8;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.clearTimeout(initialTimer);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("click", handleClick);
      window.removeEventListener("thor-thunder-strike", handleCustomStrike);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[45] h-full w-full"
    />
  );
}
