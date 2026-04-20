document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('canvas-container');
  if (!container) return;

  const components = [
    // 3D Microchip
    `<svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="5" y="5" width="30" height="30" fill="#111" stroke="#333" stroke-width="2"/><rect x="10" y="10" width="20" height="20" fill="#222"/><path d="M5 10H0M5 20H0M5 30H0M35 10H40M35 20H40M35 30H40M10 5V0M20 5V0M30 5V0M10 35V40M20 35V40M30 35V40" stroke="#00F0FF" stroke-width="2"/></svg>`,
    // 3D Resistor
    `<svg width="60" height="15" viewBox="0 0 60 15" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M0 7.5H15M45 7.5H60" stroke="#777" stroke-width="3"/><rect x="15" y="2" width="30" height="11" rx="5" fill="#E6C280"/><rect x="20" y="2" width="4" height="11" fill="#FF0000"/><rect x="27" y="2" width="4" height="11" fill="#000000"/><rect x="34" y="2" width="4" height="11" fill="#FF0000"/></svg>`,
    // 3D Capacitor
    `<svg width="20" height="40" viewBox="0 0 20 40" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M6 30V40M14 30V40" stroke="#777" stroke-width="2"/><rect x="2" y="5" width="16" height="25" fill="#00F0FF" rx="2"/><path d="M2 10H18" stroke="#111" stroke-width="2"/><path d="M2 15H18" stroke="#111" stroke-width="2"/><rect x="4" y="0" width="12" height="5" fill="#CCC" rx="2"/></svg>`,
    // 3D LED
    `<svg width="20" height="40" viewBox="0 0 20 40" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M6 25V40M14 25V40" stroke="#777" stroke-width="2"/><path d="M2 15 Q 10 -5 18 15 L18 25 L2 25 Z" fill="#FF003C" opacity="0.8"/><rect x="1" y="23" width="18" height="3" fill="#B3002A"/></svg>`
  ];

  const numElements = 35; // Density
  const fragment = document.createDocumentFragment();
  
  for (let i = 0; i < numElements; i++) {
    const el = document.createElement('div');
    el.innerHTML = components[Math.floor(Math.random() * components.length)];
    el.style.position = 'absolute';
    
    // Random positioning
    const posX = Math.random() * 100;
    const posY = Math.random() * 100;
    el.style.left = `${posX}vw`;
    el.style.top = `${posY}vh`;
    
    // Random depth & scale
    const depth = Math.random();
    const scale = 0.5 + depth * 1.5; 
    const opacity = 0.1 + depth * 0.3;
    
    // Initial rotation
    const rot = Math.random() * 360;
    
    el.style.transform = `scale(${scale}) rotate(${rot}deg)`;
    el.style.opacity = opacity;
    el.style.filter = `drop-shadow(0 0 ${5 * scale}px rgba(0, 240, 255, 0.5)) blur(${depth > 0.6 ? 0 : 1}px)`;
    el.style.willChange = 'transform'; // Performance optimization
    
    // Assign random animation class
    const animType = Math.floor(Math.random() * 3) + 1;
    const duration = 15 + Math.random() * 25; // Slower, premium feel
    const delay = Math.random() * -30; 
    
    el.style.animation = `float${animType} ${duration}s ease-in-out ${delay}s infinite`;
    
    fragment.appendChild(el);
  }

  container.appendChild(fragment);

  // Optimized Energy Streaks
  setInterval(() => {
    if (Math.random() > 0.4 && document.hasFocus()) { // Only generate if tab is active
      const streak = document.createElement('div');
      streak.classList.add('streak');
      streak.style.top = `${Math.random() * 100}vh`;
      document.body.appendChild(streak);
      
      setTimeout(() => streak.remove(), 2500);
    }
  }, 1200);
  
  // High-performance Parallax effect
  let mouseX = 0;
  let mouseY = 0;
  let currentX = 0;
  let currentY = 0;

  window.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX / window.innerWidth - 0.5) * 30; // Max movement
    mouseY = (e.clientY / window.innerHeight - 0.5) * 30;
  });

  function animateParallax() {
    // Smooth easing
    currentX += (mouseX - currentX) * 0.05;
    currentY += (mouseY - currentY) * 0.05;
    
    container.style.transform = `translate(${-currentX}px, ${-currentY}px)`;
    requestAnimationFrame(animateParallax);
  }
  
  animateParallax();
});
