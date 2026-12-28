/**
 * "800 lights": one dot per event. Scroll moves the dots through five formations:
 * scattered -> a conversation -> a floor plan -> a seated room -> the room lit, one seat brightest.
 */
const ROWS = 16;
const FIRST_ROW_SEATS = 35; // each row adds two seats: 35 + 37 + ... + 65 = 800
const HERO_ROW = 8;
const TAU = Math.PI * 2;
const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));

const clamp01 = (v) => Math.max(0, Math.min(1, v));
const smooth = (v) => v * v * (3 - 2 * v);

function random(seed) {
  const v = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return v - Math.floor(v);
}

function buildSeats() {
  const seats = [];
  for (let row = 0; row < ROWS; row += 1) {
    const count = FIRST_ROW_SEATS + row * 2;
    for (let i = 0; i < count; i += 1) {
      const t = i / (count - 1);
      const wedge = Math.min(2, Math.floor(t * 3)); // three seating blocks, two aisles
      const angle = Math.PI * (0.07 + t * 0.8 + wedge * 0.03);
      seats.push({ row, angle, hero: row === HERO_ROW && i === Math.floor(count * 0.6) });
    }
  }
  return seats;
}

export function initEventsLights() {
  const track = document.getElementById('events-track');
  const canvas = document.getElementById('events-canvas');
  const ctx = canvas && canvas.getContext('2d');
  if (!track || !ctx) return;

  const steps = Array.from(track.querySelectorAll('[data-events-step]'));
  const fills = Array.from(track.querySelectorAll('[data-events-fill]'));
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const seats = buildSeats();
  const total = seats.length;
  const heroIndex = seats.findIndex((s) => s.hero);

  let width = 0;
  let height = 0;
  let color = '#fff';
  let formations = [];
  let stageRadius = 0;
  let stageY = 0;
  let target = 0;
  let current = 0;
  let litIndex = heroIndex;
  let rafId = null;
  let lastTime = 0;

  const layout = () => {
    const cx = width / 2;
    const cy = height / 2;
    // Tall (phone) canvases get a deeper room and an upright floor plan
    const roomRx = Math.min(width * 0.49, height * 0.93);
    const roomRy = Math.min(roomRx * 1.55, height * 0.93);
    const planCols = width < height ? 25 : 40;
    const planRows = total / planCols;
    const discR = Math.min(width, height) * 0.34;
    const planGap = Math.min((width * 0.94) / (planCols - 1), (height * 0.85) / (planRows - 1));
    stageRadius = roomRx * 0.2;
    stageY = (height - roomRy) / 2;

    const scattered = [];
    const conversation = [];
    const plan = [];
    const room = [];

    seats.forEach((seat, i) => {
      scattered.push([random(i) * width, random(i + 1000) * height]);

      const discRadius = discR * Math.sqrt((i + 0.5) / total);
      conversation.push([
        cx + Math.cos(i * GOLDEN_ANGLE) * discRadius,
        cy + Math.sin(i * GOLDEN_ANGLE) * discRadius
      ]);

      plan.push([
        cx + ((i % planCols) - (planCols - 1) / 2) * planGap,
        cy + (Math.floor(i / planCols) - (planRows - 1) / 2) * planGap
      ]);

      const depth = 0.34 + (seat.row / (ROWS - 1)) * 0.66;
      room.push([
        cx - Math.cos(seat.angle) * roomRx * depth,
        stageY + Math.sin(seat.angle) * roomRy * depth
      ]);
    });

    formations = [scattered, conversation, plan, room, room];
  };

  const draw = () => {
    const from = Math.min(3, Math.floor(current));
    const local = current - from;
    const a = formations[from];
    const b = formations[from + 1];
    const lit = smooth(clamp01((current - 3) / 0.7));
    const dot = Math.max(1.05, Math.min(1.9, width / 640));

    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = color;
    ctx.strokeStyle = color;

    // The stage the room faces
    const stageIn = smooth(clamp01((current - 2.35) / 0.5));
    if (stageIn > 0) {
      ctx.globalAlpha = 0.5 * stageIn;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(width / 2 - stageRadius, stageY + 1);
      ctx.lineTo(width / 2 + stageRadius, stageY + 1);
      ctx.arc(width / 2, stageY + 1, stageRadius, 0, Math.PI);
      ctx.stroke();
    }

    for (let i = 0; i < total; i += 1) {
      const t = smooth(clamp01((local - random(i + 2000) * 0.22) / 0.55));
      const x = a[i][0] + (b[i][0] - a[i][0]) * t;
      const y = a[i][1] + (b[i][1] - a[i][1]) * t;
      const isLit = i === litIndex;
      // House lights come up row by row, moving back from the stage
      const rowLit = smooth(clamp01(lit * 2 - seats[i].row / ROWS));

      ctx.globalAlpha = isLit ? 0.5 + 0.5 * lit : 0.4 + 0.2 * rowLit;
      ctx.beginPath();
      ctx.arc(x, y, isLit ? dot * (1 + 2.2 * lit) : dot, 0, TAU);
      ctx.fill();

      if (isLit && lit > 0) {
        ctx.globalAlpha = 0.55 * lit;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(x, y, dot * 3.2 + 7 * lit, 0, TAU);
        ctx.stroke();
      }
    }
    ctx.globalAlpha = 1;
  };

  const renderSteps = () => {
    const active = Math.min(3, Math.floor(current + 0.02));
    steps.forEach((step, idx) => step.classList.toggle('is-active', idx === active));
    fills.forEach((fill, idx) => {
      fill.style.transform = `scaleX(${clamp01(current - idx).toFixed(4)})`;
    });
  };

  const tick = (now) => {
    // A frame's timestamp can precede the performance.now() taken when it was requested
    const dt = Math.max(0, Math.min(64, now - lastTime));
    lastTime = now;
    current += (target - current) * (1 - Math.exp(-dt / 110));
    if (Math.abs(target - current) < 0.0008) current = target;
    draw();
    renderSteps();
    rafId = current === target ? null : requestAnimationFrame(tick);
  };

  const requestTick = () => {
    if (rafId) return;
    lastTime = performance.now();
    rafId = requestAnimationFrame(tick);
  };

  const updateFromScroll = () => {
    if (reducedMotion.matches) return;
    const rect = track.getBoundingClientRect();
    const scrollable = Math.max(1, rect.height - window.innerHeight);
    // Finish slightly early so the lit room holds before the section releases
    const next = clamp01(-rect.top / scrollable / 0.92) * 4;
    if (next === target) return;
    target = next;
    requestTick();
  };

  const resize = () => {
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    width = rect.width;
    height = rect.height;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    layout();
    draw();
  };

  const updateColor = () => {
    color = getComputedStyle(canvas).color;
    if (width) draw();
  };

  const applyMotionPreference = () => {
    track.classList.toggle('is-live', !reducedMotion.matches);
    if (reducedMotion.matches) {
      target = 4;
      current = 4;
    }
    resize();
    updateFromScroll();
    renderSteps();
  };

  // Once the room is lit, the brightest seat follows the pointer: any seat can be the one
  canvas.addEventListener('pointermove', (event) => {
    if (event.pointerType !== 'mouse' || current < 3.6) return;
    const rect = canvas.getBoundingClientRect();
    const px = event.clientX - rect.left;
    const py = event.clientY - rect.top;
    let nearest = heroIndex;
    let best = 40 * 40;
    formations[4].forEach(([x, y], i) => {
      const d = (x - px) ** 2 + (y - py) ** 2;
      if (d < best) {
        best = d;
        nearest = i;
      }
    });
    if (nearest !== litIndex) {
      litIndex = nearest;
      draw();
    }
  });
  canvas.addEventListener('pointerleave', () => {
    litIndex = heroIndex;
    draw();
  });

  updateColor();
  applyMotionPreference();
  new ResizeObserver(resize).observe(canvas);
  reducedMotion.addEventListener('change', applyMotionPreference);
  window.addEventListener('theme-change', updateColor);
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', updateColor);
  window.addEventListener('scroll', updateFromScroll, { passive: true });
  window.addEventListener('resize', updateFromScroll, { passive: true });
}
