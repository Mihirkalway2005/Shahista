export function renderEvents(content) {
  const ev = content.events;

  const stagesHtml = ev.stages
    .map(
      (stage, idx) => `
              <li class="events-step" data-events-step="${idx}">
                <span class="events-step__rule" aria-hidden="true"><span class="events-step__rule-fill" data-events-fill="${idx}"></span></span>
                <h3 class="events-step__title">${stage.title}</h3>
                <p class="events-step__copy">${stage.copy}</p>
              </li>`
    )
    .join('');

  return `
      <!-- SECTION 04: EVENT CONSULTING (800 LIGHTS) -->
      <section id="events" tabindex="-1" class="events-section" aria-labelledby="events-main-heading">
        <div class="events-intro" data-events-reveal>
          <div class="events-intro__grid">
            <div class="events-intro__label-col">
              <span class="events-label">${ev.label}</span>
            </div>

            <div class="events-intro__content-col">
              <h2 id="events-main-heading" class="events-heading">
                ${ev.heading}
              </h2>
              <p class="events-supporting">
                ${ev.supporting}
              </p>
            </div>
          </div>
        </div>

        <!-- 800 dots, one per event, settle into a seated room as the four stages progress -->
        <div class="events-track" id="events-track">
          <div class="events-sticky">
            <div class="events-room">
              <canvas class="events-room__canvas" id="events-canvas" aria-hidden="true"></canvas>
            </div>
            <ol class="events-steps">${stagesHtml}
            </ol>
          </div>
        </div>

        <div class="events-ending">
          <a class="events-cta" href="${ev.cta.href}">
            <span>${ev.cta.label}</span>
            <span class="events-cta__arrow" aria-hidden="true">→</span>
          </a>
        </div>
      </section>
`;
}
