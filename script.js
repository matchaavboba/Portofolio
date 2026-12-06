/* ============================================
   PORTFOLIO — SYIFA NURUL ALFIAH
   Interactive JavaScript
   ============================================ */

// ── Particle Background ──
function initParticles() {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let particles = [];
  const PARTICLE_COUNT = 60;

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function createParticle() {
    return {
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      radius: Math.random() * 2 + 0.5,
      opacity: Math.random() * 0.4 + 0.1,
      color: Math.random() > 0.5
        ? `rgba(168, 85, 247, ${Math.random() * 0.3 + 0.1})`
        : `rgba(192, 132, 252, ${Math.random() * 0.2 + 0.05})`,
    };
  }

  function initializeParticles() {
    particles = [];
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      particles.push(createParticle());
    }
  }

  function drawParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach((p, i) => {
      // Move
      p.x += p.vx;
      p.y += p.vy;

      // Wrap around edges
      if (p.x < 0) p.x = canvas.width;
      if (p.x > canvas.width) p.x = 0;
      if (p.y < 0) p.y = canvas.height;
      if (p.y > canvas.height) p.y = 0;

      // Draw particle
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.fill();

      // Draw connections
      for (let j = i + 1; j < particles.length; j++) {
        const dx = p.x - particles[j].x;
        const dy = p.y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 150) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(168, 85, 247, ${0.05 * (1 - dist / 150)})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    });

    requestAnimationFrame(drawParticles);
  }

  resize();
  initializeParticles();
  drawParticles();

  window.addEventListener('resize', () => {
    resize();
  });
}

// ── Navbar Scroll ──
function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
}

// ── Mobile Nav Toggle ──
function toggleMobileNav() {
  const navLinks = document.getElementById('nav-links');
  if (navLinks) {
    navLinks.classList.toggle('active');
  }
}

// Close mobile nav on link click
function initMobileNavClose() {
  const navLinks = document.querySelectorAll('.nav-links a');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      const nav = document.getElementById('nav-links');
      if (nav) nav.classList.remove('active');
    });
  });
}

// ── Scroll Reveal ──
function initRevealAnimations() {
  const reveals = document.querySelectorAll('.reveal');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  reveals.forEach(el => observer.observe(el));
}

// ── Smooth Scroll ──
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });
}

// ── Interactive UI/UX Carousel Gallery ──
function updateMainImg(mainImgId, src, clickedSlide) {
  const mainImg = document.getElementById(mainImgId);
  if (!mainImg) return;
  
  mainImg.src = src;
  
  const track = clickedSlide.parentElement;
  const slides = track.querySelectorAll('.carousel-slide');
  slides.forEach(slide => slide.classList.remove('active'));
  clickedSlide.classList.add('active');
  
  const trackWidth = track.clientWidth;
  const slideLeft = clickedSlide.offsetLeft;
  const slideWidth = clickedSlide.clientWidth;
  track.scrollTo({
    left: slideLeft - (trackWidth / 2) + (slideWidth / 2),
    behavior: 'smooth'
  });
}

function slideCarousel(trackId, direction) {
  const track = document.getElementById(trackId);
  if (!track) return;
  
  const slides = Array.from(track.querySelectorAll('.carousel-slide'));
  if (slides.length === 0) return;
  
  const activeIndex = slides.findIndex(slide => slide.classList.contains('active'));
  if (activeIndex === -1) return;
  
  let newIndex = activeIndex + direction;
  if (newIndex >= slides.length) newIndex = 0;
  if (newIndex < 0) newIndex = slides.length - 1;
  
  const targetSlide = slides[newIndex];
  if (targetSlide) {
    targetSlide.click();
  }
}

// ── Lightbox Zoom Modal ──
let activeLightboxGallery = null;

function initLightbox() {
  const modal = document.getElementById('lightbox-modal');
  const modalImg = document.getElementById('lightbox-img');
  const captionText = document.getElementById('lightbox-caption');
  
  if (!modal || !modalImg) return;
  
  const targetClasses = ['.phone-mockup img', '.browser-mockup img', '.project-image img'];
  targetClasses.forEach(sel => {
    document.querySelectorAll(sel).forEach(img => {
      if (img.closest('.carousel-slide')) return;
      
      img.style.cursor = 'zoom-in';
      img.addEventListener('click', (e) => {
        e.stopPropagation();
        activeLightboxGallery = img.closest('.project-image') || img.closest('.uiux-detail-visual');
        
        modal.classList.add('active');
        modalImg.src = img.src;
        captionText.innerHTML = img.alt || 'Screenshot View';
      });
    });
  });
  
  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (!modal.classList.contains('active')) return;
    
    if (e.key === 'Escape') {
      closeLightbox();
    } else if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      navigateLightbox(e.key === 'ArrowRight' ? 1 : -1);
    }
  });
}

function navigateLightbox(direction) {
  if (!activeLightboxGallery) return;
  
  const slides = Array.from(activeLightboxGallery.querySelectorAll('.carousel-slide'));
  if (slides.length === 0) return;
  
  const activeIndex = slides.findIndex(slide => slide.classList.contains('active'));
  if (activeIndex === -1) return;
  
  let newIndex = activeIndex + direction;
  if (newIndex >= slides.length) newIndex = 0;
  if (newIndex < 0) newIndex = slides.length - 1;
  
  const targetSlide = slides[newIndex];
  if (targetSlide) {
    targetSlide.click();
    
    const modalImg = document.getElementById('lightbox-img');
    const captionText = document.getElementById('lightbox-caption');
    const mainImg = activeLightboxGallery.querySelector('.phone-mockup img, .browser-mockup img, img[id$="-main-img"], img');
    
    if (modalImg && mainImg) {
      modalImg.src = mainImg.src;
      captionText.innerHTML = mainImg.alt || 'Screenshot View';
    }
  }
}

function closeLightbox() {
  const modal = document.getElementById('lightbox-modal');
  if (modal) {
    modal.classList.remove('active');
    activeLightboxGallery = null;
  }
}

// ── Three.js Welcome Intro ──
function initWelcomeIntro() {
  const intro = document.getElementById('intro-screen');
  const canvas = document.getElementById('intro-canvas');
  const title = document.getElementById('intro-letters');
  const titleElement = title && title.parentElement;
  const fallbackHand = document.querySelector('.intro-hand-fallback');
  const skipButton = document.getElementById('intro-skip');
  if (!intro || !canvas || !title || !titleElement || !fallbackHand || !skipButton) return;

  const letters = Array.from('Welcome');
  letters.forEach((letter, index) => {
    const span = document.createElement('span');
    span.className = 'intro-letter';
    span.textContent = letter;
    span.style.setProperty('--letter-index', index);
    title.appendChild(span);
  });
  title.style.setProperty('--letter-count', letters.length);

  const layoutFallback = () => {
    const gap = window.innerWidth <= 600 ? 10 : 18;
    const handWidth = fallbackHand.getBoundingClientRect().width;
    titleElement.style.setProperty('--intro-group-shift', `${(handWidth + gap) / 2}px`);
    const titleBounds = titleElement.getBoundingClientRect();
    fallbackHand.style.left = `${titleBounds.right + gap}px`;
  };

  let renderer;
  let hand;
  let sphere;
  let ring;
  let animationFrame;
  let stageAnimationFrame;
  let resizeRenderer;

  const finishIntro = () => {
    if (intro.classList.contains('is-exiting')) return;
    intro.classList.add('is-exiting');
    if (animationFrame) window.cancelAnimationFrame(animationFrame);
    if (stageAnimationFrame) window.cancelAnimationFrame(stageAnimationFrame);
    if (renderer) renderer.dispose();
    if (resizeRenderer) window.removeEventListener('resize', resizeRenderer);
    window.setTimeout(() => {
      intro.remove();
      document.body.classList.remove('intro-active');
    }, 850);
  };

  document.body.classList.add('intro-active');
  skipButton.addEventListener('click', finishIntro);

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    finishIntro();
    return;
  }

  const startTime = performance.now();
  const animateStages = (now) => {
    const elapsed = now - startTime;
    if (elapsed >= 1500) {
      intro.classList.add('is-blurred');
      title.parentElement.classList.add('is-revealing');
    }
    if (elapsed >= 4500) title.parentElement.classList.add('is-closing');
    if (elapsed < 5400) stageAnimationFrame = window.requestAnimationFrame(animateStages);
  };
  stageAnimationFrame = window.requestAnimationFrame(animateStages);

  if (window.THREE) {
    const THREE = window.THREE;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.z = 12;

    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    } catch (error) {
      console.warn('Three.js intro could not start; using the CSS intro instead.', error);
    }

    if (renderer) {
      intro.classList.add('has-webgl');
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.outputColorSpace = THREE.SRGBColorSpace;

      scene.add(new THREE.AmbientLight(0xffffff, 1.5));
      const keyLight = new THREE.PointLight(0xd8b4fe, 90, 30);
      keyLight.position.set(-4, 5, 7);
      scene.add(keyLight);

      sphere = new THREE.Mesh(
        new THREE.SphereGeometry(1, 48, 48),
        new THREE.MeshStandardMaterial({
          color: 0x9b5cff,
          emissive: 0x4c0c99,
          emissiveIntensity: 0.7,
          metalness: 0.35,
          roughness: 0.22,
        })
      );
      sphere.position.z = 0.5;
      scene.add(sphere);

      ring = new THREE.Mesh(
        new THREE.TorusGeometry(1.25, 0.025, 12, 100),
        new THREE.MeshBasicMaterial({ color: 0xd8b4fe, transparent: true, opacity: 0.75 })
      );
      ring.position.z = 0.5;
      scene.add(ring);

      const handShape = new THREE.Shape();
      handShape.moveTo(-0.3, -0.85);
      handShape.lineTo(-0.3, -0.2);
      handShape.quadraticCurveTo(-0.6, -0.12, -0.63, 0.08);
      handShape.lineTo(-0.79, 0.68);
      handShape.quadraticCurveTo(-0.82, 0.88, -0.66, 0.91);
      handShape.quadraticCurveTo(-0.53, 0.93, -0.47, 0.74);
      handShape.lineTo(-0.29, 1.31);
      handShape.quadraticCurveTo(-0.24, 1.49, -0.08, 1.44);
      handShape.quadraticCurveTo(0.06, 1.41, 0.02, 1.22);
      handShape.lineTo(0.1, 1.52);
      handShape.quadraticCurveTo(0.15, 1.7, 0.31, 1.63);
      handShape.quadraticCurveTo(0.45, 1.58, 0.39, 1.4);
      handShape.lineTo(0.43, 1.48);
      handShape.quadraticCurveTo(0.49, 1.64, 0.64, 1.55);
      handShape.quadraticCurveTo(0.77, 1.47, 0.68, 1.29);
      handShape.lineTo(0.57, 0.68);
      handShape.quadraticCurveTo(0.75, 0.83, 0.89, 0.68);
      handShape.quadraticCurveTo(1, 0.55, 0.83, 0.39);
      handShape.lineTo(0.54, 0.06);
      handShape.quadraticCurveTo(0.39, -0.13, 0.3, -0.2);
      handShape.lineTo(0.3, -0.85);
      handShape.closePath();

      const handGeometry = new THREE.ExtrudeGeometry(handShape, {
        depth: 0.16,
        bevelEnabled: true,
        bevelSegments: 3,
        steps: 1,
        bevelSize: 0.06,
        bevelThickness: 0.06,
      });
      hand = new THREE.Group();
      hand.add(new THREE.Mesh(
        handGeometry,
        new THREE.MeshStandardMaterial({ color: 0xd8b4fe, roughness: 0.38, metalness: 0.08 })
      ));

      const cuff = new THREE.Mesh(
        new THREE.CylinderGeometry(0.31, 0.34, 0.42, 32),
        new THREE.MeshStandardMaterial({ color: 0x9333ea, emissive: 0x3b0764, emissiveIntensity: 0.4 })
      );
      cuff.rotation.z = Math.PI / 2;
      cuff.position.set(0, -0.94, 0.08);
      hand.add(cuff);
      hand.position.set(4.15, -0.48, 0.3);
      hand.scale.setScalar(window.innerWidth <= 600 ? 0.46 : 0.88);
      hand.visible = false;
      scene.add(hand);

      resizeRenderer = () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
        const viewportWidth = camera.position.z * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.aspect * 2;
        hand.scale.setScalar(window.innerWidth <= 600 ? 0.46 : 0.88);
        const handWidth = 2 * hand.scale.x * window.innerWidth / viewportWidth;
        const gap = window.innerWidth <= 600 ? 10 : 18;
        titleElement.style.setProperty('--intro-group-shift', `${(handWidth + gap) / 2}px`);
        const titleBounds = titleElement.getBoundingClientRect();
        const handCenter = titleBounds.right + gap + handWidth / 2;
        hand.position.x = (handCenter - window.innerWidth / 2) * viewportWidth / window.innerWidth;
      };
      window.addEventListener('resize', resizeRenderer);

      const renderFrame = (now) => {
        const elapsed = now - startTime;
        const circleProgress = Math.min(elapsed / 1500, 1);
        const easedCircle = 0.5 - Math.cos(circleProgress * Math.PI) / 2;

        const startingCircleScale = window.innerWidth <= 600 ? 4.5 : 5.8;
        sphere.scale.setScalar(startingCircleScale * (1 - easedCircle));
        sphere.position.x = 0;
        ring.scale.setScalar(sphere.scale.x);
        ring.position.x = 0;
        ring.rotation.z = elapsed * 0.00035;
        sphere.rotation.y = elapsed * 0.00035;

        hand.visible = elapsed >= 2800 && elapsed < 4500;
        if (hand.visible) {
          hand.rotation.z = Math.sin(elapsed * 0.005) * 0.24;
          hand.rotation.y = Math.sin(elapsed * 0.003) * 0.08;
        }

        renderer.render(scene, camera);
        animationFrame = window.requestAnimationFrame(renderFrame);
      };
      animationFrame = window.requestAnimationFrame(renderFrame);
      resizeRenderer();
    } else {
      resizeRenderer = layoutFallback;
      window.addEventListener('resize', resizeRenderer);
      resizeRenderer();
    }
  } else {
    resizeRenderer = layoutFallback;
    window.addEventListener('resize', resizeRenderer);
    resizeRenderer();
  }

  window.setTimeout(finishIntro, 5400);
}

// ── Initialize ──
document.addEventListener('DOMContentLoaded', () => {
  initWelcomeIntro();
  initParticles();
  initNavbar();
  initMobileNavClose();
  initRevealAnimations();
  initSmoothScroll();
  initLightbox();
});
