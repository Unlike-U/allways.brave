export class ScrollAnimations {
  constructor() {
    this.scrollY = 0;
    this.windowHeight = window.innerHeight;
    this.init();
  }

  init() {
    this.updateWindowHeight();
    window.addEventListener('scroll', () => this.updateScroll());
    window.addEventListener('resize', () => this.updateWindowHeight());
  }

  updateScroll() {
    this.scrollY = window.scrollY;
  }

  updateWindowHeight() {
    this.windowHeight = window.innerHeight;
  }

  // Hero parallax
  getHeroParallax() {
    return Math.min(300, this.scrollY * 0.3);
  }

  getBgParallax() {
    return this.scrollY * 0.15;
  }

  // Grid rotation animation
  getGridRotation() {
    const section = Math.floor(this.scrollY / 1000);
    const sectionProgress = (this.scrollY % 1000) / 1000;
    const rotationPatterns = [
      { rotateX: sectionProgress * 15, rotateY: 0 },
      { rotateX: 0, rotateY: sectionProgress * 20 },
      { rotateX: sectionProgress * 10, rotateY: sectionProgress * 15 },
      { rotateX: sectionProgress * -12, rotateY: 0 },
      { rotateX: 0, rotateY: sectionProgress * -18 },
      { rotateX: sectionProgress * 8, rotateY: sectionProgress * -10 }
    ];
    return rotationPatterns[section % rotationPatterns.length];
  }

  // CTA progress
  getCtaProgress(ctaTop = 5000) {
    const viewportCenter = this.scrollY + this.windowHeight / 2;
    const ctaDistance = viewportCenter - ctaTop;
    
    if (ctaDistance < -500) return 0;
    if (ctaDistance < 0) return (ctaDistance + 500) / 500;
    if (ctaDistance < 200) return 1;
    if (ctaDistance < 600) return 1 - ((ctaDistance - 200) / 400);
    return 0;
  }

  // Capabilities animation
  getCapabilitiesProgress(sectionTop = 900, index) {
    const viewportCenter = this.scrollY + this.windowHeight / 2;
    const distanceFromCenter = viewportCenter - sectionTop;
    
    if (distanceFromCenter < -400) return 0;
    if (distanceFromCenter < 0) return (distanceFromCenter + 400) / 400;
    if (distanceFromCenter < 200) return 1;
    if (distanceFromCenter < 600) return 1 - ((distanceFromCenter - 200) / 400);
    return 0;
  }

  // Projects animation
  getProjectProgress(projectTop, index) {
    const viewportCenter = this.scrollY + this.windowHeight / 2;
    const distanceFromCenter = viewportCenter - projectTop;
    
    if (distanceFromCenter < -500) return 0;
    if (distanceFromCenter < 0) return (distanceFromCenter + 500) / 500;
    if (distanceFromCenter < 200) return 1;
    if (distanceFromCenter < 600) return 1 - ((distanceFromCenter - 200) / 400);
    return 0;
  }

  // Team animation
  getTeamProgress(sectionTop = 4200) {
    const viewportCenter = this.scrollY + this.windowHeight / 2;
    const distanceFromCenter = viewportCenter - sectionTop;
    
    if (distanceFromCenter < -700) return 0;
    if (distanceFromCenter < -100) return (distanceFromCenter + 700) / 600;
    if (distanceFromCenter < 400) return 1;
    if (distanceFromCenter < 1000) return 1 - ((distanceFromCenter - 400) / 600);
    return 0;
  }
}
