export function renderImpactRecognition(content) {
  const ir = content.impactRecognition;

  const statsHtml = ir.stats
    .map(
      (stat, idx) => `
          <article class="impact-stat" role="listitem" data-impact-stat style="--stat-idx: ${idx};">
            <p
              class="impact-stat__value"
              data-count-target="${stat.countTo}"
              data-count-pad="${stat.pad}"
              data-count-suffix="${stat.suffix}"
            >${stat.value}</p>
            <h3 class="impact-stat__label">${stat.label}</h3>
            <p class="impact-stat__context">${stat.context}</p>
          </article>`
    )
    .join('');

  const mediaHtml = ir.media.items
    .map((item, idx) => {
      const headlineText = item.headlineLang
        ? `<span lang="${item.headlineLang}">${item.headline}</span>`
        : item.headline;
      const headlineInner = item.url
        ? `<a class="impact-press-card__link" href="${item.url}" target="_blank" rel="noopener noreferrer">${headlineText}<span class="impact-press-card__arrow" aria-hidden="true"> ↗</span></a>`
        : headlineText;
      const translationHtml = item.translation
        ? `
              <p class="impact-press-card__translation">${item.translation}</p>`
        : '';

      return `
          <article
            id="press-${item.id}"
            class="impact-press-card${item.url ? ' has-link' : ''}"
            data-impact-press
            style="--press-idx: ${idx};"
          >
            <header class="impact-press-card__meta">
              <span class="impact-press-card__pub">
                <span class="impact-press-card__name">${item.publication}</span>
              </span>
              <time class="impact-press-card__date">${item.date}</time>
            </header>

            <figure class="impact-press-card__frame">
              <img
                class="impact-press-card__img"
                src="${item.image}"
                data-replace-src="${item.replaceImage}"
                alt="${item.alt}"
                width="${item.width}"
                height="${item.height}"
                loading="lazy"
              >
            </figure>

            <div class="impact-press-card__body">
              <h4 class="impact-press-card__headline">${headlineInner}</h4>${translationHtml}
            </div>
          </article>`;
    })
    .join('');

  return `
      <!-- SECTION 05: IMPACT & RECOGNITION -->
      <section
        id="impact"
        tabindex="-1"
        class="impact-section"
        aria-labelledby="impact-main-heading"
      >
        <!-- 1. Editorial Section Header -->
        <div class="impact-intro" data-impact-reveal>
          <div class="impact-intro__grid">
            <div class="impact-intro__label-col">
              <span class="impact-label">${ir.label}</span>
            </div>

            <div class="impact-intro__content-col">
              <h2 id="impact-main-heading" class="impact-heading">
                ${ir.heading}
              </h2>
            </div>
          </div>
        </div>

        <!-- 2. Impact Numbers — Architectural Stat Ledger -->
        <div class="impact-stats" data-impact-stats>
          <div class="impact-stats__grid" role="list" aria-label="Key impact figures">
            ${statsHtml}
          </div>
        </div>

        <!-- 3. Featured In — Image-Ready Press Clippings -->
        <div class="impact-press">
          <div class="impact-press__header" data-impact-reveal>
            <div class="impact-press__header-grid">
              <div class="impact-press__label-col">
                <span class="impact-label">${ir.media.label}</span>
              </div>

              <div class="impact-press__title-col">
                <h3 class="impact-press__title">${ir.media.subtitle}</h3>
              </div>
            </div>
          </div>

          <div class="impact-press__grid">
            ${mediaHtml}
          </div>
        </div>

        <!-- 4. Closing Recognition Statement -->
        <div class="impact-closing" data-impact-reveal>
          <div class="impact-closing__grid">
            <div class="impact-closing__label-col">
              <span class="impact-label">${ir.closing.label}</span>
            </div>

            <div class="impact-closing__content-col">
              <p class="impact-closing__statement">
                ${ir.closing.statement}
              </p>
            </div>
          </div>
        </div>
      </section>
  `;
}
