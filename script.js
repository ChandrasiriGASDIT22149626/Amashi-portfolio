document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide Icons
  lucide.createIcons();

  // --- Navbar Scroll & Spy ---
  const header = document.getElementById('navbar');
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-link');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  const handleScroll = () => {
    // Toggle Navbar background
    if (window.scrollY > 50) {
      header.classList.add('bg-slate-950/80', 'backdrop-blur-md', 'border-b', 'border-white/10', 'py-4');
      header.classList.remove('bg-transparent', 'py-6');
    } else {
      header.classList.add('bg-transparent', 'py-6');
      header.classList.remove('bg-slate-950/80', 'backdrop-blur-md', 'border-b', 'border-white/10', 'py-4');
    }

    // Scroll Spy
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      if (window.scrollY >= sectionTop - 150) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('text-cyan-400');
      link.classList.add('text-slate-300');
      // Remove active indicator
      const indicator = link.querySelector('.nav-indicator');
      if (indicator) indicator.classList.add('hidden');

      if (link.getAttribute('href').substring(1) === current) {
        link.classList.remove('text-slate-300');
        link.classList.add('text-cyan-400');
        if (indicator) indicator.classList.remove('hidden');
      }
    });

    mobileNavLinks.forEach(link => {
      link.classList.remove('text-cyan-400');
      link.classList.add('text-slate-300');
      if (link.getAttribute('href').substring(1) === current) {
        link.classList.remove('text-slate-300');
        link.classList.add('text-cyan-400');
      }
    });
  };

  window.addEventListener('scroll', handleScroll);
  handleScroll(); // Initial call

  // --- Mobile Menu Toggle ---
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const menuIcon = document.getElementById('menu-icon');
  const closeIcon = document.getElementById('close-icon');

  let isMobileMenuOpen = false;

  const toggleMobileMenu = () => {
    isMobileMenuOpen = !isMobileMenuOpen;
    if (isMobileMenuOpen) {
      mobileMenu.classList.remove('hidden');
      menuIcon.classList.add('hidden');
      closeIcon.classList.remove('hidden');
    } else {
      mobileMenu.classList.add('hidden');
      menuIcon.classList.remove('hidden');
      closeIcon.classList.add('hidden');
    }
  };

  mobileMenuBtn.addEventListener('click', toggleMobileMenu);

  mobileNavLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (isMobileMenuOpen) toggleMobileMenu();
    });
  });

  // --- Hero Typing Effect ---
  const typingElement = document.getElementById('typing-text');
  if (typingElement) {
    const phrases = ['Full-Stack Developer', 'AI Researcher', 'Automation Engineer'];
    let currentPhraseIndex = 0;
    let currentText = '';
    let isDeleting = false;

    const type = () => {
      const typingSpeed = isDeleting ? 50 : 100;
      const currentPhrase = phrases[currentPhraseIndex];

      if (!isDeleting && currentText === currentPhrase) {
        setTimeout(() => { isDeleting = true; type(); }, 1500);
        return;
      } else if (isDeleting && currentText === '') {
        isDeleting = false;
        currentPhraseIndex = (currentPhraseIndex + 1) % phrases.length;
      } else {
        currentText = currentPhrase.substring(0, currentText.length + (isDeleting ? -1 : 1));
        typingElement.textContent = currentText;
      }
      setTimeout(type, typingSpeed);
    };
    
    setTimeout(type, 100);
  }

  // --- Intersection Observer for Scroll Animations ---
  const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right, .reveal-scale');
  
  const revealCallback = (entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal-active');
        // Add staggered delay if data-delay exists
        if (entry.target.dataset.delay) {
          entry.target.style.transitionDelay = `${entry.target.dataset.delay}ms`;
        }
        observer.unobserve(entry.target);
      }
    });
  };

  const revealObserver = new IntersectionObserver(revealCallback, {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // --- Project Filtering ---
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Update active button styles
      filterBtns.forEach(b => {
        b.classList.remove('bg-cyan-500', 'text-slate-950', 'shadow-[0_0_15px_rgba(34,211,238,0.4)]');
        b.classList.add('bg-slate-800/50', 'text-slate-400', 'hover:text-white', 'hover:bg-slate-700');
      });
      btn.classList.remove('bg-slate-800/50', 'text-slate-400', 'hover:text-white', 'hover:bg-slate-700');
      btn.classList.add('bg-cyan-500', 'text-slate-950', 'shadow-[0_0_15px_rgba(34,211,238,0.4)]');

      const filter = btn.dataset.filter;

      projectCards.forEach(card => {
        if (filter === 'All' || card.dataset.category === filter) {
          card.style.display = 'block';
          // Re-trigger animation
          card.classList.remove('reveal-active');
          setTimeout(() => card.classList.add('reveal-active'), 50);
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // --- Contact Form Simulation ---
  const contactForm = document.getElementById('contact-form');
  const submitBtn = document.getElementById('submit-btn');
  const submitBtnText = document.getElementById('submit-text');
  const submitBtnIcon = document.getElementById('submit-icon');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Loading state
      submitBtn.disabled = true;
      submitBtnText.textContent = '';
      submitBtnIcon.innerHTML = '<div class="w-5 h-5 border-2 border-slate-950 border-t-transparent rounded-full animate-spin"></div>';

      setTimeout(() => {
        // Success state
        submitBtnText.textContent = 'Message Sent!';
        submitBtnIcon.innerHTML = '<i data-lucide="check-circle-2" class="w-5 h-5"></i>';
        lucide.createIcons();
        contactForm.reset();

        setTimeout(() => {
          // Reset button
          submitBtn.disabled = false;
          submitBtnText.textContent = 'Send Message';
          submitBtnIcon.innerHTML = '<i data-lucide="send" class="w-5 h-5"></i>';
          lucide.createIcons();
        }, 5000);
      }, 1500);
    });
  }
});
