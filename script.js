/**
 * ==============================================================================
 * SUNDARAMURUGAN S - PREMIUM DEVELOPER PORTFOLIO
 * Vanilla JavaScript Engine: Interactivity, Validation & Smooth UI Enhancements
 * ==============================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  /* --------------------------------------------------------------------------
     1. Configuration & Data
     -------------------------------------------------------------------------- */
  const CONFIG = {
    developerName: 'SUNDARAMURUGAN S',
    preferredAlias: 'Sarathi J',
    emailPlaceholder: 'sundaramurugan.dev@example.com',
    typingSpeed: 90,
    typingDeleteSpeed: 50,
    typingDelayBetweenWords: 1800,
    typingRoles: [
      'B.Tech IT Student',
      'Aspiring Full Stack Developer',
      'Passionate Problem Solver',
      'Continuous Tech Learner'
    ],
    projectDetails: {
      project1: {
        title: 'College Campus Complaint Management System',
        badge: 'Featured Academic Project',
        technologies: ['HTML5', 'CSS3', 'JavaScript', 'Python', 'Flask', 'SQLite'],
        overview: 'A web-based college complaint management application engineered to streamline communication between students and campus administrators. The system resolves campus grievances through structured reporting, status tracking, and transparent administrative oversight.',
        architecture: [
          {
            title: 'Student Portal',
            desc: 'Secure authentication allowing students to submit category-specific complaints (Hostel, Lab, Library, Infrastructure) with detailed descriptions and optional attachments.'
          },
          {
            title: 'Admin Dashboard',
            desc: 'Centralized administrative console with role-based authorization to triage, assign, update, and resolve reported issues.'
          },
          {
            title: 'Status Workflow Engine',
            desc: 'Transparent real-time status progression from "Pending" to "In Review" and "Resolved", giving students visibility into issue resolution.'
          },
          {
            title: 'Database Persistence',
            desc: 'Structured SQLite relational database storing student credentials, complaint logs, category metadata, and timestamped resolution notes.'
          }
        ],
        githubUrl: 'https://github.com/yourusername/college-complaint-management',
        demoUrl: '#'
      },
      project2: {
        title: 'Personal Developer Portfolio Website',
        badge: 'Personal Project',
        technologies: ['HTML5', 'CSS3', 'Vanilla JavaScript', 'Responsive Design'],
        overview: 'A fast, accessible, and high-performance personal developer portfolio designed to showcase academic achievements, practical technical capabilities, and software projects without third-party frameworks.',
        architecture: [
          {
            title: 'Vanilla JS Architecture',
            desc: 'Zero framework dependencies. Lightweight vanilla JavaScript powers smooth scrolling, active intersection tracking, modal controllers, and form validators.'
          },
          {
            title: 'Dark SaaS-Inspired UI/UX',
            desc: 'Tailored dark aesthetic featuring midnight blue surfaces, purple and cyan gradient accents, glassmorphism panels, and clean modern typography.'
          },
          {
            title: 'Comprehensive Form Validation',
            desc: 'Real-time regular expression email validation, required field checking, character counters, and native mailto client integration.'
          },
          {
            title: 'Responsive & Accessible',
            desc: 'Fluid layouts tested across 360px mobile to 1440px desktop screens, adhering to semantic HTML5 standards and reduced-motion preferences.'
          }
        ],
        githubUrl: 'https://github.com/yourusername/portfolio',
        demoUrl: '#home'
      }
    }
  };

  /* --------------------------------------------------------------------------
     2. DOM Elements Cache
     -------------------------------------------------------------------------- */
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');
  const scrollProgress = document.getElementById('scrollProgress');
  const backToTopBtn = document.getElementById('backToTopBtn');
  const typingTextEl = document.getElementById('typingText');
  const currentYearEl = document.getElementById('currentYear');
  
  // Custom Cursor Elements
  const cursorDot = document.getElementById('cursorDot');
  const cursorOutline = document.getElementById('cursorOutline');

  // Modals
  const projectModal = document.getElementById('projectModal');
  const modalBody = document.getElementById('modalBody');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  
  const placeholderModal = document.getElementById('placeholderModal');
  const placeholderCloseBtn = document.getElementById('placeholderCloseBtn');
  const placeholderOkBtn = document.getElementById('placeholderOkBtn');
  const placeholderTitle = document.getElementById('placeholderTitle');
  const placeholderText = document.getElementById('placeholderText');

  // Toast Notification
  const toastNotification = document.getElementById('toastNotification');
  const toastMessage = document.getElementById('toastMessage');

  // Contact Form
  const contactForm = document.getElementById('contactForm');
  const userNameInput = document.getElementById('userName');
  const userEmailInput = document.getElementById('userEmail');
  const userSubjectInput = document.getElementById('userSubject');
  const userMessageInput = document.getElementById('userMessage');
  const charCounter = document.getElementById('charCounter');
  const formStatus = document.getElementById('formStatus');
  const copyEmailBtn = document.getElementById('copyEmailBtn');

  // Resume buttons
  const navResumeBtn = document.getElementById('navResumeBtn');
  const heroResumeBtn = document.getElementById('heroResumeBtn');

  /* --------------------------------------------------------------------------
     3. Footer Year
     -------------------------------------------------------------------------- */
  if (currentYearEl) {
    currentYearEl.textContent = new Date().getFullYear();
  }

  /* --------------------------------------------------------------------------
     4. Reading Progress Bar & Sticky Header
     -------------------------------------------------------------------------- */
  function updateScrollState() {
    const scrollY = window.scrollY || window.pageYOffset;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    
    // Progress Bar
    if (scrollProgress && docHeight > 0) {
      const scrollPercent = (scrollY / docHeight) * 100;
      scrollProgress.style.width = `${Math.min(100, Math.max(0, scrollPercent))}%`;
    }

    // Sticky Navbar Background
    if (navbar) {
      if (scrollY > 30) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }

    // Back to Top Button Visibility
    if (backToTopBtn) {
      if (scrollY > 400) {
        backToTopBtn.classList.add('visible');
      } else {
        backToTopBtn.classList.remove('visible');
      }
    }
  }

  window.addEventListener('scroll', updateScrollState, { passive: true });
  updateScrollState();

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  /* --------------------------------------------------------------------------
     5. Mobile Navigation Menu Toggle
     -------------------------------------------------------------------------- */
  function toggleMobileMenu(forceClose = false) {
    if (!navMenu || !navToggle) return;
    
    const isOpen = forceClose ? false : !navMenu.classList.contains('open');
    navMenu.classList.toggle('open', isOpen);
    navToggle.classList.toggle('open', isOpen);
    navToggle.setAttribute('aria-expanded', String(isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }

  if (navToggle) {
    navToggle.addEventListener('click', () => toggleMobileMenu());
  }

  // Close mobile menu when clicking a nav link
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      toggleMobileMenu(true);
    });
  });

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      toggleMobileMenu(true);
      closeModals();
    }
  });

  /* --------------------------------------------------------------------------
     6. Dynamic Typing Animation (Hero Section)
     -------------------------------------------------------------------------- */
  let currentRoleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingTimer = null;

  function handleTypingAnimation() {
    if (!typingTextEl) return;

    const currentRole = CONFIG.typingRoles[currentRoleIndex];

    if (isDeleting) {
      typingTextEl.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
    } else {
      typingTextEl.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
    }

    let delay = isDeleting ? CONFIG.typingDeleteSpeed : CONFIG.typingSpeed;

    if (!isDeleting && charIndex === currentRole.length) {
      delay = CONFIG.typingDelayBetweenWords;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      currentRoleIndex = (currentRoleIndex + 1) % CONFIG.typingRoles.length;
      delay = 400;
    }

    typingTimer = setTimeout(handleTypingAnimation, delay);
  }

  // Start typing animation if reduced motion is not preferred
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (typingTextEl) {
    if (prefersReducedMotion) {
      typingTextEl.textContent = CONFIG.typingRoles[0];
    } else {
      handleTypingAnimation();
    }
  }

  /* --------------------------------------------------------------------------
     7. Active Navigation Highlighting with IntersectionObserver
     -------------------------------------------------------------------------- */
  const sectionIds = ['home', 'about', 'skills', 'projects', 'education', 'certifications', 'journey', 'contact'];
  const sections = sectionIds.map(id => document.getElementById(id)).filter(Boolean);

  if ('IntersectionObserver' in window && sections.length > 0) {
    const navObserverOptions = {
      root: null,
      rootMargin: '-20% 0px -60% 0px',
      threshold: 0
    };

    const navObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const currentId = entry.target.getAttribute('id');
          navLinks.forEach(link => {
            const linkSection = link.getAttribute('data-section');
            if (linkSection === currentId) {
              link.classList.add('active');
            } else {
              link.classList.remove('active');
            }
          });
        }
      });
    }, navObserverOptions);

    sections.forEach(sec => navObserver.observe(sec));
  }

  /* --------------------------------------------------------------------------
     8. Scroll Reveal Animations
     -------------------------------------------------------------------------- */
  const revealElements = document.querySelectorAll('.reveal-fade-up, .reveal-fade-left, .reveal-fade-right');

  if ('IntersectionObserver' in window && revealElements.length > 0 && !prefersReducedMotion) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const delay = entry.target.getAttribute('data-delay') || 0;
          setTimeout(() => {
            entry.target.classList.add('reveal-visible');
          }, delay);
          observer.unobserve(entry.target);
        }
      });
    }, {
      root: null,
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));
  } else {
    revealElements.forEach(el => el.classList.add('reveal-visible'));
  }

  /* --------------------------------------------------------------------------
     9. Interactive Custom Cursor (Desktop Only)
     -------------------------------------------------------------------------- */
  if (cursorDot && cursorOutline && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    let mouseX = -100;
    let mouseY = -100;
    let outlineX = -100;
    let outlineY = -100;

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      cursorDot.style.left = `${mouseX}px`;
      cursorDot.style.top = `${mouseY}px`;
    }, { passive: true });

    function renderCursor() {
      // Smooth interpolation for cursor outline
      outlineX += (mouseX - outlineX) * 0.18;
      outlineY += (mouseY - outlineY) * 0.18;

      cursorOutline.style.left = `${outlineX}px`;
      cursorOutline.style.top = `${outlineY}px`;

      requestAnimationFrame(renderCursor);
    }
    requestAnimationFrame(renderCursor);

    // Expand cursor on hoverable targets
    const interactiveTargets = document.querySelectorAll('a, button, input, textarea, .project-card, .skill-item, .pillar-card, .timeline-card');
    interactiveTargets.forEach(el => {
      el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
      el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
    });
  }

  /* --------------------------------------------------------------------------
     10. Toast Notification Helper
     -------------------------------------------------------------------------- */
  let toastTimer = null;
  function showToast(message, duration = 3500) {
    if (!toastNotification || !toastMessage) return;

    toastMessage.textContent = message;
    toastNotification.classList.add('show');

    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastNotification.classList.remove('show');
    }, duration);
  }

  /* --------------------------------------------------------------------------
     11. Resume Download Notification
     -------------------------------------------------------------------------- */
  [navResumeBtn, heroResumeBtn].forEach(btn => {
    if (btn) {
      btn.addEventListener('click', () => {
        showToast('Downloading Sundaramurugan S - Developer Resume PDF');
      });
    }
  });

  /* --------------------------------------------------------------------------
     12. Copy Email to Clipboard
     -------------------------------------------------------------------------- */
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(CONFIG.emailPlaceholder);
        showToast('Email address copied to clipboard!');
      } catch (err) {
        // Fallback
        const textarea = document.createElement('textarea');
        textarea.value = CONFIG.emailPlaceholder;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        showToast('Email address copied to clipboard!');
      }
    });
  }

  /* --------------------------------------------------------------------------
     13. Project Details Modal Logic
     -------------------------------------------------------------------------- */
  function openProjectModal(projectId) {
    const data = CONFIG.projectDetails[projectId];
    if (!data || !projectModal || !modalBody) return;

    const techTagsHtml = data.technologies
      .map(tech => `<span class="tech-pill">${tech}</span>`)
      .join('');

    const architectureHtml = data.architecture
      .map(item => `
        <div class="modal-arch-item">
          <h5 class="modal-arch-title"><i class="fa-solid fa-code-branch"></i> ${item.title}</h5>
          <p class="modal-arch-desc">${item.desc}</p>
        </div>
      `).join('');

    modalBody.innerHTML = `
      <div class="modal-header-section">
        <span class="project-badge badge-featured">${data.badge}</span>
        <h3 class="modal-title" id="modalProjectTitle">${data.title}</h3>
        <div class="project-tech-tags">${techTagsHtml}</div>
      </div>

      <div class="modal-section-body">
        <h4 class="modal-subheading">Project Overview</h4>
        <p class="modal-overview-text">${data.overview}</p>

        <h4 class="modal-subheading">Key Components &amp; Architecture</h4>
        <div class="modal-arch-grid">
          ${architectureHtml}
        </div>

        <div class="modal-actions-bar">
          <a href="${data.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-outline placeholder-link" data-platform="GitHub Repository">
            <i class="fa-brands fa-github"></i>
            <span>GitHub Repository</span>
          </a>
          <button class="btn btn-primary" id="modalCloseActionBtn">
            <span>Close Details</span>
          </button>
        </div>
      </div>
    `;

    projectModal.classList.add('open');
    projectModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    // Hook up internal close button
    const closeAction = document.getElementById('modalCloseActionBtn');
    if (closeAction) {
      closeAction.addEventListener('click', closeModals);
    }

    // Attach placeholder click event for modal buttons
    const modalPlaceholders = modalBody.querySelectorAll('.placeholder-link');
    modalPlaceholders.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const platform = btn.getAttribute('data-platform') || 'Link';
        openPlaceholderModal(platform);
      });
    });
  }

  document.querySelectorAll('.view-details-trigger').forEach(trigger => {
    trigger.addEventListener('click', () => {
      const projId = trigger.getAttribute('data-project');
      if (projId) openProjectModal(projId);
    });
  });

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeModals);
  }

  /* --------------------------------------------------------------------------
     14. Placeholder Links Modal Logic
     -------------------------------------------------------------------------- */
  function openPlaceholderModal(platformName) {
    if (!placeholderModal || !placeholderTitle || !placeholderText) return;

    placeholderTitle.textContent = `${platformName} [Placeholder]`;
    placeholderText.innerHTML = `
      This is an editable placeholder for <strong>${platformName}</strong>. 
      In accordance with authentic recruiter standards, no fabricated repository or live URL is linked until you provide your verified profile.
    `;

    placeholderModal.classList.add('open');
    placeholderModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  document.querySelectorAll('.placeholder-link').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const platform = link.getAttribute('data-platform') || 'Link';
      openPlaceholderModal(platform);
    });
  });

  if (placeholderCloseBtn) {
    placeholderCloseBtn.addEventListener('click', closeModals);
  }
  if (placeholderOkBtn) {
    placeholderOkBtn.addEventListener('click', closeModals);
  }

  // Common Close for Modals
  function closeModals() {
    if (projectModal) {
      projectModal.classList.remove('open');
      projectModal.setAttribute('aria-hidden', 'true');
    }
    if (placeholderModal) {
      placeholderModal.classList.remove('open');
      placeholderModal.setAttribute('aria-hidden', 'true');
    }
    document.body.style.overflow = '';
  }

  // Close modals on clicking backdrop
  [projectModal, placeholderModal].forEach(modal => {
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) {
          closeModals();
        }
      });
    }
  });

  /* --------------------------------------------------------------------------
     15. Contact Form Validation & Mailto Integration
     -------------------------------------------------------------------------- */
  if (contactForm && userNameInput && userEmailInput && userSubjectInput && userMessageInput) {

    // Character Counter
    userMessageInput.addEventListener('input', () => {
      const length = userMessageInput.value.length;
      if (charCounter) {
        charCounter.textContent = `${length} / 500`;
        charCounter.style.color = length >= 480 ? '#f87171' : 'var(--text-muted)';
      }
    });

    // Helper: Validate Single Field
    function validateField(inputEl, errorEl, validatorFn, errorMsg) {
      const parentGroup = inputEl.closest('.form-group');
      const val = inputEl.value.trim();
      const isValid = validatorFn(val);

      if (!isValid) {
        if (parentGroup) {
          parentGroup.classList.add('has-error');
          parentGroup.classList.remove('is-valid');
        }
        if (errorEl) errorEl.textContent = errorMsg;
        return false;
      } else {
        if (parentGroup) {
          parentGroup.classList.remove('has-error');
          parentGroup.classList.add('is-valid');
        }
        if (errorEl) errorEl.textContent = '';
        return true;
      }
    }

    // Validators
    const isNotEmpty = val => val.length >= 2;
    const isValidEmail = val => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
    const isValidSubject = val => val.length >= 3;
    const isValidMessage = val => val.length >= 10;

    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('emailError');
    const subjectError = document.getElementById('subjectError');
    const messageError = document.getElementById('messageError');

    // Realtime blur validations
    userNameInput.addEventListener('blur', () => {
      validateField(userNameInput, nameError, isNotEmpty, 'Please enter your name (minimum 2 characters).');
    });

    userEmailInput.addEventListener('blur', () => {
      validateField(userEmailInput, emailError, isValidEmail, 'Please enter a valid email address (e.g. name@domain.com).');
    });

    userSubjectInput.addEventListener('blur', () => {
      validateField(userSubjectInput, subjectError, isValidSubject, 'Please enter a subject (minimum 3 characters).');
    });

    userMessageInput.addEventListener('blur', () => {
      validateField(userMessageInput, messageError, isValidMessage, 'Please write a message (minimum 10 characters).');
    });

    // Form Submit Handler
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const isNameValid = validateField(userNameInput, nameError, isNotEmpty, 'Please enter your full name.');
      const isEmailValid = validateField(userEmailInput, emailError, isValidEmail, 'Please enter a valid email address.');
      const isSubjectValid = validateField(userSubjectInput, subjectError, isValidSubject, 'Please enter a message subject.');
      const isMessageValid = validateField(userMessageInput, messageError, isValidMessage, 'Please provide a message of at least 10 characters.');

      if (!isNameValid || !isEmailValid || !isSubjectValid || !isMessageValid) {
        if (formStatus) {
          formStatus.className = 'form-status-box error';
          formStatus.innerHTML = '<i class="fa-solid fa-circle-exclamation"></i> Please review and correct the highlighted fields above.';
        }
        return;
      }

      // Collect data
      const name = userNameInput.value.trim();
      const email = userEmailInput.value.trim();
      const subject = userSubjectInput.value.trim();
      const message = userMessageInput.value.trim();

      // Compose Mailto Link
      const mailtoSubject = encodeURIComponent(`[Portfolio Inquiry] ${subject} - from ${name}`);
      const mailtoBody = encodeURIComponent(
        `Hello Sundaramurugan,\n\nName: ${name}\nEmail: ${email}\nSubject: ${subject}\n\nMessage:\n${message}\n\nSent from your Portfolio Contact Form.`
      );
      const mailtoLink = `mailto:${CONFIG.emailPlaceholder}?subject=${mailtoSubject}&body=${mailtoBody}`;

      // Open mail client
      window.location.href = mailtoLink;

      // Provide clear friendly user feedback
      if (formStatus) {
        formStatus.className = 'form-status-box success';
        formStatus.innerHTML = `
          <strong><i class="fa-solid fa-circle-check"></i> Thank you, ${name}!</strong><br>
          Your default email application has been launched with your message pre-filled. If it didn't open automatically, you can send directly to: <code>${CONFIG.emailPlaceholder}</code>.
        `;
      }

      showToast('Opening your email application...');

      // Reset form
      contactForm.reset();
      if (charCounter) charCounter.textContent = '0 / 500';
      document.querySelectorAll('.form-group').forEach(grp => {
        grp.classList.remove('is-valid', 'has-error');
      });
    });

  }

});
