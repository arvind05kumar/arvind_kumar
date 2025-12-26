import './style.css'
import Matter from 'matter-js';

// --- Data ---
const portfolioData = {
  hero: {
    title: "Digital Reality",
    subtitle: "Full Stack Developer | Graphic Designer | AI Prompt Engineer",
    cta: "Explore the Void"
  },
  skills: [
    { category: "The Architect", role: "Full Stack Developer", desc: "Building the backbone of the digital world.", icon: "ri-code-s-slash-line" },
    { category: "The Artist", role: "Graphic Designer", desc: "Visualizing the unseen and crafting experiences.", icon: "ri-brush-line" },
    { category: "The Oracle", role: "AI Prompt Engineer", desc: "Speaking the language of machines to unlock creativity.", icon: "ri-brain-line" }
  ],
  about: {
    bio: "I am a multidisciplinary technologist who bridges the gap between functional code and aesthetic design. With a deep understanding of AI, I leverage modern tools to build systems that are not just efficient but intelligent.",
    stats: [
      { label: "Years Exp", value: "04+" },
      { label: "Projects", value: "25+" }
    ]
  },
  projects: [
    { title: "Nebula Dashboard", desc: "AI-powered analytics platform.", tags: ["React", "Python", "D3.js"], link: "#" },
    { title: "Cyberpunk UI Kit", desc: "Futuristic web interface library.", tags: ["CSS", "Figma", "Web Components"], link: "#" },
    { title: "Echo Gen AI", desc: "Generative art tool integration.", tags: ["Next.js", "AI API", "Node.js"], link: "#" }
  ],
  // Updated Tech Stack Data with Colors
  techStack: [
    { name: "React", icon: "ri-reactjs-line", color: "#61DAFB" },
    { name: "Node.js", icon: "ri-nodejs-line", color: "#339933" },
    { name: "Python", icon: "ri-file-code-line", color: "#3776AB" },
    { name: "HTML5", icon: "ri-html5-fill", color: "#E34F26" },
    { name: "CSS3", icon: "ri-css3-fill", color: "#1572B6" },
    { name: "JavaScript", icon: "ri-javascript-fill", color: "#F7DF1E" },
    { name: "TypeScript", icon: "ri-code-s-slash-line", color: "#3178C6" },
    { name: "Next.js", icon: "ri-nextjs-fill", color: "#ffffff" },
    { name: "Three.js", icon: "ri-box-3-fill", color: "#000000" }, // White/Black contrast
    { name: "Git", icon: "ri-git-branch-fill", color: "#F05032" },
    { name: "Docker", icon: "ri-server-fill", color: "#2496ED" },
    { name: "Figma", icon: "ri-pen-nib-fill", color: "#F24E1E" },
    { name: "Blender", icon: "ri-shape-fill", color: "#E87D0D" },
    { name: "OpenAI", icon: "ri-openai-fill", color: "#412991" },
    { name: "Gemini", icon: "ri-google-fill", color: "#4285F4" }, // Fallback for Gemini
    { name: "ChatGPT", icon: "ri-chat-1-fill", color: "#74AA9C" },
    { name: "NotebookLM", icon: "ri-book-open-fill", color: "#EA80FC" }, // Abstract
    { name: "AWS", icon: "ri-amazon-fill", color: "#FF9900" },
    { name: "SQL", icon: "ri-database-2-fill", color: "#003B57" },
    { name: "MongoDB", icon: "ri-leaf-fill", color: "#47A248" }
  ]
};

// --- DOM Injection ---
document.querySelector('#app').innerHTML = `
  <section id="hero" class="hero">
    <img src="/profile-hero.png" class="hero-img" alt="Arvind Profile">
    <h1 class="glitch" data-text="ARVIND">ARVIND</h1>
    <p class="hero-subtitle">${portfolioData.hero.subtitle}</p>
    <div style="margin-top: 3rem;">
        <i class="ri-arrow-down-double-line" style="font-size: 2rem; color: var(--accent-1); animation: bounce 2s infinite;"></i>
    </div>
  </section>

  <section id="about">
    <h2 class="section-title reveal">ABOUT ME</h2>
    <div class="about-content reveal">
      <div class="about-text">
        <p>${portfolioData.about.bio}</p>
        <div class="about-stat">
          ${portfolioData.about.stats.map(s => `
            <div class="stat-item">
              <h4>${s.value}</h4>
              <span>${s.label}</span>
            </div>
          `).join('')}
        </div>
      </div>
      <div class="about-img-container">
        <img src="/about-avatar.jpg" alt="Digital Avatar" class="about-img" />
      </div>
    </div>
  </section>

  <section id="thinking">
    <h2 class="section-title reveal">MY FIELD OF VIEW</h2>
    <div class="thinking-card reveal">
      <p style="font-size: 1.5rem; font-family: var(--font-mono); line-height: 1.8; position: relative; z-index: 1;">
        "Technology without <span style="color: var(--accent-1)">design</span> is soulless. Design without technology is powerless."
      </p>
    </div>
  </section>

  <section id="skills">
    <h2 class="section-title reveal">CORE COMPETENCIES</h2>
    <div class="tile-grid">
      ${portfolioData.skills.map((skill, index) => `
        <div class="project-card reveal" style="padding: 2rem; transition-delay: ${index * 100}ms">
          <i class="${skill.icon}" style="font-size: 3rem; margin-bottom: 1rem; color: var(--accent-${index + 1}); display: block;"></i>
          <h3 style="font-family: var(--font-display); margin-bottom: 0.5rem;">${skill.role}</h3>
          <p style="color: #888; font-size: 0.9rem;">${skill.desc}</p>
        </div>
      `).join('')}
    </div>
  </section>

  <section id="projects">
    <h2 class="section-title reveal">NOTABLE PROJECTS</h2>
    <div class="tile-grid">
      ${portfolioData.projects.map((proj, i) => `
        <div class="project-card reveal" style="transition-delay: ${i * 100}ms">
          <div class="project-img">
             <div class="project-overlay"><i class="ri-arrow-right-up-line" style="font-size: 3rem; color: #fff;"></i></div>
          </div>
          <div class="project-content">
            <h3 class="project-title">${proj.title}</h3>
            <p style="color: #aaa; font-size: 0.9rem;">${proj.desc}</p>
            <div class="project-tags">${proj.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>
          </div>
        </div>
      `).join('')}
    </div>
  </section>

  <!-- THE SECRET SAUCE SECTION (Static Grid) -->
  <section id="tech-stack">
    <div class="reveal" style="font-size: 10rem; line-height: 0.8; text-align: center; margin-bottom: 1rem; opacity: 0.8; mix-blend-mode: exclusion;">
       <span style="background: radial-gradient(circle, #fff, transparent); -webkit-background-clip: text; background-clip: text; color: transparent;">❋</span>
    </div>
    
    <h2 class="sauce-title reveal">The Secret <span class="sauce-accent">Sauce</span></h2>
    
    <div class="tech-grid reveal">
      ${portfolioData.techStack.map(tech => `
        <div class="tech-static-item" title="${tech.name}">
          <i class="${tech.icon}" style="color: ${tech.color} !important; background: none; -webkit-text-fill-color: initial;"></i>
        </div>
      `).join('')}
    </div>
  </section>

  <section id="resume" class="resume-section reveal">
    <div class="resume-content-wrapper">
      <div class="resume-left">
        <h2 style="font-family: var(--font-display); font-size: 3rem; margin-bottom: 1rem;">RESUME</h2>
        <p style="color: #aaa; margin-bottom: 2rem; max-width: 400px; line-height: 1.6;">
          Detailed breakdown of my professional experience, skills, and academic milestones.
        </p>
        <a href="#" class="resume-btn">Download PDF</a>
      </div>
      <div class="resume-right">
        <div class="gallery-container">
            <div class="gallery-stack">
              <img src="/gallery-1.jpg" class="gallery-img" alt="Moment 1">
              <img src="/gallery-2.jpg" class="gallery-img" alt="Moment 2">
              <img src="/gallery-3.jpg" class="gallery-img" alt="Moment 3">
              <img src="/gallery-4.jpg" class="gallery-img" alt="Moment 4">
            </div>
        </div>
      </div>
    </div>
  </section>

  <footer id="connect">
    <div class="footer-col" style="flex:1;">
      <h3>LET'S CONNECT</h3>
      <div class="social-links">
        <a href="#"><i class="ri-linkedin-fill"></i></a>
        <a href="#"><i class="ri-github-fill"></i></a>
        <a href="#"><i class="ri-twitter-x-fill"></i></a>
      </div>
    </div>
    <div class="footer-col" style="text-align: right;">
      <p style="font-family: var(--font-mono); color: #555;">&copy; 2025 @ARVIND<br>All Rights Reserved</p>
    </div>
  </footer>
`;

// --- Navbar (Manually Injected) ---
const navbar = document.querySelector('.navbar');
navbar.innerHTML = `
  <div class="logo-container">
    <img src="/ak-logo.png" alt="AK Logo" class="logo-img" />
  </div>
  <div class="nav-pill-container">
    <div class="nav-links">
      <a href="#hero" class="nav-link">Home</a>
      <a href="#about" class="nav-link">About</a>
      <a href="#projects" class="nav-link">Work</a>
    </div>
    <a href="#connect" class="nav-cta">Connect</a>
  </div>
`;

// Scroll Visibility Logic
let lastScrollY = window.scrollY;
window.addEventListener('scroll', () => {
  const currentScrollY = window.scrollY;

  // Hide if scrolling down and not at top
  if (currentScrollY > lastScrollY && currentScrollY > 50) {
    navbar.classList.add('nav-hidden');
  } else {
    navbar.classList.remove('nav-hidden');
  }

  lastScrollY = currentScrollY;
});

// Using default simple styles for icons instead of complex physics
// Physics engine code removed as requested default to static grid

// Enhanced Background (Nebula + Particles)
const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');
let w, h;
let particles = [];
let manyClouds = [];

function resize() {
  w = canvas.width = window.innerWidth;
  h = canvas.height = window.innerHeight;
}

class NebulaCloud {
  constructor() {
    this.x = Math.random() * w;
    this.y = Math.random() * h;
    this.radius = Math.random() * 300 + 200;
    this.vx = (Math.random() - 0.5) * 0.2;
    this.vy = (Math.random() - 0.5) * 0.2;
    // Increased opacity for visibility
    this.color = Math.random() > 0.5 ? 'rgba(0, 255, 255, 0.15)' : 'rgba(255, 0, 255, 0.15)';
  }
  update() {
    this.x += this.vx;
    this.y += this.vy;
    // Bounce off edges smoothly
    if (this.x < -this.radius) this.x = w + this.radius;
    if (this.x > w + this.radius) this.x = -this.radius;
    if (this.y < -this.radius) this.y = h + this.radius;
    if (this.y > h + this.radius) this.y = -this.radius;
  }
  draw() {
    const gradient = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.radius);
    gradient.addColorStop(0, this.color);
    gradient.addColorStop(1, 'transparent');
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fill();
  }
}

class P {
  constructor() { this.x = Math.random() * w; this.y = Math.random() * h; this.vx = (Math.random() - 0.5) * 0.5; this.vy = (Math.random() - 0.5) * 0.5; }
  up() { this.x += this.vx; this.y += this.vy; if (this.x < 0) this.x = w; if (this.x > w) this.x = 0; if (this.y < 0) this.y = h; if (this.y > h) this.y = 0; }
  draw() { ctx.fillStyle = '#444'; ctx.beginPath(); ctx.arc(this.x, this.y, 1.5, 0, Math.PI * 2); ctx.fill(); }
}

function initBG() {
  particles = [];
  manyClouds = [];
  for (let i = 0; i < 40; i++) particles.push(new P());
  for (let i = 0; i < 15; i++) manyClouds.push(new NebulaCloud());
}

function loop() {
  ctx.clearRect(0, 0, w, h);

  // Draw Nebula
  ctx.globalCompositeOperation = 'screen';
  manyClouds.forEach(c => { c.update(); c.draw(); });

  // Draw Particles
  ctx.globalCompositeOperation = 'source-over';
  particles.forEach(p => { p.up(); p.draw() });

  // Draw Connections
  ctx.strokeStyle = 'rgba(255,255,255,0.03)';
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const d = Math.sqrt(dx * dx + dy * dy);
      if (d < 150) {
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.stroke();
      }
    }
  }

  requestAnimationFrame(loop);
}

window.addEventListener('resize', () => { resize(); initBG(); });
resize();
initBG();
loop();

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add('active'); });
});
document.querySelectorAll('.reveal, .section-title').forEach(el => observer.observe(el));

// Gallery Slideshow - 3D Overlapping Style
const startGallery = () => {
  const images = document.querySelectorAll('.gallery-img');
  if (!images.length) return;

  let currentIndex = 0;

  const update = () => {
    // Reset all
    images.forEach(img => {
      img.className = 'gallery-img'; // remove all modifiers
    });

    // Calculate Indices
    const count = images.length;
    const activeIdx = currentIndex;
    const prevIdx = (currentIndex - 1 + count) % count;
    const nextIdx = (currentIndex + 1) % count;

    // Assign Classes
    images[activeIdx].classList.add('active');
    images[prevIdx].classList.add('prev');
    images[nextIdx].classList.add('next');

    // Next Index
    currentIndex = (currentIndex + 1) % count;
  };

  // Initial run
  update();

  // Cycle
  setInterval(update, 3000);
};
setTimeout(startGallery, 1000);

// --- Custom Cursor Logic (Restored) ---
const cursor = document.getElementById('custom-cursor');
const follower = document.getElementById('cursor-follower');

// Ensure elements exist before adding listeners
if (cursor && follower) {
  document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
    follower.style.left = e.clientX + 'px';
    follower.style.top = e.clientY + 'px';
  });

  const addHoverEffect = () => {
    document.querySelectorAll('a, button, .project-card, .tech-phys-item').forEach(el => {
      el.addEventListener('mouseenter', () => cursor.classList.add('hovered'));
      el.addEventListener('mouseleave', () => cursor.classList.remove('hovered'));
    });
  };

  // Call initially and observer DOM changes if needed, but for now just call after timeout
  setTimeout(addHoverEffect, 1000); // Wait for dynamic content
}
