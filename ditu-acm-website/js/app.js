(() => {
  'use strict';

  const CHAPTER_NAME = 'DIT UNIVERSITY ACM STUDENT CHAPTER';

  const DATA = {
    about: {
      story: {
        kicker: CHAPTER_NAME,
        title: 'Built by Students, Driven by Curiosity',
        body: `${CHAPTER_NAME} is a student-led computing community uniting builders, researchers, and designers. Together with our ACM-W wing, we turn classroom theory into real-world engineering through peer mentorship, hands-on workshops, hackathons, and open-source sprints.`,
        tags: ['Peer Mentorship', 'ACM & ACM-W', 'Open Source', 'Student-First']
      },
      stats: [
        { value: '20+', label: 'Student Workshops & Sprints', detail: 'Hands-on technical sessions led by senior student mentors and domain heads across AI, Web, Security, and Systems.' },
        { value: '5', label: 'Core Tech Domains', detail: 'Focused student tracks in AI/ML, Full-Stack Dev, Data Science, Cybersecurity, and Game Development.' },
        { value: '1,000', label: 'Interactive Tech Quiz Bank', detail: 'A built-in 1,000-question easy-level engineering quiz designed to educate and challenge students.' },
        { value: '100%', label: 'Student-Oriented Culture', detail: 'Every initiative is designed around student growth, collaborative learning, and portfolio-ready projects.' }
      ],
      pillars: [
        { icon: '⚡', title: 'Build in Public', desc: 'Ship real projects, contribute to open-source, and showcase student work across campus and beyond.', detail: 'Students collaborate in small engineering pods to ship web apps, ML models, games, and developer tools.' },
        { icon: '🤝', title: 'Peer Mentorship', desc: 'Learn alongside seniors, co-heads, and faculty mentors in a supportive, zero-ego environment.', detail: 'From first-year orientation (CS101) to interview prep and project reviews, seniors actively guide juniors.' },
        { icon: '🏆', title: 'Compete & Lead', desc: 'Step up from participant to Co-Head, organize flagship events, and lead technical communities.', detail: 'Our leadership pipeline empowers students to manage large-scale tournaments, hackathons, and coding relays.' }
      ],
      logos: [
        { name: 'DIT UNIVERSITY', img: 'assets/img/html_img_4.jpeg', desc: 'Institutional home supporting student innovation, research, and technical chapters.' },
        { name: CHAPTER_NAME, img: 'assets/img/html_img_5.png', desc: 'Official student chapter advancing computing as a science and profession.' },
        { name: 'ACM-W DITU CHAPTER', img: 'assets/img/html_img_6.png', desc: 'Supporting, celebrating, and advocating for women and underrepresented builders in computing.' }
      ]
    },
    domains: [
      {
        title: 'AI / ML',
        icon: '🧠',
        summary: 'Neural networks, generative AI, computer vision, and applied LLM engineering.',
        tags: ['PyTorch', 'LLMs', 'Computer Vision'],
        detail: 'Explore machine learning fundamentals, prompt engineering, model fine-tuning, and applied computer vision through student-led labs and mini-projects.'
      },
      {
        title: 'Full-Stack Dev',
        icon: '🌐',
        summary: 'Modern front-end architecture, scalable APIs, cloud deployment, and DevOps.',
        tags: ['React', 'Node.js', 'Docker'],
        detail: 'Master responsive UI engineering, REST/GraphQL backends, databases, Git workflows, and containerized deployments.'
      },
      {
        title: 'Data Science',
        icon: '📊',
        summary: 'Data wrangling, statistical modeling, interactive dashboards, and analytics.',
        tags: ['Python', 'Pandas', 'Analytics'],
        detail: 'Turn raw datasets into clear stories and predictive insights using Python, exploratory visualization, and statistical thinking.'
      },
      {
        title: 'Cybersecurity',
        icon: '🛡️',
        summary: 'Capture The Flag (CTF) challenges, Linux hardening, and network defense.',
        tags: ['CTF', 'Linux', 'Networks'],
        detail: 'Practice ethical hacking, cryptography basics, web security auditing, and Linux system internals in guided CTF drills.'
      },
      {
        title: 'Game Development',
        icon: '🎮',
        summary: '3D graphics, real-time physics, WebGL shaders, and interactive worlds.',
        tags: ['Unity', 'Godot', 'WebGL'],
        detail: 'Design interactive 2D/3D gameplay loops, shaders, and real-time experiences showcased at chapter game jams.'
      }
    ],
    team: {
      heroic: [
        {
          name: 'Dr. Ningombam Anandshree Singh',
          role: 'Faculty Coordinator',
          org: 'School of Computing • ' + CHAPTER_NAME,
          img: 'assets/img/js_img_3.webp',
          bio: 'Guiding the academic vision, research mentorship, and institutional growth of DIT UNIVERSITY ACM STUDENT CHAPTER.',
          linkLabel: 'Google Scholar Profile',
          linkUrl: 'https://scholar.google.com/citations?user=Xb5KhZ0AAAAJ&hl=en'
        },
        {
          name: 'Yash Walia',
          role: 'Chapter Lead • Chairperson',
          org: CHAPTER_NAME,
          img: 'assets/img/js_img_4.webp',
          bio: 'Leading chapter strategy, student initiatives, domain synergy, and community partnerships for DIT UNIVERSITY ACM STUDENT CHAPTER.',
          linkLabel: 'Email Chairperson',
          linkUrl: 'mailto:acmditu@gmail.com'
        }
      ],
      board: [
        { name: 'Yash Walia', role: 'Chapter Lead • Chairperson', img: 'assets/img/js_img_4.webp' },
        { name: 'Jayendra Singh Rajput', role: 'Vice Chairperson', img: 'assets/img/js_img_5.webp' },
        { name: 'Alind Raj Singh', role: 'Secretary', img: 'assets/img/js_img_6.webp' },
        { name: 'Himanshi Srivastava', role: 'Treasurer', img: 'assets/img/js_img_7.webp' },
        { name: 'Sinchal Gusain', role: 'Management Head', img: 'assets/img/js_img_8.webp' },
        { name: 'Suhani Shrivastava', role: 'Management Head', img: 'assets/img/js_img_9.webp' },
        { name: 'Ayush Mohan', role: 'Technical Head', img: 'assets/img/js_img_10.webp' },
        { name: 'Ankit Pattnayak', role: 'Membership Chair', img: 'assets/img/js_img_11.webp' },
        { name: 'Divyanshi Raghav', role: 'Membership Chair', img: 'assets/img/js_img_12.webp' }
      ],
      core: [
        { name: 'Devansh Bharadwaj', role: 'Joint Secretary', img: 'assets/img/js_img_13.webp' },
        { name: 'Shashwat Jha', role: 'PR Head', img: 'assets/img/js_img_14.webp' },
        { name: 'Mannat Verma', role: 'Web Master & Editorial Head', img: 'assets/img/js_img_15.webp' },
        { name: 'Khushi Verma', role: 'Social Media & Design Head', img: 'assets/img/js_img_16.webp' },
        { name: 'Shaurya Kanojia', role: 'Management Support', img: 'assets/img/js_img_17.webp' }
      ],
      advisory: [
        { name: 'Yamini Mishra', role: 'Advisory Board', img: 'assets/img/js_img_18.webp' },
        { name: 'Aryan Verma', role: 'Advisory Board', img: 'assets/img/js_img_19.webp' },
        { name: 'Dhruv Garg', role: 'Advisory Board', img: 'assets/img/js_img_20.webp' },
        { name: 'Mohit Gandhi', role: 'Advisory Board', img: 'assets/img/js_img_21.webp' },
        { name: 'Aaron Jangde', role: 'Advisory Board', img: 'assets/img/js_img_22.webp' }
      ]
    },
    events: [
      {
        title: 'Co-Head Interviews',
        status: 'Upcoming',
        statusClass: 'status-upcoming',
        date: 'Scheduled for January 2027',
        summary: 'Upcoming leadership interviews for aspiring Co-Heads across technical, management, design, and PR domains.',
        detail: 'Students who nominated for Co-Head roles will present their ideas, domain knowledge, and teamwork vision to the Executive Board in January 2027.'
      },
      {
        title: 'Co-Head Nominations',
        status: 'Closed',
        statusClass: 'status-closed',
        date: 'Nominations Window Closed',
        summary: 'Applications for chapter Co-Head positions have concluded ahead of the January 2027 interview rounds.',
        detail: 'Thank you to every student who submitted a nomination. Shortlisted candidates will receive interview slots for January 2027.'
      },
      {
        title: 'FRAG.EXE',
        status: 'Previous Event',
        statusClass: 'status-completed',
        date: '3-Day Online Tournament',
        summary: 'Flagship 3-day online BGMI and Valorant tournament hosted by DIT UNIVERSITY ACM STUDENT CHAPTER.',
        detail: 'FRAG.EXE brought student squads together for three intense days of competitive BGMI and Valorant action, live brackets, and community energy.'
      }
    ],
    posters: [
      { title: 'FRAG.EXE', credit: 'Devansh Bharadwaj', img: 'assets/img/js_img_23.webp' },
      { title: 'ACM Synapse', credit: 'Devansh Bharadwaj', img: 'assets/img/js_img_24.webp' },
      { title: 'Orientation Session', credit: 'Devansh Bharadwaj', img: 'assets/img/js_img_25.webp' },
      { title: 'CS101', credit: 'Ayushi Tiwari', img: 'assets/img/js_img_26.webp' },
      { title: 'Game Forge', credit: 'Ayush Mohan', img: 'assets/img/js_img_27.webp' },
      { title: 'Git Linked', credit: 'Ayush Mohan', img: 'assets/img/js_img_28.webp' },
      { title: 'Code Relay', credit: 'Ayushi Tiwari', img: 'assets/img/js_img_29.webp' },
      { title: 'Prompt Royale', credit: 'Ayushi Tiwari', img: 'assets/img/js_img_30.webp' },
      { title: 'CS101 Workshop', credit: 'Ayushi Tiwari', img: 'assets/img/js_img_31.webp' }
    ],
    contacts: [
      {
        name: 'Shashwat Jha',
        role: 'PR Head • ' + CHAPTER_NAME,
        img: 'assets/img/js_img_1.webp',
        phone: '8527252500',
        email: 'shashwatji26@gmail.com',
        detail: 'Reach out for collaborations, sponsorship inquiries, media relations, and chapter outreach.'
      },
      {
        name: 'Yash Walia',
        role: 'Chairperson • ' + CHAPTER_NAME,
        img: 'assets/img/js_img_2.webp',
        phone: '',
        email: 'acmditu@gmail.com',
        detail: 'Connect for official chapter partnerships, student initiatives, and leadership inquiries.'
      }
    ],
    socials: [
      { label: 'Instagram (@acmditu)', url: 'https://www.instagram.com/acmditu/' },
      { label: 'LinkedIn (acmditusc)', url: 'https://www.linkedin.com/company/acmditusc/' },
      { label: 'Facebook (/acmditu)', url: 'https://www.facebook.com/acmditu/' },
      { label: 'Discord Server', url: 'https://discord.gg/NDyqJRvS' }
    ]
  };

  // =========================================================
  // 1. LOADER & NAVBAR
  // =========================================================
  const loader = document.getElementById('loader');
  function hideLoader() {
    if (!loader || loader.dataset.done) return;
    loader.dataset.done = '1';
    loader.classList.add('hidden');
    setTimeout(() => { loader.style.display = 'none'; }, 700);
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(hideLoader, 550));
  } else {
    setTimeout(hideLoader, 550);
  }
  window.addEventListener('load', () => setTimeout(hideLoader, 350));
  setTimeout(hideLoader, 1500);

  const navbar = document.getElementById('navbar');
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  const scrollProgress = document.getElementById('scrollProgress');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });
    navLinks.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => navLinks.classList.remove('open'));
    });
  }

  window.addEventListener('scroll', () => {
    const sy = window.scrollY;
    if (navbar) navbar.classList.toggle('scrolled', sy > 36);
    if (scrollProgress) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 0 ? (sy / max) * 100 : 0;
      scrollProgress.style.width = `${Math.min(100, Math.max(0, pct))}%`;
    }
  }, { passive: true });

  
  // Active Nav Link Scrollspy
  if ('IntersectionObserver' in window && navLinks) {
    const navAnchors = Array.from(navLinks.querySelectorAll('a[href^="#"]'));
    const secObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navAnchors.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${id}`));
        }
      });
    }, { rootMargin: '-40% 0px -50% 0px' });
    document.querySelectorAll('main section[id]').forEach(sec => secObserver.observe(sec));
  }

  // =========================================================
  // 2. HERO VIDEO PERFORMANCE GUARD (LAG-FREE + SILENT)
  // =========================================================
  const heroVideo = document.getElementById('heroVideo');
  const heroSection = document.getElementById('home');
  if (heroVideo && heroSection && 'IntersectionObserver' in window) {
    heroVideo.muted = true;
    const vidObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          heroVideo.play().catch(() => {});
        } else {
          heroVideo.pause();
        }
      });
    }, { threshold: 0.05 });
    vidObserver.observe(heroSection);
  }

  // =========================================================
  // 3. UNIVERSAL 3D POP-UP MODAL SYSTEM
  // =========================================================
  const modal = document.getElementById('universalModal');
  const modalKicker = document.getElementById('modalKicker');
  const modalTitle = document.getElementById('modalTitle');
  const modalBody = document.getElementById('modalBody');
  const modalImg = document.getElementById('modalImg');
  const modalMeta = document.getElementById('modalMeta');
  const modalActions = document.getElementById('modalActions');
  const modalClose = document.getElementById('modalClose');

  function openModal({ kicker = CHAPTER_NAME, title = '', body = '', img = '', tags = [], actions = [] }) {
    if (!modal) return;
    modalKicker.textContent = kicker;
    modalTitle.textContent = title;
    modalBody.textContent = body;

    if (img) {
      modalImg.src = img;
      modalImg.alt = title;
      modalImg.style.display = 'block';
    } else {
      modalImg.style.display = 'none';
      modalImg.removeAttribute('src');
    }

    modalMeta.innerHTML = '';
    tags.forEach(t => {
      const span = document.createElement('span');
      span.className = 'domain-tag';
      span.textContent = t;
      modalMeta.appendChild(span);
    });

    modalActions.innerHTML = '';
    actions.forEach(act => {
      const a = document.createElement('a');
      a.className = 'btn btn-primary';
      a.textContent = act.label;
      a.href = act.url;
      if (act.url.startsWith('http')) {
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
      }
      modalActions.appendChild(a);
    });

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  // =========================================================
  // 4. RENDER DYNAMIC SECTIONS + 3D CLICK POP-UPS
  // =========================================================
  function attach3DTilt(el) {
    if (!el) return;
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        el.click();
      }
    });
    el.addEventListener('mousemove', (e) => {
      if (document.body.classList.contains('lite-mode') || window.innerWidth <= 780) return;
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = `perspective(900px) rotateX(${(-y * 8).toFixed(2)}deg) rotateY(${(x * 10).toFixed(2)}deg) translateZ(8px)`;
    });
    el.addEventListener('mouseleave', () => {
      el.style.transform = '';
    });
  }
  // Hero Badges
  document.querySelectorAll('[data-hero-popup]').forEach(btn => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-hero-popup');
      if (key === 'chapter') {
        openModal({
          kicker: CHAPTER_NAME,
          title: CHAPTER_NAME,
          body: DATA.about.story.body,
          tags: DATA.about.story.tags
        });
      } else if (key === 'interview') {
        openModal({
          kicker: 'UPCOMING • JANUARY 2027',
          title: 'Co-Head Interviews',
          body: DATA.events[0].detail,
          tags: ['January 2027', 'Leadership', CHAPTER_NAME]
        });
      } else if (key === 'quiz') {
        openModal({
          kicker: 'INTERACTIVE LEARNING',
          title: '1,000-Question Tech Quiz',
          body: 'Test your CS, Web, AI, Data, and Cybersecurity fundamentals with 1,000 easy-level educational questions and instant explanations.',
          tags: ['1,000 Questions', 'Easy Level', 'Instant Explanations'],
          actions: [{ label: 'Jump to Quiz ↓', url: '#quiz' }]
        });
        const jumpBtn = modalActions.querySelector('a');
        if (jumpBtn) jumpBtn.addEventListener('click', closeModal);
      }
    });
  });

  // About Story Card
  const aboutStoryCard = document.getElementById('aboutStoryCard');
  if (aboutStoryCard) {
    attach3DTilt(aboutStoryCard);
    aboutStoryCard.addEventListener('click', (e) => {
      if (e.target.closest('.logo-chip')) return;
      openModal({
        kicker: CHAPTER_NAME,
        title: DATA.about.story.title,
        body: DATA.about.story.body,
        tags: DATA.about.story.tags
      });
    });
  }

  // About Logos
  const aboutLogos = document.getElementById('aboutLogos');
  if (aboutLogos) {
    aboutLogos.innerHTML = DATA.about.logos.map((l, idx) => `
      <button type="button" class="logo-chip" data-logo-idx="${idx}">
        <img src="${l.img}" alt="${l.name}" loading="lazy">
        <span>${l.name}</span>
      </button>
    `).join('');
    aboutLogos.querySelectorAll('.logo-chip').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const item = DATA.about.logos[Number(btn.dataset.logoIdx)];
        openModal({ kicker: CHAPTER_NAME, title: item.name, body: item.desc, img: item.img });
      });
    });
  }

  // About Stats
  const statsGrid = document.getElementById('statsGrid');
  if (statsGrid) {
    statsGrid.innerHTML = DATA.about.stats.map((s, i) => `
      <div class="card-3d stat-card" data-stat-idx="${i}" tabindex="0">
        <div class="stat-value">${s.value}</div>
        <div class="stat-label">${s.label}</div>
      </div>
    `).join('');
    statsGrid.querySelectorAll('.stat-card').forEach(card => {
      attach3DTilt(card);
      card.addEventListener('click', () => {
        const s = DATA.about.stats[Number(card.dataset.statIdx)];
        openModal({ kicker: CHAPTER_NAME + ' • METRIC', title: `${s.value} — ${s.label}`, body: s.detail });
      });
    });
  }

  // About Pillars
  const pillarsGrid = document.getElementById('pillarsGrid');
  if (pillarsGrid) {
    pillarsGrid.innerHTML = DATA.about.pillars.map((p, i) => `
      <div class="card-3d" data-pillar-idx="${i}" tabindex="0">
        <div class="pillar-icon">${p.icon}</div>
        <h3>${p.title}</h3>
        <p style="color: var(--text-muted); margin-top: 0.45rem;">${p.desc}</p>
      </div>
    `).join('');
    pillarsGrid.querySelectorAll('.card-3d').forEach(card => {
      attach3DTilt(card);
      card.addEventListener('click', () => {
        const p = DATA.about.pillars[Number(card.dataset.pillarIdx)];
        openModal({ kicker: CHAPTER_NAME + ' • PILLAR', title: `${p.icon} ${p.title}`, body: p.detail });
      });
    });
  }

  // Domains
  const domainsGrid = document.getElementById('domainsGrid');
  if (domainsGrid) {
    domainsGrid.innerHTML = DATA.domains.map((d, i) => `
      <div class="card-3d" data-domain-idx="${i}" tabindex="0">
        <div class="pillar-icon">${d.icon}</div>
        <h3>${d.title}</h3>
        <p style="color: var(--text-muted); margin: 0.5rem 0 0.85rem;">${d.summary}</p>
        <div>${d.tags.map(t => `<span class="domain-tag">${t}</span>`).join('')}</div>
      </div>
    `).join('');
    domainsGrid.querySelectorAll('.card-3d').forEach(card => {
      attach3DTilt(card);
      card.addEventListener('click', () => {
        const d = DATA.domains[Number(card.dataset.domainIdx)];
        openModal({
          kicker: CHAPTER_NAME + ' • DOMAIN',
          title: `${d.icon} ${d.title}`,
          body: d.detail,
          tags: d.tags
        });
      });
    });
  }

  // Heroic Team
  const heroicTeamGrid = document.getElementById('heroicTeamGrid');
  if (heroicTeamGrid) {
    heroicTeamGrid.innerHTML = DATA.team.heroic.map((h, i) => `
      <div class="card-3d heroic-card" data-heroic-idx="${i}" tabindex="0">
        <img src="${h.img}" alt="${h.name}" loading="lazy">
        <div>
          <span class="role-pill">${h.role}</span>
          <h3>${h.name}</h3>
          <p style="color: var(--text-muted); font-size: 0.9rem; margin-top: 0.3rem;">${h.org}</p>
        </div>
      </div>
    `).join('');
    heroicTeamGrid.querySelectorAll('.heroic-card').forEach(card => {
      attach3DTilt(card);
      card.addEventListener('click', () => {
        const h = DATA.team.heroic[Number(card.dataset.heroicIdx)];
        openModal({
          kicker: h.role,
          title: h.name,
          body: h.bio,
          img: h.img,
          tags: [h.org],
          actions: [{ label: h.linkLabel, url: h.linkUrl }]
        });
      });
    });
  }

  // Team Tabs
  const teamGrid = document.getElementById('teamGrid');
  const teamTabs = document.querySelectorAll('.tab-btn[data-team-tab]');
  function renderTeamGroup(groupKey) {
    if (!teamGrid) return;
    const list = DATA.team[groupKey] || [];
    teamGrid.innerHTML = list.map((m, i) => `
      <div class="card-3d member-card" data-group="${groupKey}" data-idx="${i}" tabindex="0">
        <img src="${m.img}" alt="${m.name}" loading="lazy">
        <h4>${m.name}</h4>
        <p>${m.role}</p>
      </div>
    `).join('');
    teamGrid.querySelectorAll('.member-card').forEach(card => {
      attach3DTilt(card);
      card.addEventListener('click', () => {
        const m = DATA.team[card.dataset.group][Number(card.dataset.idx)];
        openModal({
          kicker: CHAPTER_NAME + ' • TEAM',
          title: m.name,
          body: `${m.name} serves as ${m.role} at ${CHAPTER_NAME}, mentoring students and driving chapter initiatives.`,
          img: m.img,
          tags: [m.role, CHAPTER_NAME]
        });
      });
    });
  }
  teamTabs.forEach(btn => {
    btn.addEventListener('click', () => {
      teamTabs.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderTeamGroup(btn.dataset.teamTab);
    });
  });
  renderTeamGroup('board');

  // Events
  const eventsGrid = document.getElementById('eventsGrid');
  if (eventsGrid) {
    eventsGrid.innerHTML = DATA.events.map((ev, i) => `
      <div class="card-3d" data-event-idx="${i}" tabindex="0">
        <span class="status-badge ${ev.statusClass}">${ev.status}</span>
        <h3>${ev.title}</h3>
        <p style="font-family: var(--font-mono); font-size: 0.8rem; color: var(--cyan); margin: 0.35rem 0 0.6rem;">${ev.date}</p>
        <p style="color: var(--text-muted);">${ev.summary}</p>
      </div>
    `).join('');
    eventsGrid.querySelectorAll('.card-3d').forEach(card => {
      attach3DTilt(card);
      card.addEventListener('click', () => {
        const ev = DATA.events[Number(card.dataset.eventIdx)];
        openModal({
          kicker: `${ev.status} • ${ev.date}`,
          title: ev.title,
          body: ev.detail,
          tags: [CHAPTER_NAME, ev.status]
        });
      });
    });
  }

  // Posters
  const postersGrid = document.getElementById('postersGrid');
  if (postersGrid) {
    postersGrid.innerHTML = DATA.posters.map((p, i) => `
      <div class="card-3d poster-card" data-poster-idx="${i}" tabindex="0">
        <img src="${p.img}" alt="${p.title}" loading="lazy">
        <h4>${p.title}</h4>
        <span>Design: ${p.credit}</span>
      </div>
    `).join('');
    postersGrid.querySelectorAll('.poster-card').forEach(card => {
      attach3DTilt(card);
      card.addEventListener('click', () => {
        const p = DATA.posters[Number(card.dataset.posterIdx)];
        openModal({
          kicker: CHAPTER_NAME + ' • EVENT POSTER',
          title: p.title,
          body: `Official chapter event poster designed by ${p.credit} for ${CHAPTER_NAME}.`,
          img: p.img,
          tags: ['Poster Showcase', `By ${p.credit}`]
        });
      });
    });
  }

  // Contact Cards
  const contactGrid = document.getElementById('contactGrid');
  if (contactGrid) {
    const cardsHtml = DATA.contacts.map((c, i) => `
      <div class="card-3d contact-card" data-contact-idx="${i}" tabindex="0">
        <img class="contact-avatar" src="${c.img}" alt="${c.name}" loading="lazy">
        <h3>${c.name}</h3>
        <p style="color: var(--cyan); font-size: 0.88rem;">${c.role}</p>
        <p style="color: var(--text-muted); font-size: 0.9rem;">${c.email}${c.phone ? ' • ' + c.phone : ''}</p>
      </div>
    `).join('');

    const officialCard = `
      <div class="card-3d contact-card" data-official-contact="1" tabindex="0">
        <div class="pillar-icon">📬</div>
        <h3>${CHAPTER_NAME}</h3>
        <p style="color: var(--cyan); font-size: 0.88rem;">Official Chapter Desk</p>
        <p style="color: var(--text-muted); font-size: 0.9rem;">acmditu@gmail.com • Instagram, LinkedIn, Facebook & Discord</p>
      </div>
    `;
    contactGrid.innerHTML = cardsHtml + officialCard;

    contactGrid.querySelectorAll('[data-contact-idx]').forEach(card => {
      attach3DTilt(card);
      card.addEventListener('click', () => {
        const c = DATA.contacts[Number(card.dataset.contactIdx)];
        const actions = [{ label: `Email ${c.name}`, url: `mailto:${c.email}` }];
        if (c.phone) actions.push({ label: `Call ${c.phone}`, url: `tel:${c.phone}` });
        openModal({
          kicker: c.role,
          title: c.name,
          body: c.detail,
          img: c.img,
          tags: [c.email, ...(c.phone ? [c.phone] : [])],
          actions
        });
      });
    });

    const offCard = contactGrid.querySelector('[data-official-contact]');
    if (offCard) {
      attach3DTilt(offCard);
      offCard.addEventListener('click', () => {
        openModal({
          kicker: CHAPTER_NAME,
          title: 'Connect With Us',
          body: 'Follow our updates, join our Discord community, or email us directly for student collaborations and events.',
          tags: ['acmditu@gmail.com', '@acmditu'],
          actions: [
            { label: 'Email acmditu@gmail.com', url: 'mailto:acmditu@gmail.com' },
            ...DATA.socials.map(s => ({ label: s.label, url: s.url }))
          ]
        });
      });
    }
  }

  // =========================================================
  // 5. 1,000-QUESTION EASY TECH QUIZ ENGINE (COMPACT BANK)
  // =========================================================
  function buildQuizBank() {
    const bank = [];

    const webConcepts = [
      ['HTML', 'HyperText Markup Language', 'The standard markup language for structuring web pages.', 'High Transfer Machine Logic', 'Hyperlink Text Management Layer', 'Home Tool Markup Language'],
      ['CSS', 'Cascading Style Sheets', 'Styles layout, colors, and typography on the web.', 'Computer Style Syntax', 'Creative System Scripts', 'Central Sheet Service'],
      ['DOM', 'Document Object Model', 'Tree representation of an HTML document manipulated by JavaScript.', 'Data Output Module', 'Dynamic Object Memory', 'Display Order Map'],
      ['HTTP', 'HyperText Transfer Protocol', 'Protocol used to transfer web pages and API data.', 'High Text Transmission Path', 'Hyperlink Terminal Process', 'Host Transfer Type Protocol'],
      ['HTTPS', 'HyperText Transfer Protocol Secure', 'Encrypts web traffic using TLS/SSL.', 'HyperText Terminal Public System', 'High Throughput Page Service', 'Host Transport Protection Standard'],
      ['URL', 'Uniform Resource Locator', 'The web address of a resource on the internet.', 'Universal Routing Link', 'Unified Reference List', 'User Retrieval Line'],
      ['JSON', 'JavaScript Object Notation', 'Lightweight key-value data interchange format.', 'Java Source Output Network', 'Joint Script Object Name', 'JavaScript Ordered Nodes'],
      ['API', 'Application Programming Interface', 'Defines how software components communicate.', 'Automated Program Installer', 'Applied Protocol Index', 'Active Process Integration'],
      ['REST', 'Representational State Transfer', 'Architectural style for stateless web APIs.', 'Remote Execution Service Tool', 'Rapid Endpoint Sync Tech', 'Reliable State Transmission'],
      ['SPA', 'Single Page Application', 'Web app that dynamically updates one page without full reloads.', 'Static Page Archive', 'Server Process Adapter', 'Simple Protocol App']
    ];
    webConcepts.forEach(([abbr, full, exp, w1, w2, w3]) => {
      bank.push({ cat: 'Web Dev', q: `In web development, what does ${abbr} stand for?`, opts: [full, w1, w2, w3], a: 0, exp });
    });

    const htmlTags = [
      ['<a>', 'Creates a hyperlink', 'Defines an anchor link to another page or section.', 'Creates a table row', 'Embeds an audio clip', 'Adds a line break'],
      ['<img>', 'Displays an image', 'Embeds an image using its src attribute.', 'Creates an input box', 'Renders a bold heading', 'Imports a stylesheet'],
      ['<ul>', 'Creates an unordered bulleted list', 'Groups list items with bullet points.', 'Underlines text', 'Creates a numbered list', 'Uploads a file'],
      ['<h1>', 'Defines the main top-level heading', 'Represents the highest-priority page heading.', 'Creates a horizontal rule', 'Highlights text in yellow', 'Starts a hidden comment'],
      ['<video>', 'Embeds video playback', 'Plays video streams directly in HTML5.', 'Validates form inputs', 'Creates a vector icon', 'Views source code'],
      ['<canvas>', 'Provides a drawable 2D/WebGL surface', 'Used for dynamic 2D graphics and WebGL 3D scenes.', 'Centers a paragraph', 'Connects to a database', 'Caches cookies'],
      ['<form>', 'Collects user input for submission', 'Wraps inputs, buttons, and form controls.', 'Formats a date', 'Freezes page scrolling', 'Creates a footer'],
      ['<nav>', 'Defines navigation links', 'Semantic container for primary site navigation.', 'Creates a new browser tab', 'Normalizes CSS', 'Numbers table rows']
    ];
    htmlTags.forEach(([tag, ans, exp, w1, w2, w3]) => {
      bank.push({ cat: 'Web Dev', q: `What is the primary purpose of the HTML ${tag} element?`, opts: [ans, w1, w2, w3], a: 0, exp });
    });

    const httpCodes = [
      ['200', 'OK (Success)', 'The request succeeded normally.'],
      ['201', 'Created', 'A new resource was successfully created.'],
      ['301', 'Moved Permanently', 'Resource permanently redirected to a new URL.'],
      ['400', 'Bad Request', 'Server could not understand malformed request syntax.'],
      ['401', 'Unauthorized', 'Authentication is required or invalid.'],
      ['403', 'Forbidden', 'Server understands request but refuses access.'],
      ['404', 'Not Found', 'The requested resource could not be found.'],
      ['500', 'Internal Server Error', 'A generic unexpected error occurred on the server.']
    ];
    httpCodes.forEach(([code, meaning, exp], idx) => {
      const wrongs = httpCodes.filter((_, i) => i !== idx).slice(0, 3).map(x => x[1]);
      bank.push({ cat: 'Web Dev', q: `What does HTTP status code ${code} indicate?`, opts: [meaning, ...wrongs], a: 0, exp });
    });

    const csBasics = [
      ['CPU', 'Central Processing Unit', 'Executes program instructions and arithmetic/logic operations.'],
      ['RAM', 'Random Access Memory', 'Fast volatile memory used for active programs and data.'],
      ['ROM', 'Read-Only Memory', 'Non-volatile memory storing permanent startup firmware.'],
      ['SSD', 'Solid State Drive', 'Flash-based fast persistent storage with no moving parts.'],
      ['GPU', 'Graphics Processing Unit', 'Parallel processor built for 3D rendering and AI math.'],
      ['OS', 'Operating System', 'Manages hardware resources and provides services to apps.'],
      ['SQL', 'Structured Query Language', 'Standard language for querying relational databases.'],
      ['CLI', 'Command Line Interface', 'Text-based interface for running system commands.'],
      ['GUI', 'Graphical User Interface', 'Visual interface with windows, buttons, and icons.'],
      ['IDE', 'Integrated Development Environment', 'Code editor bundled with debugger and build tools.']
    ];
    csBasics.forEach(([abbr, full, exp], idx) => {
      const wrongs = csBasics.filter((_, i) => i !== idx).slice(0, 3).map(x => x[1]);
      bank.push({ cat: 'CS Fundamentals', q: `What does the computing acronym ${abbr} stand for?`, opts: [full, ...wrongs], a: 0, exp });
    });

    const dsStructures = [
      ['Stack', 'LIFO (Last In, First Out)', 'The most recently pushed item is popped first.'],
      ['Queue', 'FIFO (First In, First Out)', 'The earliest enqueued item is dequeued first.'],
      ['Array', 'Contiguous indexed elements', 'Provides O(1) random access by integer index.'],
      ['Hash Table', 'Key-value pairs via hash function', 'Offers average O(1) lookup by key.'],
      ['Binary Tree', 'Hierarchical nodes with up to 2 children', 'Each node links to at most a left and right child.'],
      ['Graph', 'Vertices connected by edges', 'Models networks, maps, and social connections.']
    ];
    dsStructures.forEach(([name, desc, exp], idx) => {
      const wrongs = dsStructures.filter((_, i) => i !== idx).slice(0, 3).map(x => x[1]);
      bank.push({ cat: 'CS Fundamentals', q: `Which best describes a ${name} data structure?`, opts: [desc, ...wrongs], a: 0, exp });
    });

    const aiTopics = [
      ['Supervised Learning', 'Training a model on labeled input-output pairs', 'Uses known target labels to learn predictions.'],
      ['Unsupervised Learning', 'Finding patterns in unlabeled data', 'Discovers clusters or structure without target labels.'],
      ['Overfitting', 'Memorizing training data and failing on new data', 'Occurs when a model fits noise instead of general patterns.'],
      ['Tokenization', 'Splitting text into smaller units for an LLM', 'Converts raw text into word/subword tokens.'],
      ['Epoch', 'One full pass through the training dataset', 'Every training sample is seen once per epoch.'],
      ['Confusion Matrix', 'Table comparing predicted vs actual classes', 'Shows true positives, false positives, and errors.']
    ];
    aiTopics.forEach(([term, desc, exp], idx) => {
      const wrongs = aiTopics.filter((_, i) => i !== idx).slice(0, 3).map(x => x[1]);
      bank.push({ cat: 'AI & Data', q: `In AI and Machine Learning, what is ${term}?`, opts: [desc, ...wrongs], a: 0, exp });
    });

    const secTopics = [
      ['Phishing', 'Tricking users into revealing credentials via fake messages', 'Social engineering attack using deceptive emails or links.'],
      ['Firewall', 'Filters incoming and outgoing network traffic', 'Enforces security rules between trusted and untrusted networks.'],
      ['2FA', 'Requiring two distinct verification factors to log in', 'Combines something you know with something you have or are.'],
      ['Encryption', 'Scrambling readable plaintext into unreadable ciphertext', 'Protects data confidentiality unless decrypted with a key.'],
      ['Hashing', 'One-way transformation into a fixed-length digest', 'Used to verify integrity and store passwords safely.'],
      ['VPN', 'Creates an encrypted tunnel over a public network', 'Protects traffic privacy across untrusted Wi-Fi.']
    ];
    secTopics.forEach(([term, desc, exp], idx) => {
      const wrongs = secTopics.filter((_, i) => i !== idx).slice(0, 3).map(x => x[1]);
      bank.push({ cat: 'Cybersecurity', q: `What is the role of ${term} in cybersecurity?`, opts: [desc, ...wrongs], a: 0, exp });
    });

    const pythonOps = [
      ['len([10, 20, 30])', '3', 'len() returns the number of items in a list.'],
      ['type("ACM")', "<class 'str'>", 'Quoted text in Python has the str (string) type.'],
      ['2 ** 4', '16', '** is Python’s exponentiation operator (2^4 = 16).'],
      ['10 // 3', '3', '// performs integer floor division.'],
      ['10 % 3', '1', '% returns the remainder of division.'],
      ['bool(0)', 'False', 'Zero evaluates to False in Python boolean conversion.']
    ];
    pythonOps.forEach(([expr, ans, exp], idx) => {
      const wrongs = pythonOps.filter((_, i) => i !== idx).slice(0, 3).map(x => x[1]);
      bank.push({ cat: 'Python & Code', q: `In Python, what does ${expr} evaluate to?`, opts: [ans, ...wrongs], a: 0, exp });
    });

    // Parametric generators to reach exactly 1,000 educational easy questions
    let seed = 0;
    while (bank.length < 1000) {
      const mode = seed % 5;
      if (mode === 0) {
        const dec = (seed % 60) + 4;
        const bin = dec.toString(2);
        bank.push({
          cat: 'CS Fundamentals',
          q: `What is the binary representation of decimal ${dec}?`,
          opts: [bin, (dec + 1).toString(2), (dec - 1).toString(2), (dec + 2).toString(2)],
          a: 0,
          exp: `${dec} in base-2 binary is ${bin}.`
        });
      } else if (mode === 1) {
        const a = (seed % 15) + 2;
        const b = ((seed * 3) % 11) + 2;
        const sum = a + b;
        bank.push({
          cat: 'Python & Code',
          q: `What is the output of Python: print(${a} + ${b})?`,
          opts: [String(sum), String(sum + 1), String(sum - 1), `${a}${b}`],
          a: 0,
          exp: `In Python, ${a} + ${b} adds two integers to produce ${sum}.`
        });
      } else if (mode === 2) {
        const n = (seed % 12) + 2;
        const sq = n * n;
        bank.push({
          cat: 'CS Fundamentals',
          q: `How many distinct values can ${n} bits represent?`,
          opts: [String(Math.pow(2, n)), String(n * 2), String(sq), String(Math.pow(2, n) - 1)],
          a: 0,
          exp: `Each bit has 2 states, so ${n} bits represent 2^${n} = ${Math.pow(2, n)} distinct values.`
        });
      } else if (mode === 3) {
        const ports = [
          ['HTTP', '80', '443', '22', '21'],
          ['HTTPS', '443', '80', '25', '53'],
          ['SSH', '22', '80', '3306', '443'],
          ['DNS', '53', '21', '8080', '22'],
          ['FTP', '21', '443', '53', '3000']
        ];
        const p = ports[seed % ports.length];
        bank.push({
          cat: 'Cybersecurity',
          q: `Which default network port is used by ${p[0]}?`,
          opts: [p[1], p[2], p[3], p[4]],
          a: 0,
          exp: `${p[0]} uses port ${p[1]} by default.`
        });
      } else {
        const rows = ((seed % 8) + 2) * 10;
        const split = Math.round(rows * 0.8);
        bank.push({
          cat: 'AI & Data',
          q: `If a dataset has ${rows} samples and uses an 80/20 train-test split, how many samples are in the training set?`,
          opts: [String(split), String(rows - split), String(rows), String(Math.round(rows * 0.5))],
          a: 0,
          exp: `80% of ${rows} samples equals ${split} training samples.`
        });
      }
      seed++;
    }
    return bank.slice(0, 1000);
  }

  const QUIZ_BANK = buildQuizBank();
  const quizBankBadge = document.getElementById('quizBankBadge');
  if (quizBankBadge) quizBankBadge.textContent = `Bank: ${QUIZ_BANK.length.toLocaleString()} Questions`;

  const quizCategory = document.getElementById('quizCategory');
  const quizQuestionEl = document.getElementById('quizQuestion');
  const quizOptionsEl = document.getElementById('quizOptions');
  const quizFeedbackEl = document.getElementById('quizFeedback');
  const quizNextBtn = document.getElementById('quizNextBtn');
  const quizResetBtn = document.getElementById('quizResetBtn');
  const quizScoreEl = document.getElementById('quizScore');
  const quizStreakEl = document.getElementById('quizStreak');
  const quizProgressEl = document.getElementById('quizProgress');

  let currentRound = [];
  let roundIdx = 0;
  let score = 0;
  let streak = 0;
  let answered = false;

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function startQuizRound() {
    const cat = quizCategory ? quizCategory.value : 'All';
    const pool = cat === 'All' ? QUIZ_BANK : QUIZ_BANK.filter(q => q.cat === cat);
    currentRound = shuffle(pool).slice(0, 10);
    roundIdx = 0;
    score = 0;
    streak = 0;
    renderQuizQuestion();
  }

  function renderQuizQuestion() {
    if (!quizQuestionEl || !quizOptionsEl) return;
    answered = false;
    if (quizFeedbackEl) {
      quizFeedbackEl.className = 'quiz-feedback';
      quizFeedbackEl.textContent = '';
    }
    if (quizNextBtn) quizNextBtn.style.display = 'none';
    if (quizScoreEl) quizScoreEl.textContent = `Score: ${score}`;
    if (quizStreakEl) quizStreakEl.textContent = `Streak: ${streak}`;

    if (roundIdx >= currentRound.length) {
      if (quizProgressEl) quizProgressEl.textContent = 'Round Complete!';
      quizQuestionEl.textContent = `Round Complete! You scored ${score} / ${currentRound.length} with ${CHAPTER_NAME}.`;
      quizOptionsEl.innerHTML = '';
      if (quizFeedbackEl) {
        quizFeedbackEl.textContent = 'Click "New 10-Question Round" to draw fresh questions from the 1,000-question bank!';
        quizFeedbackEl.classList.add('show');
      }
      return;
    }

    const item = currentRound[roundIdx];
    if (quizProgressEl) quizProgressEl.textContent = `Q ${roundIdx + 1} / ${currentRound.length} • ${item.cat}`;
    quizQuestionEl.textContent = item.q;

    const indexedOpts = item.opts.map((text, idx) => ({ text, isCorrect: idx === item.a }));
    const mixed = shuffle(indexedOpts);

    quizOptionsEl.innerHTML = '';
    mixed.forEach((opt) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'quiz-opt';
      btn.textContent = opt.text;
      btn.addEventListener('click', () => {
        if (answered) return;
        answered = true;
        const allBtns = quizOptionsEl.querySelectorAll('.quiz-opt');
        allBtns.forEach(b => { b.disabled = true; });
        if (opt.isCorrect) {
          btn.classList.add('correct');
          score++;
          streak++;
          if (quizFeedbackEl) quizFeedbackEl.textContent = `✅ Correct! ${item.exp}`;
        } else {
          btn.classList.add('wrong');
          streak = 0;
          allBtns.forEach((b, bi) => {
            if (mixed[bi].isCorrect) b.classList.add('correct');
          });
          if (quizFeedbackEl) quizFeedbackEl.textContent = `❌ Not quite. ${item.exp}`;
        }
        if (quizFeedbackEl) quizFeedbackEl.classList.add('show');
        if (quizScoreEl) quizScoreEl.textContent = `Score: ${score}`;
        if (quizStreakEl) quizStreakEl.textContent = `Streak: ${streak}`;
        if (quizNextBtn) quizNextBtn.style.display = 'inline-flex';
      });
      quizOptionsEl.appendChild(btn);
    });
  }

  if (quizNextBtn) {
    quizNextBtn.addEventListener('click', () => {
      roundIdx++;
      renderQuizQuestion();
    });
  }
  if (quizResetBtn) quizResetBtn.addEventListener('click', startQuizRound);
  if (quizCategory) quizCategory.addEventListener('change', startQuizRound);
  startQuizRound();

  // =========================================================
  // 6. THREE.JS 3D WEBGL BACKGROUND + WHOLE-DISPLAY SCROLLYTELLING
  // =========================================================
  const isLite = false;
  function initWebGL() {
    const canvas = document.getElementById('webgl-bg');
    if (!canvas || typeof THREE === 'undefined' || isLite) return;

    try {
      const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
      const isMobileView = window.innerWidth <= 780;
      renderer.setPixelRatio(isMobileView ? 1 : Math.min(window.devicePixelRatio || 1, 1.4));
      renderer.setSize(window.innerWidth, window.innerHeight);

      const scene = new THREE.Scene();
      scene.fog = new THREE.FogExp2(0x040711, 0.024);

      const camera = new THREE.PerspectiveCamera(58, window.innerWidth / window.innerHeight, 0.1, 120);
      camera.position.set(0, 1.2, 16);

      const mainGroup = new THREE.Group();
      scene.add(mainGroup);

      // 1. 3D Orbital Core (Right-side hero focal sculpture)
      const coreGroup = new THREE.Group();
      coreGroup.position.set(5.2, 0.6, -2.5);
      mainGroup.add(coreGroup);

      const outerGeo = new THREE.Mesh(
        new THREE.IcosahedronGeometry(3.2, 2),
        new THREE.MeshBasicMaterial({ color: 0x38bdf8, wireframe: true, transparent: true, opacity: 0.22 })
      );
      coreGroup.add(outerGeo);

      const innerCore = new THREE.Mesh(
        new THREE.OctahedronGeometry(1.55, 0),
        new THREE.MeshBasicMaterial({ color: 0x818cf8, wireframe: true, transparent: true, opacity: 0.42 })
      );
      coreGroup.add(innerCore);

      const ring1 = new THREE.Mesh(
        new THREE.TorusGeometry(4.3, 0.04, 12, 96),
        new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.35 })
      );
      ring1.rotation.x = Math.PI * 0.36;
      coreGroup.add(ring1);

      const ring2 = new THREE.Mesh(
        new THREE.TorusGeometry(4.9, 0.03, 12, 96),
        new THREE.MeshBasicMaterial({ color: 0x34d399, transparent: true, opacity: 0.25 })
      );
      ring2.rotation.y = Math.PI * 0.42;
      coreGroup.add(ring2);

      // 2. Left-side Twisted Cyber Ribbon
      const ribbon = new THREE.Mesh(
        new THREE.TorusKnotGeometry(2.1, 0.38, 96, 14),
        new THREE.MeshBasicMaterial({ color: 0x6366f1, wireframe: true, transparent: true, opacity: 0.17 })
      );
      ribbon.position.set(-5.8, -0.8, -4);
      mainGroup.add(ribbon);

      // 3. Floating 3D Satellites
      const satellites = [];
      const satGeo = new THREE.OctahedronGeometry(0.32, 0);
      const satColors = [0x38bdf8, 0x818cf8, 0x34d399];
      const satCount = isMobileView ? 4 : 8;
      for (let i = 0; i < satCount; i++) {
        const sat = new THREE.Mesh(
          satGeo,
          new THREE.MeshBasicMaterial({ color: satColors[i % satColors.length], wireframe: true, transparent: true, opacity: 0.45 })
        );
        sat.position.set(
          (Math.random() - 0.5) * 24,
          (Math.random() - 0.5) * 14,
          (Math.random() - 0.5) * 12 - 3
        );
        sat.userData = { speed: 0.004 + Math.random() * 0.008, phase: Math.random() * Math.PI * 2 };
        scene.add(sat);
        satellites.push(sat);
      }

      // 4. Perspective Cyber Floor Grid
      const grid = new THREE.GridHelper(60, 40, 0x38bdf8, 0x1e293b);
      grid.position.set(0, -6.5, -6);
      grid.material.transparent = true;
      grid.visible = !isMobileView;
      grid.material.opacity = 0.18;
      scene.add(grid);

      // 5. Tri-Color Glowing Particle Field
      const count = isMobileView ? 140 : 260;
      const pos = new Float32Array(count * 3);
      const cols = new Float32Array(count * 3);
      const palette = [
        new THREE.Color(0x38bdf8),
        new THREE.Color(0x818cf8),
        new THREE.Color(0x34d399)
      ];
      for (let i = 0; i < count; i++) {
        pos[i * 3] = (Math.random() - 0.5) * 44;
        pos[i * 3 + 1] = (Math.random() - 0.5) * 32;
        pos[i * 3 + 2] = (Math.random() - 0.5) * 30 - 4;
        const c = palette[i % palette.length];
        cols[i * 3] = c.r;
        cols[i * 3 + 1] = c.g;
        cols[i * 3 + 2] = c.b;
      }
      const pGeo = new THREE.BufferGeometry();
      pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      pGeo.setAttribute('color', new THREE.BufferAttribute(cols, 3));
      const pMat = new THREE.PointsMaterial({ size: 0.1, vertexColors: true, transparent: true, opacity: 0.8 });
      const points = new THREE.Points(pGeo, pMat);
      scene.add(points);

      let mouseX = 0;
      let mouseY = 0;
      window.addEventListener('mousemove', (e) => {
        mouseX = (e.clientX / window.innerWidth - 0.5) * 1.5;
        mouseY = (e.clientY / window.innerHeight - 0.5) * 1.5;
      }, { passive: true });

      window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
      });

      let hidden = false;
      document.addEventListener('visibilitychange', () => { hidden = document.hidden; });

      let t = 0;
      function animate() {
        requestAnimationFrame(animate);
        if (hidden || document.body.classList.contains('lite-mode')) return;
        t += 0.016;

        const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const progress = window.scrollY / maxScroll;

        outerGeo.rotation.y += 0.003;
        outerGeo.rotation.x += 0.0018;
        innerCore.rotation.y -= 0.006;
        innerCore.rotation.z += 0.004;
        ring1.rotation.z += 0.004;
        ring2.rotation.x -= 0.0035;
        ribbon.rotation.x -= 0.0025;
        ribbon.rotation.y += 0.0035;

        satellites.forEach(s => {
          s.rotation.x += s.userData.speed;
          s.rotation.y += s.userData.speed * 1.3;
          s.position.y += Math.sin(t + s.userData.phase) * 0.003;
        });

        mainGroup.rotation.y = progress * Math.PI * 2.4 + mouseX * 0.25;
        mainGroup.rotation.x = progress * Math.PI * 0.55 - mouseY * 0.18;
        grid.position.z = -6 + (progress * 8) % 3;
        camera.position.z = 16 - Math.sin(progress * Math.PI) * 4.2;
        camera.position.x = mouseX * 0.9;
        camera.position.y = 1.2 - mouseY * 0.6;
        points.rotation.y = progress * 0.9 + t * 0.02;

        renderer.render(scene, camera);
      }
      animate();
    } catch (_) {
      // Graceful fallback
    }
  }
  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', initWebGL); } else { initWebGL(); }

  // GSAP Smooth 3D Scroll Transitions (disabled on mobile so content is always 100% visible)
  function initScroll3D() {
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined' || isLite) return;
    if (window.innerWidth <= 780) return;
    gsap.registerPlugin(ScrollTrigger);

    const sections = gsap.utils.toArray('.scrolly-section');
    sections.forEach((sec, idx) => {
      if (idx === 0) return;
      const tiltDir = idx % 2 === 0 ? 1 : -1;

      gsap.fromTo(sec,
        {
          opacity: 0.72,
          scale: 0.96,
          rotateX: 5,
          rotateY: 2 * tiltDir,
          z: -40
        },
        {
          opacity: 1,
          scale: 1,
          rotateX: 0,
          rotateY: 0,
          z: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: sec,
            start: 'top 92%',
            end: 'top 30%',
            scrub: 0.6
          }
        }
      );

      const cards = sec.querySelectorAll('.card-3d');
      if (cards.length) {
        gsap.from(cards, {
          y: 22,
          opacity: 0.8,
          rotateX: 4,
          stagger: 0.05,
          duration: 0.55,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sec,
            start: 'top 80%',
            once: true
          }
        });
      }
    });
  }
  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', initScroll3D); } else { initScroll3D(); }
})();
