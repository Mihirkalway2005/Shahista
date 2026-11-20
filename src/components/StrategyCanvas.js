export function initStrategyCanvas() {
  const canvas = document.getElementById('strategy-visual-canvas');
  if (!canvas) return null;

  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  let activeMode = 0;
  let transitionProgress = 1;
  let prevMode = 0;

  let width = 560;
  let height = 420;

  const resize = () => {
    const rect = canvas.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = rect.width;
    height = rect.height;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  resize();
  window.addEventListener('resize', resize, { passive: true });

  function drawMode(mode, t, alpha) {
    if (alpha <= 0.01) return;
    ctx.save();
    ctx.globalAlpha = alpha;

    const cx = width * 0.5;
    const cy = height * 0.5;
    const minDim = Math.min(width, height);

    // Subtle background architectural crosshairs
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.06)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, cy);
    ctx.lineTo(width, cy);
    ctx.moveTo(cx, 0);
    ctx.lineTo(cx, height);
    ctx.stroke();

    if (mode === 0) {
      // 01 — BUSINESS DEVELOPMENT: Expanding opportunity trajectories & doorways
      const count = 7;
      for (let i = 0; i < count; i++) {
        const progress = ((t * 0.18 + i / count) % 1);
        const radius = progress * minDim * 0.44;
        const ringAlpha = Math.sin(progress * Math.PI) * 0.55;

        ctx.strokeStyle = `rgba(255, 255, 255, ${ringAlpha.toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(cx - minDim * 0.14 + progress * minDim * 0.28, cy, radius, -0.75, 0.75);
        ctx.stroke();
      }

      // Directional trajectory vector
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.72)';
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.moveTo(width * 0.18, cy + minDim * 0.16);
      ctx.quadraticCurveTo(cx, cy - minDim * 0.04, width * 0.82, cy - minDim * 0.18);
      ctx.stroke();

      // Anchor nodes
      const pts = [
        [width * 0.18, cy + minDim * 0.16],
        [cx, cy + minDim * 0.01],
        [width * 0.82, cy - minDim * 0.18]
      ];
      pts.forEach(([px, py], idx) => {
        ctx.fillStyle = idx === 2 ? '#FFFFFF' : 'rgba(255, 255, 255, 0.65)';
        ctx.beginPath();
        ctx.arc(px, py, idx === 2 ? 3.5 : 2.5, 0, Math.PI * 2);
        ctx.fill();
      });
    } else if (mode === 1) {
      // 02 — SALES & RELATIONSHIP BUILDING: Harmonic overlapping orbits in resonance
      const r = minDim * 0.24;
      const offset = Math.sin(t * 0.55) * minDim * 0.045 + minDim * 0.095;

      const centers = [
        [cx - offset, cy],
        [cx + offset, cy]
      ];

      centers.forEach(([ox, oy], idx) => {
        ctx.strokeStyle = idx === 0 ? 'rgba(255, 255, 255, 0.52)' : 'rgba(255, 255, 255, 0.78)';
        ctx.lineWidth = 1.15;
        ctx.beginPath();
        ctx.arc(ox, oy, r, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
        ctx.beginPath();
        ctx.arc(ox, oy, r * 0.62, 0, Math.PI * 2);
        ctx.stroke();

        const angle = t * 0.7 * (idx === 0 ? 1 : -1) + idx * Math.PI;
        const nx = ox + Math.cos(angle) * r;
        const ny = oy + Math.sin(angle) * r;
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(nx, ny, 3, 0, Math.PI * 2);
        ctx.fill();
      });

      // Shared trust bridge at intersection
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(cx, cy, 3.5, 0, Math.PI * 2);
      ctx.fill();
    } else if (mode === 2) {
      // 03 — STRATEGY & PROBLEM SOLVING: Multiple angles converging into clarity
      const rays = 9;
      const targetX = width * 0.78;
      const targetY = cy;

      for (let i = 0; i < rays; i++) {
        const norm = i / (rays - 1) - 0.5;
        const startX = width * 0.18;
        const startY = cy + norm * minDim * 0.56;
        const wave = Math.sin(t * 0.8 + i * 0.7) * 14;

        ctx.strokeStyle =
          i === 4 ? 'rgba(255, 255, 255, 0.85)' : 'rgba(255, 255, 255, 0.24)';
        ctx.lineWidth = i === 4 ? 1.4 : 1;
        ctx.beginPath();
        ctx.moveTo(startX, startY);
        ctx.bezierCurveTo(
          cx - 30,
          startY * 0.6 + cy * 0.4 + wave,
          cx + 40,
          cy + norm * 16,
          targetX,
          targetY
        );
        ctx.stroke();
      }

      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(targetX, targetY, 4, 0, Math.PI * 2);
      ctx.fill();
    } else if (mode === 3) {
      // 04 — PARTNERSHIPS & NETWORKS: Living relational ecosystem graph
      const nodes = [
        [cx - minDim * 0.26, cy - minDim * 0.12],
        [cx - minDim * 0.08, cy - minDim * 0.24],
        [cx - minDim * 0.1, cy + minDim * 0.18],
        [cx + minDim * 0.08, cy - minDim * 0.02],
        [cx + minDim * 0.25, cy - minDim * 0.18],
        [cx + minDim * 0.24, cy + minDim * 0.16]
      ].map(([bx, by], i) => [
        bx + Math.sin(t * 0.65 + i * 1.3) * 8,
        by + Math.cos(t * 0.55 + i * 1.7) * 8
      ]);

      const edges = [
        [0, 1],
        [0, 2],
        [1, 3],
        [2, 3],
        [1, 4],
        [3, 4],
        [3, 5],
        [2, 5],
        [4, 5]
      ];

      ctx.strokeStyle = 'rgba(255, 255, 255, 0.28)';
      ctx.lineWidth = 1;
      edges.forEach(([a, b]) => {
        ctx.beginPath();
        ctx.moveTo(nodes[a][0], nodes[a][1]);
        ctx.lineTo(nodes[b][0], nodes[b][1]);
        ctx.stroke();
      });

      nodes.forEach(([nx, ny], idx) => {
        ctx.fillStyle = idx === 3 ? '#FFFFFF' : 'rgba(255, 255, 255, 0.72)';
        ctx.beginPath();
        ctx.arc(nx, ny, idx === 3 ? 4 : 2.8, 0, Math.PI * 2);
        ctx.fill();
      });
    } else if (mode === 4) {
      // 05 — COMMUNITY & EXPERIENCES: Concentric gathering arena & satellites
      const rings = 4;
      for (let i = 1; i <= rings; i++) {
        const rad = i * minDim * 0.085 + Math.sin(t * 0.7 - i * 0.5) * 3;
        ctx.strokeStyle = `rgba(255, 255, 255, ${(0.65 - i * 0.12).toFixed(2)})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.stroke();

        const satellites = i + 2;
        for (let s = 0; s < satellites; s++) {
          const ang = (s / satellites) * Math.PI * 2 + t * 0.25 * (i % 2 === 0 ? 1 : -1);
          const sx = cx + Math.cos(ang) * rad;
          const sy = cy + Math.sin(ang) * rad;
          ctx.fillStyle = 'rgba(255, 255, 255, 0.78)';
          ctx.beginPath();
          ctx.arc(sx, sy, 2.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(cx, cy, 4, 0, Math.PI * 2);
      ctx.fill();
    } else if (mode === 5) {
      // 06 — EXECUTION: Precision sequential cadence & milestone lock
      const steps = 6;
      const trackWidth = width * 0.66;
      const startX = (width - trackWidth) * 0.5;
      const spacing = trackWidth / (steps - 1);

      ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(startX, cy);
      ctx.lineTo(startX + trackWidth, cy);
      ctx.stroke();

      const activePulse = ((t * 0.45) % 1) * trackWidth;
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(startX, cy);
      ctx.lineTo(startX + activePulse, cy);
      ctx.stroke();

      for (let i = 0; i < steps; i++) {
        const x = startX + i * spacing;
        const barH = (24 + i * 14) + Math.sin(t * 1.1 + i * 0.6) * 6;
        const isReached = i * spacing <= activePulse + 8;

        ctx.strokeStyle = isReached
          ? 'rgba(255, 255, 255, 0.78)'
          : 'rgba(255, 255, 255, 0.22)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(x, cy - barH * 0.5);
        ctx.lineTo(x, cy + barH * 0.5);
        ctx.stroke();

        ctx.fillStyle = isReached ? '#FFFFFF' : 'rgba(255, 255, 255, 0.35)';
        ctx.beginPath();
        ctx.arc(x, cy - barH * 0.5, 2.6, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    ctx.restore();
  }

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const startTime = performance.now();

  function render(now) {
    const t = prefersReducedMotion.matches ? 1.2 : (now - startTime) * 0.001;
    ctx.clearRect(0, 0, width, height);

    if (transitionProgress < 1) {
      transitionProgress = Math.min(1, transitionProgress + 0.06);
      const ease = 1 - Math.pow(1 - transitionProgress, 3);
      drawMode(prevMode, t, 1 - ease);
      drawMode(activeMode, t, ease);
    } else {
      drawMode(activeMode, t, 1);
    }

    if (!prefersReducedMotion.matches) {
      requestAnimationFrame(render);
    }
  }

  requestAnimationFrame(render);

  return {
    setMode(nextMode) {
      if (nextMode === activeMode) return;
      prevMode = activeMode;
      activeMode = nextMode;
      transitionProgress = 0;
      if (prefersReducedMotion.matches) {
        transitionProgress = 1;
        render(performance.now());
      }
    }
  };
}
