import '../scss/main.scss';
import { glitchMap } from './utils.js';
import { ScrollAnimations } from './animations.js';

const app = document.getElementById('app');

// Data
const capabilities = [
  { icon: '📷', label: 'Visual Design', desc: 'Award-winning interfaces' },
  { icon: '💻', label: 'Smart Contracts', desc: 'Solidity, security audits' },
  { icon: '⚡', label: 'dApp Engineering', desc: 'Ethereum, Polygon, Base' },
  { icon: '📈', label: 'Growth Systems', desc: 'Viral mechanics, funnels' }
];

const projects = [
  { title: 'ChainFlow', type: 'DeFi Dashboard', tech: 'React, Three.js, Solidity', description: 'Real-time liquidity pool visualization with 3D particle systems', metric: '300% engagement increase' },
  { title: 'MintLab', type: 'NFT Platform', tech: 'Next.js, IPFS, ERC-721', description: 'Generative art minting with on-chain metadata', metric: '10k mints in 48 hours' },
  { title: 'Domain Vault', type: 'Web3 Identity', tech: 'Unstoppable Domains, ENS', description: 'Decentralized identity management system', metric: 'Zero downtime since launch' }
];

const team = [
  { role: 'Founder', skill: 'Vision & Strategy', power: 'Chain-Breaking' },
  { role: 'Lead Engineer', skill: 'Smart Contracts', power: 'Unstoppable Domains' },
  { role: 'Design Lead', skill: 'Web3 UX', power: 'Interface Alchemy' }
];

// FIXED: Exact grid positions for perfect 2x2 alignment
const startPositions = [
  { startX: -400, startY: -400, curveAmpEntry: 200, continueX: 400, continueY: 400, curveAmpExit: -200, rotDir: -1, finalX: -160, finalY: -80 },  // TL
  { startX: -400, startY: 400, curveAmpEntry: -200, continueX: 400, continueY: -400, curveAmpExit: 200, rotDir: 1, finalX: -160, finalY: 80 },   // TR  
  { startX: 400, startY: -400, curveAmpEntry: 200, continueX: -400, continueY: 400, curveAmpExit: -200, rotDir: -1, finalX: 160, finalY: -80 },  // BL
  { startX: 400, startY: 400, curveAmpEntry: -200, continueX: -400, continueY: -400, curveAmpExit: 200, rotDir: 1, finalX: 160, finalY: 80 }     // BR
];

// State
let cursorPos = { x: 0, y: 0 };
let isWeb3 = false;
let lastScrollY = 0;
let scrollVelocity = 0;
let isScrolling = false;
let glitchTimeout = null;
let maxCapabilitiesProgress = 0;
const animations = new ScrollAnimations();

// Initialize animations
animations.init();

// OPTIMIZED Glitch function
const applyGlitch = (text) => {
  if (Math.random() > 0.6) return text;
  const chars = text.split('');
  const glitchCount = Math.floor(Math.random() * 2) + 1;
  for (let i = 0; i < glitchCount; i++) {
    const glitchIndex = Math.floor(Math.random() * chars.length);
    const char = chars[glitchIndex];
    if (glitchMap[char]) {
      chars[glitchIndex] = glitchMap[char];
    }
  }
  return chars.join('');
};

// Store original text
const originalTexts = new Map();

const getGlitchElements = () => 
  document.querySelectorAll('.hero-build, .hero-brave, .project-title, .cta-title, .experience-title, .logo-brave, .logo-allways');

const applyGlitchEffect = () => {
  getGlitchElements().forEach(el => {
    if (!originalTexts.has(el)) {
      originalTexts.set(el, el.textContent);
    }
    
    if (Math.random() > 0.3) {
      const glitchedText = applyGlitch(originalTexts.get(el));
      el.innerHTML = glitchedText.split('').map((char, i) => 
        glitchMap[char] && Math.random() > 0.4
          ? `<span class="glitch-char" style="animation: glitch 0.1s ease-out;">${char}</span>`
          : char
      ).join('');
    }
  });
};

const restoreOriginalText = () => {
  getGlitchElements().forEach(el => {
    if (originalTexts.has(el)) {
      el.textContent = originalTexts.get(el);
    }
  });
};

const renderHTML = () => {
  app.innerHTML = `
    <div class="fixed inset-0 z-0 overflow-hidden pointer-events-none">
      <div class="grid-bg grid-bg-1"></div>
      <div class="grid-bg grid-bg-2"></div>
    </div>

    <div id="cursor" class="cursor-container">
      <svg width="40" height="40" viewBox="0 0 40 40" class="animate-spin-slow">
        <path d="M20 2 L35 12 L35 28 L20 38 L5 28 L5 12 Z" fill="none" stroke="currentColor" stroke-width="1" opacity="0.6"/>
        <path d="M20 2 L20 38 M5 12 L35 28 M35 12 L5 28" stroke="currentColor" stroke-width="0.5" opacity="0.4"/>
        <circle cx="20" cy="2" r="1.5" fill="currentColor" opacity="0.8"/>
        <circle cx="35" cy="12" r="1.5" fill="currentColor" opacity="0.8"/>
        <circle cx="35" cy="28" r="1.5" fill="currentColor" opacity="0.8"/>
        <circle cx="20" cy="38" r="1.5" fill="currentColor" opacity="0.8"/>
        <circle cx="5" cy="28" r="1.5" fill="currentColor" opacity="0.8"/>
        <circle cx="5" cy="12" r="1.5" fill="currentColor" opacity="0.8"/>
      </svg>
    </div>

    <div class="relative z-10" id="main-content">
      <nav class="fixed top-0 w-full z-40 bg-black/50 backdrop-blur-xl border-b border-white/5">
        <div class="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div class="text-2xl font-black tracking-tight lowercase group cursor-pointer" id="logo">
            <span class="logo-allways">allways</span><span class="text-green-400">.</span><span class="logo-brave">brave</span>
          </div>
          <div class="flex gap-8 text-sm">
            <button class="nav-link hover:text-green-400 transition-colors">Work</button>
            <button class="nav-link hover:text-green-400 transition-colors">Capabilities</button>
            <button class="nav-link hover:text-green-400 transition-colors">Contact</button>
          </div>
        </div>
      </nav>

      <section class="h-screen flex items-center justify-center relative" id="hero">
        <div class="relative z-10 max-w-6xl mx-auto px-6 text-center transition-all duration-75 hero-content">
          <div class="mb-6 text-sm tracking-widest text-green-400 uppercase opacity-60 hero-tagline">
            Web3 Development Agency
          </div>
          <h1 class="text-8xl font-black mb-8 tracking-tight leading-none hero-title">
            <span class="hero-build">build</span><br>
            <span class="hero-brave font-black">brave</span>
          </h1>
          <p class="text-xl text-gray-400 max-w-2xl mx-auto mb-12 font-light hero-description">
            We craft interfaces that don't just exist on-chain—<br/>they define what's possible there.
          </p>
          <div id="web3-indicator" class="inline-flex items-center gap-2 text-sm text-green-400 mb-8 opacity-60 hidden">
            <span class="animate-pulse-slow">✨</span>
            <span>Web3 wallet detected - enhanced experience active</span>
          </div>
          <div class="hero-cta">
            <button class="group px-8 py-4 border border-white/20 hover:border-green-400 transition-all hover:shadow-lg hover:shadow-green-400/20">
              <span class="flex items-center gap-2">
                Start a Project
                <span class="arrow-right group-hover:translate-x-1 transition-transform inline-block">→</span>
              </span>
            </button>
          </div>
        </div>
        <div class="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce">
          <span class="scroll-indicator text-white/30 fs-2">⌄</span>
        </div>
      </section>

      <section class="py-32 px-6 border-t border-white/5 relative overflow-hidden" id="capabilities">
        <div class="max-w-7xl mx-auto">
          <h2 class="capabilities-title text-sm tracking-widest text-gray-500 uppercase mb-16">
            Capabilities
          </h2>
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-4xl mx-auto" id="capabilities-grid">
          </div>
        </div>
      </section>

      <section class="py-32 px-6 border-t border-white/5" id="projects">
        <div class="max-w-7xl mx-auto">
          <h2 class="projects-title text-sm tracking-widest text-gray-500 uppercase mb-16">
            Selected Work
          </h2>
          <div class="space-y-32" id="projects-list">
          </div>
        </div>
      </section>

      <section class="py-32 px-6 border-t border-white/5 bg-gradient-to-b from-black via-black to-green-950/5 relative" id="experience">
        <div class="max-w-7xl mx-auto">
          <div class="experience-header text-center mb-16">
            <h2 class="text-sm tracking-widest text-gray-500 uppercase mb-4">Experience</h2>
            <h3 class="text-4xl font-black experience-title">Context-Aware Design</h3>
          </div>
          <div class="max-w-4xl mx-auto aspect-video border border-green-400/30 bg-black/80 backdrop-blur flex items-center justify-center relative overflow-hidden experience-demo">
            <div class="particles absolute inset-0 opacity-20" id="particles"></div>
            <div class="relative z-10 text-center">
              <span class="text-green-400 fs-1 lightning">⚡</span>
              <p class="text-gray-400 text-sm mt-4">
                This space adapts based on your on-chain identity
              </p>
            </div>
          </div>
        </div>
      </section>

      <section class="py-32 px-6 border-t border-white/5 overflow-hidden" id="team">
        <div class="max-w-7xl mx-auto">
          <h2 class="team-title text-sm tracking-widest text-gray-500 uppercase mb-16 text-center">
            The Collective
          </h2>
          <div class="flex gap-8 justify-center items-stretch flex-wrap" id="team-grid">
          </div>
        </div>
      </section>

      <section class="py-32 px-6 border-t border-white/5" id="cta">
        <div class="max-w-4xl mx-auto text-center cta-content">
          <h2 class="text-6xl font-black mb-8 cta-title">
            Lets Build<br/>Something Brave
          </h2>
          <p class="text-xl text-gray-400 mb-12 font-light">
            No forms. No fluff. Just tell us what you're building.
          </p>
          <button class="cta-button group px-12 py-6 bg-green-400 text-black text-lg font-medium hover:bg-green-300 transition-all">
            <span class="flex items-center gap-3">
              Start Conversation
              <span class="arrow-right group-hover:translate-x-2 transition-transform inline-block">→</span>
            </span>
          </button>
        </div>
      </section>

      <footer class="border-t border-white/5 py-12 px-6 bg-black">
        <div class="max-w-7xl mx-auto flex justify-between items-center text-sm text-gray-600 flex-wrap gap-4">
          <div>© 2025 Allways.Brave</div>
          <div class="flex gap-8">
            <span class="footer-link hover:text-green-400 cursor-pointer transition-colors">Twitter</span>
            <span class="footer-link hover:text-green-400 cursor-pointer transition-colors">GitHub</span>
            <span class="footer-link hover:text-green-400 cursor-pointer transition-colors">Farcaster</span>
          </div>
        </div>
      </footer>
    </div>
  `;

  renderCapabilities();
  renderProjects();
  renderTeam();
  createParticles();
};

const renderCapabilities = () => {
  const grid = document.getElementById("capabilities-grid");
  capabilities.forEach((cap, i) => {
    const div = document.createElement("div");
    div.className = "group p-12 border border-white/5 hover:border-green-400/50 transition-all hover:bg-white/5 cursor-pointer capability-card";
    div.dataset.index = i;
    div.innerHTML = `
      <span class="capability-icon mb-6 text-green-400 group-hover:scale-110 transition-transform fs-1 block">${cap.icon}</span>
      <h3 class="text-2xl mb-4 font-light">${cap.label}</h3>
      <p class="text-sm text-gray-500 leading-relaxed">${cap.desc}</p>
    `;
    grid.appendChild(div);
  });
};

const renderProjects = () => {
  const list = document.getElementById('projects-list');
  projects.forEach((project, i) => {
    const div = document.createElement('div');
    div.className = 'group grid md:grid-cols-2 gap-12 items-center project-item';
    div.dataset.index = i;
    div.innerHTML = `
      <div class="order-2 md:order-1 max-w-[500px] project-content">
        <div class="text-xs text-green-400 uppercase tracking-widest mb-3">${project.type}</div>
        <h3 class="text-5xl font-black mb-4 project-title">${project.title}</h3>
        <p class="text-gray-400 mb-6">${project.description}</p>
        <div class="text-sm text-gray-600 mb-6">${project.tech}</div>
        <div class="text-2xl font-light text-green-400">${project.metric}</div>
      </div>
      <div class="order-1 md:order-2 aspect-video bg-gradient-to-br from-green-400/10 to-blue-400/10 border border-white/5 group-hover:border-green-400/50 transition-all flex items-center justify-center relative overflow-hidden max-w-[500px] max-h-[300px] project-image">
        <div class="absolute inset-0 opacity-20 radial-gradient"></div>
        <div class="text-6xl font-light text-white/5 group-hover:text-white/10 transition-colors relative z-10 project-number">${i + 1}</div>
      </div>
    `;
    list.appendChild(div);
  });
};

const renderTeam = () => {
  const grid = document.getElementById('team-grid');
  team.forEach((member, i) => {
    const div = document.createElement('div');
    div.className = 'group border border-white/5 p-8 hover:border-green-400/50 transition-all cursor-pointer w-[300px] flex-shrink-0 team-card';
    div.dataset.index = i;
    div.innerHTML = `
      <div class="aspect-square bg-gradient-to-br from-green-400/20 to-blue-400/20 mb-6 flex items-center justify-center text-6xl font-light text-white/10 relative overflow-hidden team-avatar">
        <div class="absolute inset-0 opacity-30 radial-gradient"></div>
        <span class="relative z-10 team-number">${i + 1}</span>
      </div>
      <div class="team-info">
        <div class="text-xs text-green-400 uppercase tracking-widest mb-2">${member.role}</div>
        <div class="text-xl mb-2 font-light">${member.skill}</div>
        <div class="text-sm text-gray-500">Power: ${member.power}</div>
      </div>
    `;
    grid.appendChild(div);
  });
};

const createParticles = () => {
  const container = document.getElementById('particles');
  if (!container) return;
  for (let i = 0; i < 15; i++) {
    const particle = document.createElement('div');
    particle.className = 'absolute w-1 h-1 bg-green-400 rounded-full animate-pulse-slow';
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.top = `${Math.random() * 100}%`;
    particle.style.animationDelay = `${Math.random() * 3}s`;
    container.appendChild(particle);
  }
};

let rafId;
const renderLoop = () => {
  updateAnimations();
  rafId = requestAnimationFrame(renderLoop);
};

const updateAnimations = () => {
  // Cursor
  const cursor = document.getElementById('cursor');
  if (cursor) {
    cursor.style.left = `${cursorPos.x - 20}px`;
    cursor.style.top = `${cursorPos.y - 20}px`;
    cursor.style.transform = `rotate(${animations.scrollY * 0.5}deg)`;
    cursor.className = `cursor-container ${isWeb3 ? 'text-green-400' : 'text-white'}`;
  }

  // Hero parallax
  const heroContent = document.querySelector('.hero-content');
  if (heroContent) {
    const parallax = animations.getHeroParallax();
    heroContent.style.transform = `translateY(${parallax}px)`;
    heroContent.style.opacity = Math.max(0.2, 1 - animations.scrollY / 800);
  }

  // Background grids
  const gridRotation = animations.getGridRotation();
  const bgParallax = animations.getBgParallax();
  
  const grid1 = document.querySelector('.grid-bg-1');
  const grid2 = document.querySelector('.grid-bg-2');
  if (grid1) {
    grid1.style.transform = `translateY(${bgParallax * 0.2}px) perspective(1000px) rotateX(${gridRotation.rotateX}deg) rotateY(${gridRotation.rotateY}deg)`;
  }
  if (grid2) {
    grid2.style.transform = `translateY(${bgParallax * 0.15}px) perspective(1000px) rotateX(${gridRotation.rotateX * 0.7}deg) rotateY(${gridRotation.rotateY * 0.7}deg)`;
  }

  // PERFECTLY SYNCHRONIZED Capabilities animation
  const capabilitiesProgress = animations.getCapabilitiesProgress(1200);
  
  document.querySelectorAll(".capability-card").forEach((card, i) => {
    const pos = startPositions[i];
    
    let x, y, rotation, scale, opacity;
    
    if (capabilitiesProgress < 0.35) {
      // Entry phase - staggered
      const delay = i * 0.08;
      const entryProgress = Math.max(0, (capabilitiesProgress - delay) / 0.35);
      x = pos.startX * (1 - entryProgress);
      y = pos.startY * (1 - entryProgress) + pos.curveAmpEntry * Math.sin(entryProgress * Math.PI);
      rotation = (1 - entryProgress) * 180 * pos.rotDir;
      scale = 0.8 + entryProgress * 0.2;
      opacity = entryProgress;
    } else if (capabilitiesProgress < 0.65) {
      // HOLD PHASE - ALL 4 CARDS PERFECTLY ALIGNED (200px scroll)
      x = pos.finalX;
      y = pos.finalY;
      rotation = 0;
      scale = 1;
      opacity = 1;
    } else {
      // Exit phase - synchronized
      const exitProgress = Math.max(0, (capabilitiesProgress - 0.65) / 0.35);
      x = pos.finalX + pos.continueX * exitProgress;
      y = pos.finalY + pos.continueY * exitProgress + pos.curveAmpExit * Math.sin(exitProgress * Math.PI);
      rotation = exitProgress * 180 * pos.rotDir;
      scale = 1;
      opacity = Math.max(0, 1 - exitProgress);
    }
    
    card.style.transform = `translate(${x}px, ${y}px) rotate(${rotation}deg) scale(${scale})`;
    card.style.opacity = opacity;
  });

  // Projects animation
  document.querySelectorAll('.project-item').forEach((project, i) => {
    const progress = animations.getProjectProgress(1800 + (i * 600));
    const entryAngle = (1 - progress) * Math.PI * 1.5;
    const entryRadius = (1 - progress) * 150;
    const entryX = Math.cos(entryAngle) * entryRadius * (i % 2 === 0 ? 1 : -1);
    const entryY = Math.sin(entryAngle) * entryRadius;
    const rotation = (1 - progress) * 25 * (i % 2 === 0 ? 1 : -1);
    
    const content = project.querySelector('.project-content');
    const image = project.querySelector('.project-image');
    
    if (content) {
      content.style.transform = `translate(${entryX}px, ${entryY}px) rotate(${rotation}deg)`;
      content.style.opacity = progress;
    }
    if (image) {
      image.style.transform = `translate(${-entryX}px, ${entryY}px) rotate(${-rotation * 0.5}deg)`;
      image.style.opacity = progress;
    }
  });

  // Team animation
  document.querySelectorAll('.team-card').forEach((card, i) => {
    const progress = animations.getTeamProgress(4200);
    const orbitAngle = (1 - progress) * Math.PI * 2 + (i * Math.PI * 2 / 3);
    const orbitRadius = (1 - progress) * 120;
    const orbitX = Math.cos(orbitAngle) * orbitRadius;
    const orbitY = Math.sin(orbitAngle) * orbitRadius;
    const orbitRotation = (1 - progress) * 360;
    
    card.style.transform = `translate(${orbitX}px, ${orbitY}px) rotate(${orbitRotation}deg)`;
    card.style.opacity = progress;
    
    const avatar = card.querySelector('.team-avatar');
    const info = card.querySelector('.team-info');
    if (avatar) avatar.style.transform = `rotate(${-orbitRotation}deg)`;
    if (info) info.style.transform = `rotate(${-orbitRotation}deg)`;
  });

  // CTA animation
  const ctaProgress = animations.getCtaProgress();
  const ctaContent = document.querySelector('.cta-content');
  if (ctaContent) {
    ctaContent.style.transform = `scale(${Math.min(1, 0.8 + (ctaProgress * 0.2))}) rotate(${(1 - ctaProgress) * 5}deg)`;
    ctaContent.style.opacity = ctaProgress;
  }

  // Section titles fade in
  const titlePositions = { 
    'capabilities-title': 600,
    'projects-title': 1400,
    'experience-title': 3200,
    'team-title': 3800 
  };
  Object.entries(titlePositions).forEach(([className, offset]) => {
    const title = document.querySelector(`.${className}`);
    if (title) {
      const opacity = Math.min(1, Math.max(0, (animations.scrollY - offset) / 200));
      title.style.opacity = opacity;
    }
  });
};

const setupEventListeners = () => {
  // Mouse cursor
  document.addEventListener('mousemove', (e) => {
    cursorPos = { x: e.clientX, y: e.clientY };
  });

  // Nav links
  document.querySelectorAll('.nav-link, .footer-link').forEach(link => {
    link.addEventListener('mouseenter', () => link.classList.add('text-green-400'));
    link.addEventListener('mouseleave', () => link.classList.remove('text-green-400'));
  });

  // OPTIMIZED SCROLL DETECTION
  let ticking = false;
  
  const updateScroll = () => {
    const currentScrollY = window.scrollY;
    scrollVelocity = currentScrollY - lastScrollY;
    lastScrollY = currentScrollY;

    if (Math.abs(scrollVelocity) > 2) {
      isScrolling = true;
      applyGlitchEffect();
      
      if (glitchTimeout) clearTimeout(glitchTimeout);
      
      glitchTimeout = setTimeout(() => {
        isScrolling = false;
        restoreOriginalText();
      }, 300);
    }
    
    ticking = false;
  };

  const requestTick = () => {
    if (!ticking) {
      requestAnimationFrame(updateScroll);
      ticking = true;
    }
  };

  window.addEventListener('scroll', requestTick, { passive: true });
};

const detectWeb3 = () => {
  if (typeof window.ethereum !== 'undefined') {
    isWeb3 = true;
    const indicator = document.getElementById('web3-indicator');
    if (indicator) indicator.classList.remove('hidden');
    const grid2 = document.querySelector('.grid-bg-2');
    if (grid2) grid2.classList.add('web3-grid');
  }
};

const init = () => {
  // Add critical CSS
  const style = document.createElement('style');
  style.textContent = `
    .grid-bg { position: absolute; inset: 0; height: 200%; transition: transform 0.3s ease-out; }
    .grid-bg-1 { 
      background-image: linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px);
      background-size: 80px 80px; opacity: 0.025; 
    }
    .grid-bg-2 { 
      background-image: linear-gradient(rgba(255, 255, 255, 0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.08) 1px, transparent 1px);
      background-size: 400px 400px; opacity: 0.015; transition: background-image 0.5s ease, transform 0.3s ease-out;
    }
    .grid-bg-2.web3-grid { 
      background-image: linear-gradient(rgba(34, 197, 94, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(34, 197, 94, 0.1) 1px, transparent 1px);
    }
    @keyframes glitch {
      0% { transform: translate(0); }
      20% { transform: translate(-2px, 2px); }
      40% { transform: translate(-2px, -2px); }
      60% { transform: translate(2px, 2px); }
      80% { transform: translate(2px, -2px); }
      100% { transform: translate(0); }
    }
    .glitch-char {
      display: inline-block;
      animation: glitch 0.1s ease-out;
    }
    .fs-1 { font-size: 3rem; }
    .fs-2 { font-size: 2rem; }
    .radial-gradient { background: radial-gradient(circle at 50% 50%, rgba(34, 197, 94, 0.2), transparent 70%); }
    .cursor-container { pointer-events: none; mix-blend-mode: difference; transition: all 100ms ease; width: 40px; height: 40px; }
    .bg-black\/50 { background-color: rgba(0, 0, 0, 0.5); }
    .backdrop-blur-xl { backdrop-filter: blur(20px); }
    .border-white\/5 { border-color: rgba(255, 255, 255, 0.05); }
  `;
  document.head.appendChild(style);

  renderHTML();
  setupEventListeners();
  detectWeb3();
  renderLoop();
};

// Start the app
init();
