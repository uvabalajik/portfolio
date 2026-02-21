 // typed text effect
    const typedEl = document.getElementById('typedText');
    const roles = ['Full Stack Developer', 'AI Enthusiast', 'CS Engineer'];
    let idx = 0, charIdx = 0, isDeleting = false;
    function typeEffect() {
      const current = roles[idx];
      if (isDeleting) charIdx--;
      else charIdx++;
      typedEl.textContent = current.substring(0, charIdx);
      if (!isDeleting && charIdx === current.length) { isDeleting = true; setTimeout(typeEffect, 1500); return; }
      if (isDeleting && charIdx === 0) { isDeleting = false; idx = (idx + 1) % roles.length; }
      setTimeout(typeEffect, isDeleting ? 50 : 100);
    }
    typeEffect();

    // theme toggle
    const themeBtn = document.getElementById('themeToggle');
    themeBtn.addEventListener('click', () => {
      document.body.classList.toggle('dark');
      themeBtn.textContent = document.body.classList.contains('dark') ? '☀️' : '🌙';
    });

    // Mobile menu with proper functionality
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');

    function closeMenu() {
      hamburger.classList.remove('active');
      navLinks.classList.remove('active');
      document.body.classList.remove('menu-open');
    }

    function openMenu() {
      hamburger.classList.add('active');
      navLinks.classList.add('active');
      document.body.classList.add('menu-open');
    }

    hamburger.addEventListener('click', (e) => {
      e.stopPropagation();
      if (navLinks.classList.contains('active')) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    // Close menu when clicking a link
    document.querySelectorAll('.nav-links a').forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        if (targetSection) {
          targetSection.scrollIntoView({ behavior: 'smooth' });
        }
        closeMenu();
      });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (event) => {
      if (!hamburger.contains(event.target) && !navLinks.contains(event.target)) {
        closeMenu();
      }
    });

    // Prevent body scroll when menu is open
    navLinks.addEventListener('touchmove', (e) => {
      if (navLinks.classList.contains('active')) {
        e.preventDefault();
      }
    }, { passive: false });

    // Close menu on escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navLinks.classList.contains('active')) {
        closeMenu();
      }
    });

    // Close menu on resize if screen becomes larger
    window.addEventListener('resize', () => {
      if (window.innerWidth > 900 && navLinks.classList.contains('active')) {
        closeMenu();
      }
    });

    // reveal on scroll
    function reveal() {
      document.querySelectorAll('.reveal').forEach(el => {
        const windowHeight = window.innerHeight;
        const revealTop = el.getBoundingClientRect().top;
        if (revealTop < windowHeight - 100) el.classList.add('active');
      });
    }
    window.addEventListener('scroll', reveal);
    reveal();

    // fill skill bars dynamically
    document.querySelectorAll('.skill-fill').forEach(bar => {
      const width = bar.getAttribute('data-width');
      if (width) bar.style.width = width + '%';
    });

    // form submission dummy
    document.getElementById('contactForm').addEventListener('submit', (e) => {
      e.preventDefault();
      document.getElementById('formNote').innerText = 'Thanks! (demo – no email sent)';
    });