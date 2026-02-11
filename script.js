// ===== Cursor Tracking Effect =====
const cursorGlow = document.createElement('div');
cursorGlow.className = 'cursor-glow';
document.body.appendChild(cursorGlow);

const cursorDot = document.createElement('div');
cursorDot.className = 'cursor-dot';
document.body.appendChild(cursorDot);

let mouseX = 0;
let mouseY = 0;
let glowX = 0;
let glowY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  
  cursorDot.style.left = (mouseX - 4) + 'px';
  cursorDot.style.top = (mouseY - 4) + 'px';
  
  // Smooth cursor glow follow
  glowX += (mouseX - glowX) * 0.15;
  glowY += (mouseY - glowY) * 0.15;
  
  cursorGlow.style.left = (glowX - 40) + 'px';
  cursorGlow.style.top = (glowY - 40) + 'px';
});

document.addEventListener('mouseenter', () => {
  cursorGlow.classList.add('active');
  cursorDot.classList.add('active');
});

document.addEventListener('mouseleave', () => {
  cursorGlow.classList.remove('active');
  cursorDot.classList.remove('active');
});

// Hide cursor glow on interactive elements
document.addEventListener('mouseover', (e) => {
  if (e.target.tagName === 'INPUT' || e.target.tagName === 'BUTTON' || e.target.tagName === 'A') {
    cursorGlow.style.opacity = '0.3';
  }
});

document.addEventListener('mouseout', (e) => {
  if (e.target.tagName === 'INPUT' || e.target.tagName === 'BUTTON' || e.target.tagName === 'A') {
    cursorGlow.style.opacity = '1';
  }
});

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

// ===== Parallax Effect =====
window.addEventListener('scroll', () => {
  const scrolled = window.scrollY;
  const parallaxElements = document.querySelectorAll('[data-parallax]');
  
  parallaxElements.forEach(el => {
    const speed = el.getAttribute('data-parallax') || 0.5;
    el.style.transform = `translateY(${scrolled * speed}px)`;
  });
});

// ===== Text Reveal Animation on Scroll =====
const observerOptions = {
  threshold: 0.1,
  rootMargin: '-100px'
};

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.animation = 'reveal 0.8s ease forwards';
      entry.target.classList.add('revealed');
    }
  });
}, observerOptions);

// Apply reveal animation to interactive elements
document.querySelectorAll('.project-card, .about-grid, .experience-item, .contact-content').forEach(el => {
  el.style.opacity = '0';
  revealObserver.observe(el);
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

// ===== Matrix Rain Effect on Hero =====
function createMatrixEffect() {
  const heroSection = document.querySelector('.hero-section');
  if (!heroSection) return;
  
  const canvas = document.createElement('canvas');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  canvas.style.position = 'fixed';
  canvas.style.top = '0';
  canvas.style.left = '0';
  canvas.style.pointerEvents = 'none';
  canvas.style.zIndex = '-2';
  canvas.style.opacity = '0.05';
  document.body.appendChild(canvas);
  
  const ctx = canvas.getContext('2d');
  const chars = '01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン';
  const charArray = chars.split('');
  const fontSize = 16;
  const columns = canvas.width / fontSize;
  const drops = [];
  
  for (let i = 0; i < columns; i++) {
    drops[i] = 1;
  }
  
  function draw() {
    ctx.fillStyle = 'rgba(10, 10, 10, 0.05)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    ctx.fillStyle = 'rgba(99, 102, 241, 0.3)';
    ctx.font = fontSize + 'px monospace';
    
    for (let i = 0; i < drops.length; i++) {
      const text = charArray[Math.floor(Math.random() * charArray.length)];
      ctx.fillText(text, i * fontSize, drops[i] * fontSize);
      
      if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
        drops[i] = 0;
      }
      drops[i]++;
    }
  }
  
  function animate() {
    draw();
    requestAnimationFrame(animate);
  }
  
  animate();
  
  window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  });
}

// ===== Add Glitch to Project Titles on Hover =====
function addGlitchEffect() {
  document.querySelectorAll('.project-title').forEach(title => {
    title.addEventListener('mouseenter', function() {
      const originalText = this.textContent;
      let glitchCount = 0;
      
      const glitchInterval = setInterval(() => {
        if (glitchCount > 3) {
          this.textContent = originalText;
          clearInterval(glitchInterval);
          return;
        }
        
        // Random character replacement
        let glitchText = '';
        for (let i = 0; i < originalText.length; i++) {
          glitchText += Math.random() > 0.8 ? String.fromCharCode(33 + Math.random() * 94) : originalText[i];
        }
        this.textContent = glitchText;
        glitchCount++;
      }, 50);
    });
  });
}

// ===== Interactive Cards - Magnetic Effect =====
function addMagneticEffect() {
  const cards = document.querySelectorAll('.project-card, .experience-item, .award-card');
  
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const rotateX = (y - centerY) * 0.02;
      const rotateY = (centerX - x) * 0.02;
      
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
    });
    
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
    });
  });
}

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
  
  // Initialize new cryptic/interactive effects
  createMatrixEffect();
  addGlitchEffect();
  addMagneticEffect();
  
  // Add parallax data attributes
  document.querySelectorAll('.profile-image').forEach(el => {
    el.setAttribute('data-parallax', '0.3');
  });
  
  // Create floating particles around interactive elements
  document.querySelectorAll('.btn-accent, .btn-primary').forEach(btn => {
    btn.addEventListener('mouseenter', function() {
      createParticleEffect(this);
    });
  });
});

// ===== Particle Effect Generator =====
function createParticleEffect(element) {
  const rect = element.getBoundingClientRect();
  const particleCount = 6;
  
  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    particle.style.position = 'fixed';
    particle.style.width = '4px';
    particle.style.height = '4px';
    particle.style.background = 'var(--color-accent)';
    particle.style.borderRadius = '50%';
    particle.style.pointerEvents = 'none';
    particle.style.zIndex = '9998';
    particle.style.left = (rect.left + rect.width / 2) + 'px';
    particle.style.top = (rect.top + rect.height / 2) + 'px';
    particle.style.boxShadow = '0 0 8px var(--color-accent)';
    
    document.body.appendChild(particle);
    
    const angle = (i / particleCount) * Math.PI * 2;
    const velocity = {
      x: Math.cos(angle) * 3,
      y: Math.sin(angle) * 3
    };
    
    let x = rect.left + rect.width / 2;
    let y = rect.top + rect.height / 2;
    let life = 1;
    
    function animate() {
      x += velocity.x;
      y += velocity.y;
      life -= 0.02;
      
      particle.style.left = x + 'px';
      particle.style.top = y + 'px';
      particle.style.opacity = life;
      
      if (life > 0) {
        requestAnimationFrame(animate);
      } else {
        particle.remove();
      }
    }
    
    animate();
  }
}

// ===== Prevent body scroll when mobile menu is open =====
function toggleBodyScroll(disable) {
  if (disable) {
    document.body.style.overflow = 'hidden';
  } else {
    document.body.style.overflow = 'auto';
  }
}
