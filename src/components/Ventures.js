export function renderVentures(content) {
  const vi = content.venturesInitiatives;

  const cardsHtml = vi.ventures
    .map((v) => {
      const metaRows = v.metadata
        .map(
          (m) => `
            <div class="venture-card__meta-item">
              <dt class="venture-card__meta-label">${m.label}</dt>
              <dd class="venture-card__meta-value">${m.value}</dd>
            </div>`
        )
        .join('');

      const hasPhotos = Array.isArray(v.photos) && v.photos.length > 0;
      const photoStageHtml = hasPhotos
        ? `
            <div class="venture-card__photo-stage" aria-hidden="true">
              ${v.photos
                .map(
                  (photo, idx) => `
              <img
                class="venture-card__photo"
                data-venture-photo="${idx}"
                data-src="${photo.src}"
                alt=""
                decoding="async"
                style="--photo-pos: ${photo.position};"
              >`
                )
                .join('')}
            </div>`
        : '';

      const hasLinks = Array.isArray(v.links) && v.links.length > 0;
      const primaryLinkAttrs = hasLinks
        ? `href="${v.links[0].href}" target="_blank" rel="noopener noreferrer"`
        : `href="#venture-${v.id}"`;

      const footerActionsHtml = hasLinks
        ? v.links
            .map(
              (link) => `
                <a
                  class="venture-card__btn"
                  href="${link.href}"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="${link.ariaLabel}"
                >
                  <span>${link.label}</span>
                  <span class="venture-card__btn-arrow" aria-hidden="true">↗</span>
                </a>`
            )
            .join('')
        : `
                <span class="venture-card__action">
                  <span>View</span>
                  <span class="venture-card__arrow" aria-hidden="true">→</span>
                </span>`;

      return `
        <article
          id="venture-${v.id}"
          class="venture-card"
          data-venture-card
        >
          <div class="venture-card__info">
            <header class="venture-card__header">
              <div class="venture-card__eyebrow-row">
                <span class="venture-card__number">${v.number}</span>
                <span class="venture-card__divider" aria-hidden="true">·</span>
                <span class="venture-card__category">${v.category}</span>
              </div>
              <h3 class="venture-card__title">
                <a class="card-link" ${primaryLinkAttrs}>${v.name}</a>
              </h3>
              <p class="venture-card__description">${v.description}</p>
            </header>

            <div class="venture-card__bottom">
              <dl class="venture-card__meta">
                ${metaRows}
              </dl>

              <footer class="venture-card__footer">
                ${footerActionsHtml}
              </footer>
            </div>
          </div>

          <div class="venture-card__media venture-card__media--logo venture-card__media--${v.id}"${hasPhotos ? ` data-venture-photos="${v.id}"` : ''}>
            <img
              class="venture-card__img venture-card__img--logo venture-card__img--${v.id}"
              src="${v.image}"
              data-replace-src="${v.replaceImage}"
              alt="${v.alt}"
              width="${v.width}"
              height="${v.height}"
              loading="lazy"
            >${photoStageHtml}
          </div>
        </article>`;
    })
    .join('');

  const nextLabelsHtml = vi.whatsNext.labels
    .map((label) => `<li class="ventures-next__tag">${label}</li>`)
    .join('');

  return `
    <section
      id="ventures-experiences"
      tabindex="-1"
      class="ventures-section"
      aria-labelledby="ventures-main-heading"
    >
      <div id="ventures" class="section-slot" aria-hidden="true"></div>

      <!-- 1. Section Introduction -->
      <div class="ventures-intro" data-ventures-reveal>
        <div class="ventures-intro__grid">
          <div class="ventures-intro__label-col">
            <span class="ventures-label">${vi.label}</span>
          </div>

          <div class="ventures-intro__content-col">
            <h2 id="ventures-main-heading" class="ventures-heading">
              ${vi.heading}
            </h2>
            <p class="ventures-supporting">
              ${vi.supportingText}
            </p>
          </div>
        </div>
      </div>

      <!-- 2. Ventures Showcase -->
      <div class="ventures-list">
        ${cardsHtml}
      </div>

      <!-- 3. What's Next — Closing Teaser -->
      <div class="ventures-next" data-ventures-reveal>
        <div class="ventures-next__grid">
          <div class="ventures-next__label-col">
            <span class="ventures-label">What's next</span>
          </div>

          <div class="ventures-next__content-col">
            <h3 class="ventures-next__heading">${vi.whatsNext.heading}</h3>
            <p class="ventures-next__copy">${vi.whatsNext.copy}</p>
            <ul class="ventures-next__tags" aria-label="Upcoming initiatives">
              ${nextLabelsHtml}
            </ul>
          </div>
        </div>
      </div>
    </section>
  `;
}
