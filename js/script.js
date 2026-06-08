document.addEventListener('DOMContentLoaded', () => {
  // ==========================================
  // MOUSE GLOW EFFECT
  // ==========================================
  const mouseGlow = document.getElementById('mouseGlow');
  
  if (mouseGlow) {
    window.addEventListener('mousemove', (e) => {
      mouseGlow.style.left = e.clientX + 'px';
      mouseGlow.style.top = e.clientY + 'px';
    });
  }

  // ==========================================
  // STICKY HEADER
  // ==========================================
  const header = document.querySelector('.header');
  const scrollThreshold = 50;

  window.addEventListener('scroll', () => {
    if (window.scrollY > scrollThreshold) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // ==========================================
  // MOBILE MENU TOGGLE
  // ==========================================
  const menuToggle = document.getElementById('menuToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      menuToggle.classList.toggle('active');
      navMenu.classList.toggle('active');
    });

    // Close menu when a link is clicked
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        navMenu.classList.remove('active');
      });
    });
  }

  // ==========================================
  // ACTIVE NAV LINK ON SCROLL
  // ==========================================
  const sections = document.querySelectorAll('section');
  
  window.addEventListener('scroll', () => {
    let current = '';
    const scrollPosition = window.scrollY + 120; // offset for header

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href').slice(1) === current) {
        link.classList.add('active');
      }
    });
  });

  // ==========================================
  // PORTFOLIO FILTERING
  // ==========================================
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remove active class from other buttons
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        // Fade out
        card.style.opacity = '0';
        card.style.transform = 'scale(0.95)';
        
        setTimeout(() => {
          if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
            card.style.display = 'flex';
            // Trigger reflow/fade in
            setTimeout(() => {
              card.style.opacity = '1';
              card.style.transform = 'scale(1)';
            }, 50);
          } else {
            card.style.display = 'none';
          }
        }, 300);
      });
    });
  });

  // ==========================================
  // SKILL ANIMATION (INTERSECTION OBSERVER)
  // ==========================================
  const aboutSection = document.querySelector('.about-section');
  const skillBars = document.querySelectorAll('.stack-bar-fill');

  if (aboutSection && skillBars.length > 0) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          skillBars.forEach(bar => {
            const width = bar.style.width;
            bar.style.width = '0';
            setTimeout(() => {
              bar.style.width = width;
            }, 100);
          });
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });

    observer.observe(aboutSection);
  }

  // ==========================================
  // PROJECT MODAL DYNAMIC LOADER
  // ==========================================
  const modal = document.getElementById('projectModal');
  const modalClose = document.getElementById('modalClose');
  const modalBackdrop = document.getElementById('modalBackdrop');
  
  const modalImg = document.getElementById('modalImg');
  const modalCat = document.getElementById('modalCat');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalTags = document.getElementById('modalTags');

  // Trigger modal open
  const projectImgWrappers = document.querySelectorAll('.project-img-wrapper');
  
  projectImgWrappers.forEach(wrapper => {
    wrapper.addEventListener('click', () => {
      const card = wrapper.closest('.project-card');
      const imgSrc = card.querySelector('.project-img').getAttribute('src');
      const cat = card.querySelector('.project-cat').textContent;
      const title = card.querySelector('.project-title').textContent;
      const summary = card.querySelector('.project-summary').textContent;
      const tags = card.querySelectorAll('.project-tags span');

      // Populate Modal content
      modalImg.setAttribute('src', imgSrc);
      modalImg.setAttribute('alt', title);
      modalCat.textContent = cat;
      modalTitle.textContent = title;
      modalDesc.textContent = summary + " Proyek ini dirancang untuk menyajikan harmoni estetika digital yang relevan bagi segmentasi brand moderen saat ini. Dengan struktur visual yang rapi dan penyelarasan detail layout yang presisi, karya ini sangat optimal diaplikasikan di berbagai platform digital dan media promosi kontemporer.";

      // Populate tags
      modalTags.innerHTML = '';
      tags.forEach(tag => {
        const span = document.createElement('span');
        span.textContent = tag.textContent;
        modalTags.appendChild(span);
      });

      // Open Modal
      modal.classList.add('active');
      document.body.style.overflow = 'hidden'; // prevent background scrolling
    });
  });

  // Close Modal functions
  const closeModal = () => {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  };

  if (modalClose && modalBackdrop) {
    modalClose.addEventListener('click', closeModal);
    modalBackdrop.addEventListener('click', closeModal);
    
    // Close with Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('active')) {
        closeModal();
      }
    });
  }

  // ==========================================
  // CONTACT FORM SUBMISSION HANDLER
  // ==========================================
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');

  if (contactForm && formStatus) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const submitBtn = contactForm.querySelector('.btn-submit');
      const originalText = submitBtn.innerHTML;
      
      // Loading State
      submitBtn.innerHTML = 'Mengirim... <i class="fas fa-spinner fa-spin"></i>';
      submitBtn.style.pointerEvents = 'none';

      // Simulate API post request delay
      setTimeout(() => {
        submitBtn.innerHTML = originalText;
        submitBtn.style.pointerEvents = 'auto';
        
        // Show success status
        formStatus.textContent = 'Pesan Anda berhasil dikirim! Saya akan segera menghubungi Anda.';
        formStatus.className = 'form-status success';
        
        // Reset form
        contactForm.reset();
        
        // Clear status after 5 seconds
        setTimeout(() => {
          formStatus.textContent = '';
          formStatus.className = 'form-status';
        }, 5000);
      }, 1500);
    });
  }

  // ==========================================
  // THEME SWITCHER (DARK / LIGHT MODE)
  // ==========================================
  const themeToggleBtn = document.getElementById('themeToggleBtn');
  const themeIcon = document.getElementById('themeIcon');
  
  // Check local storage or system preferences
  const currentTheme = localStorage.getItem('theme');
  if (currentTheme === 'light') {
    document.body.classList.add('light-mode');
    if (themeIcon) {
      themeIcon.className = 'fas fa-sun';
    }
  }

  if (themeToggleBtn && themeIcon) {
    themeToggleBtn.addEventListener('click', () => {
      document.body.classList.toggle('light-mode');
      
      let theme = 'dark';
      if (document.body.classList.contains('light-mode')) {
        theme = 'light';
        themeIcon.className = 'fas fa-sun';
      } else {
        themeIcon.className = 'fas fa-moon';
      }
      
      localStorage.setItem('theme', theme);
    });
  }
});
