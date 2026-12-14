/* ==========================================================================
   SPORTIVO — Interactive Experience & Multi-Page State Management
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const htmlEl = document.documentElement;

  /* ------------------------------------------------------------------------
     1. THEME TOGGLE (Dark Stadium / Light Arena)
     ------------------------------------------------------------------------ */
  const themeToggle = document.getElementById('themeToggle');
  const sunIcon = document.getElementById('themeIconSun');
  const moonIcon = document.getElementById('themeIconMoon');

  function applyTheme(theme) {
    htmlEl.setAttribute('data-theme', theme);
    if (sunIcon && moonIcon) {
      sunIcon.style.display = theme === 'dark' ? 'block' : 'none';
      moonIcon.style.display = theme === 'light' ? 'block' : 'none';
    }
    try {
      localStorage.setItem('sportivo-theme', theme);
    } catch (_) {}
  }

  let savedTheme = 'dark';
  try {
    savedTheme = localStorage.getItem('sportivo-theme') || 'dark';
  } catch (_) {}
  applyTheme(savedTheme);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const next = htmlEl.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
    });
  }

  /* ------------------------------------------------------------------------
     2. NAVBAR SCROLL STATE, PAGE ACTIVE LINK & MOBILE DRAWER
     ------------------------------------------------------------------------ */
  const navbar = document.getElementById('navbar');
  const navHamburger = document.getElementById('navHamburger');
  const mobileNav = document.getElementById('mobileNav');

  function updateNavbarScroll() {
    if (!navbar) return;
    navbar.classList.toggle('is-scrolled', window.scrollY > 24);
  }
  window.addEventListener('scroll', updateNavbarScroll, { passive: true });
  updateNavbarScroll();

  if (navHamburger && mobileNav) {
    navHamburger.addEventListener('click', () => {
      const isOpen = mobileNav.classList.toggle('is-open');
      navHamburger.setAttribute('aria-expanded', String(isOpen));
      mobileNav.setAttribute('aria-hidden', String(!isOpen));
    });

    mobileNav.querySelectorAll('a, button').forEach((item) => {
      item.addEventListener('click', () => {
        mobileNav.classList.remove('is-open');
        navHamburger.setAttribute('aria-expanded', 'false');
        mobileNav.setAttribute('aria-hidden', 'true');
      });
    });
  }

  /* ------------------------------------------------------------------------
     3. SCROLL REVEAL & KPI COUNT-UP
     ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll('.reveal');
  const countEls = document.querySelectorAll('.count-up');
  const animatedCounters = new WeakSet();

  function animateCounter(el) {
    if (animatedCounters.has(el)) return;
    animatedCounters.add(el);
    const target = Number(el.dataset.target || 0);
    const duration = 900;
    const start = performance.now();

    function step(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * target);
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            entry.target.querySelectorAll('.count-up').forEach(animateCounter);
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.02 }
    );
    const vh = window.innerHeight || 900;
    revealEls.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < vh && rect.bottom > 0) {
        el.classList.add('is-visible');
        el.querySelectorAll('.count-up').forEach(animateCounter);
      } else {
        revealObserver.observe(el);
      }
    });
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
    countEls.forEach((el) => (el.textContent = el.dataset.target || el.textContent));
  }

  // Subtle image parallax on About visual frames
  const parallaxImgs = document.querySelectorAll('.parallax-img');
  if (parallaxImgs.length && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    window.addEventListener(
      'scroll',
      () => {
        const vh = window.innerHeight || 900;
        parallaxImgs.forEach((img) => {
          const rect = img.getBoundingClientRect();
          if (rect.bottom > 0 && rect.top < vh) {
            const offset = ((rect.top + rect.height / 2) / vh - 0.5) * -14;
            img.style.transform = `scale(1.04) translateY(${offset.toFixed(1)}px)`;
          }
        });
      },
      { passive: true }
    );
  }

  /* ------------------------------------------------------------------------
     4. SPORTS CATEGORIES FILTER & SPORT DETAIL MODAL
     ------------------------------------------------------------------------ */
  const sportDetails = {
    football: {
      cat: 'TEAM & FIELD • UEFA CURRICULUM',
      title: 'FOOTBALL',
      desc: 'Tactical ball mastery, positional intelligence, small-sided finishing games, and GPS sprint-load tracking on FIFA Quality Pro hybrid turf.',
      venue: 'Main Hybrid Stadium (Floodlit)',
      coach: 'Coach Daniel Vance (UEFA Pro)',
      schedule: 'Tue / Thu / Sat • 16:30 – 20:30'
    },
    cricket: {
      cat: 'TEAM & FIELD • HIGH PERFORMANCE',
      title: 'CRICKET',
      desc: 'High-speed bowling automation, biomechanical batting analysis, spin/pace mastery, and floodlit center-wicket match simulations.',
      venue: 'Turf Oval & 8 Indoor PitchVision Nets',
      coach: 'Coach Rohan Kulkarni (Level 3)',
      schedule: 'Mon / Wed / Fri / Sun • 16:00 – 20:00'
    },
    tennis: {
      cat: 'RACKET & NET • ITF PATHWAY',
      title: 'TENNIS',
      desc: 'Serve velocity radar, baseline footwork cadence, tactical point construction, and junior/adult ranked match play across cushioned hardcourts.',
      venue: '8 ITF Floodlit Hardcourts',
      coach: 'Coach Elena Navarro (ITF Level 3)',
      schedule: 'Daily • 06:30 – 21:30'
    },
    basketball: {
      cat: 'TEAM COURT • FIBA HARDWOOD',
      title: 'BASKETBALL',
      desc: 'Ball-handling under pressure, shot-arc video calibration, vertical explosion training, and competitive 5v5 & 3x3 conference leagues.',
      venue: 'FIBA Maple Hardwood Dome',
      coach: 'Coach Marcus Bell (FIBA Certified)',
      schedule: 'Tue / Thu / Sat / Sun • 17:00 – 21:00'
    },
    badminton: {
      cat: 'RACKET & NET • BWF SPEED LAB',
      title: 'BADMINTON',
      desc: 'Multi-shuttle shadow footwork, deceptive net play, jump-smash power blocks, and tournament match strategy on BWF mats.',
      venue: '10 Anti-Glare Synthetic Courts',
      coach: 'Coach Wei Lin (BWF Level 2)',
      schedule: 'Mon – Sat • 16:00 – 22:00'
    },
    boxing: {
      cat: 'COMBAT & CONDITIONING',
      title: 'BOXING',
      desc: 'Technical guard, counter-punching footwork, heavy bag power rounds, and anaerobic fight-camp conditioning inside a full-size ring.',
      venue: 'Combat Arena & Olympic Ring',
      coach: 'Coach Mateo Cruz (National Amateur)',
      schedule: 'Mon / Wed / Fri / Sat • 17:30 – 21:00'
    },
    swimming: {
      cat: 'AQUATICS • WORLD AQUATICS 50M',
      title: 'SWIMMING',
      desc: 'Underwater HD stroke correction, explosive block starts, flip-turn efficiency, and electronic touchpad time trials in a 27°C 10-lane pool.',
      venue: 'Olympic 50m Aquatics Center',
      coach: 'Coach Claire Bennett (Level 4)',
      schedule: 'Mon – Sat • 05:30 – 09:00 & 16:00 – 20:00'
    },
    athletics: {
      cat: 'TRACK & FIELD • MONDO 400M',
      title: 'ATHLETICS',
      desc: 'Laser-timed 60m/100m/400m sprint mechanics, hurdles rhythm, plyometric power, and endurance pacing on an 8-lane synthetic track.',
      venue: '400m 8-Lane Mondo Track',
      coach: 'Coach Samuel Osei (IAAF Level 4)',
      schedule: 'Tue / Thu / Sat • 06:30 & 17:00'
    },
    skating: {
      cat: 'SPEED & WHEEL • BANKED RINK',
      title: 'INLINE SKATING',
      desc: 'High-speed banked cornering, low-drag aerodynamic stride technique, braking control, and competitive time-trial racing.',
      venue: 'Banked Speed-Skating Arena',
      coach: 'Coach Tara Kapoor (National Gold)',
      schedule: 'Wed / Fri / Sun • 16:30 – 19:30'
    },
    volleyball: {
      cat: 'NET SPORT • INDOOR & BEACH',
      title: 'VOLLEYBALL',
      desc: 'Vertical approach optimization, setter hand-speed, libero serve-receive defense, and 6v6 tactical rotations.',
      venue: 'Indoor Show Court & Sand Arenas',
      coach: 'Coach Lucas Meyer (FIVB Level 2)',
      schedule: 'Tue / Thu / Sat • 17:00 – 20:30'
    },
    hockey: {
      cat: 'TEAM & FIELD • FIH WATER TURF',
      title: 'FIELD HOCKEY',
      desc: '3D stick skills, penalty-corner drag-flick clinics, high-press defensive structures, and rapid turf ball speed.',
      venue: 'FIH Water-Based Astroturf',
      coach: 'Coach Arjun Gill (FIH Certified)',
      schedule: 'Mon / Wed / Sat • 17:00 – 20:00'
    },
    strength: {
      cat: 'PERFORMANCE LAB • SPORTS SCIENCE',
      title: 'STRENGTH & CONDITIONING',
      desc: 'Dual force-plate jump asymmetry profiling, Olympic barbell power progressions, speed-strength blocks, and contrast recovery.',
      venue: '6,500 Sq.Ft. Performance Lab',
      coach: 'Coach Nate Brooks (CSCS, MSc)',
      schedule: 'Mon – Sun • 06:00 – 22:00'
    }
  };

  const sportFilterBtns = document.querySelectorAll('[data-sport-filter]');
  const sportCards = document.querySelectorAll('.sport-card');

  sportFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.sportFilter;
      sportFilterBtns.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');

      sportCards.forEach((card) => {
        const match = cat === 'all' || card.dataset.category === cat;
        card.classList.toggle('is-hidden', !match);
      });
    });
  });

  const sportModalBackdrop = document.getElementById('sportModalBackdrop');
  const closeSportModal = document.getElementById('closeSportModal');
  const sportModalBookBtn = document.getElementById('sportModalBookBtn');
  let activeModalSport = 'Football';

  function openSportDetail(id) {
    const data = sportDetails[id];
    if (!data || !sportModalBackdrop) return;
    activeModalSport = data.title.charAt(0) + data.title.slice(1).toLowerCase();
    document.getElementById('sportModalCat').textContent = data.cat;
    document.getElementById('sportModalTitle').textContent = data.title;
    document.getElementById('sportModalDesc').textContent = data.desc;
    document.getElementById('sportModalVenue').textContent = data.venue;
    document.getElementById('sportModalCoach').textContent = data.coach;
    document.getElementById('sportModalSchedule').textContent = data.schedule;
    sportModalBackdrop.classList.add('is-open');
  }

  sportCards.forEach((card) => {
    if (card.tagName === 'A') return; // Dedicated URL cards navigate directly to sport-detail.html?sport=...
    card.addEventListener('click', () => openSportDetail(card.dataset.sportId));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openSportDetail(card.dataset.sportId);
      }
    });
  });

  if (closeSportModal && sportModalBackdrop) {
    closeSportModal.addEventListener('click', () => sportModalBackdrop.classList.remove('is-open'));
    sportModalBackdrop.addEventListener('click', (e) => {
      if (e.target === sportModalBackdrop) sportModalBackdrop.classList.remove('is-open');
    });
  }

  /* ------------------------------------------------------------------------
     5. ACADEMY PROGRAMS — 4-STAGE PATHWAY SWITCHER WITH PHOTOS
     ------------------------------------------------------------------------ */
  const programData = {
    foundation: {
      tag: 'Stage 01 • Grassroots Multi-Sport',
      title: 'FOUNDATION EXPLORER',
      photo: 'assets/prog-foundation.jpg',
      alt: 'Young athletes aged 6 to 10 in Foundation agility ladder drill with Sportivo coach',
      desc: 'Designed to build athletic literacy before early specialization. Young athletes rotate across football, swimming, tennis, and track agility to wire elite motor skills and spatial awareness.',
      perks: ['3 Rotating Sports Per Term', 'Fundamental Speed & Agility', 'Fun Small-Sided Festivals', 'Quarterly Motor-Skill Report'],
      load: '3 Sessions / Wk',
      ratio: '1 : 8 Max',
      science: 'Movement Screening',
      eval: 'Free Trial Included'
    },
    development: {
      tag: 'Stage 02 • Technical & Tactical IQ',
      title: 'DEVELOPMENT SQUAD',
      photo: 'assets/sport-football.jpg',
      alt: 'Development squad youth players training tactical ball work under stadium floodlights',
      desc: 'Athletes select a primary arena plus a complementary cross-training sport. Coaches introduce game-model tactics, stroke/swing mechanics, and competitive weekend league fixtures.',
      perks: ['Primary + Secondary Sport', 'Tactical Video Breakdowns', 'Bi-Weekly League Fixtures', 'Speed & Balance Lab'],
      load: '4–5 Sessions / Wk',
      ratio: '1 : 7 Max',
      science: 'Sprint & Agility Profiling',
      eval: 'Skill Placement Session'
    },
    elite: {
      tag: 'Stage 03 • High-Performance & Scouting',
      title: 'ELITE ACADEMY SCHOLAR',
      photo: 'assets/prog-elite.jpg',
      alt: 'Elite Academy teen athletes using cyan timing gates and tactical analysis',
      desc: 'Full international pathway preparation combining sport-specific mastery with dual force-plate S&C, biomechanics video telemetry, hydrotherapy recovery, and national showcase cups.',
      perks: ['Daily Floodlit Arena Access', 'Force-Plate & AI Motion Lab', 'Sports Nutrition & Recovery', 'University & Pro Showcases'],
      load: '6–8 Sessions / Wk',
      ratio: '1 : 5 Max',
      science: 'Full Performance OS Suite',
      eval: 'Combine Assessment'
    },
    pro: {
      tag: 'Stage 04 • Semi-Pro & Adult Combine',
      title: 'PRO & ADULT COMBINE',
      photo: 'assets/sport-strength.jpg',
      alt: 'Pro Combine strength and conditioning performance gym session',
      desc: 'Built for collegiate, semi-pro, and dedicated adult competitors seeking night-league match intensity, Olympic-standard strength conditioning, and recovery lounge access.',
      perks: ['Night Floodlight Leagues', 'Custom S&C Periodization', 'Contrast Plunge & Physio', 'Open Sparring & Time Trials'],
      load: 'Flexible 3–6 / Wk',
      ratio: '1 : 6 / 1-on-1',
      science: 'VO2 & Power Analytics',
      eval: 'Baseline Lab Diagnostic'
    }
  };

  const pathwayBtns = document.querySelectorAll('[data-program]');
  pathwayBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.program;
      const p = programData[key];
      if (!p) return;

      pathwayBtns.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');

      const progPhoto = document.getElementById('progPhoto');
      if (progPhoto) {
        progPhoto.src = p.photo;
        progPhoto.alt = p.alt;
      }
      document.getElementById('progTag').textContent = p.tag;
      document.getElementById('progTitle').textContent = p.title;
      document.getElementById('progDesc').textContent = p.desc;
      document.getElementById('progLoad').textContent = p.load;
      document.getElementById('progRatio').textContent = p.ratio;
      document.getElementById('progScience').textContent = p.science;
      document.getElementById('progEval').textContent = p.eval;

      const perksList = document.getElementById('progPerks');
      if (perksList) {
        perksList.innerHTML = p.perks.map((item) => `<li>${item}</li>`).join('');
      }
    });
  });

  /* ------------------------------------------------------------------------
     6. WHY CHOOSE SPORTIVO — PERFORMANCE OS PILLAR SWITCHER
     ------------------------------------------------------------------------ */
  const perfPillars = [
    {
      code: 'PILLAR 01 // CROSS-TRAINING',
      title: 'MULTI-SPORT TRANSFER MATRIX',
      copy: 'Training complementary movement patterns reduces overuse injuries by 41% while accelerating spatial reaction speed across team and racket arenas.',
      bars: [94, 91, 88, 92]
    },
    {
      code: 'PILLAR 02 // MOTION TELEMETRY',
      title: 'AI BIOMECHANICS & FORCE PLATES',
      copy: 'Every athlete receives quarterly 240fps stride, swing, and stroke breakdowns alongside dual force-plate asymmetry and reactive strength indexing.',
      bars: [97, 89, 93, 90]
    },
    {
      code: 'PILLAR 03 // ELITE FACULTY',
      title: 'INTERNATIONAL LICENSED COACHES',
      copy: 'Our 85+ coaches hold top UEFA, FIBA, ITF, BWF, and World Aquatics credentials — turning global matchday standards into everyday habits.',
      bars: [92, 90, 98, 89]
    },
    {
      code: 'PILLAR 04 // RECOVERY SUITE',
      title: 'HYDROTHERAPY & MATCHDAY FUELING',
      copy: 'On-campus contrast plunge pools, compression boots, and personalized hydration & macro plans keep athletes peaking through multi-day tournaments.',
      bars: [89, 98, 90, 99]
    },
    {
      code: 'PILLAR 05 // PATHWAY PLACEMENT',
      title: 'GLOBAL SCOUTING & SHOWCASE CUPS',
      copy: 'Sportivo hosts 32 annual championship events attended by university scouts, national selectors, and pro academy directors.',
      bars: [95, 92, 96, 93]
    }
  ];

  const pillarBtns = document.querySelectorAll('[data-pillar]');
  pillarBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const p = perfPillars[Number(btn.dataset.pillar)];
      if (!p) return;

      pillarBtns.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');

      document.getElementById('perfCode').textContent = p.code;
      document.getElementById('perfTitle').textContent = p.title;
      document.getElementById('perfCopy').textContent = p.copy;
      p.bars.forEach((val, i) => {
        const idx = i + 1;
        document.getElementById(`bar${idx}Val`).textContent = `${val}%`;
        document.getElementById(`bar${idx}Fill`).style.width = `${val}%`;
      });
    });
  });

  /* ------------------------------------------------------------------------
     7. TOURNAMENTS & EVENTS FILTER
     ------------------------------------------------------------------------ */
  const eventFilterBtns = document.querySelectorAll('[data-event-filter]');
  const fixtureRows = document.querySelectorAll('.fixture-row');

  eventFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const type = btn.dataset.eventFilter;
      eventFilterBtns.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');

      fixtureRows.forEach((row) => {
        const match = type === 'all' || row.dataset.eventType === type;
        row.classList.toggle('is-hidden', !match);
      });
    });
  });

  /* ------------------------------------------------------------------------
     8. TESTIMONIALS SPOTLIGHT CAROUSEL
     ------------------------------------------------------------------------ */
  const quotes = [
    {
      initials: 'PS',
      text: "Moving to Sportivo transformed my daughter's confidence. She started in the Foundation program exploring tennis and swimming, and now competes nationally in 400m hurdles with a full sports-science team tracking her recovery every week.",
      author: 'Priya Subramanian',
      role: 'Parent of Elite Athletics & Aquatics Scholar'
    },
    {
      initials: 'DV',
      text: 'Having FIFA hybrid turf, a 400m track, and a force-plate gym within 80 meters of each other changes how fast players improve. Our U18 squad cut soft-tissue injuries in half while jumping two tiers in sprint speed.',
      author: 'Coach Daniel Vance',
      role: 'Head of Football • UEFA Pro License'
    },
    {
      initials: 'SA',
      text: 'The floodlit evening atmosphere feels like competing at an international grand slam every night. My serve speed climbed 18 km/h in six months with video telemetry and strength blocks working together.',
      author: 'Sofia Alvarez',
      role: 'NCAA Division I Tennis Commit • Sportivo Alumni'
    },
    {
      initials: 'VM',
      text: 'As an adult competitor training after work, Sportivo’s 23:00 floodlit schedule, Olympic boxing ring, and cold-plunge recovery lounge deliver true pro-club discipline without leaving the city.',
      author: 'Vikram Malhotra',
      role: 'Pro Combine Member • Boxing & Strength Lab'
    }
  ];

  let activeQuoteIdx = 0;
  const quoteSelectors = document.querySelectorAll('[data-quote]');

  function renderQuote(idx) {
    const quoteText = document.getElementById('quoteText');
    if (!quoteText) return;
    activeQuoteIdx = (idx + quotes.length) % quotes.length;
    const q = quotes[activeQuoteIdx];
    quoteText.textContent = q.text;
    document.getElementById('quoteAuthor').textContent = q.author;
    document.getElementById('quoteRole').textContent = q.role;
    const avatar = document.getElementById('quoteAvatar');
    if (avatar) avatar.textContent = q.initials;

    quoteSelectors.forEach((btn, i) => {
      btn.classList.toggle('is-active', i === activeQuoteIdx);
    });
  }

  quoteSelectors.forEach((btn) => {
    btn.addEventListener('click', () => renderQuote(Number(btn.dataset.quote)));
  });

  document.getElementById('prevQuote')?.addEventListener('click', () => renderQuote(activeQuoteIdx - 1));
  document.getElementById('nextQuote')?.addEventListener('click', () => renderQuote(activeQuoteIdx + 1));

  /* ------------------------------------------------------------------------
     9. VIP STADIUM TRIAL PASS CTA, BOOKING MODAL & NEWSLETTER
     ------------------------------------------------------------------------ */
  const passChips = document.querySelectorAll('.pass-chip');
  const passSelectedSportInput = document.getElementById('passSelectedSport');
  passChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      passChips.forEach((c) => c.classList.remove('is-active'));
      chip.classList.add('is-active');
      if (passSelectedSportInput) passSelectedSportInput.value = chip.dataset.passSport || 'Football';
    });
  });

  const stadiumPassForm = document.getElementById('stadiumPassForm');
  const passToast = document.getElementById('passToast');
  if (stadiumPassForm && passToast) {
    stadiumPassForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const chosen = passSelectedSportInput?.value || 'Multi-Sport';
      const code = `SPV-${Math.floor(1000 + Math.random() * 9000)}`;
      passToast.textContent = `Digital Pass ${code} issued for ${chosen}! Check your inbox for your QR Stadium Entry.`;
      passToast.classList.add('is-visible');
      stadiumPassForm.reset();
    });
  }

  const bookingModalBackdrop = document.getElementById('bookingModalBackdrop');
  const closeBookingModal = document.getElementById('closeBookingModal');
  const bookingForm = document.getElementById('bookingForm');
  const bookingToast = document.getElementById('bookingToast');
  const athleteSportSelect = document.getElementById('athleteSport');

  function openBookingModal(preselectSport) {
    if (!bookingModalBackdrop) return;
    if (bookingToast) bookingToast.classList.remove('is-visible');
    if (preselectSport && athleteSportSelect) {
      const opt = Array.from(athleteSportSelect.options).find(
        (o) => o.text.toLowerCase() === preselectSport.toLowerCase()
      );
      if (opt) athleteSportSelect.value = opt.value;
    }
    bookingModalBackdrop.classList.add('is-open');
  }

  document.querySelectorAll('[data-open-booking]').forEach((trigger) => {
    trigger.addEventListener('click', () => openBookingModal(trigger.dataset.sportPreselect));
  });

  if (sportModalBookBtn) {
    sportModalBookBtn.addEventListener('click', () => {
      sportModalBackdrop?.classList.remove('is-open');
      openBookingModal(activeModalSport);
    });
  }

  if (closeBookingModal && bookingModalBackdrop) {
    closeBookingModal.addEventListener('click', () => bookingModalBackdrop.classList.remove('is-open'));
    bookingModalBackdrop.addEventListener('click', (e) => {
      if (e.target === bookingModalBackdrop) bookingModalBackdrop.classList.remove('is-open');
    });
  }

  if (bookingForm && bookingToast) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      bookingToast.classList.add('is-visible');
      bookingForm.reset();
    });
  }

  const newsletterForm = document.getElementById('newsletterForm');
  const newsletterToast = document.getElementById('newsletterToast');
  if (newsletterForm && newsletterToast) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      newsletterToast.classList.add('is-visible');
      newsletterForm.reset();
    });
  }

  /* ------------------------------------------------------------------------
     10. FAQ ACCORDION (About Page)
     ------------------------------------------------------------------------ */
  const faqTriggers = document.querySelectorAll('.faq-trigger');
  faqTriggers.forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      if (!item) return;
      const willOpen = !item.classList.contains('is-open');
      document.querySelectorAll('.faq-item').forEach((other) => {
        other.classList.remove('is-open');
        other.querySelector('.faq-trigger')?.setAttribute('aria-expanded', 'false');
      });
      if (willOpen) {
        item.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ------------------------------------------------------------------------
     11. ABOUT HERO 3-PHOTO CLICK-TO-CYCLE DECK
     ------------------------------------------------------------------------ */
  const heroDeckCards = Array.from(document.querySelectorAll('#aboutHeroDeck .deck-card'));
  if (heroDeckCards.length === 3) {
    heroDeckCards.forEach((clickedCard) => {
      clickedCard.addEventListener('click', () => {
        const clickedPos = clickedCard.getAttribute('data-pos');
        if (clickedPos === '0') {
          // Cycle forward smoothly when clicking the front photo
          heroDeckCards.forEach((c) => {
            const cur = Number(c.getAttribute('data-pos'));
            c.setAttribute('data-pos', String((cur + 2) % 3));
          });
        } else {
          // Swap clicked satellite photo smoothly to front spotlight (0)
          heroDeckCards.forEach((c) => {
            if (c === clickedCard) {
              c.setAttribute('data-pos', '0');
            } else if (c.getAttribute('data-pos') === '0') {
              c.setAttribute('data-pos', clickedPos);
            }
          });
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     12. PHILOSOPHY SPOTLIGHT & 2018 -> 2021 -> 2023 -> 2026 ANIMATED TIMELINE
     ------------------------------------------------------------------------ */
  const philCards = Array.from(document.querySelectorAll('#philosophyGrid .philosophy-card'));
  if (philCards.length) {
    let philIdx = 0;
    let philPaused = false;
    const setPhil = (idx) => {
      philIdx = idx % philCards.length;
      philCards.forEach((c, i) => c.classList.toggle('is-spotlight', i === philIdx));
    };
    philCards.forEach((card, i) => {
      card.addEventListener('click', () => {
        philPaused = true;
        setPhil(i);
      });
      card.addEventListener('mouseenter', () => {
        philPaused = true;
        setPhil(i);
      });
      card.addEventListener('mouseleave', () => {
        philPaused = false;
      });
    });
    setInterval(() => {
      if (!philPaused) setPhil(philIdx + 1);
    }, 3200);
  }

  const milestonesData = [
    {
      year: '2018 — FOUNDATION ERA',
      desc: 'Sportivo opened its first floodlit multi-sport complex with 4 hybrid pitches and 450 founding youth athletes exploring multi-sport literacy.',
      metric: '450+ FOUNDING ATHLETES',
      pct: '25%'
    },
    {
      year: '2021 — AQUATICS & INDOOR DOME',
      desc: 'Expanded into a complete multi-sport campus with our 50m 10-lane Olympic pool, FIBA maple hardwood arena, and 10 indoor BWF badminton courts.',
      metric: '3,800+ ACTIVE MEMBERS',
      pct: '50%'
    },
    {
      year: '2023 — SPORTIVO OS & AI LAB',
      desc: 'Launched 240fps AI biomechanics, dual force-plate jump profiling, and contrast hydrotherapy recovery suites for all academy pathways.',
      metric: '41% FEWER INJURIES',
      pct: '75%'
    },
    {
      year: '2026 — GLOBAL MULTI-SPORT HUB',
      desc: 'Surpassed 18,500+ athletes developed across 12 disciplines with 85+ internationally licensed coaches and 32 annual championship cups.',
      metric: '18,500+ ALUMNI & 32 CUPS',
      pct: '100%'
    }
  ];

  const timelineNodes = Array.from(document.querySelectorAll('#timelineGrid .timeline-node'));
  const timelineProgress = document.getElementById('timelineProgress');
  const timelineSpotlight = document.getElementById('timelineSpotlight');

  if (timelineNodes.length && timelineProgress && timelineSpotlight) {
    let msIdx = 0;
    let msPaused = false;
    let msResumeTimer = null;

    const activateMilestone = (idx, animate = true) => {
      msIdx = idx % milestonesData.length;
      const m = milestonesData[msIdx];
      timelineNodes.forEach((n, i) => n.classList.toggle('is-active', i === msIdx));
      timelineProgress.style.width = m.pct;

      if (animate) {
        timelineSpotlight.classList.add('is-switching');
        setTimeout(() => {
          document.getElementById('msYear').textContent = m.year;
          document.getElementById('msDesc').textContent = m.desc;
          document.getElementById('msMetric').textContent = m.metric;
          timelineSpotlight.classList.remove('is-switching');
        }, 180);
      }
    };

    timelineNodes.forEach((node, i) => {
      node.addEventListener('click', () => {
        msPaused = true;
        clearTimeout(msResumeTimer);
        activateMilestone(i, true);
        msResumeTimer = setTimeout(() => { msPaused = false; }, 8000);
      });
    });

    setInterval(() => {
      if (!msPaused) activateMilestone(msIdx + 1, true);
    }, 3800);
  }

  /* ------------------------------------------------------------------------
     13. URL-DRIVEN SPORT DETAIL PAGE (sport-detail.html?sport=...) & STORIES SLIDER
     ------------------------------------------------------------------------ */
  const sportCatalog = {
    football: {
      num: '01',
      name: 'Football',
      cat: 'TEAM & FIELD • ARENA 01',
      tagline: 'Speed, teamwork and tactical intelligence under 1,500-lux stadium floodlights.',
      photo: 'assets/sport-football.jpg',
      venue: 'FIFA Hybrid Turf Stadium',
      ages: 'Ages 6–21 • Beginner to Pro',
      schedule: 'Tue / Thu / Sat • 16:30 – 20:30',
      ratio: '1 : 8 Max',
      coachName: 'Daniel Vance',
      coachCred: 'UEFA Pro License • Football Director',
      coachImg: 'assets/mentor-vance.jpg',
      longDesc: 'Our Football Academy blends European possession methodology with explosive sprint mechanics. Athletes progress from 5v5 foundational ball mastery into full 11v11 tactical structures with GPS speed-load analytics.',
      curriculum: [
        'First-touch control, turning under pressure & progressive passing.',
        'Positional awareness across 4-3-3 and 3-5-2 match systems.',
        'Acceleration gates, agility deceleration & injury-prevention warm-ups.',
        'Weekend floodlit league matches and regional showcase cups.'
      ]
    },
    cricket: {
      num: '02',
      name: 'Cricket',
      cat: 'TEAM & FIELD • ARENA 02',
      tagline: 'Precision, strategy and match-winning skills on turf wickets & automated speed nets.',
      photo: 'assets/sport-cricket.jpg',
      venue: 'Floodlit Turf Oval & 8 Indoor Nets',
      ages: 'Ages 7–22 • All Skill Levels',
      schedule: 'Mon / Wed / Fri / Sun • 16:00 – 20:00',
      ratio: '1 : 6 Max',
      coachName: 'Rohan Kulkarni',
      coachCred: 'Level 3 High-Performance Cricket Coach',
      coachImg: 'assets/mentor-vance.jpg',
      longDesc: 'Built for modern red-ball patience and T20 power-hitting. Players combine center-wicket match scenarios with 155 km/h automated bowling machines and biomechanical batting & bowling video review.',
      curriculum: [
        'Front-foot/back-foot footwork, power-hitting & strike rotation.',
        'Seam, swing & spin bowling biomechanics with PitchVision tracking.',
        'Slip catching, boundary throwing velocity & wicketkeeping reflexes.',
        'Night T20 floodlight scrimmages & seasonal academy championships.'
      ]
    },
    tennis: {
      num: '03',
      name: 'Tennis',
      cat: 'RACKET & NET • ARENA 03',
      tagline: 'Agility, focus and powerful performance across 8 ITF cushioned hardcourts.',
      photo: 'assets/sport-tennis.jpg',
      venue: '8 ITF Floodlit Cushioned Courts',
      ages: 'Ages 6–Adult • Junior to Ranked',
      schedule: 'Daily • 06:30 – 21:30',
      ratio: '1 : 4 Max',
      coachName: 'Wei Lin',
      coachCred: 'ITF & BWF Certified Racket Chair',
      coachImg: 'assets/mentor-brooks.jpg',
      longDesc: 'From dynamic baseline rallies to explosive serve-and-volley transitions, Sportivo Tennis pairs radar serve diagnostics with split-step footwork cadence and tactical point construction.',
      curriculum: [
        'Modern topspin forehand/backhand biomechanics & grip transitions.',
        'Serve velocity radar calibration & second-serve kick placement.',
        'Court coverage, recovery split-steps & net approach finishing.',
        'Graded singles/doubles match play and ITF Junior ranking prep.'
      ]
    },
    basketball: {
      num: '04',
      name: 'Basketball',
      cat: 'INDOOR COURT • ARENA 04',
      tagline: 'Coordination, speed and team spirit inside our climate-controlled FIBA hardwood dome.',
      photo: 'assets/sport-basketball.jpg',
      venue: 'FIBA Sprung Maple Hardwood Dome',
      ages: 'Ages 8–21 • Junior & Varsity',
      schedule: 'Tue / Thu / Sat / Sun • 17:00 – 21:00',
      ratio: '1 : 8 Max',
      coachName: 'Nate Brooks',
      coachCred: 'FIBA Youth & Strength Specialist',
      coachImg: 'assets/mentor-brooks.jpg',
      longDesc: 'Train on Olympic-spec sprung maple hardwood with shot-arc video calibration, explosive first-step ball handling, and high-tempo 5v5 and 3x3 league intensity.',
      curriculum: [
        'Two-hand dribble security, pace changes & finishing through contact.',
        'Shot-arc calibration, catch-and-shoot balance & off-screen footwork.',
        'Pick-and-roll reads, help-side defense & transition spacing.',
        'Force-plate vertical leap conditioning and metro conference leagues.'
      ]
    },
    badminton: {
      num: '05',
      name: 'Badminton',
      cat: 'RACKET & NET • ARENA 05',
      tagline: 'Quick reflexes and competitive energy on 10 BWF-approved anti-glare synthetic courts.',
      photo: 'assets/sport-badminton.jpg',
      venue: '10 BWF Anti-Glare Indoor Courts',
      ages: 'Ages 6–Adult • Foundation to Elite',
      schedule: 'Mon – Sat • 16:00 – 22:00',
      ratio: '1 : 6 Max',
      coachName: 'Wei Lin',
      coachCred: 'BWF Level 2 & Racket Sports Chair',
      coachImg: 'assets/mentor-racket.jpg',
      longDesc: 'Designed for lightning-fast reaction speed and deceptive racket control. Athletes master six-corner shadow footwork, jump-smash power, and doubles rotation chemistry.',
      curriculum: [
        'Six-corner lunge recovery & explosive split-step timing.',
        'Multi-shuttle speed feeds for net tumbles, lifts, and flat drives.',
        'Overhead jump-smash mechanics & defensive block precision.',
        'Singles tactical stamina and fast-paced doubles communication.'
      ]
    },
    pickleball: {
      num: '06',
      name: 'Pickleball',
      cat: 'RACKET & NET • ARENA 06',
      tagline: 'Fast rallies and exciting gameplay for youth, families, and adult competitors.',
      photo: 'assets/sport-pickleball.jpg',
      venue: '6 Pro Cushioned Pickleball Courts',
      ages: 'All Ages • Beginner to Tournament',
      schedule: 'Daily • 07:00 – 22:30',
      ratio: '1 : 6 Max',
      coachName: 'Wei Lin',
      coachCred: 'Certified Racket & Paddle Director',
      coachImg: 'assets/mentor-racket.jpg',
      longDesc: 'One of the world’s fastest-growing paddle sports comes alive under Sportivo’s floodlights. Learn third-shot drops, kitchen dink battles, fast hands speed-ups, and doubles strategy.',
      curriculum: [
        'Soft kitchen dinking control & patient reset mechanics.',
        'Third-shot drop consistency & transition zone footwork.',
        'Fast-hands volley reflexes & angled overhead put-aways.',
        'Social evening ladders, family play & weekend Open brackets.'
      ]
    },
    skating: {
      num: '07',
      name: 'Skating',
      cat: 'SPEED & CONTROL • ARENA 07',
      tagline: 'Balance, movement and aerodynamic control on our banked speed-skating rink.',
      photo: 'assets/sport-skating.jpg',
      venue: 'Banked Speed & Slalom Rink',
      ages: 'Ages 5–18 • Beginner to Race',
      schedule: 'Wed / Fri / Sun • 16:30 – 19:30',
      ratio: '1 : 8 Max',
      coachName: 'Claire Bennett',
      coachCred: 'Youth Movement & Speed Director',
      coachImg: 'assets/mentor-bennett.jpg',
      longDesc: 'Develop razor-sharp balance, low-drag cornering crossovers, and explosive straightaway push power in a safe, coached arena setting.',
      curriculum: [
        'Safe braking control, posture stability & ankle alignment.',
        'Deep cornering crossovers & aerodynamic tuck mechanics.',
        'Cone slalom agility & high-cadence sprint starts.',
        'Time-trial pacing and inter-academy speed championships.'
      ]
    },
    swimming: {
      num: '08',
      name: 'Swimming',
      cat: 'AQUATICS • ARENA 08',
      tagline: 'Endurance, technique and confidence inside our 27°C 10-lane Olympic 50m pool.',
      photo: 'assets/sport-swimming.jpg',
      venue: 'Olympic 50m 10-Lane Pool',
      ages: 'Ages 5–Adult • Learn-to-Swim to National',
      schedule: 'Mon – Sat • 05:30 – 09:00 & 16:00 – 20:00',
      ratio: '1 : 6 Max',
      coachName: 'Claire Bennett',
      coachCred: 'World Aquatics Level 4 Head Coach',
      coachImg: 'assets/mentor-bennett.jpg',
      longDesc: 'Combine hydrodynamic stroke precision with underwater HD camera feedback and electronic Omega touchpad timing across all four competitive strokes.',
      curriculum: [
        'Water confidence, streamline glides & bilateral breathing.',
        'High-elbow catch mechanics across Freestyle, Back, Breast & Fly.',
        'Explosive track-start dives & tight underwater dolphin kicks.',
        'Electronic time trials and Ocean Blue Swim Invitationals.'
      ]
    },
    athletics: {
      num: '09',
      name: 'Athletics',
      cat: 'TRACK & FIELD • ARENA 09',
      tagline: 'Speed, strength and personal records on our 8-lane 400m Mondo synthetic track.',
      photo: 'assets/sport-athletics.jpg',
      venue: '400m 8-Lane Mondo Track',
      ages: 'Ages 7–Adult • Sprint, Hurdles & Distance',
      schedule: 'Tue / Thu / Sat • 06:30 & 17:00',
      ratio: '1 : 8 Max',
      coachName: 'Nate Brooks',
      coachCred: 'Sprint Mechanics & S&C Lead',
      coachImg: 'assets/mentor-brooks.jpg',
      longDesc: 'Every sport runs faster here. Athletes master block starts, upright max-velocity sprinting, hurdle lead-leg rhythm, and laser timing gate benchmarks.',
      curriculum: [
        'Starting block shin angles & explosive 0–30m drive phase.',
        'Max-velocity posture, arm swing & elastic ground contact.',
        'Hurdles rhythm, relay baton handoffs & middle-distance pacing.',
        'Electronic timing gate combines and regional track meets.'
      ]
    },
    volleyball: {
      num: '10',
      name: 'Volleyball',
      cat: 'NET SPORT • ARENA 10',
      tagline: 'Team coordination and powerful play on sprung indoor show courts & floodlit sand.',
      photo: 'assets/sport-volleyball.jpg',
      venue: 'Indoor Hardwood Court & Sand Arena',
      ages: 'Ages 9–Adult • Club & Varsity',
      schedule: 'Tue / Thu / Sat • 17:00 – 20:30',
      ratio: '1 : 8 Max',
      coachName: 'Daniel Vance',
      coachCred: 'Team Tactical Systems Director',
      coachImg: 'assets/mentor-vance.jpg',
      longDesc: 'Build explosive approach-jump timing, crisp setter hand speed, fearless libero floor defense, and seamless 6v6 rotational communication.',
      curriculum: [
        'Platform serve-receive angles & defensive floor reading.',
        'Three-step/four-step spike approach & arm-swing torque.',
        'Jump-float & topspin serving consistency under pressure.',
        'Net blocking timing and 6v6 competitive academy tournaments.'
      ]
    },
    hockey: {
      num: '11',
      name: 'Hockey',
      cat: 'TEAM & FIELD • ARENA 11',
      tagline: 'Precision, teamwork and fast movement on FIH water-based Astroturf.',
      photo: 'assets/sport-hockey.jpg',
      venue: 'FIH Water-Based Astroturf Pitch',
      ages: 'Ages 8–21 • Junior & Premier',
      schedule: 'Mon / Wed / Sat • 17:00 – 20:00',
      ratio: '1 : 8 Max',
      coachName: 'Daniel Vance',
      coachCred: 'Field Systems & Pressing Director',
      coachImg: 'assets/mentor-vance.jpg',
      longDesc: 'High-speed ball movement on irrigated FIH turf. Players develop 3D elimination skills, penalty-corner drag-flicks, and coordinated full-pitch pressing.',
      curriculum: [
        'Close stick-to-ball dribbling, 3D lifts & reverse-stick hits.',
        'Penalty corner injection speed, trapping & drag-flick power.',
        'Quick outlet passing under high-tempo defensive press.',
        'Floodlit weekend fixtures and regional turf championships.'
      ]
    },
    fitness: {
      num: '12',
      name: 'Fitness & Gymnastics',
      cat: 'STRENGTH & GYM • ARENA 12',
      tagline: 'Strength, flexibility and conditioning in our dual force-plate & mobility performance lab.',
      photo: 'assets/sport-strength.jpg',
      venue: '6,500 Sq.Ft. Strength & Gymnastics Lab',
      ages: 'Ages 10–Pro • Mobility to Power',
      schedule: 'Mon – Sun • 06:00 – 22:00',
      ratio: '1 : 6 Max',
      coachName: 'Nate Brooks',
      coachCred: 'MSc, CSCS • Head of Sports Science',
      coachImg: 'assets/mentor-brooks.jpg',
      longDesc: 'The engine room behind all 12 arenas. Youth athletes master bodyweight gymnastics control, flexibility, and landing mechanics before progressing to Olympic lifts and force-plate power tracking.',
      curriculum: [
        'Gymnastics core control, handstand balance & mobility flow.',
        'Safe landing mechanics, deceleration & ACL/ankle prehab.',
        'Barbell strength progressions & dual force-plate jump testing.',
        'Metabolic conditioning zones and contrast recovery access.'
      ]
    }
  };

  const detailTitle = document.getElementById('detailTitle');
  if (detailTitle) {
    const params = new URLSearchParams(window.location.search);
    const slug = (params.get('sport') || 'football').toLowerCase();
    const s = sportCatalog[slug] || sportCatalog.football;

    document.title = `${s.num}. ${s.name} — SPORTIVO Arena`;
    document.getElementById('detailHeroBg').src = s.photo;
    document.getElementById('detailHeroBg').alt = `${s.name} at Sportivo`;
    document.getElementById('detailMainPhoto').src = s.photo;
    document.getElementById('detailMainPhoto').alt = `${s.name} training session at Sportivo`;
    document.getElementById('detailCrumb').textContent = s.name;
    document.getElementById('detailCategory').textContent = s.cat;
    detailTitle.textContent = `${s.num}. ${s.name.toUpperCase()}`;
    document.getElementById('detailSubtitle').textContent = s.tagline;
    document.getElementById('detailLongDesc').textContent = s.longDesc;
    document.getElementById('detailArenaTag').textContent = `ARENA ${s.num} • OPEN FOR TRIALS`;
    document.getElementById('detailVenue').textContent = s.venue;
    document.getElementById('detailAges').textContent = s.ages;
    document.getElementById('detailSchedule').textContent = s.schedule;
    document.getElementById('detailRatio').textContent = s.ratio;
    document.getElementById('detailCoachName').textContent = s.coachName;
    document.getElementById('detailCoachCred').textContent = s.coachCred;
    document.getElementById('detailCoachImg').src = s.coachImg;

    const currEl = document.getElementById('detailCurriculum');
    if (currEl) {
      currEl.innerHTML = s.curriculum
        .map((txt, idx) => `<div class="coach-pillar"><span class="coach-pillar__num">0${idx + 1}</span><span>${txt}</span></div>`)
        .join('');
    }

    // Extra 8-section dynamic fields
    const setTxt = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
    setTxt('detailKpiAges', s.ages.split('•')[0].trim());
    setTxt('detailKpiRatio', s.ratio);
    setTxt('detailCtaSport', `${s.name.toUpperCase()} ARENA`);
    setTxt('facTitle1', s.venue);
    setTxt('facDesc1', `Competition-standard ${s.name} arena maintained daily with 1,500-lux LED floodlights.`);
    setTxt('ttZone1', s.venue);
    setTxt('ttZone2', s.venue);

    // Preselect this sport in booking buttons & highlight switcher chip
    ['detailBookBtn', 'detailTopBookBtn', 'detailSidebarBook', 'detailBottomBook'].forEach((btnId) => {
      const btn = document.getElementById(btnId);
      if (btn) btn.dataset.sportPreselect = s.name;
    });

    document.querySelectorAll('#detailSwitcherLinks a').forEach((a) => {
      if (a.getAttribute('href')?.includes(`sport=${slug}`)) {
        a.style.background = 'var(--lime)';
        a.style.color = 'var(--midnight)';
        a.style.borderColor = 'var(--lime)';
      }
    });
  }

  // Section 03: "Sports That Inspire" Spotlight Switcher on sports.html
  const inspireTabs = document.querySelectorAll('#inspireTabs .inspire-tab');
  const inspireData = {
    football: {
      tag: '01 // FLAGSHIP PITCH',
      title: 'FOOTBALL — THE SPIRIT OF TEAMWORK',
      photo: 'assets/sport-football.jpg',
      t1: 'assets/prog-elite.jpg',
      t2: 'assets/sport-hockey.jpg',
      desc: 'UEFA-curriculum positional play, floodlit 11v11 turf battles, and GPS sprint telemetry built for every age bracket.',
      bullets: [
        'FIFA Quality Pro hybrid turf floodlit until 23:00',
        'UEFA Pro licensed tactical & ball-mastery coaches',
        'GPS sprint-load tracking & biomechanical video notes',
        'Direct pathway to U18 Premier & regional showcase cups'
      ]
    },
    cricket: {
      tag: '02 // CENTER WICKET',
      title: 'CRICKET — THE GAME OF STRATEGY',
      photo: 'assets/sport-cricket.jpg',
      t1: 'assets/prog-foundation.jpg',
      t2: 'assets/sport-strength.jpg',
      desc: 'High-speed PitchVision lanes, spin & pace bowling labs, and floodlit evening T20 tactical match simulations.',
      bullets: [
        '8 automated 155 km/h indoor pace & spin bowling lanes',
        'Biomechanical batting & bowling release analysis',
        'Floodlit natural-feel center-wicket match scenarios',
        'Wicketkeeping & boundary fielding agility clinics'
      ]
    },
    basketball: {
      tag: '03 // HARDWOOD DOME',
      title: 'BASKETBALL — RISE ABOVE THE GAME',
      photo: 'assets/sport-basketball.jpg',
      t1: 'assets/sport-strength.jpg',
      t2: 'assets/prog-elite.jpg',
      desc: 'Sprung FIBA maple courts, shot-arc analytics, explosive vertical conditioning, and competitive 5v5 conference play.',
      bullets: [
        'FIBA-spec sprung maple hardwood show courts',
        'Live shot-arc & release timing video feedback',
        'Force-plate vertical leap & lateral speed blocks',
        'Metro 5v5 & 3x3 floodlit conference leagues'
      ]
    },
    tennis: {
      tag: '04 // BASELINE ARENA',
      title: 'TENNIS — EVERY POINT MATTERS',
      photo: 'assets/sport-tennis.jpg',
      t1: 'assets/sport-pickleball.jpg',
      t2: 'assets/sport-badminton.jpg',
      desc: '8 ITF cushioned hardcourts with serve-velocity radar, footwork rhythm drills, and year-round ranked singles & doubles.',
      bullets: [
        '8 ITF tournament-grade floodlit hardcourts',
        'Serve velocity radar & spin RPM tracking',
        'Split-step court coverage & tactical point construction',
        'ITF junior ranking prep & graded adult ladders'
      ]
    }
  };

  if (inspireTabs.length) {
    inspireTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const key = tab.dataset.inspire;
        const d = inspireData[key];
        if (!d) return;
        inspireTabs.forEach((t) => t.classList.remove('is-active'));
        tab.classList.add('is-active');

        document.getElementById('inspirePhoto').src = d.photo;
        document.getElementById('inspireThumb1').src = d.t1;
        document.getElementById('inspireThumb2').src = d.t2;
        document.getElementById('inspireTag').textContent = d.tag;
        document.getElementById('inspireTitle').textContent = d.title;
        document.getElementById('inspireDesc').textContent = d.desc;
        document.getElementById('inspireBullets').innerHTML = d.bullets.map((b) => `<li>${b}</li>`).join('');
        const link = document.getElementById('inspireLink');
        if (link) {
          link.href = `sport-detail.html?sport=${key}`;
          link.innerHTML = `Learn More About ${key.charAt(0).toUpperCase() + key.slice(1)} <span class="pill-arrow-link__circle">→</span>`;
        }
      });
    });
  }

  // Section 11: Athlete Stories Slider on sports.html
  const storiesSlider = document.getElementById('storiesSlider');
  if (storiesSlider) {
    const storyCards = Array.from(storiesSlider.querySelectorAll('.story-card'));
    let storyOffset = 0;
    const rotateStories = (dir) => {
      storyOffset = (storyOffset + dir + storyCards.length) % storyCards.length;
      storyCards.forEach((card, idx) => {
        const order = (idx - storyOffset + storyCards.length) % storyCards.length;
        card.style.order = String(order);
        card.style.borderColor = order === 0 ? 'var(--lime)' : '';
      });
    };
    document.getElementById('prevStoryBtn')?.addEventListener('click', () => rotateStories(-1));
    document.getElementById('nextStoryBtn')?.addEventListener('click', () => rotateStories(1));
  }

  /* ------------------------------------------------------------------------
     14. TEAMS PAGE (TEAM ROSTER MODAL + ATHLETE SPOTLIGHT + BOOKING MODE)
     ------------------------------------------------------------------------ */
  const teamRosterData = {
    football: {
      cat: 'OUTDOOR • FIFA TURF STADIUM',
      title: 'FOOTBALL TEAM',
      meta: 'Captain: Aarav Nair (Sample) • 24 Squad Players • Tue / Thu / Sat',
      desc: 'Sportivo Football XI trains under floodlit 11v11 turf dimensions with high-tempo pressing patterns, GPS sprint monitoring, and weekend league fixtures.',
      sport: 'football',
      details: [
        'Primary Formations: 4-3-3 Press & 3-5-2 Transition',
        'Home Venue: Arena A Floodlit Hybrid Stadium',
        'Representative Groups: U15 Development, U19 Premier, Open Squad'
      ]
    },
    cricket: {
      cat: 'OUTDOOR • TURF OVAL & INDOOR NETS',
      title: 'CRICKET TEAM',
      meta: 'Captain: Devansh Kulkarni (Sample) • 22 Squad Players • Mon / Wed / Fri',
      desc: 'Combines red-ball technical foundations with T20 tactical execution, bowling-machine velocity labs, and twilight turf match simulations.',
      sport: 'cricket',
      details: [
        'Training Bays: 8 Floodlit Indoor Lanes & Turf Match Oval',
        'Focus Pillars: Strike Rotation, Seam Mechanics & Slip Fielding',
        'Representative Groups: U16 Colts & Senior Academy XI'
      ]
    },
    basketball: {
      cat: 'INDOOR • FIBA HARDWOOD ARENA',
      title: 'BASKETBALL TEAM',
      meta: 'Captain: Maya Thompson (Sample) • 16 Squad Players • Tue / Thu / Sun',
      desc: 'Full-court pace-and-space basketball squad backed by vertical jump force plates, shooting-arc telemetry, and regional cup competition.',
      sport: 'basketball',
      details: [
        'Home Court: Arena C Dual Maple Hardwood Pavilion',
        'Focus Pillars: Switch Defense, Pick-and-Roll Reads & Transition Speed',
        'Representative Groups: Varsity First Five & U17 Rising Five'
      ]
    },
    tennis: {
      cat: 'COURTS • PRO PLEXIPAVE STADIUM',
      title: 'TENNIS TEAM',
      meta: 'Captain: Elena Rostova (Sample) • 14 Squad Players • Daily Match Play',
      desc: 'High-volume baseline construction, first-serve percentage telemetry, and doubles net-rush choreography across 6 floodlit stadium courts.',
      sport: 'tennis',
      details: [
        'Home Courts: Floodlit Hard & Clay Championship Courts',
        'Focus Pillars: Serve +1 Patterns, Split-Step Agility & Tiebreak Composure',
        'Representative Groups: Junior Performance & Open Singles Ladder'
      ]
    },
    badminton: {
      cat: 'INDOOR • BWF MAT ARENA',
      title: 'BADMINTON TEAM',
      meta: 'Captain: Rohan Menon (Sample) • 16 Squad Players • Mon / Thu / Sat',
      desc: 'Precision multi-shuttle feeding, six-corner explosive court footwork, and draft-free tournament hall match preparation.',
      sport: 'badminton',
      details: [
        'Home Courts: 10 Tournament Shock-Absorbing Indoor Mats',
        'Focus Pillars: Net Kill Reflexes, Jump Smash & Deception Drills',
        'Representative Groups: Zone Singles & Doubles Squads'
      ]
    },
    volleyball: {
      cat: 'ARENA • INDOOR TARAFLEX COURT',
      title: 'VOLLEYBALL TEAM',
      meta: 'Captain: Sofia Almeida (Sample) • 14 Squad Players • Tue / Fri / Sun',
      desc: 'Coordinated setter-hitter timing, block-coverage defense, and plyometric vertical power sessions engineered for tournament sets.',
      sport: 'volleyball',
      details: [
        'Home Court: High-Clearance Taraflex Arena',
        'Focus Pillars: 5-1 Offense Tempo, Jump Float Serving & Block Read',
        'Representative Groups: Youth 6s & Senior Mixed Invitational Squad'
      ]
    },
    hockey: {
      cat: 'OUTDOOR • WATERED ASTROTURF',
      title: 'HOCKEY TEAM',
      meta: 'Captain: Kabir Gill (Sample) • 18 Squad Players • Wed / Fri / Sun',
      desc: 'Fast-stick elimination skills, drag-flick penalty corner specialists, and zonal press rotations on FIH-grade watered turf.',
      sport: 'hockey',
      details: [
        'Home Pitch: Water-Based Olympic AstroTurf Stadium',
        'Focus Pillars: Aerial Dribbling, Penalty Corner Routines & Circle Defense',
        'Representative Groups: U18 Field Squad & Open Cup Team'
      ]
    },
    athletics: {
      cat: 'TRACK • 400M MONDO SPRINT OVAL',
      title: 'ATHLETICS TEAM',
      meta: 'Captain: Zara Okafor (Sample) • 20 Squad Athletes • Mon / Wed / Sat',
      desc: 'Electronic timing blocks, relay baton chemistry, and middle-distance VO2 pacing across an 8-lane championship stadium oval.',
      sport: 'athletics',
      details: [
        'Home Venue: 400m Mondo Oval & Long Jump Sand Pits',
        'Focus Pillars: Block Drive Phase, Max Velocity Mechanics & Relay Handoffs',
        'Representative Groups: Sprint Relay Quartet & Track Combine'
      ]
    }
  };

  const teamModalBackdrop = document.getElementById('teamModalBackdrop');
  if (teamModalBackdrop) {
    document.querySelectorAll('[data-team-key]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-team-key');
        const t = teamRosterData[key];
        if (!t) return;
        document.getElementById('teamModalCat').textContent = t.cat;
        document.getElementById('teamModalTitle').textContent = t.title;
        document.getElementById('teamModalMeta').textContent = t.meta;
        document.getElementById('teamModalDesc').textContent = t.desc;
        document.getElementById('teamModalDetails').innerHTML = t.details.map((d) => `<li>${d}</li>`).join('');
        const sportLink = document.getElementById('teamModalSportLink');
        if (sportLink) sportLink.href = `sport-detail.html?sport=${t.sport}`;
        teamModalBackdrop.classList.add('is-open');
      });
    });

    document.getElementById('closeTeamModal')?.addEventListener('click', () => {
      teamModalBackdrop.classList.remove('is-open');
    });

    teamModalBackdrop.addEventListener('click', (e) => {
      if (e.target === teamModalBackdrop) teamModalBackdrop.classList.remove('is-open');
    });

    document.getElementById('teamModalTrialBtn')?.addEventListener('click', () => {
      teamModalBackdrop.classList.remove('is-open');
      const bookingTitle = document.getElementById('bookingModalTitle');
      if (bookingTitle) bookingTitle.textContent = 'JOIN A SPORTIVO TEAM';
      bookingModalBackdrop?.classList.add('is-open');
    });
  }

  const athleteProfiles = {
    aarav: {
      badge: 'SAMPLE PROFILE • #10',
      name: 'AARAV NAIR',
      cat: 'Football • U19 Elite Squad Captain (Illustrative)',
      img: 'assets/sport-football.jpg',
      bio: 'Joining Sportivo at age 11 through the Foundation Multi-Sport pathway, Aarav combines sharp spatial vision, two-footed ball progression, and calm leadership across tournament finals.',
      highlights: [
        'Led U19 midfield press across 18 unbeaten home stadium fixtures (Sample)',
        '91.4% progressive pass completion in Sportivo Youth Invitational (Sample)',
        'Mentors U12 Football Foundation groups every Saturday morning (Sample)'
      ],
      matches: '48',
      champs: '04',
      awards: '09'
    },
    maya: {
      badge: 'SAMPLE PROFILE • #23',
      name: 'MAYA THOMPSON',
      cat: 'Basketball • Varsity First Five Point Guard (Illustrative)',
      img: 'assets/sport-basketball.jpg',
      bio: 'Known for full-court defensive pressure and crisp perimeter spacing, Maya transitioned into Varsity hoops after multi-sport agility blocks in Tennis and Athletics.',
      highlights: [
        'Averaged 8.6 assists per match across the Hardwood Classic Cup (Sample)',
        'Top vertical leap progression in the Sportivo Strength Lab cohort (Sample)',
        'Leads youth shooting mechanics clinics during academy camps (Sample)'
      ],
      matches: '52',
      champs: '03',
      awards: '11'
    },
    elena: {
      badge: 'SAMPLE PROFILE • #07',
      name: 'ELENA ROSTOVA',
      cat: 'Tennis • Senior Performance Singles & Doubles (Illustrative)',
      img: 'assets/sport-tennis.jpg',
      bio: 'An aggressive baseline striker with calm tiebreak composure, Elena trains six days weekly across Plexipave serve telemetry and multi-ball footwork sessions.',
      highlights: [
        'Reached Junior Invitational Singles Final dropping only one set (Sample)',
        '74% first-serve points won across seasonal club fixtures (Sample)',
        'Co-captain of the Midnight Blue Mixed Doubles exhibition team (Sample)'
      ],
      matches: '64',
      champs: '05',
      awards: '14'
    },
    devansh: {
      badge: 'SAMPLE PROFILE • #18',
      name: 'DEVANSH KULKARNI',
      cat: 'Cricket • Top-Order Batter & Seam All-Rounder (Illustrative)',
      img: 'assets/sport-cricket.jpg',
      bio: 'Blending classic cover-drive balance with modern death-over acceleration, Devansh anchors the Senior Academy XI across both longer format and T20 competitions.',
      highlights: [
        'Posted 3 tournament half-centuries under floodlights in 2025 (Sample)',
        'Scored at a 148 strike rate in the T20 Academy Shield final (Sample)',
        'Active peer leader during U14 turf net workshops (Sample)'
      ],
      matches: '41',
      champs: '03',
      awards: '07'
    },
    zara: {
      badge: 'SAMPLE PROFILE • #04',
      name: 'ZARA OKAFOR',
      cat: 'Athletics • 100m / 200m Sprint & Relay Anchor (Illustrative)',
      img: 'assets/sport-athletics.jpg',
      bio: 'Explosive out of the electronic starting blocks, Zara pairs force-plate sprint diagnostics with seamless 4x100m relay chemistry for the Athletics squad.',
      highlights: [
        'Fastest seasonal 100m electronic timing mark in academy trials (Sample)',
        'Anchored the gold-winning 4x100m mixed relay quartet (Sample)',
        'Multi-sport speed mentor for Football and Hockey wingers (Sample)'
      ],
      matches: '36',
      champs: '06',
      awards: '12'
    },
    liam: {
      badge: 'SAMPLE PROFILE • #11',
      name: 'LIAM CARTER',
      cat: 'Swimming • 200m Freestyle & Individual Medley (Illustrative)',
      img: 'assets/sport-swimming.jpg',
      bio: 'Built for sustained underwater streamline efficiency and negative-split pacing, Liam leads Sportivo aquatic heats across sprint and middle-distance events.',
      highlights: [
        'Captured 3 podium finishes at the Seasonal Aquatic Sprint Gala (Sample)',
        'Reduced 200m turn reaction delta by 0.42s through camera review (Sample)',
        'Water-confidence ambassador for junior academy swimmers (Sample)'
      ],
      matches: '39',
      champs: '04',
      awards: '10'
    },
    rohan: {
      badge: 'SAMPLE PROFILE • #09',
      name: 'ROHAN MENON',
      cat: 'Badminton • Men Singles & Reflex Specialist (Illustrative)',
      img: 'assets/sport-badminton.jpg',
      bio: 'Combining deceptive net drops with blistering rear-court jump smashes, Rohan leads Sportivo indoor shuttle ladders through disciplined six-corner footwork.',
      highlights: [
        'Unbeaten across 11 consecutive club ladder challenge ties (Sample)',
        'Zone Badminton Invitational Singles Runner-Up (Sample)',
        'Hosts weekend racket footwork conditioning blocks (Sample)'
      ],
      matches: '57',
      champs: '03',
      awards: '08'
    },
    kabir: {
      badge: 'SAMPLE PROFILE • #21',
      name: 'KABIR GILL',
      cat: 'Hockey • Center Half & Penalty Corner Specialist (Illustrative)',
      img: 'assets/sport-hockey.jpg',
      bio: 'Controlling midfield tempo on watered AstroTurf, Kabir directs zonal press traps and clinical drag-flick routines during knockout cup matches.',
      highlights: [
        'Awarded Fair Play & Tactical Captain honor in Turf Premier Cup (Sample)',
        'Converted 9 penalty corner routines across seasonal matches (Sample)',
        'Guides incoming U16 midfielders on scan-before-receive habits (Sample)'
      ],
      matches: '44',
      champs: '03',
      awards: '06'
    }
  };

  const spotlightStage = document.getElementById('spotlightStage');
  if (spotlightStage) {
    const setSpotlight = (key, shouldScroll) => {
      const p = athleteProfiles[key];
      if (!p) return;
      document.getElementById('spotlightImg').src = p.img;
      document.getElementById('spotlightImg').alt = p.name;
      document.getElementById('spotlightBadge').textContent = p.badge;
      document.getElementById('spotlightName').textContent = p.name;
      document.getElementById('spotlightCat').textContent = p.cat;
      document.getElementById('spotlightBio').textContent = p.bio;
      document.getElementById('spotlightHighlights').innerHTML = p.highlights.map((h) => `<li>${h}</li>`).join('');
      document.getElementById('spotlightMatches').textContent = p.matches;
      document.getElementById('spotlightChamps').textContent = p.champs;
      document.getElementById('spotlightAwards').textContent = p.awards;
      const profileLink = document.getElementById('spotlightProfileLink');
      if (profileLink) profileLink.href = `athlete-profile.html?athlete=${key}`;

      document.querySelectorAll('#spotlightSwitcher .spotlight-tab').forEach((tab) => {
        tab.classList.toggle('is-active', tab.getAttribute('data-athlete-key') === key);
      });

      if (shouldScroll) {
        spotlightStage.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    };

    document.querySelectorAll('[data-athlete-key]').forEach((el) => {
      el.addEventListener('click', () => {
        const key = el.getAttribute('data-athlete-key');
        const isPortraitBtn = el.classList.contains('athlete-portrait-card__btn');
        setSpotlight(key, isPortraitBtn);
      });
    });
  }

  // Booking mode label switching for Team CTA vs Individual Athlete CTA
  document.querySelectorAll('[data-booking-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.getAttribute('data-booking-mode');
      const titleEl = document.getElementById('bookingModalTitle');
      const tagEl = document.getElementById('bookingModalTag');
      if (mode === 'team') {
        if (titleEl) titleEl.textContent = 'JOIN A SPORTIVO TEAM';
        if (tagEl) tagEl.textContent = 'REPRESENTATIVE SQUAD TRIALS';
      } else if (mode === 'athlete') {
        if (titleEl) titleEl.textContent = 'REGISTER AS AN ATHLETE';
        if (tagEl) tagEl.textContent = 'INDIVIDUAL PERFORMANCE EVALUATION';
      }
    });
  });

  /* ------------------------------------------------------------------------
     15. RANKINGS FILTER & CONTACT PAGE FORM
     ------------------------------------------------------------------------ */
  const rankingData = {
    football: [
      ['01', 'Sportivo Midnight XI', '12', '10 - 2 - 0', '+24 GD', '32 PTS'],
      ['02', 'Ocean Blue United', '12', '9 - 1 - 2', '+17 GD', '28 PTS'],
      ['03', 'Stadium Rangers', '12', '7 - 3 - 2', '+11 GD', '24 PTS'],
      ['04', 'Coastal Athletic U19', '12', '6 - 2 - 4', '+5 GD', '20 PTS']
    ],
    basketball: [
      ['01', 'Sportivo Varsity Five', '10', '9 - 0 - 1', '+118 PD', '18 PTS'],
      ['02', 'Harbor City Hoops', '10', '7 - 0 - 3', '+64 PD', '14 PTS'],
      ['03', 'Metro Dunkers Club', '10', '6 - 0 - 4', '+28 PD', '12 PTS'],
      ['04', 'Northgate Spartans', '10', '4 - 0 - 6', '-19 PD', '08 PTS']
    ],
    tennis: [
      ['01', 'Elena Rostova (Sample)', '18', '16 - 0 - 2', '1,940 ELO', '1,940'],
      ['02', 'Kiran Deshmukh (Sample)', '18', '14 - 0 - 4', '1,865 ELO', '1,865'],
      ['03', 'Nadia Al-Mansoor (Sample)', '17', '13 - 0 - 4', '1,810 ELO', '1,810'],
      ['04', 'Lucas Fernandez (Sample)', '16', '11 - 0 - 5', '1,745 ELO', '1,745']
    ],
    swimming: [
      ['01', 'Liam Carter (200m Free Sample)', '08 Heats', '1:51.40 PB', 'FINA 742', '48 PTS'],
      ['02', 'Ananya Rao (100m Fly Sample)', '08 Heats', '1:01.85 PB', 'FINA 728', '44 PTS'],
      ['03', 'Noah Lindholm (100m Free Sample)', '08 Heats', '51.20 PB', 'FINA 715', '39 PTS'],
      ['04', 'Chloe Martin (200m IM Sample)', '08 Heats', '2:19.10 PB', 'FINA 698', '35 PTS']
    ]
  };

  const rankingBody = document.getElementById('rankingTableBody');
  if (rankingBody) {
    document.querySelectorAll('#rankingTabs [data-rank-sport]').forEach((tab) => {
      tab.addEventListener('click', () => {
        const sport = tab.getAttribute('data-rank-sport');
        const rows = rankingData[sport];
        if (!rows) return;
        document.querySelectorAll('#rankingTabs .spotlight-tab').forEach((t) => t.classList.remove('is-active'));
        tab.classList.add('is-active');
        rankingBody.innerHTML = rows.map((r) => (
          `<tr><td class="rank-pos">${r[0]}</td><td><strong>${r[1]}</strong></td><td>${r[2]}</td><td>${r[3]}</td><td>${r[4]}</td><td><strong>${r[5]}</strong></td></tr>`
        )).join('');
      });
    });
  }

  const contactPageForm = document.getElementById('contactPageForm');
  if (contactPageForm) {
    contactPageForm.addEventListener('submit', (e) => {
      e.preventDefault();
      document.getElementById('contactToast')?.classList.add('is-visible');
      contactPageForm.reset();
    });
  }

  /* ------------------------------------------------------------------------
     16. TEAM DETAIL URL PAGE (team-detail.html?team=...)
     ------------------------------------------------------------------------ */
  const teamDetailCatalog = {
    football: {
      name: 'FOOTBALL',
      crumb: 'Football Team',
      cat: 'OUTDOOR • FIFA HYBRID TURF',
      tagline: 'High-tempo tactical football uniting multi-age development squads, GPS sprint analytics, and floodlit stadium competition.',
      img: 'assets/sport-football.jpg',
      arena: 'football',
      badge: 'REPRESENTATIVE SQUAD • ARENA A',
      count: '24',
      captain: 'Aarav Nair',
      schedule: 'Tue / Thu / Sat',
      venueTag: 'VENUE: ARENA A FLOODLIT HYBRID STADIUM',
      aboutHeading: 'POSSESSION & PRESSING IDENTITY',
      longDesc: 'Sportivo Football XI pairs European 4-3-3 high-press structure with technical two-footed mastery. Squad players undergo weekly speed-gate testing, tactical film sessions, and regional knockout play.',
      bullets: [
        'Formations: 4-3-3 High Press & 3-5-2 Counter-Transition',
        'Weekly GPS speed, sprint load & pass-map video review',
        'Direct ladder connecting U15 Colts, U19 Premier & Open XI'
      ],
      coachName: 'JULIAN VANCE',
      coachCred: 'UEFA Pro License • 14 Years Experience',
      coachImg: 'assets/mentor-vance.jpg',
      coachNote: 'Oversees tactical periodization, half-space playmaking drills, and stadium cup match preparation.',
      ratings: [
        ['Tactical IQ & Possession', 93],
        ['Sprint Speed & Conditioning', 91],
        ['Attacking Conversion', 89],
        ['Defensive Structure & Press', 92],
        ['Seasonal Win Rate (Sample)', 86]
      ],
      roster: [
        ['#10', 'Aarav Nair', 'Attacking Midfielder', 'Squad Captain (Sample)', 'aarav'],
        ['#01', 'Rishi Kapoor', 'Goalkeeper', 'Shot-Stopper & Sweeper', null],
        ['#04', 'Ishan Verma', 'Center Back', 'Vice Captain & Aerial Lead', null],
        ['#07', 'Karan Bhatia', 'Right Winger', '1v1 Dribble Specialist', null],
        ['#09', 'Nikhil Rao', 'Center Forward', 'Top Striker (Sample)', null],
        ['#06', 'Samarth Joshi', 'Defensive Midfielder', 'Deep Playmaker', null],
        ['#03', 'Arjun Shetty', 'Left Back', 'Overlapping Fullback', null],
        ['#14', 'Vihaan Das', 'Box-to-Box Midfielder', 'U19 Rotation Starter', null]
      ],
      cups: [
        ['2025 Sample Title', 'METRO FOOTBALL CUP', 'Unbeaten 3–1 victory under floodlights in the championship final.'],
        ['2024 Sample Title', 'YOUTH INVITATIONAL GOLD', 'Conceded only 2 goals across 7 knockout academy rounds.'],
        ['2024 Sample Title', 'INTER-CITY FLOODLIT SHIELD', 'Won on sudden-death penalties after a 2–2 tactical draw.'],
        ['2023 Sample Title', 'AUTUMN ACADEMY LEAGUE', 'Finished top of the 8-club division with +24 goal difference.']
      ]
    },
    cricket: {
      name: 'CRICKET',
      crumb: 'Cricket Team',
      cat: 'OUTDOOR • TURF OVAL & 8 INDOOR NETS',
      tagline: 'Red-ball patience meets explosive T20 execution, seam velocity labs, and twilight turf oval matches.',
      img: 'assets/sport-cricket.jpg',
      arena: 'cricket',
      badge: 'REPRESENTATIVE SQUAD • ARENA B',
      count: '22',
      captain: 'Devansh Kulkarni',
      schedule: 'Mon / Wed / Fri',
      venueTag: 'VENUE: TURF MATCH OVAL & 155 KM/H SPEED LABS',
      aboutHeading: 'ALL-FORMAT CRICKET EXCELLENCE',
      longDesc: 'Our Cricket XI trains on lush center wickets and 8 climate-controlled indoor nets equipped with automated 155 km/h bowling machines and PitchVision strike-zone telemetry.',
      bullets: [
        'Dedicated power-hitting, strike rotation & death-bowling sessions',
        'Slip catching cradle, throwing velocity & wicketkeeping footwork',
        'Competitive twilight T20 shields and two-day red-ball fixtures'
      ],
      coachName: 'ROHAN KULKARNI',
      coachCred: 'Level 3 High-Performance Cricket Coach',
      coachImg: 'assets/mentor-vance.jpg',
      coachNote: 'Leads batting alignment, seam-release biomechanics, and match situational leadership.',
      ratings: [
        ['Batting Strike Depth', 92],
        ['Pace & Spin Variation', 90],
        ['Fielding & Catching Efficiency', 94],
        ['Death-Over Composure', 88],
        ['Seasonal Win Rate (Sample)', 84]
      ],
      roster: [
        ['#18', 'Devansh Kulkarni', 'Top-Order Batter', 'Squad Captain (Sample)', 'devansh'],
        ['#45', 'Yashwant Patel', 'Opening Batter', 'Powerplay Anchor', null],
        ['#05', 'Pranav Iyer', 'Wicketkeeper-Batter', 'Vice Captain & Finisher', null],
        ['#27', 'Siddharth Raina', 'Right-Arm Fast', 'New-Ball Strike Bowler', null],
        ['#99', 'Harshil Sharma', 'Left-Arm Wrist Spin', 'Middle-Over Wicket Taker', null],
        ['#12', 'Tushar Mehta', 'Seam All-Rounder', 'Lower-Order Hitter', null],
        ['#33', 'Aditya Sengupta', 'Off-Spin All-Rounder', 'Economy Specialist', null],
        ['#24', 'Raghav Menon', 'Left-Arm Seam', 'Death-Over Specialist', null]
      ],
      cups: [
        ['2025 Sample Title', 'CRICKET T20 SHIELD', 'Chased 184 in the final over under stadium floodlights.'],
        ['2024 Sample Title', 'PREMIER COLTS CUP', 'Undefeated 6-match group stage sweep.'],
        ['2024 Sample Title', 'INTER-ACADEMY ONE-DAY', 'Posted 312/5 highest tournament team total.'],
        ['2023 Sample Title', 'FOUNDERS TROPHY', 'Best fielding unit award across 10 participating clubs.']
      ]
    },
    basketball: {
      name: 'BASKETBALL',
      crumb: 'Basketball Team',
      cat: 'INDOOR • FIBA MAPLE HARDWOOD',
      tagline: 'Fast-pace transition basketball driven by vertical force-plate science, switch defense, and arena tournament finals.',
      img: 'assets/sport-basketball.jpg',
      arena: 'basketball',
      badge: 'REPRESENTATIVE SQUAD • ARENA C',
      count: '16',
      captain: 'Maya Thompson',
      schedule: 'Tue / Thu / Sun',
      venueTag: 'VENUE: ARENA C DUAL FIBA HARDWOOD PAVILION',
      aboutHeading: 'PACE, SPACE & LOCKDOWN DEFENSE',
      longDesc: 'Sportivo Hoops emphasizes five-out spacing, seamless defensive switching, and explosive vertical conditioning backed by force-plate diagnostics and shooting-arc video feedback.',
      bullets: [
        'Dual glass backboards with real-time shot-arc tracking',
        'Pick-and-roll decision reads & full-court defensive presses',
        'Varsity First Five and U17 Rising Five regional cup teams'
      ],
      coachName: 'MARCUS BROOKS',
      coachCred: 'FIBA Certified & CSCS Strength Director • 15 Yrs',
      coachImg: 'assets/mentor-brooks.jpg',
      coachNote: 'Pairs hardwood half-court IQ with plyometric power and defensive communication.',
      ratings: [
        ['Transition Speed & Pace', 95],
        ['Perimeter & Paint Defense', 91],
        ['Three-Point Efficiency', 87],
        ['Rebounding & Vertical Power', 90],
        ['Seasonal Win Rate (Sample)', 89]
      ],
      roster: [
        ['#23', 'Maya Thompson', 'Point Guard', 'Squad Captain (Sample)', 'maya'],
        ['#08', 'Jaden Brooks', 'Shooting Guard', 'Perimeter Sharpshooter', null],
        ['#15', 'Tara Nair', 'Small Forward', 'Two-Way Wing Defender', null],
        ['#34', 'Devon Grant', 'Power Forward', 'Rim Protector & Rebounder', null],
        ['#50', 'Vikram Sen', 'Center', 'Paint Anchor & Screen Lead', null],
        ['#11', 'Neha Reddy', 'Combo Guard', 'Sixth-Player Spark', null],
        ['#02', 'Ethan Morales', 'Guard / Wing', 'Full-Court Press Specialist', null],
        ['#20', 'Kira Chen', 'Forward', 'Stretch-Four Shooter', null]
      ],
      cups: [
        ['2024 Sample Title', 'HOOPS INVITATIONAL GOLD', 'Overtime 78–74 championship win on home hardwood.'],
        ['2024 Sample Title', 'METRO VARSITY CLASSIC', 'Held opponents under 54 PPG across 5 games.'],
        ['2023 Sample Title', 'TIP-OFF SUMMER CUP', 'Tournament MVP & Defensive Five sweep.'],
        ['2023 Sample Title', '3X3 ARENA SHOWDOWN', 'Undefeated sprint bracket champions.']
      ]
    },
    tennis: {
      name: 'TENNIS',
      crumb: 'Tennis Team',
      cat: 'COURTS • FLOODLIT PRO PLEXIPAVE',
      tagline: 'High-spin baseline power, serve telemetry precision, and coordinated doubles net-play under ITF court standards.',
      img: 'assets/sport-tennis.jpg',
      arena: 'tennis',
      badge: 'REPRESENTATIVE SQUAD • COURT PAVILION',
      count: '14',
      captain: 'Elena Rostova',
      schedule: 'Mon – Sat • Match & Drills',
      venueTag: 'VENUE: 8 ITF PLEXIPAVE & CLAY STADIUM COURTS',
      aboutHeading: 'SERVE +1 & FOOTWORK DOMINANCE',
      longDesc: 'Our Tennis Squad builds tournament-resilient players through live radar serve feedback, heavy topspin cross-court patterns, and pressure tiebreak point simulation.',
      bullets: [
        'ITF-spec US Open cushioned courts floodlit until 23:00',
        'Serve speed radar & split-step reaction analytics',
        'Inter-club singles ladders and synchronized doubles pairs'
      ],
      coachName: 'ARJUN VERMA',
      coachCred: 'ITF & BWF Performance Lead • 11 Yrs',
      coachImg: 'assets/mentor-racket.jpg',
      coachNote: 'Focuses on aggressive first-strike patterns, balance through recovery steps, and tiebreak focus.',
      ratings: [
        ['First-Serve Hold Percentage', 92],
        ['Baseline Rally Consistency', 94],
        ['Court Speed & Split-Step', 90],
        ['Doubles Net Coordination', 89],
        ['Seasonal Win Rate (Sample)', 85]
      ],
      roster: [
        ['#07', 'Elena Rostova', 'No. 1 Singles & Doubles', 'Squad Captain (Sample)', 'elena'],
        ['#03', 'Kiran Deshmukh', 'No. 2 Singles', 'Heavy Topspin Baseliner', null],
        ['#12', 'Nadia Al-Mansoor', 'Singles / Doubles', 'Counterpunch Specialist', null],
        ['#05', 'Lucas Fernandez', 'Doubles Lead', 'Serve-and-Volley Tactician', null],
        ['#19', 'Meera Krishnan', 'U18 Singles', 'Two-Handed Backhand Lead', null],
        ['#08', 'Owen Price', 'U18 Singles', 'Left-Handed Slice Server', null],
        ['#14', 'Zoya Khan', 'Junior Varsity', 'Baseline Mover', null],
        ['#22', 'Riya Banerjee', 'Doubles Partner', 'Reflex Net Intercept', null]
      ],
      cups: [
        ['2023 Sample Title', 'GRAND RACKET SLAM', 'Combined 5–0 rubbers sweep against regional rivals.'],
        ['2024 Sample Title', 'MIDNIGHT OPEN TEAM CUP', 'Claimed both Singles and Mixed Doubles crowns.'],
        ['2024 Sample Title', 'JUNIOR HARDCOURT MASTERS', 'Four Sportivo squad members in quarterfinals.'],
        ['2023 Sample Title', 'STADIUM CLAY CHALLENGE', 'Unbeaten doubles team streak of 9 ties.']
      ]
    },
    badminton: {
      name: 'BADMINTON',
      crumb: 'Badminton Team',
      cat: 'INDOOR • 10 BWF DRAFT-FREE COURTS',
      tagline: 'Lightning six-corner footwork, rapid net kills, and crisp jump-smash placement across tournament-spec indoor halls.',
      img: 'assets/sport-badminton.jpg',
      arena: 'badminton',
      badge: 'REPRESENTATIVE SQUAD • HALL D',
      count: '16',
      captain: 'Rohan Menon',
      schedule: 'Mon / Thu / Sat',
      venueTag: 'VENUE: BWF DRAFT-FREE INDOOR BADMINTON HALL',
      aboutHeading: 'SPEED, DECEPTION & RACKET HEAD SPEED',
      longDesc: 'Draft-controlled indoor lighting and shock-absorbing Olympic mats power multi-shuttle reaction drills, rapid drive exchanges, and doubles attack-rotation systems.',
      bullets: [
        'BWF-approved non-glare LED court lighting & Yonex mats',
        'Multi-shuttle rapid feeding & six-corner shadow footwork',
        'Weekly ladder challenges across singles and doubles pairs'
      ],
      coachName: 'ARJUN VERMA',
      coachCred: 'ITF & BWF Racket Director • 11 Yrs',
      coachImg: 'assets/mentor-racket.jpg',
      coachNote: 'Sharpens wrist pronation, net-tape tight spins, and sustained 3-game rally endurance.',
      ratings: [
        ['Reflex & Drive Speed', 94],
        ['Six-Corner Footwork', 92],
        ['Net Spin & Deception', 91],
        ['Three-Set Stamina', 88],
        ['Seasonal Win Rate (Sample)', 84]
      ],
      roster: [
        ['#09', 'Rohan Menon', 'Men Singles #1', 'Squad Captain (Sample)', 'rohan'],
        ['#02', 'Anika Verma', 'Women Singles #1', 'Vice Captain & Net Lead', null],
        ['#15', 'Tanvi Rao', 'Mixed Doubles', 'Front-Court Interceptor', null],
        ['#07', 'Siddhant Bose', 'Men Doubles', 'Rear-Court Smash Specialist', null],
        ['#18', 'Neeraj Pillai', 'U19 Singles', 'Deceptive Clear & Drop', null],
        ['#04', 'Priya Nair', 'Women Doubles', 'Defensive Lift & Counter', null],
        ['#11', 'Aryan Kulkarni', 'U17 Singles', 'Six-Corner Mover', null],
        ['#21', 'Kavya Hegde', 'Mixed Doubles', 'Serve & Third-Shot Flick', null]
      ],
      cups: [
        ['2023 Sample Title', 'GRAND RACKET SLAM', 'Contributed crucial straight-sets singles & doubles points.'],
        ['2025 Sample Title', 'ZONE SHUTTLE CUP', 'Swept Men & Women Singles podium finishes.'],
        ['2024 Sample Title', 'INDOOR TEAM TROPHY', '11-tie unbeaten home hall streak.'],
        ['2024 Sample Title', 'YOUTH SMASH OPEN', 'Best junior doubles pair award.']
      ]
    },
    volleyball: {
      name: 'VOLLEYBALL',
      crumb: 'Volleyball Team',
      cat: 'INDOOR & SAND • TARAFLEX ARENA',
      tagline: 'Explosive jump-serve pressure, fast 5-1 offense tempo, and synchronized triple-block coverage at net height.',
      img: 'assets/sport-volleyball.jpg',
      arena: 'volleyball',
      badge: 'REPRESENTATIVE SQUAD • NET PAVILION',
      count: '14',
      captain: 'Sofia Almeida',
      schedule: 'Tue / Fri / Sun',
      venueTag: 'VENUE: TARAFLEX HIGH-CLEARANCE ARENA & BEACH PITS',
      aboutHeading: 'ELEVATION, TRUST & FIRST-TOUCH TEMPO',
      longDesc: 'Sportivo Volleyball pairs crisp serve-receive passing platforms with quick-tempo middle attacks and high-energy court communication across indoor 6s and beach sand training.',
      bullets: [
        'Pro Taraflex indoor court plus dual quartz beach sand courts',
        'Vertical jump-power tracking & setter tempo video cues',
        'Coordinated 5-1 rotation defense and serve-receive grids'
      ],
      coachName: 'MARCUS BROOKS',
      coachCred: 'Performance & Vertical Conditioning Lead',
      coachImg: 'assets/mentor-brooks.jpg',
      coachNote: 'Focuses on ankle stiffness for vertical takeoff, first-ball platform angles, and rally energy.',
      ratings: [
        ['Vertical Attack Power', 91],
        ['Block Timing & Net Reach', 89],
        ['Serve-Receive Accuracy', 90],
        ['Court Communication', 95],
        ['Seasonal Win Rate (Sample)', 83]
      ],
      roster: [
        ['#12', 'Sofia Almeida', 'Setter & Floor General', 'Squad Captain (Sample)', null],
        ['#05', 'Diya Menon', 'Outside Hitter', 'Vice Captain & Top Scorer', null],
        ['#17', 'Rhea Kapoor', 'Middle Blocker', 'Net Reach Anchor', null],
        ['#02', 'Hannah Cruz', 'Libero', 'Defensive Dig Specialist', null],
        ['#09', 'Aarush Verma', 'Opposite Hitter', 'Back-Row Pipe Attacker', null],
        ['#14', 'Leo Fernandez', 'Middle Blocker', 'Quick-Slide Specialist', null],
        ['#06', 'Ira Sen', 'Outside Hitter', 'Jump-Float Server', null],
        ['#20', 'Naina Roy', 'Defensive Specialist', 'Serve-Receive Stabilizer', null]
      ],
      cups: [
        ['2025 Sample Title', 'METRO SPIKE INVITATIONAL', 'Won dramatic 5-set final 15–12 in tiebreaker.'],
        ['2024 Sample Title', 'COASTAL SAND & COURT CUP', 'Gold medal in mixed indoor/beach series.'],
        ['2024 Sample Title', 'AUTUMN NET CLASSIC', 'Top serve-receive efficiency across tournament.'],
        ['2023 Sample Title', 'FOUNDATION 6S SHIELD', 'Unbeaten straight-sets group stage run.']
      ]
    },
    hockey: {
      name: 'HOCKEY',
      crumb: 'Field Hockey Team',
      cat: 'OUTDOOR • FIH WATERED ASTROTURF',
      tagline: 'High-speed stick elimination, clinical drag-flick penalty corners, and relentless full-pitch zonal presses.',
      img: 'assets/sport-hockey.jpg',
      arena: 'hockey',
      badge: 'REPRESENTATIVE SQUAD • TURF STADIUM',
      count: '18',
      captain: 'Kabir Gill',
      schedule: 'Wed / Fri / Sun',
      venueTag: 'VENUE: FIH WATER-BASED ASTROTURF PITCH',
      aboutHeading: '3D ELIMINATION & PENALTY CORNER PRECISION',
      longDesc: 'Playing on a fast water-based AstroTurf surface, the Hockey Squad specializes in 3D aerial dribbling, rapid give-and-go circle entries, and rehearsed penalty corner batteries.',
      bullets: [
        'Watered FIH-grade turf engineered for zero-bounce ball speed',
        'Dedicated drag-flick, injector timing & goalkeeper reaction lab',
        'High-press zonal traps & counter-attacking wing overloads'
      ],
      coachName: 'JULIAN VANCE',
      coachCred: 'Field Invasion Tactical Director • 14 Yrs',
      coachImg: 'assets/mentor-vance.jpg',
      coachNote: 'Connects full-field scanning habits with high-tempo passing angles inside the shooting circle.',
      ratings: [
        ['Circle Entry Conversion', 90],
        ['Penalty Corner Drag-Flick', 93],
        ['Zonal Press Intensity', 92],
        ['Stick Speed & Ball Control', 91],
        ['Seasonal Win Rate (Sample)', 85]
      ],
      roster: [
        ['#21', 'Kabir Gill', 'Center Half', 'Squad Captain & Flicker (Sample)', 'kabir'],
        ['#01', 'Manav Sidhu', 'Goalkeeper', 'Penalty Stroke Saver', null],
        ['#07', 'Gurpreet Kaur', 'Right Wing', '3D Elimination Dribbler', null],
        ['#11', 'Armaan Grewal', 'Center Forward', 'Circle Deflection Finisher', null],
        ['#04', 'Sukhdev Brar', 'Fullback', 'Aerial Outlet Specialist', null],
        ['#08', 'Simran Sandhu', 'Inside Left', 'Injector & Assist Lead', null],
        ['#15', 'Rohan Dhillon', 'Midfielder', 'Counter-Press Runner', null],
        ['#19', 'Tarun Chauhan', 'Defender', 'First-Wave Rush Blocker', null]
      ],
      cups: [
        ['2024 Sample Title', 'TURF PREMIER FAIR PLAY CUP', 'Balanced offense with 9 penalty-corner goals.'],
        ['2024 Sample Title', 'NORTH ZONE HOCKEY SHIELD', 'Clean-sheet victory in stadium semifinal and final.'],
        ['2023 Sample Title', 'INTER-CLUB TURF MASTERS', 'Recognized for fastest transition counter goals.'],
        ['2023 Sample Title', 'U18 ASTRO SERIES', 'Ended season with highest circle penetration count.']
      ]
    },
    athletics: {
      name: 'ATHLETICS',
      crumb: 'Athletics Team',
      cat: 'TRACK • 400M MONDO SPRINT OVAL',
      tagline: 'Electronic timing blocks, explosive sprint drive phases, relay baton choreography, and track & field personal records.',
      img: 'assets/sport-athletics.jpg',
      arena: 'athletics',
      badge: 'REPRESENTATIVE SQUAD • MONDO STADIUM',
      count: '20',
      captain: 'Zara Okafor',
      schedule: 'Mon / Wed / Sat',
      venueTag: 'VENUE: 8-LANE 400M MONDO TRACK & JUMP PITS',
      aboutHeading: 'BIOMECHANICS, SPEED & PERSONAL RECORDS',
      longDesc: 'Every sprint heat, hurdle stride, and relay exchange on our 8-lane Mondo track is tracked with photo-finish laser gates and force-plate ground-contact metrics.',
      bullets: [
        'Electronic starting blocks & 0.001s laser split gates',
        'Force-plate sprint acceleration & baton exchange drills',
        '100m, 200m, 400m, hurdles, long jump & 4x100m relays'
      ],
      coachName: 'CLARA BENNETT',
      coachCred: 'Sprint & Aquatics Performance Director • 12 Yrs',
      coachImg: 'assets/mentor-bennett.jpg',
      coachNote: 'Refines block angles, top-end stride frequency, and calm championship heat execution.',
      ratings: [
        ['Block Reaction & Drive', 95],
        ['Top-End Velocity', 96],
        ['Relay Exchange Precision', 93],
        ['Lactate Endurance Conditioning', 90],
        ['Podium Finish Rate (Sample)', 88]
      ],
      roster: [
        ['#04', 'Zara Okafor', '100m / 200m & Relay Anchor', 'Squad Captain (Sample)', 'zara'],
        ['#02', 'Devika Menon', '400m & 400m Hurdles', 'Vice Captain & Endurance Lead', null],
        ['#11', 'Liam Carter', 'Cross-Sport Swim & Track', 'Endurance Dual Athlete', 'liam'],
        ['#09', 'Aayush Tiwari', '100m & Long Jump', 'Explosive Takeoff Specialist', null],
        ['#15', 'Maya Lin', '4×100m Lead-Off Runner', 'Reaction Gate Leader', null],
        ['#06', 'Eshan Roy', '800m & 1500m Middle Track', 'VO2 Pacing Lead', null],
        ['#17', 'Sanya Paul', 'High Jump & Triple Jump', 'Elastic Plyo Specialist', null],
        ['#23', 'Kobe Mensah', '200m & 400m Sprint', 'Curve-Running Specialist', null]
      ],
      cups: [
        ['2025 Sample Title', 'TRACK & FIELD TIME TRIAL GOLD', 'Set new academy electronic 4×100m relay benchmark.'],
        ['2024 Sample Title', 'OLYMPIC OVAL INVITATIONAL', '7 gold medals across sprint and horizontal jumps.'],
        ['2024 Sample Title', 'SPRINTERS GRAND PRIX', 'Best reaction-time squad award under floodlights.'],
        ['2023 Sample Title', 'CITY STADIUM RELAY CUP', 'Swept U16 & U19 relay baton finals.']
      ]
    }
  };

  const tdTitle = document.getElementById('tdTitle');
  if (tdTitle) {
    const params = new URLSearchParams(window.location.search);
    const key = (params.get('team') || 'football').toLowerCase();
    const team = teamDetailCatalog[key] || teamDetailCatalog.football;

    document.title = `SPORTIVO ${team.crumb} — Roster, Ratings & Cups Won`;
    document.getElementById('tdCrumb').textContent = team.crumb;
    document.getElementById('tdCat').textContent = team.cat;
    tdTitle.innerHTML = `${team.name} <span>TEAM.</span>`;
    document.getElementById('tdTagline').textContent = team.tagline;
    document.getElementById('tdBadge').textContent = team.badge;
    document.getElementById('tdCount').textContent = team.count;
    document.getElementById('tdCaptain').textContent = team.captain;
    document.getElementById('tdSchedule').textContent = team.schedule;
    document.getElementById('tdImg').src = team.img;
    document.getElementById('tdImg').alt = `${team.crumb} training`;
    document.getElementById('tdHeroBg').style.backgroundImage = `url('${team.img}')`;
    document.getElementById('tdArenaLink').href = `sport-detail.html?sport=${team.arena}`;
    document.getElementById('tdVenueTag').textContent = team.venueTag;
    document.getElementById('tdAboutHeading').textContent = team.aboutHeading;
    document.getElementById('tdLongDesc').textContent = team.longDesc;
    document.getElementById('tdBullets').innerHTML = team.bullets.map((b) => `<li>${b}</li>`).join('');
    document.getElementById('tdCoachImg').src = team.coachImg;
    document.getElementById('tdCoachName').textContent = team.coachName;
    document.getElementById('tdCoachCred').textContent = team.coachCred;
    document.getElementById('tdCoachNote').textContent = team.coachNote;

    document.getElementById('tdRatingsGrid').innerHTML = team.ratings.map(([label, val]) => `
      <div class="rating-bar-card">
        <div class="rating-bar-card__top"><span>${label}</span><strong>${val}/100</strong></div>
        <div class="rating-track"><div class="rating-fill" style="width:${val}%"></div></div>
      </div>
    `).join('');

    document.getElementById('tdRosterGrid').innerHTML = team.roster.map(([num, pname, pos, role, athSlug]) => `
      <article class="roster-member-card">
        <span class="roster-member-card__num">${num}</span>
        <h3>${pname}</h3>
        <div class="roster-member-card__pos">${pos}</div>
        <p class="roster-member-card__role">${role}</p>
        ${athSlug ? `<a href="athlete-profile.html?athlete=${athSlug}" class="athlete-portrait-card__btn" style="margin-top:8px;">Read Profile →</a>` : ''}
      </article>
    `).join('');

    document.getElementById('tdCupsGrid').innerHTML = team.cups.map(([yr, title, desc], i) => `
      <article class="trophy-pedestal trophy-pedestal--thrill${i === 0 ? ' is-active' : ''}">
        <div class="trophy-stage-orbit">
          <svg class="cup-svg" viewBox="0 0 110 128" fill="none" aria-hidden="true">
            <path d="M30 22H80V48C80 65 69 78 55 81C41 78 30 65 30 48V22Z" fill="#087D9B" stroke="#B8F51B" stroke-width="3"/>
            <path d="M30 30H16C16 46 21 55 30 58" stroke="#00C9E8" stroke-width="3" stroke-linecap="round"/>
            <path d="M80 30H94C94 46 89 55 80 58" stroke="#00C9E8" stroke-width="3" stroke-linecap="round"/>
            <rect x="49" y="81" width="12" height="20" fill="#B8F51B"/>
            <path d="M34 101H76L82 114H28L34 101Z" fill="#06334A" stroke="#00C9E8" stroke-width="2.5"/>
            <circle cx="55" cy="46" r="10" fill="#B8F51B"/>
          </svg>
        </div>
        <span class="trophy-pedestal__year">${yr}</span>
        <h3>${title}</h3>
        <p>${desc}</p>
      </article>
    `).join('');

    const tdSwitcher = document.getElementById('tdSwitcherLinks');
    if (tdSwitcher) {
      tdSwitcher.innerHTML = Object.keys(teamDetailCatalog).map((slug) => `
        <a href="team-detail.html?team=${slug}" class="spotlight-tab${slug === key ? ' is-active' : ''}">${teamDetailCatalog[slug].name} Team</a>
      `).join('');
    }
  }

  /* ------------------------------------------------------------------------
     17. ATHLETE PROFILE URL PAGE (athlete-profile.html?athlete=...)
     ------------------------------------------------------------------------ */
  const athleteExtras = {
    aarav: { teamSlug: 'football', metrics: [['Vision & Passing', 94], ['Ball Progression', 91], ['Match Composure', 92], ['Sprint Repeatability', 89]] },
    maya: { teamSlug: 'basketball', metrics: [['Playmaking & Assists', 95], ['On-Ball Defense', 92], ['First-Step Quickness', 93], ['Free-Throw Focus', 90]] },
    elena: { teamSlug: 'tennis', metrics: [['First-Serve Consistency', 92], ['Forehand Heavy Spin', 94], ['Court Coverage', 91], ['Tiebreak Mental Edge', 93]] },
    devansh: { teamSlug: 'cricket', metrics: [['Stroke Precision', 93], ['Death-Over Power', 89], ['Fielding Agility', 92], ['Game Reading', 91]] },
    zara: { teamSlug: 'athletics', metrics: [['Block Reaction', 96], ['Max Sprint Velocity', 95], ['Relay Exchange Timing', 93], ['Strength Power Ratio', 90]] },
    liam: { teamSlug: 'athletics', metrics: [['Underwater Streamline', 94], ['Turn Reaction Split', 92], ['Aerobic Threshold', 95], ['Sprint Finish', 90]] },
    rohan: { teamSlug: 'badminton', metrics: [['Net Reflexes', 95], ['Footwork Recovery', 92], ['Jump Smash Speed', 91], ['Deception Shot IQ', 93]] },
    kabir: { teamSlug: 'hockey', metrics: [['Drag-Flick Power', 94], ['3D Stick Control', 91], ['Zonal Intercept', 92], ['Team Leadership', 95]] }
  };

  const apNameEl = document.getElementById('apName');
  if (apNameEl) {
    const params = new URLSearchParams(window.location.search);
    const key = (params.get('athlete') || 'aarav').toLowerCase();
    const prof = athleteProfiles[key] || athleteProfiles.aarav;
    const ext = athleteExtras[key] || athleteExtras.aarav;
    const parts = prof.name.split(' ');
    const last = parts.pop();
    const first = parts.join(' ');

    document.title = `SPORTIVO Athlete Profile — ${prof.name} (Sample)`;
    document.getElementById('apCrumb').textContent = prof.name;
    document.getElementById('apSportCat').textContent = prof.badge;
    apNameEl.innerHTML = `${first} <span>${last}.</span>`;
    document.getElementById('apRoleLead').textContent = prof.cat;
    document.getElementById('apTeamLink').href = `team-detail.html?team=${ext.teamSlug}`;
    document.getElementById('apMatches').textContent = prof.matches;
    document.getElementById('apChamps').textContent = prof.champs;
    document.getElementById('apAwards').textContent = prof.awards;
    document.getElementById('apImg').src = prof.img;
    document.getElementById('apImg').alt = prof.name;
    document.getElementById('apJersey').textContent = `#${prof.badge.split('#')[1] || '10'}`;
    document.getElementById('apBio').textContent = prof.bio;
    document.getElementById('apHighlights').innerHTML = prof.highlights.map((h) => `<li>${h}</li>`).join('');
    document.getElementById('apRatingsGrid').innerHTML = ext.metrics.map(([lbl, score]) => `
      <div class="rating-bar-card">
        <div class="rating-bar-card__top"><span>${lbl}</span><strong>${score}/100</strong></div>
        <div class="rating-track"><div class="rating-fill" style="width:${score}%"></div></div>
      </div>
    `).join('');

    const apSwitcher = document.getElementById('apSwitcherLinks');
    if (apSwitcher) {
      apSwitcher.innerHTML = Object.keys(athleteProfiles).map((slug) => `
        <a href="athlete-profile.html?athlete=${slug}" class="spotlight-tab${slug === key ? ' is-active' : ''}">${athleteProfiles[slug].name}</a>
      `).join('');
    }
  }

  /* ------------------------------------------------------------------------
     18. THRILLING TROPHY MOMENT CYCLE + INTERACTIVE JOIN SQUAD MATCHMAKER
     ------------------------------------------------------------------------ */
  const trophyWall = document.getElementById('trophyWall');
  if (trophyWall) {
    const moments = {
      metro: {
        title: 'METRO FOOTBALL CUP — 88TH MINUTE WINNER',
        detail: 'Sportivo U19 Football XI defeated Harbor United 3–1 under stadium floodlights to lift the unbeaten silver trophy (Sample Highlight).',
        badge: 'FINAL 3–1 • UNDEFEATED'
      },
      hoops: {
        title: 'HOOPS INVITATIONAL — OVERTIME BUZZER GOLD',
        detail: 'Maya Thompson drained two clutch free throws before a final-second block sealed a thrilling 78–74 OT championship victory (Sample).',
        badge: 'OT THRILLER 78–74'
      },
      cricket: {
        title: 'CRICKET T20 SHIELD — LAST-OVER CHASE OF 184',
        detail: 'Devansh Kulkarni anchored a roaring stadium chase with back-to-back boundaries in the final over to clinch the shield (Sample).',
        badge: 'CHASED 184 • FINAL OVER'
      },
      racket: {
        title: 'GRAND RACKET SLAM — 5–0 CLEAN SWEEP',
        detail: 'Combined Tennis and Badminton squads dropped zero ties across the floodlit weekend knockout championship (Sample).',
        badge: 'SWEEP 5–0 RUBBERS'
      }
    };
    const keys = ['metro', 'hoops', 'cricket', 'racket'];
    let tIdx = 0;
    let tPaused = false;
    const setTrophyMoment = (k) => {
      const m = moments[k];
      if (!m) return;
      document.getElementById('momentTitle').textContent = m.title;
      document.getElementById('momentDetail').textContent = m.detail;
      document.getElementById('momentBadge').textContent = m.badge;
      trophyWall.querySelectorAll('[data-trophy-key]').forEach((card) => {
        card.classList.toggle('is-active', card.getAttribute('data-trophy-key') === k);
      });
    };
    trophyWall.querySelectorAll('[data-trophy-key]').forEach((card, i) => {
      card.addEventListener('click', () => {
        tPaused = true;
        tIdx = i;
        setTrophyMoment(card.getAttribute('data-trophy-key'));
      });
    });
    setInterval(() => {
      if (!tPaused) {
        tIdx = (tIdx + 1) % keys.length;
        setTrophyMoment(keys[tIdx]);
      }
    }, 4500);
  }

  const joinFinder = document.getElementById('joinFinder');
  if (joinFinder) {
    const state = { intent: 'yes-squad', arena: 'football', tier: 'U16 / U19 Squad' };
    const arenaMeta = {
      football: { label: 'FOOTBALL TEAM', desc: 'floodlit Arena A hybrid turf sessions (Tue / Thu / Sat) with UEFA Pro coaching and GPS sprint analytics.' },
      cricket: { label: 'CRICKET TEAM', desc: 'floodlit Arena B Turf Oval & 155 km/h indoor speed nets with PitchVision batting telemetry.' },
      basketball: { label: 'BASKETBALL TEAM', desc: 'FIBA hardwood Arena C sessions with force-plate jump testing and varsity transition drills.' },
      tennis: { label: 'TENNIS TEAM', desc: 'ITF Plexipave courts with serve-radar telemetry and ladder match play.' },
      athletics: { label: 'ATHLETICS TEAM', desc: '400m Mondo sprint oval sessions using electronic starting blocks and laser split timing.' }
    };
    const updateMatch = () => {
      const a = arenaMeta[state.arena] || arenaMeta.football;
      const prefix = state.intent === 'foundation' ? 'EXPLORER TRACK + ' : state.intent === 'combine' ? 'PRO COMBINE • ' : '';
      document.getElementById('joinRecTitle').textContent = `${prefix}${a.label} • ${state.tier.toUpperCase()}`;
      document.getElementById('joinRecDesc').textContent = `Recommended pathway for ${state.tier}: train in ${a.desc}`;
      document.getElementById('joinRecTeamLink').href = `team-detail.html?team=${state.arena}`;
    };
    joinFinder.querySelectorAll('.join-options').forEach((group) => {
      const q = group.getAttribute('data-q');
      group.querySelectorAll('.join-option-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          group.querySelectorAll('.join-option-btn').forEach((b) => b.classList.remove('is-active'));
          btn.classList.add('is-active');
          state[q] = btn.getAttribute('data-val');
          updateMatch();
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     19. TOURNAMENTS PAGE (FILTERS, FIXTURES, BRACKETS, MODALS & LIGHTBOX)
     ------------------------------------------------------------------------ */
  // Upcoming tournament filter pills
  const upcomingGrid = document.getElementById('upcomingGrid');
  if (upcomingGrid) {
    document.querySelectorAll('#upcomingFilters [data-tour-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-tour-filter');
        document.querySelectorAll('#upcomingFilters .filter-pill').forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        upcomingGrid.querySelectorAll('[data-tour-cat]').forEach((card) => {
          const match = filter === 'all' || card.getAttribute('data-tour-cat') === filter;
          card.classList.toggle('is-hidden', !match);
        });
      });
    });
  }

  // Match fixtures filters (Status tabs + Sport select + Date select)
  const fixtureBody = document.getElementById('fixtureTableBody');
  if (fixtureBody) {
    let fxStatus = 'all';
    const sportSel = document.getElementById('fixtureSportSelect');
    const dateSel = document.getElementById('fixtureDateSelect');

    const applyFixtureFilters = () => {
      const sportVal = sportSel ? sportSel.value : 'all';
      const dateVal = dateSel ? dateSel.value : 'all';
      fixtureBody.querySelectorAll('tr').forEach((row) => {
        const okStatus = fxStatus === 'all' || row.dataset.status === fxStatus;
        const okSport = sportVal === 'all' || row.dataset.sport === sportVal;
        const okDate = dateVal === 'all' || row.dataset.date === dateVal;
        row.style.display = (okStatus && okSport && okDate) ? '' : 'none';
      });
    };

    document.querySelectorAll('#fixtureStatusTabs [data-fx-status]').forEach((tab) => {
      tab.addEventListener('click', () => {
        fxStatus = tab.getAttribute('data-fx-status');
        document.querySelectorAll('#fixtureStatusTabs .spotlight-tab').forEach((t) => t.classList.remove('is-active'));
        tab.classList.add('is-active');
        applyFixtureFilters();
      });
    });
    sportSel?.addEventListener('change', applyFixtureFilters);
    dateSel?.addEventListener('change', applyFixtureFilters);
  }

  // Interactive Bracket & Standings Switcher
  const bracketTree = document.getElementById('bracketTree');
  if (bracketTree) {
    const bracketData = {
      football: {
        qf: [
          [['Midnight XI (Sample)', '3', true], ['Northgate FC', '0', false]],
          [['Ocean Blue Utd', '2', true], ['Harbor Rangers', '1', false]],
          [['Coastal U19', '2', true], ['Valley Colts', '0', false]],
          [['Apex United', '4', true], ['Eastside XI', '2', false]]
        ],
        sf: [
          [['Midnight XI (Sample)', '3', true], ['Ocean Blue Utd', '1', false]],
          [['Apex United', '2', true], ['Coastal U19', '1', false]]
        ],
        finalMatch: [['Midnight XI (Sample)', '3', true], ['Apex United', '1', false]],
        standings: [
          ['#1', 'Midnight XI (Sample)', '3-0', 'Champion'],
          ['#2', 'Apex United (Sample)', '2-1', 'Finalist'],
          ['#3', 'Ocean Blue Utd', '1-1', 'Semi-Final'],
          ['#4', 'Coastal U19', '1-1', 'Semi-Final']
        ]
      },
      basketball: {
        qf: [
          [['Varsity Five (Sample)', '82', true], ['Spartans', '64', false]],
          [['Harbor Hoops', '71', true], ['West Club', '68', false]],
          [['Metro Dunkers', '76', true], ['Titan U18', '70', false]],
          [['East Aces', '69', true], ['Court Kings', '62', false]]
        ],
        sf: [
          [['Varsity Five (Sample)', '78', true], ['Harbor Hoops', '69', false]],
          [['Metro Dunkers', '74', true], ['East Aces', '71', false]]
        ],
        finalMatch: [['Varsity Five (Sample)', '78', true], ['Metro Dunkers', '74', false]],
        standings: [
          ['#1', 'Varsity Five (Sample)', '3-0', 'Champion'],
          ['#2', 'Metro Dunkers (Sample)', '2-1', 'Finalist'],
          ['#3', 'Harbor Hoops', '1-1', 'Semi-Final'],
          ['#4', 'East Aces', '1-1', 'Semi-Final']
        ]
      }
    };

    const renderBracket = (key) => {
      const b = bracketData[key];
      if (!b) return;
      const matchHtml = (pair) => `
        <div class="bracket-match">
          <div class="bracket-team${pair[0][2] ? ' bracket-team--win' : ''}"><span>${pair[0][0]}</span><strong>${pair[0][1]}</strong></div>
          <div class="bracket-team${pair[1][2] ? ' bracket-team--win' : ''}"><span>${pair[1][0]}</span><strong>${pair[1][1]}</strong></div>
        </div>`;

      bracketTree.innerHTML = `
        <div class="bracket-round">
          <div class="bracket-round__title">Quarter-Finals (Sample)</div>
          ${b.qf.map(matchHtml).join('')}
        </div>
        <div class="bracket-round">
          <div class="bracket-round__title">Semi-Finals (Sample)</div>
          ${b.sf.map(matchHtml).join('')}
        </div>
        <div class="bracket-round">
          <div class="bracket-round__title">Championship Final</div>
          ${matchHtml(b.finalMatch)}
        </div>
      `;

      const stBody = document.getElementById('bracketStandingsBody');
      if (stBody) {
        stBody.innerHTML = b.standings.map((s) => `
          <tr><td class="rank-pos">${s[0]}</td><td><strong>${s[1]}</strong></td><td>${s[2]}</td><td><span class="fixture-pill-status">${s[3]}</span></td></tr>
        `).join('');
      }
    };

    renderBracket('football');
    document.querySelectorAll('#bracketTabs [data-bracket]').forEach((tab) => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('#bracketTabs .spotlight-tab').forEach((t) => t.classList.remove('is-active'));
        tab.classList.add('is-active');
        renderBracket(tab.getAttribute('data-bracket'));
      });
    });
  }

  // Tournament & Match Detail Page Dynamic Loader (tournament-detail.html?event=...)
  const tdEventTitle = document.getElementById('tdEventTitle');
  const tourModalBackdrop = document.getElementById('tourModalBackdrop');
  if (tdEventTitle || tourModalBackdrop) {
    const tourDetailCatalog = {
      flagship: {
        img: 'assets/prog-elite.jpg',
        sport: 'Multi-Sport',
        venue: 'Main Stadium',
        status: 'Open · Sample',
        tag: 'FLAGSHIP MULTI-SPORT SAMPLE CUP',
        title: 'SPORTIVO INTER-ACADEMY CHAMPIONSHIP CUP',
        meta: '14–24 Nov 2026 (Sample) • Sportivo Main Stadium • Registration Open',
        desc: 'Ten-day multi-sport festival uniting Football, Cricket, Basketball, Tennis, Badminton, and Athletics brackets under stadium floodlights.',
        bullets: ['Group stages plus knockout finals across 6 venues', 'Automated HUD match stats & certified referees', 'Open to U14, U16, U19 & Open Club divisions']
      },
      football: {
        img: 'assets/sport-football.jpg',
        sport: 'Football',
        venue: 'Arena A Turf',
        status: 'Open · Sample',
        tag: 'UPCOMING • SAMPLE ENTRY',
        title: 'FOOTBALL CHAMPIONSHIP',
        meta: 'Date: TBA • Arena A FIFA Turf Stadium • Registration Open (Sample)',
        desc: '11v11 knockout tournament on FIFA Quality Pro hybrid turf with match film review.',
        bullets: ['16-team bracket with group stage qualifiers', 'Full 90-minute floodlit semi-finals & final', 'Clear sample competition preview']
      },
      cricket: {
        img: 'assets/sport-cricket.jpg',
        sport: 'Cricket',
        venue: 'Main Oval Pitch',
        status: 'Upcoming · Sample',
        tag: 'UPCOMING • SAMPLE ENTRY',
        title: 'CRICKET PREMIER CUP',
        meta: 'Date: TBA • Turf Oval & Speed Nets • Upcoming (Sample)',
        desc: 'Twenty-over floodlit team cricket competition hosted across our turf oval.',
        bullets: ['Colored kit white-ball twilight format', 'Certified match umpires & live scoring board', 'Clear sample competition preview']
      },
      basketball: {
        img: 'assets/sport-basketball.jpg',
        sport: 'Basketball',
        venue: 'FIBA Hardwood',
        status: 'Upcoming · Sample',
        tag: 'UPCOMING • SAMPLE ENTRY',
        title: 'BASKETBALL LEAGUE',
        meta: 'Date: TBA • Arena C FIBA Hardwood • Upcoming (Sample)',
        desc: 'Full-court 5v5 conference league with playoff seedings and vertical combine notes.',
        bullets: ['Dual FIBA hardwood courts & shot clocks', 'Divisions for U17 Rising Five & Varsity Open', 'Clear sample competition preview']
      },
      badminton: {
        img: 'assets/sport-badminton.jpg',
        sport: 'Badminton',
        venue: 'Indoor Hall D',
        status: 'Upcoming · Sample',
        tag: 'UPCOMING • SAMPLE ENTRY',
        title: 'BADMINTON OPEN',
        meta: 'Date: TBA • 10 BWF Indoor Courts • Upcoming (Sample)',
        desc: 'Singles and doubles tournament hosted in our draft-free BWF lighting hall.',
        bullets: ['Best-of-3 21-point rally scoring', 'Men, Women & Junior Singles/Doubles categories', 'Clear sample competition preview']
      },
      cricket_masters: {
        img: 'assets/sport-cricket.jpg',
        sport: 'Cricket',
        venue: 'Main Turf Oval',
        status: 'Upcoming · Sample',
        tag: 'UPCOMING • SAMPLE ENTRY',
        title: 'CRICKET BATTING CHAMPIONS',
        meta: 'Date: TBA • Main Turf Oval • Upcoming (Sample)',
        desc: 'Limited-overs floodlit knockout cup spotlighting batting firepower and tactical bowling.',
        bullets: ['Turf pitch under 1,500 Lux stadium floodlights', 'Automated ball-tracking & innings analytics', 'Clear sample competition preview']
      },
      tennis: {
        img: 'assets/sport-tennis.jpg',
        sport: 'Tennis',
        venue: 'Center Court',
        status: 'Open · Sample',
        tag: 'UPCOMING • SAMPLE ENTRY',
        title: 'TENNIS CHAMPIONSHIP',
        meta: 'Date: TBA • 8 ITF Plexipave Courts • Registration Open (Sample)',
        desc: 'Floodlit singles and doubles knockouts tested on cushioned ITF hardcourts.',
        bullets: ['Best-of-3 tiebreak sets on all draw rounds', 'Floodlit evening match schedule', 'Clear sample competition preview']
      },
      athletics: {
        img: 'assets/sport-athletics.jpg',
        sport: 'Athletics',
        venue: '400m Mondo Track',
        status: 'Upcoming · Sample',
        tag: 'UPCOMING • SAMPLE ENTRY',
        title: 'ATHLETICS MEET',
        meta: 'Date: TBA • 400m Mondo Track • Upcoming (Sample)',
        desc: 'Electronic timed sprints, hurdles, long jump, and 4x100m relay championship heats.',
        bullets: ['0.001s laser finish timing system', 'Junior & Open sprint qualifiers', 'Clear sample competition preview']
      },
      fx1: { img: 'assets/sport-football.jpg', sport: 'Football', venue: 'Arena A Turf', status: 'Upcoming · Sample', tag: 'SAMPLE FIXTURE', title: 'TEAM ALPHA VS TEAM BETA', meta: 'Football Championship • Date: TBA • Arena A Turf', desc: 'Illustrative Group A opening fixture scheduled under evening floodlights.', bullets: ['Match length: 2 × 45 min', 'Venue: Arena A Hybrid Pitch', 'Sample fixture entry'] },
      fx2: { img: 'assets/sport-cricket.jpg', sport: 'Cricket', venue: 'Floodlit Turf Oval', status: 'Upcoming · Sample', tag: 'SAMPLE FIXTURE', title: 'TEAM EAGLES VS TEAM STRIKERS', meta: 'Cricket Premier Cup • Date: TBA • Turf Oval', desc: 'Illustrative T20 twilight showdown with toss pending.', bullets: ['Format: 20 Overs per side', 'Venue: Floodlit Turf Oval', 'Sample fixture entry'] },
      fx3: { img: 'assets/sport-basketball.jpg', sport: 'Basketball', venue: 'Arena C Hardwood', status: 'Spring Window', tag: 'SAMPLE FIXTURE', title: 'TEAM BLUE VS TEAM WHITE', meta: 'Basketball League • Spring Window 19:00 • Arena C', desc: 'Illustrative Varsity hardwood matchup on Court 1.', bullets: ['Format: 4 × 10 min FIBA Quarters', 'Venue: Dual Maple Pavilion', 'Sample fixture entry'] },
      fx4: { img: 'assets/sport-tennis.jpg', sport: 'Tennis', venue: 'Center Court', status: 'Spring Window', tag: 'SAMPLE FIXTURE', title: 'PLAYER A VS PLAYER B', meta: 'Tennis Championship • Spring Window 17:30 • Center Court', desc: 'Illustrative singles main-draw baseline clash.', bullets: ['Format: Best of 3 sets', 'Venue: Plexipave Center Court', 'Sample fixture entry'] },
      fx5: { img: 'assets/sport-football.jpg', sport: 'Football', venue: 'Arena A Turf', status: 'Completed · Sample', tag: 'COMPLETED SAMPLE RESULT', title: 'MIDNIGHT XI 3 – 1 HARBOR UNITED', meta: 'Football Cup Final • Demo Completed Result', desc: 'Midnight XI closed an unbeaten tournament campaign with a 3–1 victory (Sample).', bullets: ['Decisive goal in 88th minute (Sample)', 'Clean defensive second half', 'Illustrative demonstration result'] },
      fx6: { img: 'assets/sport-basketball.jpg', sport: 'Basketball', venue: 'Arena C Hardwood', status: 'Completed · Sample', tag: 'COMPLETED SAMPLE RESULT', title: 'VARSITY FIVE 78 – 74 METRO HOOPS', meta: 'Basketball Invitational • Demo Completed Result', desc: 'Overtime defensive stop sealed a four-point championship victory (Sample).', bullets: ['78–74 OT Final Score (Sample)', 'Held opponents under 38% FG', 'Illustrative demonstration result'] },
      live1: { img: 'assets/sport-football.jpg', sport: 'Football', venue: 'Arena A Turf', status: 'Demo Live', tag: 'DEMO LIVE SCOREBOARD', title: 'SPORTIVO XI 2 – 1 APEX UNITED', meta: 'Football Demo Match • 68th Minute • Arena A', desc: 'Demonstration scoreboard entry showing live match period layout.', bullets: ['Not a real live feed — demonstration UI only', '2nd Half • Stadium Turf', 'Connect live feed API when available'] },
      live2: { img: 'assets/sport-basketball.jpg', sport: 'Basketball', venue: 'Arena C Hardwood', status: 'Demo Live', tag: 'DEMO LIVE SCOREBOARD', title: 'TEAM BLUE 54 – 49 TEAM WHITE', meta: 'Basketball Demo Match • Q3 04:18 • Arena C', desc: 'Demonstration scoreboard entry showing live quarter clock UI.', bullets: ['Not a real live feed — demonstration UI only', 'Quarter 3 • Hardwood Court 1', 'Connect live feed API when available'] },
      live4: { img: 'assets/sport-tennis.jpg', sport: 'Tennis', venue: 'Center Court', status: 'Final · Sample', tag: 'COMPLETED DEMO SCOREBOARD', title: 'E. ROSTOVA DEF. M. SILVA (6-3, 6-4)', meta: 'Tennis Demo Match • Final • Center Court', desc: 'Demonstration completed singles scorecard (Sample).', bullets: ['Straight-sets win (Sample)', '74% First-Serve Points Won', 'Demonstration content only'] },
      past1: { img: 'assets/sport-football.jpg', sport: 'Football', venue: 'Main Stadium', status: '2025 Champion', tag: '2025 SAMPLE ARCHIVE', title: 'METRO YOUTH FOOTBALL CUP', meta: 'Winner: Sportivo U19 Midnight XI (Sample)', desc: 'Full replay notes from our unbeaten floodlit 2025 knockout trophy run.', bullets: ['Top Scorer & MVP: Sample U19 Captain', 'Final Score: 3–1 under stadium floodlights', 'Illustrative historical archive'] },
      past2: { img: 'assets/sport-cricket.jpg', sport: 'Cricket', venue: 'Main Turf Oval', status: '2024 Champion', tag: '2024 SAMPLE ARCHIVE', title: 'ACADEMY CRICKET T20 SHIELD', meta: 'Winner: Senior Cricket XI (Sample)', desc: 'Chased 184 in the final over to clinch the flooded twilight shield.', bullets: ['Highest team partnership: 96 runs (Sample)', 'Precision death bowling unit', 'Illustrative historical archive'] },
      past3: { img: 'assets/sport-basketball.jpg', sport: 'Basketball', venue: 'Arena C Hardwood', status: '2024 Champion', tag: '2024 SAMPLE ARCHIVE', title: 'HARDWOOD CLASSIC BASKETBALL CUP', meta: 'Winner: Sportivo Varsity Five (Sample)', desc: 'Captured gold in a gripping 78–74 overtime championship decider.', bullets: ['Clinic-best defensive rating across 5 ties', 'Overtime clutch free throws', 'Illustrative historical archive'] },
      past4: { img: 'assets/sport-swimming.jpg', sport: 'Aquatics', venue: '50m Olympic Pool', status: '2024 Champion', tag: '2024 SAMPLE ARCHIVE', title: 'AQUATIC SPRINT GALA', meta: 'Winner: Liam Carter & Swim Squad (Sample)', desc: 'Three podium finishes across 200m Freestyle and medley relay heats.', bullets: ['50m Olympic Heated Pool timed heats', 'Fastest underwater turn splits', 'Illustrative historical archive'] }
    };

    if (tdEventTitle) {
      const params = new URLSearchParams(window.location.search);
      const evKey = params.get('event') || 'flagship';
      const ev = tourDetailCatalog[evKey] || tourDetailCatalog.flagship;
      document.getElementById('tdEventCrumb').textContent = ev.title;
      document.getElementById('tdEventTag').textContent = ev.tag;
      tdEventTitle.innerHTML = `${ev.title} <span>• SPORTIVO</span>`;
      document.getElementById('tdEventDesc').textContent = ev.desc;
      document.getElementById('tdEventSport').textContent = ev.sport;
      document.getElementById('tdEventVenue').textContent = ev.venue;
      document.getElementById('tdEventStatus').textContent = ev.status;
      document.getElementById('tdEventMetaBadge').textContent = ev.meta;
      document.getElementById('tdDetailSubMeta').textContent = ev.meta;
      const tdImg = document.getElementById('tdEventImg');
      if (tdImg) {
        tdImg.src = ev.img;
        tdImg.alt = ev.title;
      }
      const tdHeroBg = document.getElementById('tdHeroBg');
      if (tdHeroBg) {
        tdHeroBg.style.backgroundImage = `url('${ev.img}')`;
      }
      const bulletsEl = document.getElementById('tdEventBullets');
      if (bulletsEl) {
        bulletsEl.innerHTML = ev.bullets.map((b) => `<li>${b}</li>`).join('');
      }
    }

    if (tourModalBackdrop) {
      const openTourModal = (id) => {
        const d = tourDetailCatalog[id];
        if (!d) return;
        document.getElementById('tourModalTag').textContent = d.tag;
        document.getElementById('tourModalTitle').textContent = d.title;
        document.getElementById('tourModalMeta').textContent = d.meta;
        document.getElementById('tourModalDesc').textContent = d.desc;
        document.getElementById('tourModalBullets').innerHTML = d.bullets.map((b) => `<li>${b}</li>`).join('');
        tourModalBackdrop.classList.add('is-open');
      };

      document.querySelectorAll('[data-tour-modal]').forEach((el) => {
        el.addEventListener('click', () => openTourModal(el.getAttribute('data-tour-modal')));
      });
      document.querySelectorAll('[data-match-modal]').forEach((el) => {
        el.addEventListener('click', () => openTourModal(el.getAttribute('data-match-modal')));
      });
      document.getElementById('closeTourModal')?.addEventListener('click', () => tourModalBackdrop.classList.remove('is-open'));
      tourModalBackdrop.addEventListener('click', (e) => {
        if (e.target === tourModalBackdrop) tourModalBackdrop.classList.remove('is-open');
      });
    }
  }

  // Tournament Masonry Gallery Lightbox
  const galleryLightbox = document.getElementById('galleryLightbox');
  if (galleryLightbox) {
    const lbItems = [
      { img: 'assets/sport-football.jpg', title: 'Floodlit Turf Attack', sub: 'Match Action • Arena A Stadium' },
      { img: 'assets/prog-elite.jpg', title: 'Evening Stadium Combine', sub: 'Team Huddle & Sprint Diagnostics' },
      { img: 'assets/sport-tennis.jpg', title: 'Championship First Serve', sub: 'Center Court • Plexipave Masters' },
      { img: 'assets/sport-basketball.jpg', title: 'Fourth Quarter Crunch', sub: 'Arena C • FIBA Maple Finals' },
      { img: 'assets/sport-hockey.jpg', title: 'Zonal Circle Attack', sub: 'Turf Shield • AstroTurf Pitch' }
    ];
    let lbCur = 0;
    const showLb = (idx) => {
      lbCur = (idx + lbItems.length) % lbItems.length;
      const item = lbItems[lbCur];
      document.getElementById('lbImg').src = item.img;
      document.getElementById('lbImg').alt = item.title;
      document.getElementById('lbTitle').textContent = item.title;
      document.getElementById('lbSub').textContent = item.sub;
      galleryLightbox.classList.add('is-open');
    };
    document.querySelectorAll('#tourGallery [data-lb-idx]').forEach((btn) => {
      btn.addEventListener('click', () => showLb(Number(btn.getAttribute('data-lb-idx'))));
    });
    document.getElementById('lbPrevBtn')?.addEventListener('click', () => showLb(lbCur - 1));
    document.getElementById('lbNextBtn')?.addEventListener('click', () => showLb(lbCur + 1));
    document.getElementById('closeLightbox')?.addEventListener('click', () => galleryLightbox.classList.remove('is-open'));
    galleryLightbox.addEventListener('click', (e) => {
      if (e.target === galleryLightbox) galleryLightbox.classList.remove('is-open');
    });
  }

  /* ------------------------------------------------------------------------
     20. RESULTS & RANKINGS PAGE (COUNTERS, STANDINGS, ANALYTICS CHARTS)
     ------------------------------------------------------------------------ */
  // Animated stats counters
  const rankCounters = document.querySelectorAll('[data-counter]');
  if (rankCounters.length) {
    const animateCounter = (el) => {
      const target = Number(el.getAttribute('data-counter') || '0');
      const suffix = el.getAttribute('data-suffix') || '';
      const duration = 900;
      const start = performance.now();
      const step = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const val = Math.floor(progress * target);
        el.textContent = `${val}${suffix}`;
        if (progress < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    const obs = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });
    rankCounters.forEach((el) => obs.observe(el));
  }

  // Overall Team Rankings Division Tabs
  const overallTeamBody = document.getElementById('overallTeamBody');
  if (overallTeamBody) {
    const overallDivData = {
      overall: [
        ['01', '▲ +1', 'rank-move--up', 'ALP', 'Team Alpha (Sample)', '12', '10 - 2 - 0', '32', 'Qualified • #1 Seed'],
        ['02', '▼ -1', 'rank-move--down', 'TIT', 'Team Titans (Sample)', '12', '9 - 1 - 2', '28', 'Qualified • #2 Seed'],
        ['03', '▲ +2', 'rank-move--up', 'STR', 'Team Strikers (Sample)', '11', '8 - 1 - 2', '25', 'Playoff Spot'],
        ['04', '— 0', 'rank-move--flat', 'EAG', 'Team Eagles (Sample)', '12', '6 - 3 - 3', '21', 'Playoff Spot'],
        ['05', '▼ -1', 'rank-move--down', 'WAR', 'Team Warriors (Sample)', '10', '5 - 3 - 2', '18', 'Contender']
      ],
      junior: [
        ['01', '▲ +2', 'rank-move--up', 'SPJ', 'Sportivo U16 Colts (Sample)', '10', '9 - 1 - 0', '28', 'Division Leader'],
        ['02', '— 0', 'rank-move--flat', 'CST', 'Coastal U16 (Sample)', '10', '7 - 2 - 1', '23', 'Qualified'],
        ['03', '▲ +1', 'rank-move--up', 'VAL', 'Valley Juniors (Sample)', '10', '6 - 1 - 3', '19', 'Playoff Spot'],
        ['04', '▼ -2', 'rank-move--down', 'NRT', 'Northgate Academy', '10', '4 - 3 - 3', '15', 'Contender'],
        ['05', '— 0', 'rank-move--flat', 'EST', 'Eastside Rising', '10', '3 - 2 - 5', '11', 'Developing']
      ],
      varsity: [
        ['01', '— 0', 'rank-move--flat', 'MID', 'Sportivo Midnight XI', '14', '12 - 2 - 0', '38', 'Cup Champion'],
        ['02', '▲ +1', 'rank-move--up', 'VAR', 'Varsity Hoops Five', '14', '11 - 0 - 3', '33', 'Qualified • #2 Seed'],
        ['03', '▼ -1', 'rank-move--down', 'APX', 'Apex United Open', '14', '9 - 3 - 2', '30', 'Playoff Spot'],
        ['04', '▲ +1', 'rank-move--up', 'HRB', 'Harbor Rangers', '14', '8 - 2 - 4', '26', 'Playoff Spot'],
        ['05', '— 0', 'rank-move--flat', 'MET', 'Metro Athletics Club', '14', '6 - 4 - 4', '22', 'Contender']
      ]
    };

    const renderTeamBoard = (div) => {
      const rows = overallDivData[div] || overallDivData.overall;
      overallTeamBody.innerHTML = rows.map((r, idx) => `
        <tr class="${idx === 0 ? 'ranking-row--first' : ''}">
          <td class="rank-pos">${r[0]}</td>
          <td><span class="rank-move ${r[2]}">${r[1]}</span></td>
          <td><div style="display:flex;align-items:center;"><span class="team-crest">${r[3]}</span><strong>${r[4]}</strong></div></td>
          <td>${r[5]}</td>
          <td>${r[6]}</td>
          <td><strong class="rank-pts-cell">${r[7]}</strong></td>
          <td><span class="fixture-pill-status">${r[8]}</span></td>
        </tr>
      `).join('');
    };

    renderTeamBoard('overall');
    document.querySelectorAll('#teamRankDivisionTabs [data-div]').forEach((tab) => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('#teamRankDivisionTabs .spotlight-tab').forEach((t) => t.classList.remove('is-active'));
        tab.classList.add('is-active');
        renderTeamBoard(tab.getAttribute('data-div'));
      });
    });
  }

  // Sport-wise Image Category Selector (Section 05 on rankings.html)
  const sportRankBody = document.getElementById('sportRankBody');
  const sportRankHead = document.getElementById('sportRankHead');
  if (sportRankBody && sportRankHead) {
    const sportRankTables = {
      football: {
        cols: ['Rank', 'Team (Sample)', 'Played', 'Goals For / Against', 'Points'],
        rows: [
          ['01', 'Midnight XI (Sample)', '12', '34 : 10 (+24)', '32 PTS'],
          ['02', 'Ocean Blue United', '12', '29 : 12 (+17)', '28 PTS'],
          ['03', 'Stadium Rangers', '12', '24 : 13 (+11)', '24 PTS'],
          ['04', 'Coastal Athletic U19', '12', '19 : 14 (+5)', '20 PTS']
        ]
      },
      cricket: {
        cols: ['Rank', 'Team (Sample)', 'Matches', 'Runs / Wickets', 'Points'],
        rows: [
          ['01', 'Sportivo Senior XI', '10', '1,820 Runs • 78 Wkts', '18 PTS'],
          ['02', 'Team Eagles XI', '10', '1,690 Runs • 69 Wkts', '14 PTS'],
          ['03', 'Team Strikers XI', '10', '1,585 Runs • 64 Wkts', '12 PTS'],
          ['04', 'Colts Challengers', '10', '1,440 Runs • 55 Wkts', '08 PTS']
        ]
      },
      basketball: {
        cols: ['Rank', 'Team (Sample)', 'Played', 'Points / Assists PG', 'League Pts'],
        rows: [
          ['01', 'Varsity Five (Sample)', '10', '84.2 PPG • 21.4 APG', '18 PTS'],
          ['02', 'Team Blue', '10', '79.0 PPG • 18.8 APG', '14 PTS'],
          ['03', 'Team White', '10', '74.5 PPG • 17.2 APG', '12 PTS'],
          ['04', 'Harbor City Hoops', '10', '69.8 PPG • 15.6 APG', '08 PTS']
        ]
      },
      badminton: {
        cols: ['Rank', 'Player (Sample)', 'Ties', 'Wins - Losses', 'Ranking Pts'],
        rows: [
          ['01', 'Rohan Menon (Sample)', '16', '14 - 2 (91% Set Rate)', '1,910 PTS'],
          ['02', 'Anika Verma (Sample)', '16', '13 - 3 (84% Set Rate)', '1,840 PTS'],
          ['03', 'Siddhant Bose (Sample)', '15', '11 - 4', '1,760 PTS'],
          ['04', 'Tanvi Rao (Sample)', '15', '10 - 5', '1,690 PTS']
        ]
      },
      tennis: {
        cols: ['Rank', 'Player (Sample)', 'Matches', 'Wins - Losses', 'ELO Points'],
        rows: [
          ['01', 'Elena Rostova (Sample)', '18', '16 - 2', '1,940'],
          ['02', 'Kiran Deshmukh (Sample)', '18', '14 - 4', '1,865'],
          ['03', 'Nadia Al-Mansoor (Sample)', '17', '13 - 4', '1,810'],
          ['04', 'Lucas Fernandez (Sample)', '16', '11 - 5', '1,745']
        ]
      },
      athletics: {
        cols: ['Rank', 'Athlete (Sample)', 'Event', 'Personal Best (Sample)', 'Points'],
        rows: [
          ['01', 'Zara Okafor (Sample)', '100m Sprint', '10.74s (Laser)', '960 PTS'],
          ['02', 'Devika Menon (Sample)', '400m Hurdles', '56.12s', '918 PTS'],
          ['03', 'Aayush Tiwari (Sample)', 'Long Jump', '7.48m', '895 PTS'],
          ['04', 'Eshan Roy (Sample)', '800m Track', '1:50.90', '872 PTS']
        ]
      },
      volleyball: {
        cols: ['Rank', 'Team (Sample)', 'Matches', 'Sets Won - Lost', 'Points'],
        rows: [
          ['01', 'Sportivo Spike 6s', '10', '28 - 6', '27 PTS'],
          ['02', 'Coastal Sand & Court', '10', '24 - 11', '22 PTS'],
          ['03', 'Net Blazers Club', '10', '20 - 15', '17 PTS'],
          ['04', 'Metro Spikers', '10', '14 - 22', '11 PTS']
        ]
      }
    };

    const renderSportTable = (key) => {
      const d = sportRankTables[key] || sportRankTables.football;
      sportRankHead.innerHTML = `<tr>${d.cols.map((c) => `<th>${c}</th>`).join('')}</tr>`;
      sportRankBody.innerHTML = d.rows.map((r, i) => `
        <tr class="${i === 0 ? 'ranking-row--first' : ''}">
          <td class="rank-pos">${r[0]}</td>
          <td><strong>${r[1]}</strong></td>
          <td>${r[2]}</td>
          <td>${r[3]}</td>
          <td><strong class="rank-pts-cell">${r[4]}</strong></td>
        </tr>
      `).join('');
    };

    renderSportTable('football');
    document.querySelectorAll('#sportRankSelector [data-sport-rank]').forEach((tile) => {
      tile.addEventListener('click', () => {
        document.querySelectorAll('#sportRankSelector .sport-select-tile').forEach((t) => t.classList.remove('is-active'));
        tile.classList.add('is-active');
        renderSportTable(tile.getAttribute('data-sport-rank'));
      });
    });
  }

  // Latest Match Results filter & detail modal
  const resultsGrid = document.getElementById('resultsCardsGrid');
  if (resultsGrid) {
    document.querySelectorAll('#resultsFilterTabs [data-res-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const f = btn.getAttribute('data-res-filter');
        document.querySelectorAll('#resultsFilterTabs .filter-pill').forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        resultsGrid.querySelectorAll('[data-res-sport]').forEach((card) => {
          card.classList.toggle('is-hidden', f !== 'all' && card.getAttribute('data-res-sport') !== f);
        });
      });
    });
  }

  const rankMatchModal = document.getElementById('rankMatchModalBackdrop');
  if (rankMatchModal) {
    const matchInfo = {
      res1: { tag: 'COMPLETED SAMPLE RESULT • FOOTBALL', title: 'TEAM ALPHA 3 – 1 TEAM TITANS', meta: 'Metro Youth Cup • Arena A FIFA Turf • Sample Result', desc: 'Team Alpha converted two second-half transitions and held 59% possession under floodlights (Sample).', bullets: ['Goals: Sample #10 (28\', 88\'), #07 (61\')', 'Shots on Target: 8 vs 4', 'Demonstration summary entry'] },
      res2: { tag: 'COMPLETED SAMPLE RESULT • CRICKET', title: 'TEAM EAGLES 184/4 – 179/7 STRIKERS', meta: 'Cricket T20 Shield • Turf Oval • Sample Result', desc: 'Eagles defended 11 runs in the final over with yorkers and clean boundary fielding (Sample).', bullets: ['Top Score: Sample Batter 68* (42 balls)', 'Best Bowling: 3/24 (4 overs)', 'Demonstration summary entry'] },
      res3: { tag: 'COMPLETED SAMPLE RESULT • BASKETBALL', title: 'TEAM BLUE 78 – 74 TEAM WHITE', meta: 'Hardwood Cup • Arena C Court • Sample OT Result', desc: 'Back-to-back perimeter stops in overtime lifted Team Blue to victory (Sample).', bullets: ['Assists: 22 Team Assists', 'Rebound Edge: +9 Boards', 'Demonstration summary entry'] },
      res4: { tag: 'COMPLETED SAMPLE RESULT • TENNIS', title: 'E. ROSTOVA 6-3, 6-4 M. SILVA', meta: 'Center Court Open • Plexipave 1 • Sample Result', desc: 'Strong first-serve placement secured straight-sets advancement (Sample).', bullets: ['First-Serve Won: 74%', 'Break Points Converted: 4/6', 'Demonstration summary entry'] }
    };
    document.querySelectorAll('[data-rank-match]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const d = matchInfo[btn.getAttribute('data-rank-match')];
        if (!d) return;
        document.getElementById('rmTag').textContent = d.tag;
        document.getElementById('rmTitle').textContent = d.title;
        document.getElementById('rmMeta').textContent = d.meta;
        document.getElementById('rmDesc').textContent = d.desc;
        document.getElementById('rmBullets').innerHTML = d.bullets.map((b) => `<li>${b}</li>`).join('');
        rankMatchModal.classList.add('is-open');
      });
    });
    document.getElementById('closeRankMatchModal')?.addEventListener('click', () => rankMatchModal.classList.remove('is-open'));
    rankMatchModal.addEventListener('click', (e) => {
      if (e.target === rankMatchModal) rankMatchModal.classList.remove('is-open');
    });
  }

  // Performance Analytics Interactive SVG Line Chart & Comparison Bars
  const anaLineSvg = document.getElementById('anaLineSvg');
  if (anaLineSvg) {
    const anaData = {
      football: {
        title: 'FOOTBALL POINTS PROGRESSION (6-MONTH DEMO)',
        series: [6, 12, 18, 23, 28, 32],
        labels: ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN'],
        bars: [['Team Alpha (Sample)', 83], ['Team Titans (Sample)', 75], ['Team Strikers (Sample)', 72]],
        win: '83.3%', winDesc: '10 wins across 12 scheduled floodlit fixtures.',
        score: '2.65 / Match', scoreDesc: 'Goals converted per 90 minutes across Cup play.',
        trend: '+18.4%', trendDesc: 'Climb in third-quarter progressive box entries.'
      },
      cricket: {
        title: 'CRICKET RUN-RATE & WIN TREND (6-MONTH DEMO)',
        series: [4, 7, 11, 14, 16, 18],
        labels: ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN'],
        bars: [['Senior XI (Sample)', 80], ['Team Eagles (Sample)', 70], ['Team Strikers (Sample)', 60]],
        win: '80.0%', winDesc: '8 wins in 10 white-ball twilight matches.',
        score: '9.12 RPO', scoreDesc: 'Average team scoring run rate in powerplay + death overs.',
        trend: '+14.2%', trendDesc: 'Improved dot-ball pressure in middle overs.'
      },
      basketball: {
        title: 'BASKETBALL EFFICIENCY INDEX (6-MONTH DEMO)',
        series: [8, 12, 14, 16, 17, 18],
        labels: ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN'],
        bars: [['Varsity Five (Sample)', 90], ['Team Blue (Sample)', 70], ['Team White (Sample)', 60]],
        win: '90.0%', winDesc: '9 wins across 10 conference hardwood games.',
        score: '84.2 PPG', scoreDesc: 'Points per game backed by 21.4 team assists.',
        trend: '+21.0%', trendDesc: 'Vertical rebound & transition steal surge.'
      },
      athletics: {
        title: 'ATHLETICS PODIUM SCORE INDEX (6-MONTH DEMO)',
        series: [720, 790, 845, 890, 930, 960],
        labels: ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN'],
        bars: [['Sprint Quartet (Sample)', 92], ['Hurdles Unit (Sample)', 86], ['Relay Pool (Sample)', 84]],
        win: '88.0%', winDesc: 'Podium finish rate across timed oval heats.',
        score: '10.74s Best', scoreDesc: 'Fastest academy electronic 100m benchmark.',
        trend: '-0.28s PB', trendDesc: 'Cumulative block-reaction improvement.'
      }
    };

    const renderAnalytics = (key) => {
      const d = anaData[key] || anaData.football;
      document.getElementById('anaChartTitle').textContent = d.title;
      document.getElementById('anaKpiWin').textContent = d.win;
      document.getElementById('anaKpiWinDesc').textContent = d.winDesc;
      document.getElementById('anaKpiScore').textContent = d.score;
      document.getElementById('anaKpiScoreDesc').textContent = d.scoreDesc;
      document.getElementById('anaKpiTrend').textContent = d.trend;
      document.getElementById('anaKpiTrendDesc').textContent = d.trendDesc;

      const maxV = Math.max(...d.series);
      const minV = Math.min(...d.series) * 0.85;
      const pts = d.series.map((v, i) => {
        const x = 56 + i * 106;
        const y = 210 - ((v - minV) / Math.max(maxV - minV, 1)) * 165;
        return [x, Math.round(y), v, d.labels[i]];
      });
      const polyPts = pts.map((p) => `${p[0]},${p[1]}`).join(' ');
      const areaPts = `${pts[0][0]},220 ${polyPts} ${pts[pts.length - 1][0]},220`;

      anaLineSvg.innerHTML = `
        <defs>
          <linearGradient id="anaAreaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#00C9E8" stop-opacity="0.38"/>
            <stop offset="100%" stop-color="#041A2B" stop-opacity="0"/>
          </linearGradient>
        </defs>
        <line x1="40" y1="45" x2="610" y2="45" stroke="rgba(0,201,232,0.14)" stroke-dasharray="4 4"/>
        <line x1="40" y1="90" x2="610" y2="90" stroke="rgba(0,201,232,0.08)" stroke-dasharray="4 4"/>
        <line x1="40" y1="135" x2="610" y2="135" stroke="rgba(0,201,232,0.14)" stroke-dasharray="4 4"/>
        <line x1="40" y1="180" x2="610" y2="180" stroke="rgba(0,201,232,0.08)" stroke-dasharray="4 4"/>
        <line x1="40" y1="220" x2="610" y2="220" stroke="rgba(0,201,232,0.42)"/>
        ${pts.map(([x]) => `<line x1="${x}" y1="36" x2="${x}" y2="220" stroke="rgba(255,255,255,0.06)"/>`).join('')}
        <polygon points="${areaPts}" fill="url(#anaAreaGrad)"/>
        <polyline class="analytics-line-path" points="${polyPts}" fill="none" stroke="#00C9E8" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
        ${pts.map(([x, y, val, lbl]) => `
          <circle class="analytics-node-dot" cx="${x}" cy="${y}" r="7" fill="#B8F51B" stroke="#041A2B" stroke-width="2.5"/>
          <text x="${x}" y="${y - 14}" text-anchor="middle" fill="#B8F51B" font-family="Barlow Condensed, sans-serif" font-weight="800" font-size="14">${val}</text>
          <text x="${x}" y="244" text-anchor="middle" fill="#96BACD" font-family="Barlow Condensed, sans-serif" font-weight="800" font-size="13">${lbl}</text>
        `).join('')}
      `;

      const barsWrap = document.getElementById('anaBarsWrap');
      if (barsWrap) {
        barsWrap.innerHTML = d.bars.map(([name, pct]) => `
          <div>
            <div style="display:flex;justify-content:space-between;font-size:0.86rem;margin-bottom:4px;">
              <span>${name}</span><strong style="color:var(--lime);font-family:var(--font-display);">${pct}%</strong>
            </div>
            <div class="rating-track"><div class="rating-fill" style="width:${pct}%"></div></div>
          </div>
        `).join('');
      }
    };

    renderAnalytics('football');
    document.querySelectorAll('#analyticsSportTabs [data-ana]').forEach((tab) => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('#analyticsSportTabs .spotlight-tab').forEach((t) => t.classList.remove('is-active'));
        tab.classList.add('is-active');
        renderAnalytics(tab.getAttribute('data-ana'));
      });
    });
  }

  /* ------------------------------------------------------------------------
     21. MEMBERSHIP BILLING SWITCH & PLAN SELECTION PREFILL
     ------------------------------------------------------------------------ */
  const memBillingToggle = document.getElementById('memBillingToggle');
  if (memBillingToggle) {
    const priceMap = {
      yearly: { basic: '$0 <small>/ year*</small>', pro: '$29 <small>/ year*</small>', elite: '$49 <small>/ year*</small>' },
      monthly: { basic: '$0 <small>/ month*</small>', pro: '$4 <small>/ month*</small>', elite: '$7 <small>/ month*</small>' }
    };
    memBillingToggle.querySelectorAll('[data-billing]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const mode = btn.getAttribute('data-billing');
        memBillingToggle.querySelectorAll('.spotlight-tab').forEach((t) => t.classList.remove('is-active'));
        btn.classList.add('is-active');
        const prices = priceMap[mode] || priceMap.yearly;
        Object.keys(prices).forEach((planKey) => {
          const el = document.querySelector(`[data-plan-price="${planKey}"]`);
          if (el) el.innerHTML = prices[planKey];
        });
      });
    });
  }

  document.querySelectorAll('[data-plan-choice]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const plan = btn.getAttribute('data-plan-choice');
      const titleEl = document.getElementById('bookingModalTitle');
      const tagEl = document.getElementById('bookingModalTag');
      if (titleEl) titleEl.textContent = `JOIN SPORTIVO ${plan.toUpperCase()}`;
      if (tagEl) tagEl.textContent = `${plan.toUpperCase()} MEMBERSHIP ONBOARDING`;
    });
  });

  // Contact page department & partnership quick-routing into #contactTopic
  document.querySelectorAll('[data-dept-topic]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const topic = btn.getAttribute('data-dept-topic');
      const select = document.getElementById('contactTopic');
      const formSection = document.getElementById('contact-form-section');
      if (select && topic) select.value = topic;
      if (formSection) formSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      document.getElementById('contactSubject')?.focus({ preventScroll: true });
    });
  });

  // Ball-Pit Trial Booking Form handler (reusable across Home, Facilities & Contact pages)
  const ballpitForms = document.querySelectorAll('.ballpit-trial-form, #ballpitTrialForm');
  ballpitForms.forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const nameEl = form.querySelector('[data-bp-name]') || document.getElementById('ballpitName');
      const contactEl = form.querySelector('[data-bp-contact]') || document.getElementById('ballpitContact');
      const toastEl = form.querySelector('.form-toast');
      const name = nameEl?.value.trim() || 'Athlete';
      const contact = contactEl?.value.trim() || '';
      if (!contact) {
        contactEl?.focus();
        return;
      }
      if (toastEl) {
        toastEl.textContent = `Free court trial booked for ${name}! We will confirm via ${contact}.`;
        toastEl.classList.add('is-visible');
      }
      form.reset();
      window.setTimeout(() => toastEl?.classList.remove('is-visible'), 6000);
    });
  });

  /* ------------------------------------------------------------------------
     22. INTERACTIVE SPORT QUIZ & ANIMATED GOAL/COURT ARENA (index.html)
     ------------------------------------------------------------------------ */
  const quizConsole = document.getElementById('quizConsole');
  if (quizConsole) {
    const quizData = {
      football: {
        label: 'Football Arena • Penalty Box',
        banner: 'GOAL! +1',
        unit: 'Goals',
        questions: [
          { q: 'How many players start on the field per team in a standard football match?', options: ['9 Players', '11 Players', '13 Players', '7 Players'], ans: 1, fact: 'Each squad fields 10 outfield players plus 1 goalkeeper in standard 11v11 play.' },
          { q: 'Which card does a referee show to immediately send a player off the pitch?', options: ['Yellow Card', 'Blue Card', 'Red Card', 'White Card'], ans: 2, fact: 'A red card results in immediate dismissal from the pitch.' },
          { q: 'From what distance is a standard football penalty kick taken?', options: ['8 Yards', '12 Yards', '18 Yards', '6 Yards'], ans: 1, fact: 'The penalty spot sits 12 yards (11 meters) directly in front of the goalposts.' }
        ]
      },
      basketball: {
        label: 'Hardwood Dome • 3-Point Arc',
        banner: 'SWISH! +2 PTS',
        unit: 'Swishes',
        questions: [
          { q: 'How many points is a field goal scored from behind the three-point line worth?', options: ['2 Points', '3 Points', '4 Points', '1 Point'], ans: 1, fact: 'Shots released with both feet beyond the arc award 3 points.' },
          { q: 'How high above the hardwood floor is a regulation basketball rim?', options: ['8 Feet', '9 Feet', '10 Feet', '12 Feet'], ans: 2, fact: 'Standard FIBA and NBA rims sit exactly 10 feet (3.05m) off the court.' },
          { q: 'How many active players does each basketball team put on court at once?', options: ['5 Players', '6 Players', '7 Players', '4 Players'], ans: 0, fact: 'Basketball is played 5-on-5 across guard, forward, and center roles.' }
        ]
      },
      cricket: {
        label: 'Floodlit Oval • Center Wicket',
        banner: 'SIXER! +6 RUNS',
        unit: 'Sixes',
        questions: [
          { q: 'How many legal deliveries make up one standard cricket over?', options: ['4 Balls', '5 Balls', '6 Balls', '8 Balls'], ans: 2, fact: 'An over consists of 6 legal deliveries bowled before switching ends.' },
          { q: 'What score is awarded when a batter hits the ball full over the boundary rope?', options: ['4 Runs', '5 Runs', '6 Runs', '8 Runs'], ans: 2, fact: 'Clearing the boundary rope on the full scores a maximum 6 runs.' },
          { q: 'How many wooden stumps stand at each end of a cricket pitch?', options: ['2 Stumps', '3 Stumps', '4 Stumps', '5 Stumps'], ans: 1, fact: 'Three vertical stumps crowned by two bails form each wicket.' }
        ]
      },
      tennis: {
        label: 'Center Court • Plexipave Blue',
        banner: 'CHAMPS ACE!',
        unit: 'Aces',
        questions: [
          { q: 'What word represents a score of zero in traditional tennis scoring?', options: ['Nil', 'Zero', 'Love', 'Blank'], ans: 2, fact: 'Zero points in a tennis game or set is universally called "Love".' },
          { q: 'How many standard Grand Slam tournaments take place each calendar year?', options: ['3 Majors', '4 Majors', '5 Majors', '6 Majors'], ans: 1, fact: 'The four Slams are Australian Open, Roland-Garros, Wimbledon, and US Open.' },
          { q: 'What is a legal serve that lands in without the receiver touching it?', options: ['Volley', 'Ace', 'Let', 'Deuce'], ans: 1, fact: 'An untouched legal serve inside the service box scores an immediate Ace.' }
        ]
      },
      swimming: {
        label: 'Olympic 50m Pool • Lane 04',
        banner: 'RECORD LAP!',
        unit: 'Laps',
        questions: [
          { q: 'Which competitive stroke is widely the fastest across Olympic pool racing?', options: ['Backstroke', 'Breaststroke', 'Butterfly', 'Freestyle (Front Crawl)'], ans: 3, fact: 'Front crawl / Freestyle produces the highest top speed in Olympic aquatics.' },
          { q: 'How long is a standard full Olympic-size swimming pool lane?', options: ['25 Meters', '50 Meters', '75 Meters', '100 Meters'], ans: 1, fact: 'Long-course Olympic pools measure 50 meters from wall to touch pad.' },
          { q: 'What order begins an Individual Medley (IM) race across all 4 strokes?', options: ['Freestyle', 'Backstroke', 'Butterfly', 'Breaststroke'], ans: 2, fact: 'IM opens with Butterfly, followed by Backstroke, Breaststroke, and Freestyle.' }
        ]
      }
    };

    const quizSvgs = {
      football: `
        <svg class="quiz-stage__svg" viewBox="0 0 460 250" fill="none" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="230" cy="212" rx="195" ry="26" fill="rgba(0, 201, 232, 0.12)" />
          <path d="M40 198 L420 198 L368 88 L92 88 Z" fill="#074B56" stroke="rgba(255,255,255,0.42)" stroke-width="2" />
          <path d="M126 142 L334 142 L316 88 L144 88 Z" stroke="rgba(255,255,255,0.55)" stroke-width="1.6" />
          <!-- Goal Frame & Net -->
          <g class="quiz-anim-net" style="transform-origin: 230px 34px;">
            <path d="M148 88 L158 34 L302 34 L312 88" stroke="#FFFFFF" stroke-width="4" stroke-linejoin="round" fill="rgba(0, 201, 232, 0.16)" />
            <path d="M168 34 L162 88 M192 34 L190 88 M216 34 L216 88 M244 34 L244 88 M268 34 L270 88 M292 34 L298 88 M154 52 H306 M151 70 H309" stroke="rgba(255,255,255,0.34)" stroke-width="1.2" />
          </g>
          <!-- Diving Keeper -->
          <g class="quiz-anim-keeper">
            <rect x="218" y="60" width="24" height="22" rx="6" fill="#00C9E8" stroke="#041A2B" stroke-width="1.5" />
            <circle cx="230" cy="52" r="7" fill="#FFFFFF" />
          </g>
          <!-- Football on Penalty Spot -->
          <circle cx="230" cy="182" r="5" fill="#B8F51B" opacity="0.65" />
          <g class="quiz-anim-ball-football">
            <circle cx="192" cy="186" r="18" fill="#FFFFFF" stroke="#041A2B" stroke-width="2" />
            <polygon points="192,175 199,181 196,190 188,190 185,181" fill="#041A2B" />
          </g>
        </svg>`,
      basketball: `
        <svg class="quiz-stage__svg" viewBox="0 0 460 250" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M52 214 H408 L374 140 H86 Z" fill="#06334A" stroke="rgba(255,255,255,0.38)" stroke-width="2" />
          <ellipse cx="230" cy="166" rx="86" ry="34" stroke="#00C9E8" stroke-width="2" stroke-dasharray="6 5" />
          <!-- Backboard, Rim & Net -->
          <rect x="330" y="34" width="68" height="48" rx="4" fill="rgba(255,255,255,0.14)" stroke="#FFFFFF" stroke-width="3" />
          <rect x="350" y="54" width="28" height="20" stroke="#B8F51B" stroke-width="2" />
          <line x1="364" y1="82" x2="364" y2="206" stroke="#85B8CF" stroke-width="4" />
          <ellipse cx="348" cy="84" rx="22" ry="6" stroke="#B8F51B" stroke-width="3.5" fill="none" />
          <path d="M329 86 L336 116 H360 L367 86" stroke="#FFFFFF" stroke-width="1.6" stroke-dasharray="4 3" fill="none" />
          <!-- Basketball Ready at Arc -->
          <g class="quiz-anim-ball-basketball">
            <circle cx="152" cy="182" r="20" fill="#087D9B" stroke="#B8F51B" stroke-width="2.5" />
            <path d="M132 182 H172 M152 162 V202" stroke="#B8F51B" stroke-width="2" />
          </g>
        </svg>`,
      cricket: `
        <svg class="quiz-stage__svg" viewBox="0 0 460 250" fill="none" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="230" cy="180" rx="195" ry="52" fill="#074B56" stroke="#B8F51B" stroke-width="2.5" stroke-dasharray="8 6" />
          <path d="M110 198 L330 198 L286 144 L154 144 Z" fill="#06334A" stroke="rgba(255,255,255,0.45)" stroke-width="1.5" />
          <!-- Stumps & Bat -->
          <line x1="146" y1="138" x2="146" y2="178" stroke="#FFFFFF" stroke-width="3" />
          <line x1="154" y1="138" x2="154" y2="178" stroke="#FFFFFF" stroke-width="3" />
          <line x1="162" y1="138" x2="162" y2="178" stroke="#FFFFFF" stroke-width="3" />
          <line x1="145" y1="137" x2="163" y2="137" stroke="#B8F51B" stroke-width="2.5" />
          <path d="M174 146 L190 120 L198 126 L182 152 Z" fill="#E6F6FC" stroke="#041A2B" stroke-width="1.5" />
          <!-- Cricket Ball -->
          <g class="quiz-anim-ball-cricket">
            <circle cx="196" cy="166" r="13" fill="#B8F51B" stroke="#041A2B" stroke-width="2" />
            <path d="M188 158 L204 174" stroke="#041A2B" stroke-width="1.8" stroke-dasharray="2 2" />
          </g>
        </svg>`,
      tennis: `
        <svg class="quiz-stage__svg" viewBox="0 0 460 250" fill="none" xmlns="http://www.w3.org/2000/svg">
          <polygon points="88,82 372,82 418,208 42,208" fill="#087D9B" stroke="#FFFFFF" stroke-width="2.5" />
          <line x1="110" y1="82" x2="72" y2="208" stroke="#FFFFFF" stroke-width="1.5" />
          <line x1="350" y1="82" x2="388" y2="208" stroke="#FFFFFF" stroke-width="1.5" />
          <line x1="68" y1="142" x2="392" y2="142" stroke="#041A2B" stroke-width="5" />
          <line x1="66" y1="138" x2="394" y2="138" stroke="#B8F51B" stroke-width="2.2" />
          <line x1="230" y1="108" x2="230" y2="172" stroke="#FFFFFF" stroke-width="1.6" />
          <!-- Lime Tennis Ball -->
          <g class="quiz-anim-ball-tennis">
            <circle cx="118" cy="186" r="15" fill="#B8F51B" stroke="#041A2B" stroke-width="2" />
            <path d="M108 176 C117 183, 117 189, 108 196" stroke="#FFFFFF" stroke-width="2" fill="none" />
          </g>
        </svg>`,
      swimming: `
        <svg class="quiz-stage__svg" viewBox="0 0 460 250" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="42" y="64" width="376" height="134" rx="12" fill="#06334A" stroke="#00C9E8" stroke-width="2.5" />
          <line x1="42" y1="108" x2="418" y2="108" stroke="#00C9E8" stroke-width="2" stroke-dasharray="10 6" />
          <line x1="42" y1="154" x2="418" y2="154" stroke="#00C9E8" stroke-width="2" stroke-dasharray="10 6" />
          <!-- Omega Touchpad Wall Right -->
          <rect x="406" y="108" width="12" height="46" fill="#B8F51B" />
          <!-- Swimmer Surge -->
          <g class="quiz-anim-swimmer">
            <path d="M58 131 Q74 121 96 127 L126 125 C132 125 136 128 136 131 C136 134 132 137 126 137 L96 135 Q74 141 58 131 Z" fill="#B8F51B" />
            <circle cx="139" cy="131" r="7" fill="#FFFFFF" />
            <path d="M62 122 Q78 128 96 122 M62 140 Q78 134 96 140" stroke="#00C9E8" stroke-width="2" fill="none" />
          </g>
        </svg>`
    };

    let currentQuizSport = 'football';
    let currentQuestionIdx = 0;
    let totalQuizScore = 0;
    let totalQuizStreak = 0;
    let questionLocked = false;

    const tabs = document.querySelectorAll('#quizSportTabs [data-quiz-sport]');
    const qText = document.getElementById('quizQuestionText');
    const qOptionsGrid = document.getElementById('quizOptionsGrid');
    const qScoreVal = document.getElementById('quizScoreVal');
    const qStreakVal = document.getElementById('quizStreakVal');
    const qProgress = document.getElementById('quizProgress');
    const qFeedbackText = document.getElementById('quizFeedbackText');
    const qNextBtn = document.getElementById('quizNextBtn');
    const stageEl = document.getElementById('quizVisualStage');
    const stageArenaLbl = document.getElementById('quizStageArenaLbl');
    const stageSvgWrap = document.getElementById('quizStageSvgWrap');
    const stageBanner = document.getElementById('quizGoalBanner');
    const pipsWrap = document.getElementById('quizPips');

    const renderPips = (hits) => {
      if (!pipsWrap) return;
      pipsWrap.innerHTML = '';
      for (let i = 0; i < 5; i++) {
        const dot = document.createElement('span');
        dot.className = `quiz-pip${i < hits ? ' is-hit' : ''}`;
        pipsWrap.appendChild(dot);
      }
    };

    const loadQuizQuestion = () => {
      const sportObj = quizData[currentQuizSport];
      const qObj = sportObj.questions[currentQuestionIdx % sportObj.questions.length];
      questionLocked = false;
      stageEl?.classList.remove('is-scoring', 'is-missed');
      if (stageSvgWrap) stageSvgWrap.innerHTML = quizSvgs[currentQuizSport];
      if (stageArenaLbl) stageArenaLbl.textContent = sportObj.label;
      if (stageBanner) stageBanner.textContent = sportObj.banner;
      if (qProgress) qProgress.textContent = `Question ${(currentQuestionIdx % sportObj.questions.length) + 1} / ${sportObj.questions.length}`;
      if (qText) qText.textContent = qObj.q;
      if (qFeedbackText) qFeedbackText.textContent = `Answer correctly to trigger the ${currentQuizSport} scoring animation!`;
      if (qNextBtn) qNextBtn.style.display = 'none';

      if (qOptionsGrid) {
        const keys = ['A', 'B', 'C', 'D'];
        qOptionsGrid.innerHTML = '';
        qObj.options.forEach((opt, idx) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'quiz-option-btn';
          btn.innerHTML = `<span class="quiz-option-btn__key">${keys[idx]}</span><span>${opt}</span>`;
          btn.addEventListener('click', () => {
            if (questionLocked) return;
            questionLocked = true;
            const allBtns = qOptionsGrid.querySelectorAll('.quiz-option-btn');
            allBtns.forEach((b) => { b.disabled = true; });
            stageEl?.classList.remove('is-scoring', 'is-missed');
            void stageEl?.offsetWidth;

            if (idx === qObj.ans) {
              btn.classList.add('is-correct');
              totalQuizScore += 1;
              totalQuizStreak += 1;
              stageEl?.classList.add('is-scoring');
              if (qFeedbackText) qFeedbackText.textContent = `Clean score! ${qObj.fact}`;
            } else {
              btn.classList.add('is-wrong');
              allBtns[qObj.ans]?.classList.add('is-correct');
              totalQuizStreak = 0;
              stageEl?.classList.add('is-missed');
              if (stageBanner) stageBanner.textContent = 'CLOSE!';
              if (qFeedbackText) qFeedbackText.textContent = `Saved! Correct answer: ${qObj.options[qObj.ans]}. ${qObj.fact}`;
            }
            if (qScoreVal) qScoreVal.textContent = `${String(totalQuizScore).padStart(2, '0')} SCORED`;
            if (qStreakVal) qStreakVal.textContent = `STREAK ${totalQuizStreak}`;
            renderPips(Math.min(totalQuizScore % 6 || (totalQuizScore > 0 ? 5 : 0), 5));
            if (qNextBtn) qNextBtn.style.display = 'inline-flex';
          });
          qOptionsGrid.appendChild(btn);
        });
      }
    };

    tabs.forEach((t) => {
      t.addEventListener('click', () => {
        tabs.forEach((x) => x.classList.remove('is-active'));
        t.classList.add('is-active');
        currentQuizSport = t.getAttribute('data-quiz-sport') || 'football';
        currentQuestionIdx = 0;
        loadQuizQuestion();
      });
    });

    qNextBtn?.addEventListener('click', () => {
      currentQuestionIdx += 1;
      loadQuizQuestion();
    });

    renderPips(0);
    loadQuizQuestion();
  }

  /* ------------------------------------------------------------------------
     23. NAVBAR PROFILE DROPDOWN, AUTH PORTAL & ADMIN/USER CONTROL CENTER
     ------------------------------------------------------------------------ */
  const escapeHtml = (str) => String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

  const profileMenuBtn = document.getElementById('profileMenuBtn');
  const profileDropdown = document.getElementById('profileDropdown');
  if (profileMenuBtn && profileDropdown) {
    profileMenuBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = profileDropdown.classList.toggle('is-open');
      profileMenuBtn.setAttribute('aria-expanded', String(open));
    });
    document.addEventListener('click', (e) => {
      if (!profileDropdown.contains(e.target) && e.target !== profileMenuBtn) {
        profileDropdown.classList.remove('is-open');
        profileMenuBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Show / Hide Password Eye Toggles (login.html & register.html)
  document.querySelectorAll('[data-toggle-pass]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-toggle-pass');
      const input = targetId ? document.getElementById(targetId) : null;
      if (!input) return;
      const show = input.type === 'password';
      input.type = show ? 'text' : 'password';
      btn.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
      btn.classList.toggle('is-active', show);
      btn.innerHTML = show
        ? '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.94 17.94A10.94 10.94 0 0 1 12 20c-7 0-11-8-11-8a21.77 21.77 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a21.8 21.8 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></svg>'
        : '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>';
    });
  });

  // Login Portal Form
  const portalLoginForm = document.getElementById('portalLoginForm');
  const loginToast = document.getElementById('loginToast');
  portalLoginForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const roleDest = document.getElementById('loginRole')?.value || 'user-dashboard.html';
    if (loginToast) {
      loginToast.style.color = '';
      loginToast.textContent = 'Signed in cleanly! Opening workspace...';
      loginToast.classList.add('is-visible');
    }
    window.setTimeout(() => {
      window.location.href = roleDest;
    }, 650);
  });

  // Register Portal Form (with Confirm Password Validation)
  const portalRegisterForm = document.getElementById('portalRegisterForm');
  const registerToast = document.getElementById('registerToast');
  portalRegisterForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const regName = document.getElementById('regName')?.value.trim() || 'Athlete';
    const pass = document.getElementById('regPass')?.value || '';
    const confirmInput = document.getElementById('regConfirmPass');
    const confirmPass = confirmInput?.value || '';

    if (pass !== confirmPass) {
      if (registerToast) {
        registerToast.style.color = '#ff7b7b';
        registerToast.textContent = 'Passwords do not match. Please enter matching passwords.';
        registerToast.classList.add('is-visible');
      }
      confirmInput?.focus();
      return;
    }

    if (registerToast) {
      registerToast.style.color = '';
      registerToast.textContent = `Welcome ${regName}! Account created cleanly. Redirecting to User Dashboard...`;
      registerToast.classList.add('is-visible');
    }
    window.setTimeout(() => {
      window.location.href = 'user-dashboard.html';
    }, 650);
  });

  // Continue with Google / Apple OAuth Demo Buttons
  document.querySelectorAll('[data-oauth-btn]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const provider = btn.getAttribute('data-oauth-btn') || 'Account';
      const toast = loginToast || registerToast;
      const dest = document.getElementById('loginRole')?.value || 'user-dashboard.html';
      if (toast) {
        toast.style.color = '';
        toast.textContent = `Continuing with ${provider} (Demo Auth)... Opening workspace...`;
        toast.classList.add('is-visible');
      }
      window.setTimeout(() => {
        window.location.href = dest;
      }, 650);
    });
  });

  // Admin & User Control Center Sidebar Navigation
  const adminSidebar = document.getElementById('adminSidebar');
  const adminSidebarBackdrop = document.getElementById('adminSidebarBackdrop');
  const adminSidebarToggle = document.getElementById('adminSidebarToggle');
  const adminSidebarClose = document.getElementById('adminSidebarClose');
  const adminViewTitle = document.getElementById('adminViewTitle');
  const setSidebarOpen = (open) => {
    adminSidebar?.classList.toggle('is-open', open);
    adminSidebarBackdrop?.classList.toggle('is-open', open);
  };
  const switchAdminView = (viewId) => {
    const targetPanel = document.getElementById(`view-${viewId}`);
    if (!targetPanel) return;
    document.querySelectorAll('.admin-view').forEach((panel) => {
      panel.classList.toggle('is-active', panel === targetPanel);
    });
    let matchedLabel = '';
    document.querySelectorAll('.admin-nav-btn[data-admin-view]').forEach((navBtn) => {
      const active = navBtn.getAttribute('data-admin-view') === viewId;
      navBtn.classList.toggle('is-active', active);
      if (active) {
        matchedLabel = navBtn.textContent.trim();
      }
    });
    if (adminViewTitle && matchedLabel) {
      adminViewTitle.textContent = matchedLabel.toUpperCase();
    }
    setSidebarOpen(false);
  };

  adminSidebarToggle?.addEventListener('click', () => {
    const nextOpen = !adminSidebar?.classList.contains('is-open');
    setSidebarOpen(Boolean(nextOpen));
  });
  adminSidebarClose?.addEventListener('click', () => setSidebarOpen(false));
  adminSidebarBackdrop?.addEventListener('click', () => setSidebarOpen(false));

  document.querySelectorAll('[data-admin-view]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const viewId = btn.getAttribute('data-admin-view');
      if (viewId) switchAdminView(viewId);
    });
  });

  document.querySelectorAll('[data-admin-jump]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const viewId = btn.getAttribute('data-admin-jump');
      if (viewId) switchAdminView(viewId);
    });
  });

  // Admin Create Team Form
  const adminCreateTeamForm = document.getElementById('adminCreateTeamForm');
  const adminTeamsTable = document.getElementById('adminTeamsTable');
  adminCreateTeamForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const teamName = document.getElementById('newTeamName')?.value.trim();
    const teamSport = document.getElementById('newTeamSport')?.value || 'Football';
    const teamCoach = document.getElementById('newTeamCoach')?.value.trim();
    if (!teamName || !teamCoach || !adminTeamsTable) return;
    const row = document.createElement('tr');
    row.innerHTML = `<td><strong>${escapeHtml(teamName)}</strong></td><td>${escapeHtml(teamSport)}</td><td>${escapeHtml(teamCoach)}</td><td><span class="fixture-pill-status">New Squad</span></td>`;
    adminTeamsTable.prepend(row);
    adminCreateTeamForm.reset();
  });

  // Admin Add Sports Program Form
  const adminCreateProgramForm = document.getElementById('adminCreateProgramForm');
  const adminProgramsTable = document.getElementById('adminProgramsTable');
  const adminProgramsList = document.getElementById('adminProgramsList');
  adminCreateProgramForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const progName = document.getElementById('newProgName')?.value.trim();
    const progAge = document.getElementById('newProgAge')?.value || 'All Ages / 18+';
    const progArena = document.getElementById('newProgArena')?.value || 'Zone A Hybrid Turf';
    if (!progName) return;
    if (adminProgramsTable) {
      const row = document.createElement('tr');
      row.innerHTML = `<td><strong>${escapeHtml(progName)}</strong></td><td>${escapeHtml(progAge)}</td><td>${escapeHtml(progArena)}</td><td><span class="fixture-pill-status">New Program</span></td>`;
      adminProgramsTable.prepend(row);
    }
    if (adminProgramsList) {
      const item = document.createElement('div');
      item.className = 'dist-bar-row';
      item.innerHTML = `<div class="dist-bar-row__meta"><span>${escapeHtml(progName)} (${escapeHtml(progAge)})</span><span>New Cohort Open</span></div><div class="dist-bar-row__track"><div class="dist-bar-row__fill" style="width:24%;"></div></div>`;
      adminProgramsList.appendChild(item);
    }
    adminCreateProgramForm.reset();
  });

  // Admin Launch Tournament Form
  const adminCreateTourForm = document.getElementById('adminCreateTourForm');
  const adminToursTable = document.getElementById('adminToursTable');
  adminCreateTourForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const tourName = document.getElementById('newTourName')?.value.trim();
    const tourCat = document.getElementById('newTourCat')?.value || 'Multi-Sport';
    const tourStatus = document.getElementById('newTourStatus')?.value || 'Registration Open';
    if (!tourName || !adminToursTable) return;
    const row = document.createElement('tr');
    row.innerHTML = `<td><strong>${escapeHtml(tourName)}</strong></td><td>${escapeHtml(tourCat)}</td><td><span class="fixture-pill-status">${escapeHtml(tourStatus)}</span></td><td><a href="tournament-detail.html?event=flagship" class="team-showcase-card__btn">Open Page →</a></td>`;
    adminToursTable.prepend(row);
    adminCreateTourForm.reset();
  });

  // Admin Dashboard Approve Pass Actions
  const adminQueueBody = document.getElementById('adminQueueBody');
  const adminPendingCount = document.getElementById('adminPendingCount');
  if (adminQueueBody) {
    let pendingCount = adminQueueBody.querySelectorAll('[data-admin-approve]').length;
    adminQueueBody.querySelectorAll('[data-admin-approve]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (btn.disabled) return;
        btn.disabled = true;
        btn.textContent = 'Approved ✓';
        btn.classList.remove('btn--lime');
        btn.classList.add('btn--cyan-outline');
        pendingCount = Math.max(0, pendingCount - 1);
        if (adminPendingCount) adminPendingCount.textContent = String(pendingCount).padStart(2, '0');
      });
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      sportModalBackdrop?.classList.remove('is-open');
      bookingModalBackdrop?.classList.remove('is-open');
      teamModalBackdrop?.classList.remove('is-open');
      tourModalBackdrop?.classList.remove('is-open');
      galleryLightbox?.classList.remove('is-open');
      rankMatchModal?.classList.remove('is-open');
      setSidebarOpen(false);
      if (profileDropdown?.classList.contains('is-open')) {
        profileDropdown.classList.remove('is-open');
        profileMenuBtn?.setAttribute('aria-expanded', 'false');
      }
      if (mobileNav?.classList.contains('is-open')) {
        mobileNav.classList.remove('is-open');
        navHamburger?.setAttribute('aria-expanded', 'false');
      }
    }
  });

  /* ------------------------------------------------------------------------
     24. LIVE SPORTS ARENA — "THE GAME NEVER STOPS." (SIMULATED DEMO STAGE)
     ------------------------------------------------------------------------ */
  const liveArena = document.getElementById('live-arena');
  if (liveArena) {
    const arenaData = {
      football: {
        bg: 'assets/sport-football.jpg',
        venue: 'Arena A FIFA Hybrid Turf • Inter-Academy Cup (Sample)',
        period: '2ND HALF • FLOODLIT STADIUM (DEMO)',
        teamA: 'SPORTIVO UNITED',
        crestA: 'SPU',
        scoreA: 3,
        teamB: 'METRO TITANS',
        crestB: 'MTT',
        scoreB: 2,
        step: 1,
        pad2: true,
        clockSeconds: 74 * 60 + 12,
        clockDir: 1,
        clockPrefix: '',
        stats: [
          { lbl: 'Possession Share', num: 62, suffix: '%', pct: 62 },
          { lbl: 'Shots On Target', num: 11, suffix: '', pct: 74 },
          { lbl: 'High-Speed Sprints', num: 108, suffix: ' km', pct: 82 }
        ],
        timeline: [
          { time: '18\'', title: 'Through-Ball Assist', meta: 'Sportivo Midfield Press (Demo)' },
          { time: '41\'', title: 'Top-Corner Strike', meta: 'Sportivo United 2 – 1 (Demo)' },
          { time: '63\'', title: 'Keeper Reflex Save', meta: 'Clean Diving Stop (Demo)' },
          { time: '74\'', title: 'Header Goal Winner', meta: 'Sportivo United 3 – 2 (Demo)' }
        ]
      },
      basketball: {
        bg: 'assets/sport-basketball.jpg',
        venue: 'Arena C FIBA Hardwood • Varsity Conference (Sample)',
        period: '4TH QUARTER • CLUTCH TIME (DEMO)',
        teamA: 'VARSITY FIVE',
        crestA: 'VAR',
        scoreA: 84,
        teamB: 'HARBOR BLAZERS',
        crestB: 'HBL',
        scoreB: 79,
        step: 3,
        pad2: false,
        clockSeconds: 3 * 60 + 45,
        clockDir: -1,
        clockPrefix: 'Q4 • ',
        stats: [
          { lbl: 'Field Goal Efficiency', num: 54, suffix: '%', pct: 54 },
          { lbl: 'Team Rebounds', num: 39, suffix: '', pct: 78 },
          { lbl: 'Fast-Break Points', num: 24, suffix: ' PTS', pct: 68 }
        ],
        timeline: [
          { time: 'Q1 • 07:14', title: 'Corner Three Swish', meta: 'Varsity Five Opening Run (Demo)' },
          { time: 'Q2 • 04:02', title: 'Chase-Down Block', meta: 'Paint Transition Stop (Demo)' },
          { time: 'Q3 • 01:48', title: 'Alley-Oop Dunk', meta: 'Arena Momentum Swing (Demo)' },
          { time: 'Q4 • 03:45', title: 'Step-Back Clutch 3', meta: 'Lead Extended To 5 (Demo)' }
        ]
      },
      cricket: {
        bg: 'assets/sport-cricket.jpg',
        venue: 'Main Stadium Turf Oval • T20 Premier Cup (Sample)',
        period: '2ND INNINGS • DEATH OVERS (DEMO)',
        teamA: 'EAGLES CRICKET XI',
        crestA: 'EAG',
        scoreA: 184,
        teamB: 'STRIKERS XI',
        crestB: 'STR',
        scoreB: 172,
        step: 6,
        pad2: false,
        clockSeconds: 18 * 60 + 40,
        clockDir: 1,
        clockPrefix: 'OV 18.4 • ',
        stats: [
          { lbl: 'Current Run Rate', num: 9, suffix: '.85 RR', pct: 84 },
          { lbl: 'Total Boundaries', num: 22, suffix: '', pct: 76 },
          { lbl: 'Yorker Accuracy', num: 88, suffix: '%', pct: 88 }
        ],
        timeline: [
          { time: 'OV 04.2', title: 'Powerplay 58 Runs', meta: 'Unbeaten Opening Stand (Demo)' },
          { time: 'OV 11.5', title: 'In-Swinging Bowled', meta: 'Middle-Over Breakthrough (Demo)' },
          { time: 'OV 16.1', title: '92m Stadium Maximum', meta: 'Cleared Long-On Boundary (Demo)' },
          { time: 'OV 18.4', title: '12 Needed Off 8 Balls', meta: 'Death Overs Climax (Demo)' }
        ]
      },
      athletics: {
        bg: 'assets/sport-athletics.jpg',
        venue: '400m Mondo Track • Night Sprint Combine (Sample)',
        period: 'MEN 4X100M RELAY • FINAL HEAT (DEMO)',
        teamA: 'TRACK CLUB A',
        crestA: 'TCA',
        scoreA: 39,
        teamB: 'VELOCITY LANE 4',
        crestB: 'VL4',
        scoreB: 38,
        step: 1,
        pad2: true,
        clockSeconds: 39,
        clockDir: 1,
        clockPrefix: 'HEAT 02 • ',
        stats: [
          { lbl: 'Peak Top Velocity', num: 36, suffix: '.4 km/h', pct: 91 },
          { lbl: 'Block Reaction', num: 132, suffix: ' ms', pct: 86 },
          { lbl: 'Baton Exchange', num: 97, suffix: '%', pct: 97 }
        ],
        timeline: [
          { time: 'LEG 01', title: '0.132s Block Launch', meta: 'Clean Curve Acceleration (Demo)' },
          { time: 'LEG 02', title: 'Backstraight Surge', meta: '36.4 km/h Peak Velocity (Demo)' },
          { time: 'LEG 03', title: 'Flawless Blind Handoff', meta: 'Lane 4 Anchor Lead (Demo)' },
          { time: 'FINISH', title: 'Laser Gate Photo-Finish', meta: 'Sub-40s Relay Target (Demo)' }
        ]
      },
      volleyball: {
        bg: 'assets/sport-volleyball.jpg',
        venue: 'Arena D Indoor Court • Championship Set (Sample)',
        period: 'SET 04 • MATCH POINT DRIVE (DEMO)',
        teamA: 'NET SPIKERS',
        crestA: 'NSP',
        scoreA: 22,
        teamB: 'METRO CREST',
        crestB: 'MTC',
        scoreB: 20,
        step: 1,
        pad2: true,
        clockSeconds: 58 * 60 + 18,
        clockDir: 1,
        clockPrefix: 'SET 4 • ',
        stats: [
          { lbl: 'Attack Efficiency', num: 61, suffix: '%', pct: 61 },
          { lbl: 'Net Kill Blocks', num: 11, suffix: '', pct: 73 },
          { lbl: 'Jump Service Aces', num: 7, suffix: '', pct: 65 }
        ],
        timeline: [
          { time: 'SET 1', title: '25 – 22 Opening Set', meta: 'Double-Block Momentum (Demo)' },
          { time: 'SET 2', title: 'Back-Row Pipe Kill', meta: 'Tie At One Set Apiece (Demo)' },
          { time: 'SET 3', title: 'Triple Ace Streak', meta: '112 km/h Topspin Serve (Demo)' },
          { time: 'SET 4', title: '22 – 20 Late Break', meta: 'Two Points From Match (Demo)' }
        ]
      }
    };

    const arenaBgPhoto = document.getElementById('arenaBgPhoto');
    const arenaConsole = document.getElementById('arenaConsole');
    const arenaVenueLabel = document.getElementById('arenaVenueLabel');
    const arenaPeriodLabel = document.getElementById('arenaPeriodLabel');
    const arenaClockEl = document.getElementById('arenaClock');
    const arenaTeamA = document.getElementById('arenaTeamA');
    const arenaTeamB = document.getElementById('arenaTeamB');
    const arenaCrestA = document.getElementById('arenaCrestA');
    const arenaCrestB = document.getElementById('arenaCrestB');
    const arenaScoreA = document.getElementById('arenaScoreA');
    const arenaScoreB = document.getElementById('arenaScoreB');
    const arenaTimelineTrack = document.getElementById('arenaTimelineTrack');
    const arenaPulseBtn = document.getElementById('arenaPulseBtn');
    const arenaTabs = document.querySelectorAll('#arenaSportTabs [data-arena-sport]');

    let activeArenaSport = 'football';
    let currentClockSec = arenaData.football.clockSeconds;
    let currentScoreA = arenaData.football.scoreA;
    let currentScoreB = arenaData.football.scoreB;

    const formatClock = (sec, prefix) => {
      const safe = Math.max(0, sec);
      const mins = Math.floor(safe / 60);
      const rem = safe % 60;
      return `${prefix}${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
    };

    const animateArenaNumber = (el, targetVal, suffix = '', pad2 = false) => {
      if (!el) return;
      const startTime = performance.now();
      const duration = 520;
      const tick = (now) => {
        const p = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        const cur = Math.round(eased * targetVal);
        el.textContent = (pad2 ? String(cur).padStart(2, '0') : String(cur)) + suffix;
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    const renderArenaSport = (sportKey) => {
      const d = arenaData[sportKey] || arenaData.football;
      activeArenaSport = sportKey;
      currentClockSec = d.clockSeconds;
      currentScoreA = d.scoreA;
      currentScoreB = d.scoreB;
      liveArena.setAttribute('data-arena-theme', sportKey);

      if (arenaBgPhoto) {
        arenaBgPhoto.classList.add('is-fading');
        window.setTimeout(() => {
          arenaBgPhoto.src = d.bg;
          arenaBgPhoto.classList.remove('is-fading');
        }, 160);
      }

      if (arenaConsole) {
        arenaConsole.classList.remove('is-switching');
        void arenaConsole.offsetWidth;
        arenaConsole.classList.add('is-switching');
      }

      if (arenaVenueLabel) arenaVenueLabel.textContent = d.venue;
      if (arenaPeriodLabel) arenaPeriodLabel.textContent = d.period;
      if (arenaTeamA) arenaTeamA.textContent = d.teamA;
      if (arenaTeamB) arenaTeamB.textContent = d.teamB;
      if (arenaCrestA) arenaCrestA.textContent = d.crestA;
      if (arenaCrestB) arenaCrestB.textContent = d.crestB;
      if (arenaClockEl) arenaClockEl.textContent = formatClock(currentClockSec, d.clockPrefix);

      animateArenaNumber(arenaScoreA, currentScoreA, '', d.pad2);
      animateArenaNumber(arenaScoreB, currentScoreB, '', d.pad2);

      d.stats.forEach((st, idx) => {
        const lblEl = document.getElementById(`arenaStat${idx + 1}Lbl`);
        const valEl = document.getElementById(`arenaStat${idx + 1}Val`);
        const fillEl = document.getElementById(`arenaStat${idx + 1}Fill`);
        if (lblEl) lblEl.textContent = st.lbl;
        if (fillEl) {
          fillEl.style.width = '0%';
          requestAnimationFrame(() => {
            fillEl.style.width = `${st.pct}%`;
          });
        }
        animateArenaNumber(valEl, st.num, st.suffix, false);
      });

      if (arenaTimelineTrack) {
        arenaTimelineTrack.innerHTML = d.timeline.map((ev) => `
          <article class="arena-event-node">
            <span class="arena-event-node__time">${ev.time}</span>
            <h4 class="arena-event-node__title">${ev.title}</h4>
            <p class="arena-event-node__meta">${ev.meta}</p>
          </article>
        `).join('');
      }
    };

    arenaTabs.forEach((btn) => {
      btn.addEventListener('click', () => {
        arenaTabs.forEach((t) => {
          t.classList.remove('is-active');
          t.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('is-active');
        btn.setAttribute('aria-selected', 'true');
        const key = btn.getAttribute('data-arena-sport') || 'football';
        renderArenaSport(key);
      });
    });

    arenaPulseBtn?.addEventListener('click', () => {
      const d = arenaData[activeArenaSport] || arenaData.football;
      currentScoreA += d.step;
      if (arenaScoreA) {
        arenaScoreA.textContent = d.pad2 ? String(currentScoreA).padStart(2, '0') : String(currentScoreA);
        arenaScoreA.classList.remove('is-bump');
        void arenaScoreA.offsetWidth;
        arenaScoreA.classList.add('is-bump');
        window.setTimeout(() => arenaScoreA.classList.remove('is-bump'), 350);
      }
    });

    window.setInterval(() => {
      const d = arenaData[activeArenaSport] || arenaData.football;
      currentClockSec = Math.max(0, currentClockSec + d.clockDir);
      if (arenaClockEl) arenaClockEl.textContent = formatClock(currentClockSec, d.clockPrefix);
    }, 1000);

    if ('IntersectionObserver' in window) {
      const arenaLightObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            liveArena.classList.add('is-lit');
            renderArenaSport(activeArenaSport);
            arenaLightObserver.unobserve(liveArena);
          }
        });
      }, { threshold: 0.12 });
      arenaLightObserver.observe(liveArena);
    } else {
      liveArena.classList.add('is-lit');
      renderArenaSport(activeArenaSport);
    }
  }

  /* ------------------------------------------------------------------------
     25. ABOUT PAGE — THE EVOLUTION OF AN ATHLETE (SCROLL & CLICK STAGE)
     ------------------------------------------------------------------------ */
  const evoSection = document.getElementById('athlete-evolution');
  if (evoSection) {
    const evoStages = [
      {
        num: '01',
        badge: 'STAGE 01 • DISCOVER',
        title: 'Discover Sporting Potential',
        desc: 'A beginner explores 12 disciplines in a welcoming environment to uncover natural passion.',
        img: 'assets/prog-foundation.jpg',
        alt: 'Beginner athlete discovering multi-sport potential at Sportivo',
        pct: '12.5%'
      },
      {
        num: '02',
        badge: 'STAGE 02 • TRAIN',
        title: 'Structured Coaching & Discipline',
        desc: 'Focused technical coaching, sprint gates, and purposeful practice transform potential into skill.',
        img: 'assets/prog-elite.jpg',
        alt: 'Athlete training with timing gates and coach telemetry',
        pct: '37.5%'
      },
      {
        num: '03',
        badge: 'STAGE 03 • COMPETE',
        title: 'Enter Tournaments & Face Challenges',
        desc: 'Matchday competition under stadium floodlights teaches composure, resilience, and team belief.',
        img: 'assets/sport-football.jpg',
        alt: 'Athlete competing under floodlit stadium match pressure',
        pct: '62.5%'
      },
      {
        num: '04',
        badge: 'STAGE 04 • ACHIEVE',
        title: 'Celebrate Sporting Milestones',
        desc: 'Personal bests, tournament medals, and lifelong confidence built alongside a proud community.',
        img: 'assets/membership-trophy.jpg',
        alt: 'Championship achievement celebrated at Sportivo arena',
        pct: '87.5%'
      }
    ];

    const evoPhotoFrame = document.getElementById('evoPhotoFrame');
    const evoMainImg = document.getElementById('evoMainImg');
    const evoBigNum = document.getElementById('evoBigNum');
    const evoStageBadge = document.getElementById('evoStageBadge');
    const evoStageTitle = document.getElementById('evoStageTitle');
    const evoStageCaption = document.getElementById('evoStageCaption');
    const evoProgressFill = document.getElementById('evoProgressFill');
    const evoRunnerPin = document.getElementById('evoRunnerPin');
    const evoPrevBtn = document.getElementById('evoPrevBtn');
    const evoNextBtn = document.getElementById('evoNextBtn');
    const evoStepTriggers = evoSection.querySelectorAll('[data-evo-step]');

    let currentEvoIdx = 0;
    let manualLockUntil = 0;

    const setEvoStage = (idx) => {
      const targetIdx = (idx + evoStages.length) % evoStages.length;
      if (targetIdx === currentEvoIdx && evoBigNum?.textContent === evoStages[targetIdx].num) return;
      currentEvoIdx = targetIdx;
      const st = evoStages[targetIdx];

      if (evoPhotoFrame) {
        evoPhotoFrame.classList.add('is-switching');
        window.setTimeout(() => {
          if (evoMainImg) {
            evoMainImg.src = st.img;
            evoMainImg.alt = st.alt;
          }
          if (evoBigNum) evoBigNum.textContent = st.num;
          if (evoStageBadge) evoStageBadge.textContent = st.badge;
          if (evoStageTitle) evoStageTitle.textContent = st.title;
          if (evoStageCaption) evoStageCaption.textContent = st.desc;
          evoPhotoFrame.classList.remove('is-switching');
        }, 160);
      }

      if (evoProgressFill) evoProgressFill.style.width = st.pct;
      if (evoRunnerPin) evoRunnerPin.style.left = st.pct;

      evoStepTriggers.forEach((btn) => {
        const isCurrent = Number(btn.getAttribute('data-evo-step')) === targetIdx;
        btn.classList.toggle('is-active', isCurrent);
      });
    };

    evoStepTriggers.forEach((btn) => {
      btn.addEventListener('click', () => {
        manualLockUntil = Date.now() + 2400;
        setEvoStage(Number(btn.getAttribute('data-evo-step') || 0));
      });
    });

    evoPrevBtn?.addEventListener('click', () => {
      manualLockUntil = Date.now() + 2400;
      setEvoStage(currentEvoIdx - 1);
    });

    evoNextBtn?.addEventListener('click', () => {
      manualLockUntil = Date.now() + 2400;
      setEvoStage(currentEvoIdx + 1);
    });

    // Scroll-triggered stage progression as user scrolls across #athlete-evolution
    window.addEventListener('scroll', () => {
      if (Date.now() < manualLockUntil) return;
      const rect = evoSection.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      if (rect.bottom < 0 || rect.top > vh) return;
      const ratio = Math.min(0.99, Math.max(0, (vh * 0.65 - rect.top) / (rect.height + vh * 0.15)));
      const scrollIdx = Math.min(3, Math.floor(ratio * 4));
      if (scrollIdx !== currentEvoIdx) {
        setEvoStage(scrollIdx);
      }
    }, { passive: true });
  }

  /* ------------------------------------------------------------------------
     26. PROGRAMS PAGE — CHOOSE YOUR ARENA (INTERACTIVE SPORTS UNIVERSE)
     ------------------------------------------------------------------------ */
  const uniSection = document.getElementById('choose-arena');
  if (uniSection) {
    const uniCatalog = {
      football: {
        img: 'assets/sport-football.jpg',
        alt: 'Football athletes training under stadium floodlights',
        tag: 'ARENA 01 • HYBRID TURF STADIUM',
        level: 'Foundation to Elite U19',
        program: 'UEFA Tactical & Speed Lab',
        skill: 'First Touch, Pressing & Sprints',
        href: 'sport-detail.html?sport=football'
      },
      basketball: {
        img: 'assets/sport-basketball.jpg',
        alt: 'Basketball player driving inside FIBA hardwood court',
        tag: 'ARENA 02 • FIBA MAPLE HARDWOOD',
        level: 'Ages 8–21 & Varsity Squads',
        program: 'Shot-Arc & Vertical Combine',
        skill: 'Court Vision, Spacing & Defense',
        href: 'sport-detail.html?sport=basketball'
      },
      cricket: {
        img: 'assets/sport-cricket.jpg',
        alt: 'Cricketer executing lofted shot on floodlit turf pitch',
        tag: 'ARENA 03 • TURF OVAL & PACE NETS',
        level: 'Junior Colts to Senior XI',
        program: 'Biomechanical Batting & Spin',
        skill: 'Timing, Yorkers & Agility',
        href: 'sport-detail.html?sport=cricket'
      },
      athletics: {
        img: 'assets/sport-athletics.jpg',
        alt: 'Track sprinter surging across 400m Mondo oval',
        tag: 'ARENA 04 • 400M MONDO SPRINT OVAL',
        level: 'Youth Track to National Heat',
        program: 'Laser Timing & Stride Mechanics',
        skill: 'Block Start, Top Speed & Relays',
        href: 'sport-detail.html?sport=athletics'
      }
    };

    const uniBackdrop = document.getElementById('uniBackdrop');
    const uniVisualFrame = document.getElementById('uniVisualFrame');
    const uniMainImg = document.getElementById('uniMainImg');
    const uniVisualTag = document.getElementById('uniVisualTag');
    const uniInfoPanel = document.getElementById('uniInfoPanel');
    const uniLevel = document.getElementById('uniLevel');
    const uniProgram = document.getElementById('uniProgram');
    const uniSkill = document.getElementById('uniSkill');
    const uniLink = document.getElementById('uniLink');
    const uniBtns = uniSection.querySelectorAll('.universe-sport-btn[data-universe]');

    let activeUniKey = 'football';
    if (uniBackdrop) {
      uniBackdrop.style.backgroundImage = `url('${uniCatalog.football.img}')`;
    }

    const selectUniverseSport = (key) => {
      if (!uniCatalog[key] || key === activeUniKey) return;
      activeUniKey = key;
      const d = uniCatalog[key];
      uniSection.setAttribute('data-universe-sport', key);

      uniBtns.forEach((b) => {
        b.classList.toggle('is-active', b.getAttribute('data-universe') === key);
      });

      if (uniBackdrop) {
        uniBackdrop.style.backgroundImage = `url('${d.img}')`;
      }

      uniVisualFrame?.classList.add('is-morphing');
      uniInfoPanel?.classList.add('is-morphing');

      window.setTimeout(() => {
        if (uniMainImg) {
          uniMainImg.src = d.img;
          uniMainImg.alt = d.alt;
        }
        if (uniVisualTag) uniVisualTag.textContent = d.tag;
        if (uniLevel) uniLevel.textContent = d.level;
        if (uniProgram) uniProgram.textContent = d.program;
        if (uniSkill) uniSkill.textContent = d.skill;
        if (uniLink) uniLink.href = d.href;

        uniVisualFrame?.classList.remove('is-morphing');
        uniInfoPanel?.classList.remove('is-morphing');
      }, 160);
    };

    uniBtns.forEach((btn) => {
      const key = btn.getAttribute('data-universe');
      if (!key) return;
      btn.addEventListener('mouseenter', () => selectUniverseSport(key));
      btn.addEventListener('focus', () => selectUniverseSport(key));
      btn.addEventListener('click', () => selectUniverseSport(key));
    });
  }

  /* ------------------------------------------------------------------------
     27. UNIVERSAL FRAMER-MOTION STYLE SECTION CHOREOGRAPHY & SCROLL RAIL
     ------------------------------------------------------------------------ */
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const scrollRail = document.createElement('div');
  scrollRail.className = 'scroll-motion-rail';
  scrollRail.setAttribute('aria-hidden', 'true');
  const scrollRailBar = document.createElement('div');
  scrollRailBar.className = 'scroll-motion-rail__bar';
  scrollRail.appendChild(scrollRailBar);
  document.body.prepend(scrollRail);

  const updateScrollProgressBar = () => {
    const doc = document.documentElement;
    const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
    const pct = Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100));
    scrollRailBar.style.width = `${pct.toFixed(1)}%`;
  };
  window.addEventListener('scroll', updateScrollProgressBar, { passive: true });
  updateScrollProgressBar();

  const staggerContainersSelector = [
    '.sports-grid',
    '.facilities-mosaic',
    '.squads-row',
    '.athletes-strip',
    '.pathway-rail',
    '.teams-roster-grid',
    '.athlete-gallery',
    '.coaches-grid',
    '.tour-upcoming-grid',
    '.tour-categories-grid',
    '.records-grid',
    '.hof-grid',
    '.mem-benefits-grid',
    '.departments-grid',
    '.legal-grid',
    '.dash-kpis',
    '.philosophy-grid',
    '.timeline-grid'
  ].join(', ');

  const allSections = document.querySelectorAll('main > section, .admin-content > section');
  if (allSections.length && !prefersReducedMotion) {
    const vhNow = window.innerHeight || 900;
    const sectionObserver = 'IntersectionObserver' in window
      ? new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove('motion-pending');
            entry.target.classList.add('motion-in');
            sectionObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.04, rootMargin: '0px 0px -24px 0px' })
      : null;

    allSections.forEach((sec, secIdx) => {
      sec.classList.add('motion-section');
      sec.querySelectorAll(staggerContainersSelector).forEach((grid) => {
        Array.from(grid.children).forEach((child, idx) => {
          child.classList.add('motion-stagger');
          child.style.setProperty('--stagger-i', String(Math.min(idx, 7)));
        });
      });

      const rect = sec.getBoundingClientRect();
      if (secIdx === 0 || rect.top < vhNow * 0.92 || !sectionObserver) {
        sec.classList.add('motion-in');
      } else {
        sec.classList.add('motion-pending');
        sectionObserver.observe(sec);
      }
    });
  }
});
