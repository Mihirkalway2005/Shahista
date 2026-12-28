import { shahistaContent } from './data/shahistaContent.js';
import { renderHeader } from './components/Header.js';
import { renderHero } from './components/Hero.js';
import { renderBusinessStrategy } from './components/BusinessStrategy.js';
import { renderJourney } from './components/Journey.js';
import { renderEvents } from './components/Events.js';
import { initEventsLights } from './components/EventsLights.js';
import { renderVentures } from './components/Ventures.js';
import { renderImpactRecognition } from './components/ImpactRecognition.js';
import { renderConnectSection, renderFooter } from './components/ConnectFooter.js';
import { renderSectionSlots } from './components/SectionSlots.js';
import { initShaderBackground } from './components/ShaderBackground.js';

const GLOBE_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4.2" ry="9.5"/><line x1="2.5" y1="12" x2="21.5" y2="12"/></svg>`;
const NODE_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="8 7 3 12 8 17"/><polyline points="16 7 21 12 16 17"/><line x1="13.5" y1="5" x2="10.5" y2="19"/></svg>`;

function initPreloader() {
  const preloader = document.getElementById('preloader');
  const fillEl = document.getElementById('preloader-fill');

  if (!preloader || !fillEl || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    if (preloader) preloader.classList.add('is-complete');
    document.body.classList.remove('is-loading');
    document.body.classList.add('is-ready');
    return;
  }

  document.body.classList.add('is-loading');
  const duration = 1650;
  const start = performance.now();

  function tick(now) {
    const raw = Math.min((now - start) / duration, 1);
    const eased =
      raw < 0.5 ? 4 * raw * raw * raw : 1 - Math.pow(-2 * raw + 2, 3) / 2;

    const insetTop = ((1 - eased) * 100).toFixed(2);
    fillEl.style.setProperty('--loader-inset-top', `${insetTop}%`);

    if (raw < 1) {
      requestAnimationFrame(tick);
    } else {
      fillEl.style.setProperty('--loader-inset-top', '0%');
      setTimeout(() => {
        preloader.classList.add('is-complete');
        document.body.classList.remove('is-loading');
        document.body.classList.add('is-ready');
      }, 240);
    }
  }

  requestAnimationFrame(tick);
}

function initScrollStickyPill() {
  const topHeader = document.getElementById('top-site-header');
  const pillNav = document.getElementById('floating-pill-nav');
  if (!pillNav) return;

  const updateNav = () => {
    const scrolled = window.scrollY > 90;
    pillNav.classList.toggle('is-visible', scrolled);
    if (topHeader) {
      topHeader.classList.toggle('is-hidden', scrolled);
    }
  };

  updateNav();
  window.addEventListener('scroll', updateNav, { passive: true });
}

function initMobileNavigation() {
  const toggleBtn = document.querySelector('[data-menu-toggle]');
  const menuLabel = document.querySelector('[data-menu-label]');
  const mobileSheet = document.getElementById('mobile-nav-sheet');
  const mainContent = document.getElementById('main-content');

  if (!toggleBtn || !mobileSheet) return;

  const setOpenState = (isOpen) => {
    toggleBtn.setAttribute('aria-expanded', String(isOpen));
    mobileSheet.setAttribute('data-open', String(isOpen));
    if (isOpen) {
      mobileSheet.removeAttribute('hidden');
      if (mainContent) mainContent.setAttribute('inert', '');
      if (menuLabel) menuLabel.textContent = 'Close';
    } else {
      mobileSheet.setAttribute('hidden', '');
      if (mainContent) mainContent.removeAttribute('inert');
      if (menuLabel) menuLabel.textContent = 'Menu';
    }
  };

  toggleBtn.addEventListener('click', () => {
    const currentlyOpen = toggleBtn.getAttribute('aria-expanded') === 'true';
    setOpenState(!currentlyOpen);
  });

  mobileSheet.querySelectorAll('[data-mobile-nav-link]').forEach((link) => {
    link.addEventListener('click', () => {
      setOpenState(false);
    });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && toggleBtn.getAttribute('aria-expanded') === 'true') {
      setOpenState(false);
      toggleBtn.focus();
    }
  });
}

function initScrollScrubCharacters() {
  const container = document.querySelector('[data-scroll-scrub]');
  if (!container) return;

  const paragraphs = container.querySelectorAll('.scroll-scrub-paragraph');
  const allUnits = [];

  paragraphs.forEach((p, pIdx) => {
    const rawText = p.textContent.trim().replace(/\s+/g, ' ');
    const words = rawText.split(' ');
    p.innerHTML = '';

    words.forEach((word, wIdx) => {
      const wordSpan = document.createElement('span');
      wordSpan.style.display = 'inline';

      for (const ch of word) {
        const charSpan = document.createElement('span');
        charSpan.className = 'scrub-char';
        charSpan.textContent = ch;
        wordSpan.appendChild(charSpan);
        allUnits.push(charSpan);
      }

      p.appendChild(wordSpan);

      if (pIdx === 0 && word.replace(/[.,]/g, '') === 'strategy') {
        p.appendChild(document.createTextNode(' '));
        const iconSpan = document.createElement('span');
        iconSpan.className = 'inline-glyph';
        iconSpan.innerHTML = GLOBE_SVG;
        p.appendChild(iconSpan);
        allUnits.push(iconSpan);
      } else if (pIdx === 1 && word.replace(/[.,]/g, '') === 'connections') {
        p.appendChild(document.createTextNode(' '));
        const iconSpan = document.createElement('span');
        iconSpan.className = 'inline-glyph';
        iconSpan.innerHTML = NODE_SVG;
        p.appendChild(iconSpan);
        allUnits.push(iconSpan);
      }

      if (wIdx < words.length - 1) {
        p.appendChild(document.createTextNode(' '));
      }
    });
  });

  const total = allUnits.length;
  if (total === 0) return;

  const updateScrub = () => {
    const rect = container.getBoundingClientRect();
    const vh = window.innerHeight || 1;
    const startY = vh * 0.84;
    const endY = vh * 0.14;
    const totalScrollDistance = startY - endY + rect.height * 0.62;
    const currentProgress = (startY - rect.top) / Math.max(totalScrollDistance, 1);
    const clampedProgress = Math.max(0, Math.min(1, currentProgress));

    const litIndex = clampedProgress * total;

    for (let i = 0; i < total; i++) {
      const diff = litIndex - i;
      let alpha = 0.28;
      if (diff >= 1) {
        alpha = 1.0;
      } else if (diff > 0) {
        alpha = 0.28 + diff * 0.72;
      }
      allUnits[i].style.setProperty('--char-alpha', alpha.toFixed(3));
    }
  };

  updateScrub();
  window.addEventListener('scroll', updateScrub, { passive: true });
  window.addEventListener('resize', updateScrub, { passive: true });
}

function initBusinessStrategyWheel() {
  const track = document.getElementById('bs-wheel-scroll-track');
  const rotor = document.getElementById('bs-wheel-rotor');
  if (!track || !rotor) return;

  const nodes = Array.from(document.querySelectorAll('[data-wheel-node]'));
  const counterRotEls = Array.from(document.querySelectorAll('[data-wheel-counter-rot]'));
  const panels = Array.from(document.querySelectorAll('[data-bs-panel]'));
  const dots = Array.from(document.querySelectorAll('[data-bs-dot]'));
  const topCounter = document.querySelector('[data-bs-top-counter]');
  const progressNum = document.querySelector('[data-bs-progress-num]');
  const progressBarFill = document.getElementById('bs-progress-bar-fill');
  const hud = document.getElementById('bs-scroll-hud');

  const totalStages = 6;
  const maxStageIndex = totalStages - 1;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  let currentActiveIdx = -1;
  let targetAngle = 0;
  let currentAngle = 0;
  let rafId = null;

  const applyWheelTransform = (angleDeg) => {
    const rotStr = `rotate(${angleDeg.toFixed(2)}deg)`;
    const invRotStr = `rotate(${(-angleDeg).toFixed(2)}deg)`;
    rotor.style.transform = rotStr;
    for (let i = 0; i < counterRotEls.length; i++) {
      counterRotEls[i].style.transform = invRotStr;
    }
  };

  const setActiveStage = (stageIdx) => {
    if (stageIdx === currentActiveIdx) return;
    currentActiveIdx = stageIdx;
    const formattedNum = String(stageIdx + 1).padStart(2, '0');

    nodes.forEach((node, idx) => {
      node.classList.toggle('is-active', idx === stageIdx);
    });

    panels.forEach((panel, idx) => {
      const isActive = idx === stageIdx;
      const isPast = idx < stageIdx;
      panel.classList.toggle('is-active', isActive);
      panel.classList.toggle('is-past', isPast);
      panel.setAttribute('aria-hidden', isActive ? 'false' : 'true');
    });

    dots.forEach((dot, idx) => {
      dot.classList.toggle('is-active', idx === stageIdx);
    });

    if (topCounter) topCounter.textContent = `${formattedNum} / 06`;
    if (progressNum) progressNum.textContent = formattedNum;
  };

  const animateLoop = () => {
    const diff = targetAngle - currentAngle;
    if (prefersReducedMotion.matches || Math.abs(diff) < 0.05) {
      currentAngle = targetAngle;
      applyWheelTransform(currentAngle);
      rafId = null;
      return;
    }

    currentAngle += diff * 0.18;
    applyWheelTransform(currentAngle);
    rafId = requestAnimationFrame(animateLoop);
  };

  const computeFromScroll = () => {
    const rect = track.getBoundingClientRect();
    const vh = window.innerHeight || 1;
    const scrollable = Math.max(1, rect.height - vh);
    const scrolled = -rect.top;
    const rawProgress = Math.max(0, Math.min(1, scrolled / scrollable));

    if (hud) {
      hud.setAttribute('data-hud-state', rawProgress > 0.04 ? 'progress' : 'prompt');
    }

    if (progressBarFill) {
      const barScale = Math.max(1 / totalStages, rawProgress);
      progressBarFill.style.transform = `scaleX(${barScale.toFixed(3)})`;
    }

    const entryPad = 0.045;
    const exitPad = 0.955;
    let stageContinuous = 0;
    if (rawProgress <= entryPad) {
      stageContinuous = 0;
    } else if (rawProgress >= exitPad) {
      stageContinuous = maxStageIndex;
    } else {
      stageContinuous = ((rawProgress - entryPad) / (exitPad - entryPad)) * maxStageIndex;
    }

    const shapedStage =
      stageContinuous - (Math.sin(stageContinuous * Math.PI * 2) / (Math.PI * 2)) * 0.36;

    targetAngle = -shapedStage * 60;
    const activeStageIdx = Math.max(0, Math.min(maxStageIndex, Math.round(stageContinuous)));
    setActiveStage(activeStageIdx);

    if (prefersReducedMotion.matches) {
      currentAngle = targetAngle;
      applyWheelTransform(currentAngle);
    } else if (!rafId) {
      rafId = requestAnimationFrame(animateLoop);
    }
  };

  const scrollToStage = (stageIdx) => {
    const rect = track.getBoundingClientRect();
    const trackTopAbs = window.scrollY + rect.top;
    const vh = window.innerHeight || 1;
    const scrollable = Math.max(1, rect.height - vh);
    const entryPad = 0.045;
    const exitPad = 0.955;
    const targetProgress =
      stageIdx === 0
        ? 0.01
        : entryPad + (stageIdx / maxStageIndex) * (exitPad - entryPad);

    window.scrollTo({
      top: trackTopAbs + targetProgress * scrollable,
      behavior: prefersReducedMotion.matches ? 'auto' : 'smooth'
    });
  };

  nodes.forEach((node) => {
    const idx = Number(node.getAttribute('data-wheel-node'));
    node.addEventListener('click', () => scrollToStage(idx));
  });

  dots.forEach((dot) => {
    const idx = Number(dot.getAttribute('data-bs-dot'));
    dot.addEventListener('click', () => scrollToStage(idx));
  });

  computeFromScroll();
  window.addEventListener('scroll', computeFromScroll, { passive: true });
  window.addEventListener('resize', computeFromScroll, { passive: true });
}

function initJourneySection() {
  const revealTargets = document.querySelectorAll('[data-journey-intro], [data-journey-ending]');
  if (revealTargets.length > 0) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      },
      { threshold: 0.18 }
    );
    revealTargets.forEach((el) => revealObserver.observe(el));
  }

  const track = document.getElementById('journey-scroll-track');
  if (!track) return;

  const chapters = Array.from(document.querySelectorAll('[data-journey-chapter]'));
  const navButtons = Array.from(document.querySelectorAll('[data-journey-nav]'));
  const lineFills = Array.from(document.querySelectorAll('[data-journey-line-fill]'));
  const horizonLine = document.getElementById('journey-horizon-line');

  const stageItems = chapters.map((ch, idx) => ({
    root: ch,
    title: ch.querySelector(`[data-j-title="${idx}"]`),
    num: ch.querySelector(`[data-j-num="${idx}"]`),
    narrative: ch.querySelector(`[data-j-narrative="${idx}"]`),
    keywords: ch.querySelector(`[data-j-keywords="${idx}"]`),
    visual: ch.querySelector(`[data-j-visual="${idx}"]`)
  }));

  const totalChapters = chapters.length; // 4 (BEGIN, BUILD, EVOLVE, LEAD)
  const maxIdx = totalChapters - 1; // 3
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  let targetStage = 0;
  let currentStage = 0;
  let rafId = null;

  const smoothstep = (edge0, edge1, x) => {
    const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
    return t * t * (3 - 2 * t);
  };

  // Apply continuous scroll-interpolated transforms following the 5-step hierarchy:
  // 1. Stage title -> 2. Number -> 3. Narrative -> 4. Keywords -> 5. Visual
  const renderInterpolatedStages = (s) => {
    const activeIndex = Math.max(0, Math.min(maxIdx, Math.round(s)));

    navButtons.forEach((btn, idx) => {
      const isCurrent = idx === activeIndex;
      btn.classList.toggle('is-active', isCurrent);
      btn.setAttribute('aria-current', isCurrent ? 'step' : 'false');
    });

    lineFills.forEach((fill, idx) => {
      let segFill = 0;
      if (s >= idx + 1) {
        segFill = 1;
      } else if (s > idx) {
        segFill = s - idx;
      } else if (idx === 0 && s <= 0) {
        segFill = 0.25;
      }
      fill.style.transform = `scaleX(${Math.max(0, Math.min(1, segFill)).toFixed(3)})`;
    });

    if (horizonLine) {
      const horizonScale = 0.35 + (s / maxIdx) * 0.65;
      horizonLine.style.transform = `scaleX(${horizonScale.toFixed(3)})`;
    }

    if (window.innerWidth < 768 || prefersReducedMotion.matches) {
      stageItems.forEach((item) => {
        item.root.style.opacity = '';
        item.root.style.visibility = '';
        item.root.setAttribute('aria-hidden', 'false');
        [item.title, item.num, item.narrative, item.keywords, item.visual].forEach((el) => {
          if (el) {
            el.style.opacity = '';
            el.style.transform = '';
          }
        });
      });
      return;
    }

    stageItems.forEach((item, idx) => {
      // delta < 0: chapter is incoming; delta == 0: chapter is at focal plateau; delta > 0: chapter is leaving
      const delta = s - idx;
      const absDelta = Math.abs(delta);

      if (absDelta > 0.88) {
        item.root.style.opacity = '0';
        item.root.style.visibility = 'hidden';
        item.root.classList.remove('is-active');
        item.root.setAttribute('aria-hidden', 'true');
        return;
      }

      item.root.style.opacity = '1';
      item.root.style.visibility = 'visible';
      const isPrimary = idx === activeIndex;
      item.root.classList.toggle('is-active', isPrimary);
      item.root.setAttribute('aria-hidden', isPrimary ? 'false' : 'true');

      // Sequenced layer interpolation with a guaranteed 1.0 plateau when |delta| <= 0.14
      const calcLayer = (orderIndex, maxMovePx, scaleRange = 0) => {
        const stagger = orderIndex * 0.045;
        let opacity = 1;
        let ty = 0;
        let scale = 1;

        if (delta < -0.12) {
          // Incoming from below as user scrolls down
          const enterStart = -0.78 + stagger;
          const enterEnd = -0.12 + stagger * 0.5;
          const progress = smoothstep(enterStart, enterEnd, delta);
          opacity = progress;
          ty = (1 - progress) * maxMovePx;
          scale = 1 - (1 - progress) * scaleRange;
        } else if (delta > 0.12) {
          // Outgoing upward as user scrolls down
          const exitStart = 0.12 + stagger * 0.5;
          const exitEnd = 0.68 + stagger;
          const progress = smoothstep(exitStart, exitEnd, delta);
          opacity = 1 - progress;
          ty = -progress * maxMovePx;
          scale = 1 - progress * scaleRange;
        }

        return { opacity, ty, scale };
      };

      // 1. Stage Title (BEGIN / BUILD / EVOLVE / LEAD)
      if (item.title) {
        const tCurve = calcLayer(0, idx === 2 ? 40 : 32, 0.02);
        item.title.style.opacity = tCurve.opacity.toFixed(3);
        item.title.style.transform = `translate3d(0, ${tCurve.ty.toFixed(1)}px, 0) scale(${tCurve.scale.toFixed(3)})`;
      }

      // 2. Chapter Number & Subthought (01 - 04)
      if (item.num) {
        const nCurve = calcLayer(1, 22, 0);
        item.num.style.opacity = nCurve.opacity.toFixed(3);
        item.num.style.transform = `translate3d(0, ${nCurve.ty.toFixed(1)}px, 0)`;
      }

      // 3. Narrative Theme & Storytelling Copy
      if (item.narrative) {
        const pCurve = calcLayer(2, 28, 0);
        item.narrative.style.opacity = pCurve.opacity.toFixed(3);
        item.narrative.style.transform = `translate3d(0, ${pCurve.ty.toFixed(1)}px, 0)`;
      }

      // 4. Supporting Concepts / Keywords
      if (item.keywords) {
        const kCurve = calcLayer(3, 22, 0);
        item.keywords.style.opacity = kCurve.opacity.toFixed(3);
        item.keywords.style.transform = `translate3d(0, ${kCurve.ty.toFixed(1)}px, 0)`;
      }

      // 5. Evolving Visual Composition
      if (item.visual) {
        const vCurve = calcLayer(4, idx === 3 ? 18 : 26, 0.025);
        const parallaxX = idx === 2 ? -delta * 16 : 0;
        item.visual.style.opacity = vCurve.opacity.toFixed(3);
        item.visual.style.transform = `translate3d(${parallaxX.toFixed(1)}px, ${vCurve.ty.toFixed(1)}px, 0) scale(${vCurve.scale.toFixed(3)})`;
      }
    });
  };

  const animateJourneyLoop = () => {
    const diff = targetStage - currentStage;
    if (prefersReducedMotion.matches || window.innerWidth < 768 || Math.abs(diff) < 0.002) {
      currentStage = targetStage;
      renderInterpolatedStages(currentStage);
      rafId = null;
      return;
    }

    currentStage += diff * 0.18;
    renderInterpolatedStages(currentStage);
    rafId = requestAnimationFrame(animateJourneyLoop);
  };

  const updateJourneyFromScroll = () => {
    if (window.innerWidth < 768 || prefersReducedMotion.matches) {
      renderInterpolatedStages(0);
      return;
    }

    const rect = track.getBoundingClientRect();
    const vh = window.innerHeight || 1;
    const scrollable = Math.max(1, rect.height - vh);
    const scrolled = -rect.top;
    const rawProgress = Math.max(0, Math.min(1, scrolled / scrollable));

    const entryPad = 0.06;
    const exitPad = 0.94;
    let stageCont = 0;
    if (rawProgress <= entryPad) {
      stageCont = 0;
    } else if (rawProgress >= exitPad) {
      stageCont = maxIdx;
    } else {
      stageCont = ((rawProgress - entryPad) / (exitPad - entryPad)) * maxIdx;
    }

    // Gentle dwell around each chapter stop (0, 1, 2, 3) so each chapter settles cleanly
    targetStage =
      stageCont - (Math.sin(stageCont * Math.PI * 2) / (Math.PI * 2)) * 0.34;

    if (!rafId) {
      rafId = requestAnimationFrame(animateJourneyLoop);
    }
  };

  const scrollToChapter = (chapterIdx) => {
    const rect = track.getBoundingClientRect();
    const trackTopAbs = window.scrollY + rect.top;
    const vh = window.innerHeight || 1;
    const scrollable = Math.max(1, rect.height - vh);
    const entryPad = 0.06;
    const exitPad = 0.94;
    const targetProgress =
      chapterIdx === 0
        ? 0.015
        : entryPad + (chapterIdx / maxIdx) * (exitPad - entryPad);

    window.scrollTo({
      top: trackTopAbs + targetProgress * scrollable,
      behavior: prefersReducedMotion.matches ? 'auto' : 'smooth'
    });
  };

  navButtons.forEach((btn) => {
    const idx = Number(btn.getAttribute('data-journey-nav'));
    btn.addEventListener('click', () => scrollToChapter(idx));
  });

  updateJourneyFromScroll();
  window.addEventListener('scroll', updateJourneyFromScroll, { passive: true });
  window.addEventListener('resize', updateJourneyFromScroll, { passive: true });
}

function initEventsSection() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );
  document.querySelectorAll('[data-events-reveal]').forEach((el) => observer.observe(el));

  initEventsLights();
}

function initVenturesSection() {
  const revealEls = document.querySelectorAll('[data-ventures-reveal], [data-venture-card]');
  if (revealEls.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      },
      { threshold: 0.14 }
    );

    revealEls.forEach((el) => observer.observe(el));
  }

  const photoContainers = Array.from(document.querySelectorAll('[data-venture-photos]'));
  if (photoContainers.length === 0) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const CROSSFADE_MS = 460;
  const DISPLAY_DWELL_MS = 1200;
  const STEP_INTERVAL_MS = DISPLAY_DWELL_MS + CROSSFADE_MS;

  const controllers = [];

  const ensureLoaded = (img) => {
    if (!img) return Promise.resolve(false);
    const dataSrc = img.getAttribute('data-src');
    if (dataSrc && !img.getAttribute('src')) {
      img.setAttribute('src', dataSrc);
    }

    if (img.complete && img.naturalWidth > 0) {
      return Promise.resolve(true);
    }

    if (typeof img.decode === 'function') {
      return img
        .decode()
        .then(() => true)
        .catch(() => img.complete && img.naturalWidth > 0);
    }

    return new Promise((resolve) => {
      const onDone = () => {
        img.removeEventListener('load', onDone);
        img.removeEventListener('error', onDone);
        resolve(img.naturalWidth > 0);
      };
      img.addEventListener('load', onDone, { once: true });
      img.addEventListener('error', onDone, { once: true });
    });
  };

  photoContainers.forEach((mediaEl) => {
    const photos = Array.from(mediaEl.querySelectorAll('[data-venture-photo]'));
    if (photos.length === 0) return;

    const card = mediaEl.closest('.venture-card');
    const cardLink = card ? card.querySelector('a.card-link') : null;

    let isActive = false;
    let activeIndex = -1;
    let sessionToken = 0;
    let cycleTimer = null;
    let settleTimer = null;
    let lastPointerType = 'mouse';

    const clearTimers = () => {
      if (cycleTimer !== null) {
        clearTimeout(cycleTimer);
        cycleTimer = null;
      }
      if (settleTimer !== null) {
        clearTimeout(settleTimer);
        settleTimer = null;
      }
    };

    const showPhoto = (nextIndex, fromLogo) => {
      const prevIndex = activeIndex;
      activeIndex = nextIndex;

      photos.forEach((img, idx) => {
        if (idx !== prevIndex && idx !== nextIndex) {
          img.classList.remove('is-active', 'is-under', 'is-entering-from-logo');
        }
      });

      if (!fromLogo && prevIndex >= 0 && prevIndex !== nextIndex) {
        const prevImg = photos[prevIndex];
        prevImg.classList.remove('is-active', 'is-entering-from-logo');
        prevImg.classList.add('is-under');

        settleTimer = setTimeout(() => {
          prevImg.classList.remove('is-under');
          settleTimer = null;
        }, CROSSFADE_MS + 60);
      }

      const nextImg = photos[nextIndex];
      nextImg.classList.remove('is-under');
      nextImg.classList.toggle('is-entering-from-logo', fromLogo);
      // Ensure clean paint frame before opacity fade-in
      void nextImg.offsetWidth;
      nextImg.classList.add('is-active');
    };

    const scheduleNext = (token) => {
      if (prefersReducedMotion.matches || photos.length < 2) return;

      cycleTimer = setTimeout(async () => {
        if (!isActive || token !== sessionToken) return;
        const nextIndex = (activeIndex + 1) % photos.length;
        const ready = await ensureLoaded(photos[nextIndex]);
        if (!isActive || token !== sessionToken) return;
        if (ready) {
          showPhoto(nextIndex, false);
        }
        scheduleNext(token);
      }, STEP_INTERVAL_MS);
    };

    const deactivate = () => {
      if (!isActive && activeIndex === -1) return;
      isActive = false;
      sessionToken += 1;
      clearTimers();
      activeIndex = -1;
      mediaEl.classList.remove('is-photo-active');
      photos.forEach((img) => {
        img.classList.remove('is-active', 'is-under', 'is-entering-from-logo');
      });
    };

    const activate = async () => {
      if (isActive) return;
      isActive = true;
      const token = ++sessionToken;
      clearTimers();

      // Keep original logo visible until Photo 01 is decoded & ready
      const firstReady = await ensureLoaded(photos[0]);
      if (!isActive || token !== sessionToken || !firstReady) return;

      mediaEl.classList.add('is-photo-active');
      showPhoto(0, true);

      // Silently preload remaining photos for this venture only
      for (let i = 1; i < photos.length; i++) {
        ensureLoaded(photos[i]);
      }

      scheduleNext(token);
    };

    const controller = {
      mediaEl,
      isActive: () => isActive,
      activate,
      deactivate
    };
    controllers.push(controller);

    // Desktop mouse / trackpad hover on the venture logo area
    mediaEl.addEventListener('pointerenter', (event) => {
      lastPointerType = event.pointerType || 'mouse';
      if (lastPointerType === 'touch') return;
      activate();
    });

    mediaEl.addEventListener('pointerleave', (event) => {
      if ((event.pointerType || lastPointerType) === 'touch') return;
      deactivate();
    });

    // Touch & click handling: first tap on touch reveals photos without accidental navigation;
    // clicking on desktop or tapping an already-active touch venture preserves card link navigation
    mediaEl.addEventListener('pointerdown', (event) => {
      lastPointerType = event.pointerType || 'mouse';
    });

    mediaEl.addEventListener('click', (event) => {
      if (lastPointerType === 'touch') {
        if (!isActive) {
          event.preventDefault();
          event.stopPropagation();
          controllers.forEach((ctrl) => {
            if (ctrl !== controller) ctrl.deactivate();
          });
          activate();
          return;
        }
      }

      if (cardLink) {
        cardLink.click();
      }
    });

    // Stop cycling immediately if reduced-motion preference is turned on mid-session
    prefersReducedMotion.addEventListener('change', (e) => {
      if (e.matches) {
        clearTimers();
      } else if (isActive) {
        scheduleNext(sessionToken);
      }
    });
  });

  // Tapping outside an active venture on touch restores its original logo
  document.addEventListener('pointerdown', (event) => {
    if (event.pointerType !== 'touch') return;
    controllers.forEach((ctrl) => {
      if (ctrl.isActive() && !ctrl.mediaEl.contains(event.target)) {
        ctrl.deactivate();
      }
    });
  });

  // Clean up timers if page is hidden or unloaded
  window.addEventListener('pagehide', () => {
    controllers.forEach((ctrl) => ctrl.deactivate());
  });
}

function initImpactSection() {
  const revealEls = document.querySelectorAll(
    '[data-impact-reveal], [data-impact-stat], [data-impact-press]'
  );

  if (revealEls.length > 0) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );

    revealEls.forEach((el) => revealObserver.observe(el));
  }

  const statsBand = document.querySelector('[data-impact-stats]');
  if (!statsBand) return;

  const counters = Array.from(statsBand.querySelectorAll('[data-count-target]'));
  if (counters.length === 0) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) return;

  const formatCount = (value, pad, suffix) => {
    const str = pad > 0 ? String(value).padStart(pad, '0') : String(value);
    return `${str}${suffix}`;
  };

  let hasAnimated = false;

  const startCounters = () => {
    if (hasAnimated) return;
    hasAnimated = true;

    const duration = 1100;
    const baseStart = performance.now();

    counters.forEach((el, idx) => {
      const target = Number(el.getAttribute('data-count-target'));
      const pad = Number(el.getAttribute('data-count-pad') || 0);
      const suffix = el.getAttribute('data-count-suffix') || '';
      const delay = idx * 90;

      if (!Number.isFinite(target)) return;

      el.textContent = formatCount(0, pad, suffix);

      const tick = (now) => {
        const elapsed = now - baseStart - delay;
        if (elapsed <= 0) {
          requestAnimationFrame(tick);
          return;
        }

        const raw = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - raw, 3);
        const current = Math.round(eased * target);
        el.textContent = formatCount(current, pad, suffix);

        if (raw < 1) {
          requestAnimationFrame(tick);
        } else {
          el.textContent = formatCount(target, pad, suffix);
        }
      };

      requestAnimationFrame(tick);
    });
  };

  const statsObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          startCounters();
          statsObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.22 }
  );

  statsObserver.observe(statsBand);
}

function initThemeToggle() {
  const meta = document.querySelector('meta[name="color-scheme"]');
  const toggles = document.querySelectorAll('[data-theme-toggle]');
  if (!meta || toggles.length === 0) return;

  const STORAGE_KEY = 'color-scheme';
  const darkMedia = window.matchMedia('(prefers-color-scheme: dark)');

  const readStored = () => {
    try {
      const value = localStorage.getItem(STORAGE_KEY);
      return value === 'light' || value === 'dark' ? value : null;
    } catch {
      return null;
    }
  };

  const applyMeta = (scheme) => {
    meta.content = scheme === 'light' || scheme === 'dark' ? scheme : 'light dark';
    window.dispatchEvent(new CustomEvent('theme-change', { detail: { scheme: meta.content } }));
  };

  toggles.forEach((btn) => {
    btn.addEventListener('click', () => {
      const systemScheme = darkMedia.matches ? 'dark' : 'light';
      const currentOverride =
        meta.content === 'light' || meta.content === 'dark' ? meta.content : readStored();
      const currentlyRendered = currentOverride || systemScheme;
      const target = currentlyRendered === 'dark' ? 'light' : 'dark';

      if (target !== systemScheme) {
        try {
          localStorage.setItem(STORAGE_KEY, target);
        } catch {}
        applyMeta(target);
      } else {
        try {
          localStorage.removeItem(STORAGE_KEY);
        } catch {}
        applyMeta(null);
      }
    });
  });

  window.addEventListener('storage', (event) => {
    if (event.key === STORAGE_KEY) {
      applyMeta(readStored());
    }
  });
}

function initConnectSection() {
  const revealEls = document.querySelectorAll('[data-connect-reveal]');
  if (revealEls.length === 0) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  revealEls.forEach((el) => observer.observe(el));
}

function initApp() {
  const appRoot = document.getElementById('app-root');
  if (appRoot && appRoot.children.length === 0) {
    appRoot.innerHTML = `
      ${renderHeader(shahistaContent)}
      <main id="main-content">
        ${renderHero(shahistaContent)}
        ${renderBusinessStrategy(shahistaContent)}
        ${renderJourney(shahistaContent)}
        ${renderEvents(shahistaContent)}
        ${renderVentures(shahistaContent)}
        ${renderImpactRecognition(shahistaContent)}
        ${renderConnectSection(shahistaContent)}
        ${renderSectionSlots(shahistaContent)}
      </main>
      ${renderFooter(shahistaContent)}
    `;
  }

  initThemeToggle();
  initPreloader();
  initShaderBackground();
  initScrollStickyPill();
  initMobileNavigation();
  initScrollScrubCharacters();
  initBusinessStrategyWheel();
  initJourneySection();
  initEventsSection();
  initVenturesSection();
  initImpactSection();
  initConnectSection();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}
