// ===== Header Scroll Effect =====
const header = document.getElementById('header');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileNav = document.getElementById('mobileNav');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});

// ===== Mobile Menu Toggle =====
mobileMenuBtn.addEventListener('click', () => {
  const isOpen = mobileNav.style.display === 'flex';
  mobileNav.style.display = isOpen ? 'none' : 'flex';
  
  // Update icon
  const svg = mobileMenuBtn.querySelector('svg');
  const line1 = svg.querySelector('#menuIcon');
  
  if (isOpen) {
    // Show menu icon
    svg.querySelectorAll('line').forEach(line => {
      line.style.display = 'block';
    });
  } else {
    // Show X icon
    line1.setAttribute('x1', '18');
    line1.setAttribute('y1', '6');
    line1.setAttribute('x2', '6');
    line1.setAttribute('y2', '18');
    
    svg.querySelectorAll('line')[1].setAttribute('x1', '6');
    svg.querySelectorAll('line')[1].setAttribute('y1', '6');
    svg.querySelectorAll('line')[1].setAttribute('x2', '18');
    svg.querySelectorAll('line')[1].setAttribute('y2', '18');
    
    svg.querySelectorAll('line')[2].style.display = 'none';
  }
});

// Close mobile menu when clicking on a nav link
document.querySelectorAll('.mobile-nav .nav-link').forEach(link => {
  link.addEventListener('click', () => {
    mobileNav.style.display = 'none';
    resetMenuIcon();
  });
});

function resetMenuIcon() {
  const svg = mobileMenuBtn.querySelector('svg');
  const lines = svg.querySelectorAll('line');
  
  lines[0].setAttribute('x1', '3');
  lines[0].setAttribute('y1', '6');
  lines[0].setAttribute('x2', '21');
  lines[0].setAttribute('y2', '6');
  
  lines[1].setAttribute('x1', '3');
  lines[1].setAttribute('y1', '12');
  lines[1].setAttribute('x2', '21');
  lines[1].setAttribute('y2', '12');
  
  lines[2].style.display = 'block';
  lines[2].setAttribute('x1', '3');
  lines[2].setAttribute('y1', '18');
  lines[2].setAttribute('x2', '21');
  lines[2].setAttribute('y2', '18');
}

// ===== Smooth Scroll for Anchor Links =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href !== '#' && href !== '#contact') {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    }
  });
});

// ===== Intersection Observer for Animations =====
const observerOptions = {
  threshold: 0.1,
  rootMargin: '-100px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.animation = 'fadeIn 0.6s ease forwards';
    }
  });
}, observerOptions);

// Observe all project cards and sections
document.querySelectorAll('.about-grid, .project-card, .skills-grid, .contact-content').forEach(el => {
  el.style.opacity = '0';
  observer.observe(el);
});

// ===== Stagger Animation for Project Cards =====
const projectCards = document.querySelectorAll('.project-card');
projectCards.forEach((card, index) => {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.style.opacity = '1';
          entry.target.style.animation = `fadeIn 0.6s ease forwards`;
        }, index * 100);
      }
    });
  }, observerOptions);
  
  card.style.opacity = '0';
  observer.observe(card);
});

// ===== Initialize Page =====
document.addEventListener('DOMContentLoaded', () => {
  // Ensure mobile nav starts hidden
  mobileNav.style.display = 'none';
  
  // Set initial header state
  if (window.scrollY > 50) {
    header.classList.add('scrolled');
  }
  
  // Add event listeners to skill items for hover effect
  document.querySelectorAll('.skill-item').forEach(item => {
    item.addEventListener('mouseenter', function() {
      this.style.cursor = 'pointer';
    });
  });
  
  // Animate hero content on load
  const heroContent = document.querySelector('.hero-content');
  if (heroContent) {
    heroContent.style.animation = 'fadeInUp 0.8s ease forwards';
  }
});

// ===== Prevent body scroll when mobile menu is open =====
function toggleBodyScroll(disable) {
  if (disable) {
    document.body.style.overflow = 'hidden';
  } else {
    document.body.style.overflow = 'auto';
  }
}
