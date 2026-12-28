function renderThemeToggleButton(extraClass = '') {
  const cls = extraClass ? `theme-toggle ${extraClass}` : 'theme-toggle';
  return `
    <button
      type="button"
      class="${cls}"
      data-theme-toggle
      title="Toggle light and dark theme"
    >
      <span class="theme-toggle__option theme-toggle__option--to-light">
        <svg class="theme-toggle__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="4.25" />
          <line x1="12" y1="2.5" x2="12" y2="5" />
          <line x1="12" y1="19" x2="12" y2="21.5" />
          <line x1="4.93" y1="4.93" x2="6.7" y2="6.7" />
          <line x1="17.3" y1="17.3" x2="19.07" y2="19.07" />
          <line x1="2.5" y1="12" x2="5" y2="12" />
          <line x1="19" y1="12" x2="21.5" y2="12" />
          <line x1="4.93" y1="19.07" x2="6.7" y2="17.3" />
          <line x1="17.3" y1="6.7" x2="19.07" y2="4.93" />
        </svg>
        <span class="sr-only">Switch to light theme</span>
      </span>
      <span class="theme-toggle__option theme-toggle__option--to-dark">
        <svg class="theme-toggle__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M20.5 14.5A8.5 8.5 0 1 1 9.5 3.5a6.8 6.8 0 0 0 11 11Z" />
        </svg>
        <span class="sr-only">Switch to dark theme</span>
      </span>
    </button>
  `;
}

export function renderHeader(content) {
  return `
    <!-- Top Hero Header (Screenshot 10) -->
    <header class="site-header hero-fade" style="--fade-delay: 120;" id="top-site-header">
      <div class="site-header__inner">
        <a class="site-header__monogram" href="#top" aria-label="Shahista Fatima home">
          Sf
        </a>

        <nav class="site-nav" aria-label="Primary navigation">
          <ul class="site-nav__list">
            <li class="site-nav__item">
              <a class="site-nav__link" href="#business-strategy">Work</a>
            </li>
            <li class="site-nav__item">
              <a class="site-nav__link" href="#journey">Approach</a>
            </li>
            <li class="site-nav__item">
              <a class="site-nav__link" href="#events">Events</a>
            </li>
            <li class="site-nav__item">
              ${renderThemeToggleButton()}
            </li>
            <li class="site-nav__item">
              <a class="site-nav__cta" href="#connect">Let's Connect</a>
            </li>
          </ul>
        </nav>

        <div class="site-header__mobile-actions">
          ${renderThemeToggleButton()}
          <button
            type="button"
            class="site-header__menu-btn"
            aria-expanded="false"
            aria-controls="mobile-nav-sheet"
            data-menu-toggle
          >
            <span data-menu-label>Menu</span>
          </button>
        </div>
      </div>

      <nav
        id="mobile-nav-sheet"
        class="mobile-nav-sheet"
        aria-label="Mobile navigation"
        data-open="false"
        hidden
      >
        <ul class="mobile-nav-sheet__list">
          <li class="mobile-nav-sheet__item">
            <a class="mobile-nav-sheet__link" href="#business-strategy" data-mobile-nav-link>
              <span>Work</span>
              <span aria-hidden="true">→</span>
            </a>
          </li>
          <li class="mobile-nav-sheet__item">
            <a class="mobile-nav-sheet__link" href="#journey" data-mobile-nav-link>
              <span>Approach</span>
              <span aria-hidden="true">→</span>
            </a>
          </li>
          <li class="mobile-nav-sheet__item">
            <a class="mobile-nav-sheet__link" href="#events" data-mobile-nav-link>
              <span>Events</span>
              <span aria-hidden="true">→</span>
            </a>
          </li>
          <li class="mobile-nav-sheet__item">
            <a class="mobile-nav-sheet__link" href="#connect" data-mobile-nav-link>
              <span>Let's Connect</span>
              <span aria-hidden="true">→</span>
            </a>
          </li>
        </ul>
      </nav>
    </header>

    <!-- Floating Sticky Glass Pill Navbar on Scroll (Screenshots 6, 7, 8) -->
    <nav class="floating-pill-nav" id="floating-pill-nav" aria-label="Sticky navigation">
      <a class="floating-pill-nav__brand" href="#top">Shahista Fatima</a>
      <div class="floating-pill-nav__links">
        <a class="floating-pill-nav__link" href="#business-strategy">Work</a>
        <a class="floating-pill-nav__link" href="#journey">Approach</a>
        <a class="floating-pill-nav__link" href="#events">Events</a>
      </div>
      <div class="floating-pill-nav__actions">
        ${renderThemeToggleButton('theme-toggle--pill')}
        <a class="floating-pill-nav__cta" href="#connect">Let's Connect</a>
      </div>
    </nav>
  `;
}
