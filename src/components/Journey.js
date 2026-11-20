function renderStageVisual(chapter, idx) {
  return `
    <div class="journey-shift" data-journey-visual="${idx}">
      <div class="journey-shift__col journey-shift__col--transition">
        <span class="journey-shift__label">THE SHIFT</span>
        <div class="journey-shift__flow">
          <span class="journey-shift__from">${chapter.shiftFrom}</span>
          <span class="journey-shift__arrow" aria-hidden="true">→</span>
          <span class="journey-shift__to">${chapter.shiftTo}</span>
        </div>
      </div>

      <div class="journey-shift__col journey-shift__col--principle">
        <span class="journey-shift__label">CARRIED FORWARD</span>
        <p class="journey-shift__principle">${chapter.principle}</p>
      </div>
    </div>
  `;
}

export function renderJourney(content) {
  const j = content.journey;

  const progressSteps = j.chapters
    .map(
      (ch, idx) => `
        <button
          type="button"
          class="journey-indicator__step${idx === 0 ? ' is-active' : ''}"
          data-journey-nav="${idx}"
          aria-label="Go to chapter ${ch.number}: ${ch.word}"
          aria-current="${idx === 0 ? 'step' : 'false'}"
        >
          <span class="journey-indicator__num">${ch.number}</span>
          <span class="journey-indicator__line" aria-hidden="true">
            <span class="journey-indicator__line-fill" data-journey-line-fill="${idx}"></span>
          </span>
        </button>`
    )
    .join('');

  const chaptersHtml = j.chapters
    .map((ch, idx) => {
      const isActive = idx === 0;
      const conceptsHtml = ch.concepts
        .map(
          (concept, cIdx) =>
            `<li class="journey-concept" style="--c-idx: ${cIdx};">${concept}</li>`
        )
        .join('');

      return `
        <article
          class="journey-chapter journey-chapter--${ch.visualType}${isActive ? ' is-active' : ''}"
          data-journey-chapter="${idx}"
          aria-hidden="${isActive ? 'false' : 'true'}"
        >
          <!-- LEFT SIDE: Story Identifier -->
          <div class="journey-chapter__left">
            <div class="journey-chapter__meta" data-j-num="${idx}">
              <span class="journey-chapter__number">${ch.number}</span>
              <span class="journey-chapter__divider" aria-hidden="true">—</span>
              <span class="journey-chapter__subthought">${ch.subthought}</span>
            </div>

            <div class="journey-chapter__word-mask">
              <h3 class="journey-chapter__word" data-j-title="${idx}">${ch.word}</h3>
            </div>
          </div>

          <!-- RIGHT SIDE: Story Content & Editorial Shift Ledger -->
          <div class="journey-chapter__right">
            <div class="journey-chapter__narrative" data-j-narrative="${idx}">
              <p class="journey-chapter__theme">${ch.theme}</p>
              <p class="journey-chapter__copy">${ch.copy}</p>
            </div>

            <ul
              class="journey-chapter__concepts"
              data-j-keywords="${idx}"
              aria-label="${ch.word} supporting concepts"
            >
              ${conceptsHtml}
            </ul>

            <div class="journey-chapter__visual-wrap" data-j-visual="${idx}">
              ${renderStageVisual(ch, idx)}
            </div>
          </div>
        </article>`;
    })
    .join('');

  return `
    <section
      id="journey"
      tabindex="-1"
      class="journey-section"
      aria-labelledby="journey-main-heading"
    >
      <div id="approach" class="section-slot" aria-hidden="true"></div>

      <!-- 1. Calm Editorial Opening Introduction (Section 04) -->
      <div class="journey-intro" data-journey-intro>
        <div class="journey-intro__grid">
          <div class="journey-intro__eyebrow-col">
            <span class="journey-eyebrow">${j.eyebrow}</span>
          </div>

          <div class="journey-intro__content-col">
            <h2 id="journey-main-heading" class="journey-heading">
              ${j.heading}
            </h2>
            <p class="journey-supporting">
              ${j.supportingCopy}
            </p>
          </div>
        </div>
      </div>

      <!-- 2. Scroll-Driven Four-Stage Storytelling Experience (Sections 05–12) -->
      <div class="journey-scroll-track" id="journey-scroll-track">
        <div class="journey-sticky">
          <!-- Top Bar: Section Label + Minimal 4-Part Progress Indicator (Section 10) -->
          <div class="journey-topbar">
            <span class="journey-topbar__label">THE JOURNEY</span>

            <nav class="journey-indicator" aria-label="Journey chapters">
              ${progressSteps}
            </nav>
          </div>

          <!-- Asymmetric Stage: Single Unified Stack (Pinned on Desktop, Vertical Flow on Mobile) -->
          <div class="journey-stage">
            <div class="journey-stage__horizon" id="journey-horizon-line" aria-hidden="true"></div>
            <div class="journey-chapters-stack">
              ${chaptersHtml}
            </div>
          </div>
        </div>
      </div>

      <!-- 3. Quiet, Powerful Closing Reflection (Section 13) -->
      <div class="journey-ending" data-journey-ending>
        <div class="journey-ending__grid">
          <div class="journey-ending__meta-col">
            <span class="journey-eyebrow">PERSPECTIVE</span>
          </div>

          <div class="journey-ending__statement-col">
            <p class="journey-ending__line">${j.closing.line1}</p>
            <p class="journey-ending__line">${j.closing.line2}</p>
            <p class="journey-ending__line journey-ending__line--emphasis">${j.closing.line3}</p>
          </div>
        </div>
      </div>
    </section>
  `;
}
