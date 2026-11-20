const WHEEL_RADIUS = 460;
const INNER_ORBIT_RADIUS = 420;
const OUTER_ORBIT_RADIUS = 496;

function buildWheelSvg(capabilities) {
  // 36 fine degree ticks every 10deg around the primary circumference
  const ticks = Array.from({ length: 36 }, (_, i) => {
    const deg = i * 10;
    const rad = (deg * Math.PI) / 180;
    const isMajor = deg % 60 === 0;
    const r1 = isMajor ? INNER_ORBIT_RADIUS : WHEEL_RADIUS - 8;
    const r2 = WHEEL_RADIUS;
    const x1 = (r1 * Math.cos(rad)).toFixed(2);
    const y1 = (r1 * Math.sin(rad)).toFixed(2);
    const x2 = (r2 * Math.cos(rad)).toFixed(2);
    const y2 = (r2 * Math.sin(rad)).toFixed(2);
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="bs-wheel__tick${
      isMajor ? ' bs-wheel__tick--major' : ''
    }" />`;
  }).join('');

  // 6 Capability markers distributed evenly at 60-degree intervals
  const nodes = capabilities
    .map((cap, idx) => {
      const deg = idx * 60;
      const rad = (deg * Math.PI) / 180;
      const x = (WHEEL_RADIUS * Math.cos(rad)).toFixed(2);
      const y = (WHEEL_RADIUS * Math.sin(rad)).toFixed(2);

      // Position the number label slightly outside the circumference along the radial vector
      const labelRadius = WHEEL_RADIUS + 34;
      const lx = (labelRadius * Math.cos(rad) - WHEEL_RADIUS * Math.cos(rad)).toFixed(2);
      const ly = (labelRadius * Math.sin(rad) - WHEEL_RADIUS * Math.sin(rad)).toFixed(2);

      const isActive = idx === 0;

      return `
        <g
          class="bs-wheel__node${isActive ? ' is-active' : ''}"
          data-wheel-node="${idx}"
          transform="translate(${x}, ${y})"
        >
          <circle class="bs-wheel__node-Pulse" cx="0" cy="0" r="14" />
          <circle class="bs-wheel__node-dot" cx="0" cy="0" r="5.5" />
          <g class="bs-wheel__node-num-pos" transform="translate(${lx}, ${ly})">
            <g class="bs-wheel__node-counter-rot" data-wheel-counter-rot>
              <text
                class="bs-wheel__node-num"
                x="0"
                y="-8"
                text-anchor="middle"
                dominant-baseline="central"
              >${cap.number}</text>
            </g>
          </g>
        </g>`;
    })
    .join('');

  return `
    <svg
      class="bs-wheel__svg"
      viewBox="-560 -560 1120 1120"
      aria-hidden="true"
      focusable="false"
    >
      <!-- Non-rotating subtle outer & inner reference rings -->
      <circle class="bs-wheel__orbit-outer" cx="0" cy="0" r="${OUTER_ORBIT_RADIUS}" />
      <circle class="bs-wheel__orbit-inner" cx="0" cy="0" r="${INNER_ORBIT_RADIUS}" />

      <!-- Fixed 3 o'clock focal registration line at apex (x = 460, y = 0) -->
      <line
        class="bs-wheel__focal-connector"
        x1="${WHEEL_RADIUS + 18}"
        y1="0"
        x2="${WHEEL_RADIUS + 82}"
        y2="0"
      />
      <circle
        class="bs-wheel__focal-reticle"
        cx="${WHEEL_RADIUS}"
        cy="0"
        r="19"
      />

      <!-- Rotating Circular Track + 6 Equally Distributed Capability Points -->
      <g class="bs-wheel__rotor" id="bs-wheel-rotor">
        <circle class="bs-wheel__track" cx="0" cy="0" r="${WHEEL_RADIUS}" />
        <g class="bs-wheel__ticks">${ticks}</g>
        <g class="bs-wheel__nodes">${nodes}</g>
      </g>
    </svg>
  `;
}

export function renderBusinessStrategy(content) {
  const bs = content.businessStrategy;

  const stagePanels = bs.capabilities
    .map((cap, idx) => {
      const isActive = idx === 0;
      const paragraphsHtml = cap.paragraphs
        .map((p) => `<p class="bs-panel__paragraph">${p}</p>`)
        .join('');

      const keywordsHtml = cap.keywords
        .map(
          (kw, kIdx) =>
            `<li class="bs-panel__keyword" style="--kw-idx: ${kIdx};">${kw}</li>`
        )
        .join('');

      return `
        <article
          id="${cap.id}"
          class="bs-panel${isActive ? ' is-active' : ''}"
          data-bs-panel="${idx}"
          aria-hidden="${isActive ? 'false' : 'true'}"
        >
          <div class="bs-panel__meta">
            <span class="bs-panel__index">${cap.number} / 06</span>
          </div>

          <h3 class="bs-panel__title">${cap.title}</h3>

          <p class="bs-panel__statement">${cap.shortThought}</p>

          <div class="bs-panel__narrative">
            ${paragraphsHtml}
          </div>

          <ul class="bs-panel__keywords" aria-label="${cap.title} keywords">
            ${keywordsHtml}
          </ul>
        </article>`;
    })
    .join('');

  const progressDots = bs.capabilities
    .map(
      (cap, idx) => `
        <button
          type="button"
          class="bs-progress__dot${idx === 0 ? ' is-active' : ''}"
          data-bs-dot="${idx}"
          aria-label="Go to capability ${cap.number}: ${cap.title}"
        ></button>`
    )
    .join('');

  return `
    <section
      id="business-strategy"
      tabindex="-1"
      class="bs-section"
      aria-labelledby="bs-main-headline"
    >
      <!-- 1. Editorial Section Introduction -->
      <div class="bs-intro">
        <div class="bs-intro__grid">
          <div class="bs-intro__eyebrow-col">
            <span class="bs-eyebrow">${bs.eyebrow}</span>
          </div>

          <div class="bs-intro__content-col">
            <h2 id="bs-main-headline" class="bs-headline">
              ${bs.headline}
            </h2>
            <p class="bs-subheadline">
              ${bs.supportingCopy}
            </p>
          </div>
        </div>
      </div>

      <!-- 2. Scroll-Driven Sticky Rotating Wheel Experience -->
      <div class="bs-wheel-scroll-track" id="bs-wheel-scroll-track">
        <div class="bs-wheel-sticky">
          <!-- Top Eyebrow Anchor Inside Sticky Viewport -->
          <div class="bs-sticky-topbar">
            <span class="bs-sticky-topbar__eyebrow">${bs.eyebrow}</span>
            <span class="bs-sticky-topbar__counter" data-bs-top-counter>01 / 06</span>
          </div>

          <!-- Main Composition: Left Cropped Wheel + Right Active Capability -->
          <div class="bs-wheel-stage">
            <!-- LEFT: Oversized Circular Wheel (Partially Outside Left Viewport) -->
            <div class="bs-wheel-container" id="bs-wheel-container">
              ${buildWheelSvg(bs.capabilities)}
            </div>

            <!-- RIGHT: Active Capability Content Stage (Aligned with 3 o'clock Focal Point) -->
            <div class="bs-content-stage">
              <div class="bs-panels-stack">
                ${stagePanels}
              </div>
            </div>
          </div>

          <!-- Bottom-Right Scroll & Progress Indicator ([ SCROLL TO EXPLORE ] -> 01 — 06) -->
          <div class="bs-scroll-hud" id="bs-scroll-hud" data-hud-state="prompt">
            <div class="bs-scroll-hud__prompt">
              <span>[ SCROLL TO EXPLORE ]</span>
            </div>

            <div class="bs-scroll-hud__progress">
              <span class="bs-progress__num" data-bs-progress-num>01</span>
              <div class="bs-progress__bar-track" aria-hidden="true">
                <div class="bs-progress__bar-fill" id="bs-progress-bar-fill"></div>
              </div>
              <span class="bs-progress__total">06</span>
              <div class="bs-progress__dots">
                ${progressDots}
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 3. Concluding Statement & Natural Transition Into Next Section -->
      <div class="bs-ending">
        <div class="bs-ending__grid">
          <div class="bs-ending__thought-col">
            <p class="bs-ending__headline">${bs.ending.headline}</p>
            <p class="bs-ending__subcopy">${bs.ending.subcopy}</p>
          </div>

          <div class="bs-ending__cta-col">
            <a class="bs-ending__cta" href="${bs.ending.ctaHref}">
              <span class="bs-ending__cta-meta">NEXT SECTION</span>
              <span class="bs-ending__cta-row">
                <span class="bs-ending__cta-label">${bs.ending.ctaLabel}</span>
                <span class="bs-ending__cta-arrow" aria-hidden="true">→</span>
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  `;
}
