// Portfolio Site JavaScript Enhancements

// Set active navigation link based on current page
function setActiveNav() {
  const currentPage = window.location.pathname.split('/').pop() || 'webpage.html';
  const navLinks = document.querySelectorAll('nav a');
  
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage) {
      link.style.backgroundColor = 'rgba(255, 255, 255, 0.25)';
      link.style.fontWeight = 'bold';
    }
  });
}

// Smooth scroll for navigation links
function smoothScroll() {
  document.querySelectorAll('a[href*="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href.includes('#')) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  });
}

// Animate highlight cards on scroll into view
function observeCards() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.highlight-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
  });
}

// Add hover effect feedback to buttons
function enhanceButtons() {
  document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('mouseenter', function() {
      this.style.letterSpacing = '0.5px';
    });
    btn.addEventListener('mouseleave', function() {
      this.style.letterSpacing = 'normal';
    });
  });
}

// Fade in hero content on load
function fadeInHero() {
  const heroContent = document.querySelector('.hero-content');
  if (heroContent) {
    heroContent.style.opacity = '0';
    heroContent.style.animation = 'fadeIn 1s ease-in forwards';
  }
  
  // Add animation to stylesheet
  if (!document.getElementById('fade-in-style')) {
    const style = document.createElement('style');
    style.id = 'fade-in-style';
    style.textContent = `
      @keyframes fadeIn {
        from { opacity: 0; transform: translateY(20px); }
        to { opacity: 1; transform: translateY(0); }
      }
    `;
    document.head.appendChild(style);
  }
}

// Initialize all enhancements when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
  setActiveNav();
  smoothScroll();
  observeCards();
  enhanceButtons();
  fadeInHero();
  
  console.log('Portfolio site enhancements loaded!');
});
