/* ==========================================================================
   SANJAY K PORTFOLIO — MODULAR VANILLA JAVASCRIPT
   Each feature lives in its own toggleable init* function for easy edits.
   ========================================================================== */

(() => {
  'use strict';

  /* === GLOBAL ENVIRONMENT & ACCESSIBILITY FLAGS === */
  const REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const IS_TOUCH = window.matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window;

  const PROJECT_DETAILS = {
    mediexpiry: {
      year: '2026–27',
      title: 'Real-Time Medicine Expiry Tracking and Alert System',
      githubUrl: 'https://github.com/ksanjay06/MediExpiry',
      demoUrl: 'https://mediexpiry-production.up.railway.app',
      overview:
        'A full-stack healthcare inventory solution built with React, Flask, and SQLite to eliminate medicine wastage and prevent dispensing expired stock through real-time batch tracking and multi-channel notifications.',
      tech: ['React', 'Flask', 'SQLite', 'REST APIs'],
      features: [
        'Live inventory dashboard tracking medicine batches, quantities, and upcoming expiry windows.',
        'Automated SMS, WhatsApp, and email alerts before batches reach critical expiry thresholds.',
        'Barcode scanning workflow integrated with FEFO (First-Expired, First-Out) stock issuing.',
        'Expiry prediction and RESTful backend endpoints for reliable inventory synchronization.'
      ],
      learned:
        'Designed clean REST API contracts between React and Flask, implemented FEFO prioritization queries in SQLite, and structured reliable asynchronous alert pipelines.'
    },
    lifeline: {
      year: '2026–27',
      title: 'Emergency Blood Request Board – LifeLine',
      githubUrl: 'https://github.com/ksanjay06/Emergency-Blood-Request-Board',
      demoUrl: 'https://lifeline-production-eb80cd44.up.railway.app',
      overview:
        'A real-time emergency response web application engineered with Node.js, Express, Socket.IO, and SQLite to connect urgent blood requests with verified eligible donors within seconds.',
      tech: ['Node.js', 'Express', 'Socket.IO', 'SQLite', 'Chart.js'],
      features: [
        'Instant broadcast alerts matching blood group compatibility and the 90-day donation eligibility rule.',
        'Secure JWT and bcrypt role-based authentication for patients, donors, and administrators.',
        'Live notification feed over Socket.IO for zero-refresh request updates.',
        'Interactive Chart.js admin dashboard visualizing request fulfillment and donor availability.'
      ],
      learned:
        'Built low-latency Socket.IO event rooms, enforced blood-group & cooldown validation rules on the server, and secured multi-role APIs using JWT and bcrypt.'
    },
    skillswap: {
      year: '2025–26',
      title: 'SkillSwap – Campus Peer Skill Exchange',
      githubUrl: 'https://github.com/ksanjay06/SkillSwap-Campus-Peer-Skill-Exchange',
      demoUrl: 'https://skillswap-campus-exchange.fly.dev',
      overview:
        'A collaborative campus platform built with Node.js, Express, SQLite, and Socket.IO that pairs students to teach and learn technical or academic skills with integrated live chat and booking.',
      tech: ['Node.js', 'Express', 'SQLite', 'Socket.IO', 'Chart.js'],
      features: [
        'Automated peer skill-matching algorithm pairing learners with campus mentors.',
        'Real-time Socket.IO chat, session booking scheduler, and post-session ratings.',
        'JWT/bcrypt authentication and role-based REST API endpoints.',
        'Admin analytics dashboard powered by Chart.js to monitor active sessions and engagement.'
      ],
      learned:
        'Architected bidirectional real-time messaging alongside relational SQLite schemas for bookings, ratings, and skill matching.'
    }
  };

  /* === UTILITY: TOAST NOTIFICATION === */
  function showToast(message) {
    const container = document.getElementById('toastContainer');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(18px)';
      toast.style.transition = 'opacity 0.25s ease, transform 0.25s ease';
      setTimeout(() => toast.remove(), 260);
    }, 2800);
  }

  /* === 1. PRELOADER === */
  function initPreloader() {
    const preloader = document.getElementById('preloader');
    if (!preloader) return;
    const dismiss = () => preloader.classList.add('hidden');
    if (REDUCED_MOTION) {
      dismiss();
      return;
    }
    window.addEventListener('load', () => setTimeout(dismiss, 450), { once: true });
    setTimeout(dismiss, 1800); // Safety cap so preloader never blocks
  }

  /* === 2. THEME TOGGLE (DARK / LIGHT) === */
  function initTheme() {
    const html = document.documentElement;
    const toggleBtn = document.getElementById('themeToggle');
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    const saved = localStorage.getItem('sanjay-portfolio-theme');
    if (saved === 'light' || saved === 'dark') {
      html.setAttribute('data-theme', saved);
    }

    const syncMeta = () => {
      if (!metaTheme) return;
      metaTheme.setAttribute('content', html.getAttribute('data-theme') === 'light' ? '#f4f6fc' : '#07080f');
    };
    syncMeta();

    const toggleTheme = () => {
      const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      html.setAttribute('data-theme', next);
      localStorage.setItem('sanjay-portfolio-theme', next);
      syncMeta();
      window.dispatchEvent(new CustomEvent('themechange', { detail: { theme: next } }));
      showToast(`Switched to ${next} mode`);
    };

    toggleBtn?.addEventListener('click', toggleTheme);
    return toggleTheme;
  }

  /* === 3. NAVIGATION, SCROLL PROGRESS, AURORA HUE & RESUME DROPDOWNS === */
  function initNavigation() {
    const navbar = document.getElementById('navbar');
    const progress = document.getElementById('scrollProgress');
    const backToTop = document.getElementById('backToTopBtn');
    const navLinks = Array.from(document.querySelectorAll('.nav-link'));
    const sections = Array.from(document.querySelectorAll('.section-band'));

    // Navbar Resume Dropdown
    const navResumeWrap = document.getElementById('navResumeWrap');
    const navResumeBtn = document.getElementById('navResumeBtn');
    if (navResumeWrap && navResumeBtn) {
      navResumeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = navResumeWrap.classList.toggle('open');
        navResumeBtn.setAttribute('aria-expanded', String(isOpen));
      });
    }

    // Floating Bottom-Right Resume Widget
    const resumeWidget = document.getElementById('resumeWidget');
    const resumeTrigger = document.getElementById('resumeWidgetTrigger');
    if (resumeWidget && resumeTrigger) {
      resumeTrigger.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = resumeWidget.classList.toggle('open');
        resumeTrigger.setAttribute('aria-expanded', String(isOpen));
      });
    }

    document.addEventListener('click', (e) => {
      if (navResumeWrap && !navResumeWrap.contains(e.target)) {
        navResumeWrap.classList.remove('open');
        navResumeBtn?.setAttribute('aria-expanded', 'false');
      }
      if (resumeWidget && !resumeWidget.contains(e.target)) {
        resumeWidget.classList.remove('open');
        resumeTrigger?.setAttribute('aria-expanded', 'false');
      }
    });

    // Mobile Hamburger Menu
    const hamburger = document.getElementById('hamburgerBtn');
    const drawer = document.getElementById('mobileDrawer');
    const toggleDrawer = (forceClose = false) => {
      if (!hamburger || !drawer) return;
      const open = forceClose ? false : !drawer.classList.contains('open');
      drawer.classList.toggle('open', open);
      hamburger.classList.toggle('active', open);
      hamburger.setAttribute('aria-expanded', String(open));
      drawer.setAttribute('aria-hidden', String(!open));
    };

    hamburger?.addEventListener('click', () => toggleDrawer());
    document.querySelectorAll('.mobile-link').forEach((link) => {
      link.addEventListener('click', () => toggleDrawer(true));
    });

    // Scroll Progress + Navbar Shrink + Back-to-top
    let scrollTicking = false;
    const onScroll = () => {
      if (scrollTicking) return;
      scrollTicking = true;
      requestAnimationFrame(() => {
        const scrollY = window.scrollY || window.pageYOffset;
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, scrollY / maxScroll)) : 0;

        if (progress) progress.style.transform = `scaleX(${ratio})`;
        if (navbar) navbar.classList.toggle('scrolled', scrollY > 36);
        if (backToTop) backToTop.classList.toggle('visible', scrollY > 460);

        scrollTicking = false;
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    backToTop?.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: REDUCED_MOTION ? 'auto' : 'smooth' });
    });

    // Active Section Tracking + Section-Aware Aurora Hue Shift
    if ('IntersectionObserver' in window && sections.length) {
      const sectionObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = entry.target.getAttribute('id');
            const hue = entry.target.getAttribute('data-aurora');
            if (hue) {
              document.documentElement.style.setProperty('--aurora-hue', `${hue}deg`);
            }
            if (id) {
              navLinks.forEach((lnk) => {
                lnk.classList.toggle('active', lnk.getAttribute('data-section') === id);
              });
            }
          });
        },
        { rootMargin: '-40% 0px -45% 0px', threshold: 0.05 }
      );
      sections.forEach((sec) => sectionObserver.observe(sec));
    }

    return { closeMenus: () => toggleDrawer(true) };
  }

  /* === 4. CUSTOM CURSOR, SPOTLIGHT CARDS, MAGNETIC BUTTONS, RIPPLES & TILT === */
  function initPointerEffects() {
    // Click ripple works cleanly on all devices
    document.querySelectorAll('.btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        if (REDUCED_MOTION) return;
        const rect = btn.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const ripple = document.createElement('span');
        ripple.className = 'ripple-circle';
        ripple.style.width = `${size}px`;
        ripple.style.height = `${size}px`;
        ripple.style.left = `${(e.clientX || rect.left + rect.width / 2) - rect.left - size / 2}px`;
        ripple.style.top = `${(e.clientY || rect.top + rect.height / 2) - rect.top - size / 2}px`;
        btn.appendChild(ripple);
        setTimeout(() => ripple.remove(), 560);
      });
    });

    if (REDUCED_MOTION) {
      document.body.classList.remove('fx-cursor', 'fx-tilt');
      return;
    }

    if (IS_TOUCH) {
      document.body.classList.remove('fx-tilt');
    }

    // Spotlight border + background light on glass cards
    document.querySelectorAll('.spotlight-card').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
        card.style.setProperty('--my', `${e.clientY - rect.top}px`);
      });
    });

    // Desktop-only 3D tilt hover on .tilt-card (never on stacking project cards)
    document.querySelectorAll('.tilt-card').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        if (document.body.classList.contains('lite-mode')) return;
        const rect = card.getBoundingClientRect();
        const rx = ((e.clientY - rect.top) / rect.height - 0.5) * -8;
        const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
        card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-3px)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });

    // Magnetic buttons
    document.querySelectorAll('.magnetic-btn').forEach((btn) => {
      btn.addEventListener('mousemove', (e) => {
        if (document.body.classList.contains('lite-mode')) return;
        const rect = btn.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.22;
        const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
        btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
      });
    });

    // Custom unique HUD reticle cursor (activates dynamically for mouse/pen, even on touchscreen laptops)
    const dot = document.getElementById('cursorDot');
    const ring = document.getElementById('cursorRing');
    if (!dot || !ring) return;

    let mouseX = -120, mouseY = -120;
    let ringX = -120, ringY = -120;
    let active = false;
    let lastSparkAt = 0;

    const deactivateCursor = () => {
      active = false;
      document.body.classList.remove('cursor-active', 'cursor-hover', 'cursor-text', 'cursor-down');
    };

    window.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch') {
        deactivateCursor();
        return;
      }
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!active) {
        active = true;
        ringX = mouseX;
        ringY = mouseY;
        document.body.classList.add('fx-cursor', 'cursor-active');
      }
      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;

      // Subtle fading diamond spark trail (throttled for smooth 60fps)
      const now = performance.now();
      if (now - lastSparkAt > 42) {
        lastSparkAt = now;
        const spark = document.createElement('span');
        spark.className = 'cursor-spark';
        spark.style.setProperty('--sx', `${mouseX}px`);
        spark.style.setProperty('--sy', `${mouseY}px`);
        document.body.appendChild(spark);
        setTimeout(() => spark.remove(), 440);
      }
    }, { passive: true });

    document.addEventListener('mouseleave', deactivateCursor);
    window.addEventListener('blur', deactivateCursor);

    const hoverTargets = 'a, button, [role="button"], .orbit-node, .tilt-card, .project-card, .cert-card, .interest-chip, .theme-toggle, .resume-trigger';
    const textTargets = 'input, textarea, [contenteditable="true"]';

    document.addEventListener('pointerover', (e) => {
      if (!active) return;
      const inText = Boolean(e.target.closest(textTargets));
      const inHover = !inText && Boolean(e.target.closest(hoverTargets));
      document.body.classList.toggle('cursor-text', inText);
      document.body.classList.toggle('cursor-hover', inHover);
    });

    document.addEventListener('pointerout', (e) => {
      if (!active || e.relatedTarget) return;
      document.body.classList.remove('cursor-text', 'cursor-hover');
    });

    window.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'touch' || !active) return;
      document.body.classList.add('cursor-down');
      const pulse = document.createElement('span');
      pulse.className = 'cursor-pulse';
      pulse.style.setProperty('--px', `${e.clientX}px`);
      pulse.style.setProperty('--py', `${e.clientY}px`);
      document.body.appendChild(pulse);
      setTimeout(() => pulse.remove(), 520);
    }, { passive: true });

    window.addEventListener('pointerup', () => {
      document.body.classList.remove('cursor-down');
    }, { passive: true });

    const tickCursor = () => {
      if (active && !document.hidden) {
        ringX += (mouseX - ringX) * 0.14;
        ringY += (mouseY - ringY) * 0.14;
        ring.style.transform = `translate3d(${ringX.toFixed(1)}px, ${ringY.toFixed(1)}px, 0)`;
      }
      requestAnimationFrame(tickCursor);
    };
    requestAnimationFrame(tickCursor);
  }

  /* === 5. HERO 3D CUTOUT PARALLAX TILT (MOUSE + TOUCH + GYROSCOPE) === */
  function initHeroTilt() {
    const stage = document.getElementById('heroStage');
    const glare = document.getElementById('cutoutGlare');
    const hero = document.getElementById('home');
    if (!stage || !hero || REDUCED_MOTION) return;

    const layers = Array.from(stage.querySelectorAll('.stage-layer'));
    let targetX = 0, targetY = 0;
    let curX = 0, curY = 0;
    let heroVisible = true;

    const applyParallax = () => {
      if (!document.hidden && heroVisible && !document.body.classList.contains('lite-mode')) {
        curX += (targetX - curX) * 0.12;
        curY += (targetY - curY) * 0.12;

        const rotY = curX * 11;
        const rotX = -curY * 9;
        stage.style.transform = `rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;

        layers.forEach((layer) => {
          const depth = Number(layer.getAttribute('data-depth')) || 12;
          const tx = curX * depth;
          const ty = curY * depth;
          layer.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, ${depth}px)`;
        });

        if (glare) {
          glare.style.background = `radial-gradient(circle at ${50 + curX * 28}% ${40 + curY * 26}%, rgba(255,255,255,0.18), transparent 56%)`;
        }
      }
      requestAnimationFrame(applyParallax);
    };

    hero.addEventListener('pointermove', (e) => {
      const rect = stage.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      targetX = Math.max(-1, Math.min(1, nx));
      targetY = Math.max(-1, Math.min(1, ny));
    }, { passive: true });

    hero.addEventListener('pointerleave', () => {
      targetX = 0;
      targetY = 0;
    });

    // Mobile gyroscope support (no-op if unsupported)
    if (IS_TOUCH && 'DeviceOrientationEvent' in window) {
      window.addEventListener('deviceorientation', (e) => {
        if (e.gamma === null || e.beta === null) return;
        targetX = Math.max(-1, Math.min(1, e.gamma / 30));
        targetY = Math.max(-1, Math.min(1, (e.beta - 45) / 30));
      }, { passive: true });
    }

    if ('IntersectionObserver' in window) {
      new IntersectionObserver((entries) => {
        heroVisible = entries[0]?.isIntersecting ?? true;
      }).observe(hero);
    }

    requestAnimationFrame(applyParallax);
  }

  /* === 6. THREE.JS HERO BACKGROUND (WITH GRACEFUL FALLBACK & AUTO-PAUSE) === */
  function initHero3D() {
    const canvas = document.getElementById('heroThreeCanvas');
    const hero = document.getElementById('home');
    if (!canvas || !hero || REDUCED_MOTION || typeof window.THREE === 'undefined') return;

    let renderer;
    try {
      renderer = new window.THREE.WebGLRenderer({ canvas, alpha: true, antialias: !IS_TOUCH, powerPreference: 'low-power' });
    } catch {
      return; // WebGL unavailable — fall back cleanly to CSS aurora & cutout
    }

    const THREE = window.THREE;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, hero.clientWidth / Math.max(1, hero.clientHeight), 0.1, 100);
    camera.position.z = 16;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, IS_TOUCH ? 1.25 : 1.75));
    renderer.setSize(hero.clientWidth, hero.clientHeight, false);

    const count = IS_TOUCH ? 45 : 110;
    const positions = new Float32Array(count * 3);
    const velocities = [];

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 26;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 16;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10;
      velocities.push({
        vx: (Math.random() - 0.5) * 0.012,
        vy: (Math.random() - 0.5) * 0.012
      });
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0x22d3ee,
      size: IS_TOUCH ? 0.14 : 0.11,
      transparent: true,
      opacity: 0.75
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Subtle wireframe icosahedron reacting to cursor
    const wireGeo = new THREE.IcosahedronGeometry(4.2, 1);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x7c3aed,
      wireframe: true,
      transparent: true,
      opacity: 0.16
    });
    const wireMesh = new THREE.Mesh(wireGeo, wireMat);
    wireMesh.position.set(4.5, 0.2, -3);
    scene.add(wireMesh);

    const syncThreeTheme = () => {
      const isLight = document.documentElement.getAttribute('data-theme') === 'light';
      particleMat.color.setHex(isLight ? 0x0891b2 : 0x22d3ee);
      wireMat.color.setHex(isLight ? 0x6d28d9 : 0x7c3aed);
      wireMat.opacity = isLight ? 0.12 : 0.16;
    };
    syncThreeTheme();
    window.addEventListener('themechange', syncThreeTheme);

    let pointerX = 0, pointerY = 0;
    hero.addEventListener('pointermove', (e) => {
      pointerX = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerY = (e.clientY / window.innerHeight - 0.5) * 2;
    }, { passive: true });

    let isVisible = true;
    if ('IntersectionObserver' in window) {
      new IntersectionObserver((entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      }).observe(hero);
    }

    window.addEventListener('resize', () => {
      const w = hero.clientWidth;
      const h = Math.max(1, hero.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    });

    // Adaptive FPS guard -> enables .lite-mode automatically on sluggish devices
    let slowFrames = 0;
    let lastTime = performance.now();

    const animate = (now) => {
      requestAnimationFrame(animate);
      const dt = now - lastTime;
      lastTime = now;

      if (document.hidden || !isVisible || document.body.classList.contains('lite-mode')) return;

      if (dt > 45) {
        slowFrames++;
        if (slowFrames > 40) {
          document.body.classList.add('lite-mode');
          return;
        }
      } else {
        slowFrames = Math.max(0, slowFrames - 1);
      }

      const posAttr = particleGeo.getAttribute('position');
      for (let i = 0; i < count; i++) {
        let x = posAttr.getX(i) + velocities[i].vx;
        let y = posAttr.getY(i) + velocities[i].vy;
        if (x > 13 || x < -13) velocities[i].vx *= -1;
        if (y > 8 || y < -8) velocities[i].vy *= -1;
        posAttr.setXY(i, x, y);
      }
      posAttr.needsUpdate = true;

      wireMesh.rotation.x += 0.0022;
      wireMesh.rotation.y += 0.003;
      particles.rotation.y += (pointerX * 0.14 - particles.rotation.y) * 0.04;
      particles.rotation.x += (pointerY * 0.1 - particles.rotation.x) * 0.04;

      renderer.render(scene, camera);
    };

    requestAnimationFrame(animate);
  }

  /* === 7. HERO TYPEWRITER ROLES === */
  function initTypewriter() {
    const el = document.getElementById('typewriterText');
    if (!el) return;
    const roles = ['Software Developer', 'Full Stack Developer', 'Web Developer', 'Problem Solver'];
    if (REDUCED_MOTION) {
      el.textContent = roles[0];
      return;
    }

    let roleIdx = 0;
    let charIdx = roles[0].length;
    let deleting = true;

    const step = () => {
      const current = roles[roleIdx];
      if (deleting) {
        charIdx--;
        el.textContent = current.slice(0, charIdx);
        if (charIdx === 0) {
          deleting = false;
          roleIdx = (roleIdx + 1) % roles.length;
          setTimeout(step, 320);
          return;
        }
        setTimeout(step, 46);
      } else {
        charIdx++;
        el.textContent = current.slice(0, charIdx);
        if (charIdx === current.length) {
          deleting = true;
          setTimeout(step, 1750);
          return;
        }
        setTimeout(step, 78);
      }
    };

    setTimeout(step, 1600);
  }

  /* === 8. TEXT SCRAMBLE / DECODE & SPLIT-TEXT WORD REVEAL === */
  function initTextEffects() {
    const aboutP = document.getElementById('aboutParagraph');
    if (aboutP) {
      const words = aboutP.textContent.trim().split(/\s+/);
      aboutP.textContent = '';
      words.forEach((word, idx) => {
        const span = document.createElement('span');
        span.className = 'split-word';
        span.textContent = word;
        span.style.transitionDelay = `${Math.min(idx * 20, 650)}ms`;
        aboutP.appendChild(span);
        if (idx < words.length - 1) aboutP.appendChild(document.createTextNode(' '));
      });
    }

    if (IS_TOUCH || REDUCED_MOTION) return;

    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#/$%';
    const scrambleEl = (el) => {
      if (el.dataset.scrambled === 'true') return;
      el.dataset.scrambled = 'true';
      const targetText = el.getAttribute('data-scramble') || el.textContent.trim();
      const targetSpan = el.querySelector('.gradient-text') || el;
      let frame = 0;
      const totalFrames = 18;

      const run = () => {
        frame++;
        const progress = frame / totalFrames;
        const resolved = Math.floor(progress * targetText.length);
        let output = '';
        for (let i = 0; i < targetText.length; i++) {
          if (targetText[i] === ' ') output += ' ';
          else if (i < resolved) output += targetText[i];
          else output += chars[Math.floor(Math.random() * chars.length)];
        }
        targetSpan.textContent = output;
        if (frame < totalFrames) requestAnimationFrame(run);
        else targetSpan.textContent = targetText;
      };
      requestAnimationFrame(run);
    };

    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              scrambleEl(entry.target);
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.45 }
      );
      document.querySelectorAll('.scramble-heading').forEach((h) => obs.observe(h));
    }
  }

  /* === 9. SCROLL REVEALS, COUNTERS, LIVE IST CLOCK, GITHUB STATS & SKILLS === */
  function animateCounter(el, targetVal, suffix = '') {
    if (!el) return;
    if (REDUCED_MOTION) {
      el.textContent = `${targetVal}${suffix}`;
      return;
    }
    const start = performance.now();
    const duration = 950;
    const step = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = `${Math.round(eased * targetVal)}${suffix}`;
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  function initScrollMetrics() {
    // Live IST Clock (Tirunelveli, Tamil Nadu)
    const clocks = [document.getElementById('liveIstClock'), document.getElementById('contactIstClock')];
    const updateClock = () => {
      const str = new Intl.DateTimeFormat('en-IN', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true
      }).format(new Date());
      clocks.forEach((c) => {
        if (c) c.textContent = `IST ${str}`;
      });
    };
    updateClock();
    setInterval(updateClock, 1000);

    // Fetch live GitHub stats for ksanjay06 (graceful static fallback)
    const reposEl = document.getElementById('ghReposCounter');
    const followersEl = document.getElementById('ghFollowersCounter');
    const ghBadge = document.getElementById('ghStatusBadge');
    fetch('https://api.github.com/users/ksanjay06')
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error('HTTP error'))))
      .then((data) => {
        if (typeof data.public_repos === 'number' && reposEl) {
          reposEl.dataset.target = String(data.public_repos);
          if (reposEl.dataset.counted === 'true') animateCounter(reposEl, data.public_repos);
        }
        if (typeof data.followers === 'number' && followersEl) {
          followersEl.dataset.target = String(data.followers);
          if (followersEl.dataset.counted === 'true') animateCounter(followersEl, data.followers);
        }
        if (ghBadge) ghBadge.textContent = 'LIVE';
      })
      .catch(() => {
        if (ghBadge) ghBadge.textContent = 'CACHED';
      });

    // Reveal Observer
    if ('IntersectionObserver' in window) {
      const revealObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('is-visible');
            entry.target.querySelectorAll('.split-reveal-text').forEach((p) => p.classList.add('is-visible'));
            entry.target.querySelectorAll('.stat-number').forEach((num) => {
              if (num.dataset.counted === 'true') return;
              num.dataset.counted = 'true';
              animateCounter(num, Number(num.dataset.target || 0), num.dataset.suffix || '');
            });
            revealObs.unobserve(entry.target);
          });
        },
        { threshold: 0.14 }
      );
      document.querySelectorAll('.reveal').forEach((el) => revealObs.observe(el));
    }

    // Skills View Switcher (Orbit vs Progress Bars)
    const tabOrbit = document.getElementById('tabOrbitView');
    const tabBars = document.getElementById('tabBarsView');
    const panelOrbit = document.getElementById('skillsOrbitPanel');
    const panelBars = document.getElementById('skillsBarsPanel');

    const triggerSkillBars = () => {
      document.querySelectorAll('.skill-bar-item').forEach((item) => {
        const pct = Number(item.dataset.percent || 0);
        const fill = item.querySelector('.skill-fill');
        const label = item.querySelector('.skill-percent');
        if (fill) fill.style.width = `${pct}%`;
        if (label) animateCounter(label, pct, '%');
      });

      const circumference = 2 * Math.PI * 34;
      document.querySelectorAll('.ring-metric').forEach((metric) => {
        const pct = Number(metric.dataset.ring || 0);
        const fg = metric.querySelector('.ring-fg');
        const valEl = metric.querySelector('.ring-val');
        if (fg) fg.style.strokeDashoffset = String(circumference * (1 - pct / 100));
        if (valEl) animateCounter(valEl, pct, '%');
      });
    };

    const switchSkillView = (view) => {
      const isOrbit = view === 'orbit';
      tabOrbit?.classList.toggle('active', isOrbit);
      tabBars?.classList.toggle('active', !isOrbit);
      tabOrbit?.setAttribute('aria-selected', String(isOrbit));
      tabBars?.setAttribute('aria-selected', String(!isOrbit));
      if (panelOrbit) panelOrbit.hidden = !isOrbit;
      if (panelBars) panelBars.hidden = isOrbit;
      if (!isOrbit) setTimeout(triggerSkillBars, 60);
    };

    tabOrbit?.addEventListener('click', () => switchSkillView('orbit'));
    tabBars?.addEventListener('click', () => switchSkillView('bars'));

    // Orbit Node Tooltip
    const tipCat = document.getElementById('orbitTipCat');
    const tipName = document.getElementById('orbitTipName');
    const tipLevel = document.getElementById('orbitTipLevel');
    document.querySelectorAll('.orbit-node').forEach((node) => {
      const updateTip = () => {
        if (tipCat) tipCat.textContent = (node.dataset.cat || '').toUpperCase();
        if (tipName) tipName.textContent = node.dataset.skill || '';
        if (tipLevel) tipLevel.textContent = node.dataset.level || '';
      };
      node.addEventListener('mouseenter', updateTip);
      node.addEventListener('focus', updateTip);
    });
  }

  /* === 10. PROJECTS: STICKY STACKING & ACCESSIBLE CASE STUDY MODAL === */
  function initProjects() {
    const cards = Array.from(document.querySelectorAll('.project-stack-card'));
    const modal = document.getElementById('projectModal');
    const closeBtn = document.getElementById('closeProjectModal');

    // Sticky card scale + dim effect on desktop scroll
    let stackTicking = false;
    const updateStack = () => {
      if (stackTicking) return;
      stackTicking = true;
      requestAnimationFrame(() => {
        const isDesktop = window.innerWidth > 980 && !REDUCED_MOTION;
        cards.forEach((card, i) => {
          if (!isDesktop || i === cards.length - 1) {
            card.style.removeProperty('--stack-scale');
            card.style.removeProperty('--stack-opacity');
            return;
          }
          const next = cards[i + 1];
          const cardRect = card.getBoundingClientRect();
          const nextRect = next.getBoundingClientRect();
          const overlap = Math.max(0, Math.min(1, 1 - (nextRect.top - cardRect.top) / Math.max(120, cardRect.height)));
          card.style.setProperty('--stack-scale', (1 - overlap * 0.05).toFixed(3));
          card.style.setProperty('--stack-opacity', (1 - overlap * 0.28).toFixed(3));
        });
        stackTicking = false;
      });
    };
    window.addEventListener('scroll', updateStack, { passive: true });
    window.addEventListener('resize', updateStack);

    // Case Study Modal with focus trap
    let lastFocused = null;
    const openModal = (id) => {
      const data = PROJECT_DETAILS[id];
      if (!data || !modal) return;
      lastFocused = document.activeElement;

      document.getElementById('modalProjectYear').textContent = data.year;
      document.getElementById('projectModalTitle').textContent = data.title;
      document.getElementById('modalProjectOverview').textContent = data.overview;
      document.getElementById('modalProjectLearned').textContent = data.learned;
      const modalGithub = document.getElementById('modalGithubLink');
      const modalDemo = document.getElementById('modalDemoLink');
      if (modalGithub) modalGithub.href = data.githubUrl || 'https://github.com/ksanjay06';
      if (modalDemo) modalDemo.href = data.demoUrl || 'https://github.com/ksanjay06';

      const techWrap = document.getElementById('modalProjectTech');
      techWrap.innerHTML = '';
      data.tech.forEach((t) => {
        const span = document.createElement('span');
        span.className = 'tech-chip';
        span.textContent = t;
        techWrap.appendChild(span);
      });

      const featWrap = document.getElementById('modalProjectFeatures');
      featWrap.innerHTML = '';
      data.features.forEach((f) => {
        const li = document.createElement('li');
        li.textContent = f;
        featWrap.appendChild(li);
      });

      modal.hidden = false;
      document.body.style.overflow = 'hidden';
      closeBtn?.focus();
    };

    const closeModal = () => {
      if (!modal || modal.hidden) return;
      modal.hidden = true;
      document.body.style.overflow = '';
      lastFocused?.focus?.();
    };

    cards.forEach((card) => {
      card.addEventListener('click', () => openModal(card.dataset.projectId));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openModal(card.dataset.projectId);
        }
      });
    });

    closeBtn?.addEventListener('click', closeModal);
    modal?.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
    modal?.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeModal();
      if (e.key === 'Tab') {
        const focusables = Array.from(modal.querySelectorAll('a[href], button:not([disabled])'));
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });
  }

  /* === 11. HERO MINI-TERMINAL === */
  function initTerminal(triggerPdfDownload) {
    const output = document.getElementById('terminalOutput');
    const form = document.getElementById('terminalForm');
    const input = document.getElementById('terminalInput');
    if (!output || !form || !input) return;

    const appendLine = (text, cls = '') => {
      const div = document.createElement('div');
      div.className = `term-line ${cls}`.trim();
      div.textContent = text;
      output.appendChild(div);
      output.scrollTop = output.scrollHeight;
    };

    // Initial boot typing effect
    const bootMsg = "Welcome! Type 'help' to explore Sanjay's portfolio.";
    if (REDUCED_MOTION) {
      appendLine(bootMsg, 'ok');
    } else {
      const bootEl = document.createElement('div');
      bootEl.className = 'term-line ok';
      output.appendChild(bootEl);
      let idx = 0;
      const typeBoot = () => {
        idx++;
        bootEl.textContent = bootMsg.slice(0, idx);
        if (idx < bootMsg.length) setTimeout(typeBoot, 24);
      };
      setTimeout(typeBoot, 350);
    }

    const COMMANDS = {
      help: () => [
        'Available commands:',
        '  about      - Short bio & college info',
        '  skills     - Technical & soft skills summary',
        '  projects   - Featured projects list',
        '  education  - Academic timeline',
        '  contact    - Email, GitHub & LinkedIn',
        '  resume     - Download Sanjay_Resume.pdf',
        '  clear      - Clear terminal output'
      ],
      about: () => [
        'Sanjay K | B.Tech IT (3rd Year, Sem 6) @ VSB Engineering College, Tirunelveli.',
        'Seeking Software Developer / Web Developer / Junior Programmer internships.'
      ],
      skills: () => [
        'Languages: Python, Java (Core), C, DSA, OOP',
        'Web & Backend: React, Node.js, Express, Flask, SQLite, Socket.IO, REST APIs, JWT/bcrypt, Chart.js',
        'Tools: Git & GitHub, MS Office & Google Suite'
      ],
      projects: () => [
        '1. Real-Time Medicine Expiry Tracking & Alert System (React, Flask, SQLite)',
        '2. Emergency Blood Request Board – LifeLine (Node.js, Express, Socket.IO, SQLite)',
        '3. SkillSwap – Campus Peer Skill Exchange (Node.js, Express, SQLite, Socket.IO)'
      ],
      education: () => [
        '• B.Tech IT (2024–2028) — VSB Engineering College (3rd Year, Sem 6)',
        '• 12th Standard (2024) — Tamil Nadu State Board (82.6%)',
        '• 10th Standard (2022) — Tamil Nadu State Board (70%)'
      ],
      contact: () => [
        'Email: sanjaykajendran06@gmail.com',
        'GitHub: https://github.com/ksanjay06',
        'LinkedIn: https://www.linkedin.com/in/sanjayk2006'
      ],
      resume: () => {
        triggerPdfDownload();
        return ['Starting download: Sanjay_Resume.pdf ...'];
      },
      clear: () => {
        output.innerHTML = '';
        return [];
      }
    };

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const raw = input.value.trim();
      if (!raw) return;
      const cmd = raw.toLowerCase();
      appendLine(`sanjay@dev:~$ ${raw}`, 'cmd');
      input.value = '';

      if (Object.prototype.hasOwnProperty.call(COMMANDS, cmd)) {
        const lines = COMMANDS[cmd]();
        lines.forEach((line) => appendLine(line));
      } else {
        appendLine(`Command not found: '${cmd}'. Type 'help' to see commands.`, 'warn');
      }
    });
  }

  /* === 12. COMMAND PALETTE (CTRL+K / CMD+K) === */
  function initCommandPalette(toggleTheme, triggerResume) {
    const modal = document.getElementById('cmdPaletteModal');
    const openBtn = document.getElementById('openCmdPalette');
    const input = document.getElementById('cmdSearchInput');
    const list = document.getElementById('cmdList');
    if (!modal || !input || !list) return;

    const actions = [
      { label: 'Go to Home', cat: 'Section', run: () => document.getElementById('home')?.scrollIntoView() },
      { label: 'Go to About Me', cat: 'Section', run: () => document.getElementById('about')?.scrollIntoView() },
      { label: 'Go to Skills', cat: 'Section', run: () => document.getElementById('skills')?.scrollIntoView() },
      { label: 'Go to Projects', cat: 'Section', run: () => document.getElementById('projects')?.scrollIntoView() },
      { label: 'Go to Education', cat: 'Section', run: () => document.getElementById('education')?.scrollIntoView() },
      { label: 'Go to Certifications', cat: 'Section', run: () => document.getElementById('certifications')?.scrollIntoView() },
      { label: 'Go to Contact', cat: 'Section', run: () => document.getElementById('contact')?.scrollIntoView() },
      { label: 'Toggle Light / Dark Theme', cat: 'Action', run: () => toggleTheme() },
      { label: 'Download Resume (PDF)', cat: 'Resume', run: () => triggerResume('pdf') },
      { label: 'Download Resume (Word)', cat: 'Resume', run: () => triggerResume('docx') },
      { label: 'Open GitHub (ksanjay06)', cat: 'Link', run: () => window.open('https://github.com/ksanjay06', '_blank', 'noopener') },
      { label: 'Open LinkedIn (sanjayk2006)', cat: 'Link', run: () => window.open('https://www.linkedin.com/in/sanjayk2006', '_blank', 'noopener') },
      {
        label: 'Copy Email Address',
        cat: 'Action',
        run: () => {
          navigator.clipboard?.writeText('sanjaykajendran06@gmail.com');
          showToast('Email copied!');
        }
      }
    ];

    let filtered = [...actions];
    let selectedIndex = 0;

    const fuzzyMatch = (query, text) => {
      const q = query.toLowerCase().trim();
      if (!q) return true;
      const t = text.toLowerCase();
      if (t.includes(q)) return true;
      let qi = 0;
      for (let i = 0; i < t.length && qi < q.length; i++) {
        if (t[i] === q[qi]) qi++;
      }
      return qi === q.length;
    };

    const renderList = () => {
      list.innerHTML = '';
      if (!filtered.length) {
        const empty = document.createElement('li');
        empty.className = 'cmd-item';
        empty.textContent = 'No matching commands found';
        list.appendChild(empty);
        return;
      }
      filtered.forEach((item, idx) => {
        const li = document.createElement('li');
        li.className = `cmd-item${idx === selectedIndex ? ' selected' : ''}`;
        li.setAttribute('role', 'option');
        li.setAttribute('aria-selected', String(idx === selectedIndex));
        li.innerHTML = `<span>${item.label}</span><span class="cmd-item-cat">${item.cat}</span>`;
        li.addEventListener('click', () => execute(idx));
        list.appendChild(li);
      });
    };

    const openPalette = () => {
      modal.hidden = false;
      input.value = '';
      filtered = [...actions];
      selectedIndex = 0;
      renderList();
      input.focus();
    };

    const closePalette = () => {
      modal.hidden = true;
    };

    const execute = (idx) => {
      const item = filtered[idx];
      if (!item) return;
      closePalette();
      item.run();
    };

    openBtn?.addEventListener('click', openPalette);

    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (modal.hidden) openPalette();
        else closePalette();
      } else if (e.key === 'Escape' && !modal.hidden) {
        closePalette();
      }
    });

    modal.addEventListener('click', (e) => {
      if (e.target === modal) closePalette();
    });

    input.addEventListener('input', () => {
      filtered = actions.filter((a) => fuzzyMatch(input.value, `${a.label} ${a.cat}`));
      selectedIndex = 0;
      renderList();
    });

    input.addEventListener('keydown', (e) => {
      if (!filtered.length) return;
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        selectedIndex = (selectedIndex + 1) % filtered.length;
        renderList();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        selectedIndex = (selectedIndex - 1 + filtered.length) % filtered.length;
        renderList();
      } else if (e.key === 'Enter') {
        e.preventDefault();
        execute(selectedIndex);
      }
    });
  }

  /* === 13. CONFETTI BURST, RESUME DOWNLOADS, COPY EMAIL & CONTACT FORM === */
  function launchConfetti() {
    if (REDUCED_MOTION) return;
    const canvas = document.getElementById('confettiCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    canvas.classList.add('active');

    const colors = ['#7c3aed', '#22d3ee', '#f59e0b', '#10b981', '#f1f5f9'];
    const pieces = Array.from({ length: 64 }, () => ({
      x: canvas.width * (0.35 + Math.random() * 0.3),
      y: canvas.height * 0.72,
      vx: (Math.random() - 0.5) * 11,
      vy: -Math.random() * 12 - 4,
      size: Math.random() * 6 + 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      alpha: 1
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;
      pieces.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.36;
        p.alpha -= 0.015;
        if (p.alpha > 0) {
          alive = true;
          ctx.globalAlpha = Math.max(0, p.alpha);
          ctx.fillStyle = p.color;
          ctx.fillRect(p.x, p.y, p.size, p.size * 0.65);
        }
      });
      if (alive) requestAnimationFrame(draw);
      else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        canvas.classList.remove('active');
      }
    };
    requestAnimationFrame(draw);
  }

  function initContactAndDownloads() {
    const triggerResume = (type = 'pdf') => {
      const link = document.createElement('a');
      link.href = type === 'docx' ? 'assets/Sanjay_Resume.docx' : 'assets/Sanjay_Resume.pdf';
      link.download = type === 'docx' ? 'Sanjay_K_Resume.docx' : 'Sanjay_K_Resume.pdf';
      document.body.appendChild(link);
      link.click();
      link.remove();
      launchConfetti();
      showToast(`Downloading ${type.toUpperCase()} Resume!`);
    };

    document.querySelectorAll('.resume-download-link').forEach((link) => {
      link.addEventListener('click', () => {
        launchConfetti();
        showToast(`Downloading ${link.dataset.file || 'Resume'}...`);
      });
    });

    // Click-to-copy email
    const copyBtn = document.getElementById('copyEmailBtn');
    copyBtn?.addEventListener('click', async () => {
      const email = copyBtn.dataset.email || 'sanjaykajendran06@gmail.com';
      try {
        await navigator.clipboard.writeText(email);
      } catch {
        const tmp = document.createElement('textarea');
        tmp.value = email;
        document.body.appendChild(tmp);
        tmp.select();
        document.execCommand('copy');
        tmp.remove();
      }
      showToast('Email copied!');
    });

    // Contact form (supports optional Formspree endpoint or mailto fallback)
    const form = document.getElementById('contactForm');
    form?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = document.getElementById('contactName').value.trim();
      const email = document.getElementById('contactEmail').value.trim();
      const message = document.getElementById('contactMessage').value.trim();

      if (!name || !email || !message) {
        showToast('Please fill out all fields.');
        return;
      }

      const endpoint = form.getAttribute('data-formspree-endpoint');
      if (endpoint) {
        try {
          const res = await fetch(endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify({ name, email, message })
          });
          if (res.ok) {
            form.reset();
            showToast('Message sent successfully!');
            return;
          }
        } catch {
          // Fall through to mailto
        }
      }

      const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
      window.location.href = `mailto:sanjaykajendran06@gmail.com?subject=${subject}&body=${body}`;
      showToast('Opening your email client...');
    });

    return triggerResume;
  }

  /* === 14. KONAMI CODE MATRIX RAIN EASTER EGG === */
  function initKonamiEgg() {
    const seq = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
    let pos = 0;

    const triggerMatrix = () => {
      const canvas = document.getElementById('matrixCanvas');
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      canvas.classList.add('active');
      showToast('Konami unlocked! Matrix mode for 5 seconds.');

      const cols = Math.floor(canvas.width / 18);
      const drops = Array(cols).fill(1);
      const glyphs = 'SANJAYK01<>/{}PYTHONJAVA';
      let running = true;

      const render = () => {
        if (!running) return;
        ctx.fillStyle = 'rgba(7, 8, 15, 0.14)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = '#22d3ee';
        ctx.font = '15px JetBrains Mono, monospace';

        for (let i = 0; i < drops.length; i++) {
          const ch = glyphs[Math.floor(Math.random() * glyphs.length)];
          ctx.fillText(ch, i * 18, drops[i] * 18);
          if (drops[i] * 18 > canvas.height && Math.random() > 0.975) drops[i] = 0;
          drops[i]++;
        }
        requestAnimationFrame(render);
      };

      requestAnimationFrame(render);
      setTimeout(() => {
        running = false;
        canvas.classList.remove('active');
        setTimeout(() => ctx.clearRect(0, 0, canvas.width, canvas.height), 520);
      }, 5000);
    };

    document.addEventListener('keydown', (e) => {
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      if (key === seq[pos]) {
        pos++;
        if (pos === seq.length) {
          pos = 0;
          triggerMatrix();
        }
      } else {
        pos = key === seq[0] ? 1 : 0;
      }
    });
  }

  /* === BOOTSTRAP APPLICATION === */
  document.addEventListener('DOMContentLoaded', () => {
    initPreloader();
    const toggleTheme = initTheme();
    initNavigation();
    initPointerEffects();
    initHeroTilt();
    initHero3D();
    initTypewriter();
    initTextEffects();
    initScrollMetrics();
    initProjects();
    const triggerResume = initContactAndDownloads();
    initTerminal(() => triggerResume('pdf'));
    initCommandPalette(toggleTheme, triggerResume);
    initKonamiEgg();
  });
})();
