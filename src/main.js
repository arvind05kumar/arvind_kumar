import './style.css'
import Matter from 'matter-js';

// --- Data ---
const portfolioData = {
  hero: {
    title: "Digital Reality",
    subtitle: "Full Stack Developer | Data Scientist | GenAI & IoT Innovator",
    cta: "Explore the Void"
  },
  skills: [
    { category: "App Architecture", role: "Full Stack Engineering", desc: "Building scalable, high-performance web apps with React, Next.js, and Node.js ecosystems.", icon: "ri-server-line" },
    { category: "Data Science", role: "Data Science & Analytics", desc: "Transforming data into actionable insights using Python, machine learning, and modern analytics tools to build intelligent, data-driven solutions.", icon: "ri-brain-line" },
    { category: "Interactive Design", role: "Creative Development", desc: "Crafting immersive user experiences using Three.js, Canvas animations, and modern CSS.", icon: "ri-magic-line" }
  ],
  about: {
    bio: "I am a multidisciplinary technologist who bridges the gap between functional code and aesthetic design. With a deep understanding of AI, I leverage modern tools to build systems that are not just efficient but intelligent.",
    stats: [
      { label: "Years Exp", value: "02+" },
      { label: "Projects", value: "20+" }
    ]
  },
  projects: [
    {
      title: "MarkX",
      desc: "AI-powered automated answer sheet evaluation system. Built for the Gen AI Hackathon, it streamlines grading with high precision using Gemini Models.",
      tags: ["Gen AI", "React", "Gemini API", "Hackathon"],
      link: "https://github.com/arvind05kumar/MarkX",
      image: "/markx-thumb.png"
    },
    {
      title: "Startup Bingo",
      desc: "A fun, gamified way to track startup clichés and milestones. Engaging interface designed to entertain entrepreneurs and developers alike.",
      tags: ["JavaScript", "HTML5", "CSS3", "Gamification"],
      link: "https://github.com/arvind05kumar/Startup-Bingo",
      image: "/startup-bingo-thumb.png"
    },
    {
      title: "NextGen Kishan",
      desc: "Smart agricultural solution empowering farmers with AI-driven insights. Features weather tracking, crop disease detection, and yield prediction.",
      tags: ["AgriTech", "IoT", "AI", "Mobile App"],
      link: "https://github.com/arvind05kumar/NextGen_Kishan",
      image: "/nextgen-kishan-thumb.png"
    },
    {
      title: "TechBingo Xception",
      desc: "An exclusive tech-driven bingo platform for hackathons. Integrates coding challenges with classic bingo mechanics for a unique competitive experience.",
      tags: ["Event Tech", "React", "Firebase", "Gamification"],
      link: "https://github.com/arvind05kumar/techbingo-xception",
      image: "/techbingo-xception-thumb.png"
    },
    {
      title: "AI Smart Helmet",
      desc: "An IoT-enabled safety helmet developed at IIT Patna Hackathon. Features accident detection, alcohol monitoring, and emergency SOS alerts.",
      tags: ["IoT", "Python", "Sensors", "IIT Patna"],
      link: "https://github.com/arvind05kumar/AI-Helmet-IITP",
      image: "/ai-helmet-thumb.png",
      imgAlign: "center"
    },
    {
      title: "Xception Event Portal",
      desc: "The official full-stack web portal for the college technical fest 'Xception'. handled registrations, event scheduling, and live updates for thousands of students.",
      tags: ["Full Stack", "React", "Node.js", "Event Management"],
      link: "https://github.com/arvind05kumar/Xception",
      image: "/xception-event-thumb.png",
      imgAlign: "center"
    }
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
    <h1 class="glitch" data-text="ARVIND">Arvind Kumar</h1>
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
        <img src="/about-avatar.jpeg" alt="Digital Avatar" class="about-img" />
      </div>
    </div>
  </section>

  <section id="thinking">
    <h2 class="section-title reveal">MY VIEW</h2>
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
          <p style="color: var(--text-secondary); font-size: 0.9rem;">${skill.desc}</p>
        </div>
      `).join('')}
    </div>
  </section>

  <section id="projects">
    <h2 class="section-title reveal">NOTABLE PROJECTS</h2>
    <div class="tile-grid">
      ${portfolioData.projects.map((proj, i) => `
        <div class="project-card reveal" style="transition-delay: ${i * 100}ms" onclick="window.open('${proj.link}', '_blank')">
          <div class="project-img" style="background-image: url('${proj.image}'); background-position: ${proj.imgAlign || 'center top'};">
             <div class="project-overlay"><i class="ri-arrow-right-up-line" style="font-size: 3rem; color: #fff;"></i></div>
          </div>
          <div class="project-content">
            <h3 class="project-title">${proj.title}</h3>
            <p style="color: var(--text-secondary); font-size: 0.9rem;">${proj.desc}</p>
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
        <p style="color: var(--text-secondary); margin-bottom: 2rem; max-width: 400px; line-height: 1.6;">
          Detailed breakdown of my professional experience, skills, and academic milestones.
        </p>
        <a href="/Arvind_IIT_Patna_Resume.pdf" download="Arvind_Kumar_Resume.pdf" class="resume-btn">Download PDF</a>
      </div>
      <div class="resume-right">
        <div class="gallery-container">
            <div class="gallery-stack">
              <img src="/gallery-1.jpg" class="gallery-img" alt="Moment 1">
              <img src="/gallery-2.jpg" class="gallery-img" alt="Moment 2">
              <img src="/gallery-3.jpg" class="gallery-img" alt="Moment 3">
              <img src="/gallery-4.jpg" class="gallery-img" alt="Moment 4">
              <img src="/gallery-5.png" class="gallery-img" alt="Moment 5">
            </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Contact Section (New Tile) -->
  <section id="contact-me" class="contact-section reveal">
      <div class="contact-container">
        <h2 style="font-family: var(--font-display); font-size: 3rem; margin-bottom: 1rem; text-align: center;">SAY HELLO</h2>
        <p style="color: var(--text-secondary); text-align: center; margin-bottom: 2rem;">Got a project in mind? Let's build something extraordinary.</p>
        <form id="contact-form" class="contact-form-full">
            <div class="form-row">
                <input type="text" id="name" name="name" placeholder="Your Name" required>
                <input type="email" id="email" name="email" placeholder="Your Email" required>
            </div>
            <textarea id="message" name="message" rows="5" placeholder="Your Message" required></textarea>
            <button type="submit" class="resume-btn" style="align-self: center; margin-top: 1rem;">Send Message</button>
            <p id="form-status" style="margin-top: 1rem; font-size: 0.9rem; text-align: center;"></p>
        </form>
      </div>
  </section>

  <footer id="connect">
    <div class="footer-col" style="flex:1;">
      <h3>LET'S CONNECT</h3>
      <div class="social-links">
        <a href="https://www.linkedin.com/in/arvind-kumar-a200b8330/" target="_blank"><i class="ri-linkedin-fill"></i></a>
        <a href="https://github.com/arvind05kumar" target="_blank"><i class="ri-github-fill"></i></a>
        <a href="#" target="_blank"><i class="ri-instagram-fill"></i></a>
      </div>
    </div>
    <div class="footer-col" style="text-align: right;">
      <p style="font-family: var(--font-mono); color: #555;">&copy; 2025 Arvind Kumar<br>All Rights Reserved</p>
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
      <a href="#projects" class="nav-link">Projects</a>
    </div>
    <button id="theme-toggle" class="nav-link" aria-label="Toggle Theme" style="background:transparent; border:none; cursor:pointer; font-size: 1.2rem; display:flex; align-items:center;">
      <i class="ri-sun-line"></i>
    </button>
    <a href="#resume" class="nav-cta">Connect</a>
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

// Check if light mode
const isLightMode = () => document.documentElement.getAttribute('data-theme') === 'light';

class NebulaCloud {
  constructor() {
    this.x = Math.random() * w;
    this.y = Math.random() * h;
    this.radius = Math.random() * 300 + 200;
    this.vx = (Math.random() - 0.5) * 0.2;
    this.vy = (Math.random() - 0.5) * 0.2;
    this.updateColor();
  }

  updateColor() {
    if (isLightMode()) {
      // Soft Watercolor/Aurora style for Light Mode
      this.color = Math.random() > 0.5
        ? 'rgba(0, 172, 172, 0.08)'  // Soft Teal
        : 'rgba(214, 0, 214, 0.08)'; // Soft Magenta
    } else {
      // Neon Nebula for Dark Mode
      this.color = Math.random() > 0.5
        ? 'rgba(0, 255, 255, 0.15)'
        : 'rgba(255, 0, 255, 0.15)';
    }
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

// Re-init logic when theme changes to update colors immediately
function updateThemeColors() {
  manyClouds.forEach(c => c.updateColor());
}

function loop() {
  ctx.clearRect(0, 0, w, h);

  // Draw Nebula
  // Light Mode requires normal blending for visible colors on white background
  // Dark Mode uses screen for additive glow
  ctx.globalCompositeOperation = isLightMode() ? 'source-over' : 'screen';
  manyClouds.forEach(c => { c.update(); c.draw(); });

  // Draw Particles
  ctx.globalCompositeOperation = 'source-over';
  particles.forEach(p => { p.up(); p.draw() });

  // Draw Connections
  ctx.strokeStyle = isLightMode() ? 'rgba(0,0,0,0.05)' : 'rgba(255,255,255,0.03)';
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
// --- EmailJS Logic ---
import emailjs from '@emailjs/browser';

// Initialize EmailJS
emailjs.init("S4g9xONfmt-3G1k-3");

const contactForm = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    formStatus.innerText = "Sending...";
    formStatus.style.color = "#ccc";

    emailjs.sendForm('service_xh4v0s8', 'template_fblxgzn', contactForm)
      .then(() => {
        formStatus.style.color = "var(--accent-1)";
        formStatus.innerText = "Message Sent Successfully! 🚀";
        contactForm.reset();
      }, (err) => {
        formStatus.style.color = "#ff4444";
        formStatus.innerText = "Failed to send message. Please try again.";
        console.error('EmailJS Error:', err);
      });
  });
}

// --- Theme Toggle Logic ---
const themeToggleBtn = document.getElementById('theme-toggle');
if (themeToggleBtn) {
  const themeIcon = themeToggleBtn.querySelector('i');

  // Check Local Storage
  const currentTheme = localStorage.getItem('theme');
  if (currentTheme) {
    document.documentElement.setAttribute('data-theme', currentTheme);
    if (currentTheme === 'light') {
      themeIcon.classList.replace('ri-sun-line', 'ri-moon-fill');
    }
  }

  themeToggleBtn.addEventListener('click', () => {
    let theme = document.documentElement.getAttribute('data-theme');
    if (theme === 'light') {
      document.documentElement.setAttribute('data-theme', 'dark');
      localStorage.setItem('theme', 'dark');
      themeIcon.classList.replace('ri-moon-fill', 'ri-sun-line');
    } else {
      document.documentElement.setAttribute('data-theme', 'light');
      localStorage.setItem('theme', 'light');
      themeIcon.classList.replace('ri-sun-line', 'ri-moon-fill');
    }
    updateThemeColors(); // Update canvas colors immediately
  });
}
