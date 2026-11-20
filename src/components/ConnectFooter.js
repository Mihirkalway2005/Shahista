export function renderConnectSection(content) {
  const c = content.connectFooter;

  const emailLinksHtml = c.emails
    .map(
      (email) => `
                <a class="connect-link" href="mailto:${email}">
                  <span class="connect-link__text">${email}</span>
                </a>`
    )
    .join('');

  return `
      <!-- SECTION 06: LET'S CONNECT -->
      <section
        id="connect"
        tabindex="-1"
        class="connect-section"
        aria-labelledby="connect-main-heading"
      >
        <div class="connect-header" data-connect-reveal>
          <div class="connect-header__grid">
            <div class="connect-header__label-col">
              <span class="connect-label">${c.eyebrow}</span>
            </div>

            <div class="connect-header__heading-col">
              <h2 id="connect-main-heading" class="connect-heading">
                ${c.heading}
              </h2>
            </div>
          </div>
        </div>

        <dl class="connect-ledger" data-connect-reveal>
          <div class="connect-row">
            <dt class="connect-row__label">Based in</dt>
            <dd class="connect-row__value">
              <a
                class="connect-link"
                href="${c.location.mapsHref}"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span class="connect-link__text">${c.location.display}</span>
                <span class="connect-link__arrow" aria-hidden="true">↗</span>
              </a>
            </dd>
          </div>

          <div class="connect-row">
            <dt class="connect-row__label">LinkedIn</dt>
            <dd class="connect-row__value">
              <a
                class="connect-link"
                href="${c.linkedin.href}"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span class="connect-link__text">${c.linkedin.display}</span>
                <span class="connect-link__arrow" aria-hidden="true">↗</span>
              </a>
            </dd>
          </div>

          <div class="connect-row">
            <dt class="connect-row__label">Contact</dt>
            <dd class="connect-row__value">
              <a class="connect-link connect-link--numeric" href="tel:${c.phone.tel}">
                <span class="connect-link__text">${c.phone.display}</span>
              </a>
            </dd>
          </div>

          <div class="connect-row">
            <dt class="connect-row__label">Email</dt>
            <dd class="connect-row__value connect-row__value--stack">
              ${emailLinksHtml}
            </dd>
          </div>
        </dl>
      </section>
  `;
}

export function renderFooter(content) {
  const c = content.connectFooter;

  const navItemsHtml = c.footerNav
    .map(
      (item) => `
              <li class="site-footer__nav-item">
                <a class="site-footer__nav-link" href="${item.href}">${item.label}</a>
              </li>`
    )
    .join('');

  return `
    <footer class="site-footer">
      <div class="site-footer__main">
        <div class="site-footer__brand-col">
          <a class="site-footer__brand" href="#top" aria-label="Shahista Fatima — Back to top">
            <span class="site-footer__monogram">Sf</span>
            <span class="site-footer__name">${c.footer.brandName}</span>
          </a>
        </div>

        <nav class="site-footer__nav" aria-label="Footer navigation">
          <ul class="site-footer__nav-list">
            ${navItemsHtml}
          </ul>
        </nav>

        <div class="site-footer__top-col">
          <a class="site-footer__top-link" href="#top">
            <span>Back to top</span>
            <span class="site-footer__top-arrow" aria-hidden="true">↑</span>
          </a>
        </div>
      </div>

      <div class="site-footer__meta">
        <p class="site-footer__copyright">${c.footer.copyright}</p>
        <p class="site-footer__note">${c.footer.note}</p>
      </div>
    </footer>
  `;
}
