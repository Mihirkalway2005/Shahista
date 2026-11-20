function renderStaggeredWords(text, baseDelay = 200, step = 65) {
  return text
    .split(' ')
    .map(
      (word, idx) =>
        `<span class="hero-word" style="--word-delay: ${baseDelay + idx * step};">${word}</span>`
    )
    .join(' ');
}

export function renderHero(content) {
  const directionLinks = content.directions
    .map(
      (dir) => `
        <a class="hero-direction-link" href="${dir.href}">
          <span class="hero-direction-label">${dir.label}</span>
          <span class="hero-direction-arrow" aria-hidden="true">→</span>
        </a>`
    )
    .join('');

  return `
    <section class="hero" aria-labelledby="hero-primary-headline">
      <!-- FOLD 1: Full-Viewport Chromatic Fluted Liquid-Metal Hero (Screenshots 9 & 10) -->
      <div class="hero-fold-one">
        <canvas id="hero-shader-canvas" aria-hidden="true"></canvas>

        <div class="hero-fold-one__stage">
          <div class="hero-fold-one__name-col">
            <div class="hero-fold-one__name" aria-label="Shahista Fatima">
              <span class="hero-fold-one__name-line hero-fade" style="--fade-delay: 60;">Shahista</span>
              <span class="hero-fold-one__name-line hero-fade" style="--fade-delay: 140;">Fatima</span>
            </div>
          </div>

          <div class="hero-fold-one__intro-col">
            <p class="hero-fold-one__role hero-fade" style="--fade-delay: 220;">
              <span>Business, Strategy, Ventures &amp; Experiences</span>
              <span class="hero-fold-one__diag-arrow" aria-hidden="true">↘</span>
            </p>
            <h1 id="hero-primary-headline" class="hero-fold-one__statement">
              ${renderStaggeredWords(content.heroHeadline, 300, 65)}
            </h1>
          </div>
        </div>

        <div class="hero-fold-one__meta-row hero-fade" style="--fade-delay: 520;">
          <div class="hero-meta-item">
            <span class="hero-meta-item__label">Positioning</span>
            <p class="hero-meta-item__value">BUSINESS &amp; STRATEGY / VENTURES &amp; EXPERIENCES</p>
          </div>
          <div class="hero-meta-item">
            <span class="hero-meta-item__label">Experience</span>
            <p class="hero-meta-item__value">10+ years in the startup ecosystem. 50+ startups trained.</p>
          </div>
          <div class="hero-meta-item">
            <span class="hero-meta-item__label">Footprint</span>
            <p class="hero-meta-item__value">Experience across India and the Middle East.</p>
          </div>
        </div>
      </div>

      <!-- FOLD 2: Portrait + Scroll-Illuminated Supporting Copy + Two Directions (Screenshots 6, 7, 8) -->
      <div class="hero-fold-two" id="hero-intro-section">
        <div class="hero-fold-two__grid">
          <div class="hero-fold-two__portrait-col">
            <div class="hero-portrait-frame">
              <img
                class="hero-portrait-img"
                src="${content.portrait.primarySrc}"
                data-portrait-src="${content.portrait.primarySrc}"
                alt="${content.portrait.alt}"
                width="${content.portrait.width}"
                height="${content.portrait.height}"
                fetchpriority="high"
              >
            </div>
          </div>

          <div class="hero-fold-two__copy-col">
            <div class="scroll-scrub-wrapper" data-scroll-scrub>
              <p class="scroll-scrub-paragraph" data-scrub-paragraph="1">
                I work at the intersection of business development, sales, strategy, entrepreneurship and experiences.
              </p>
              <p class="scroll-scrub-paragraph" data-scrub-paragraph="2">
                Over the years, I've worked with businesses, founders, teams and communities to turn ideas into opportunities, build meaningful connections and create things that bring people together.
              </p>
              <p class="scroll-scrub-paragraph" data-scrub-paragraph="3">
                My work is driven by curiosity, a willingness to challenge conventions and the belief that meaningful growth begins with people.
              </p>
            </div>

            <nav class="hero-directions" aria-label="Professional pathways">
              ${directionLinks}
            </nav>
          </div>
        </div>
      </div>
    </section>
  `;
}
