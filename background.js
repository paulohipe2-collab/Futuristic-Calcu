// Enhanced particle background with stars and nebula effect
const canvas = document.getElementById("bgCanvas");
if (canvas) {
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  // Particle systems
  const particles = [];
  const stars = [];
  const floatingOrbs = [];
  
  const colors = ["#00e6ff", "#00bfff", "#0080ff", "#0040ff", "#00ffff"];
  const particleCount = 150;
  const starCount = 200;
  const orbCount = 8;

  // Particle class with glow
  class Particle {
    constructor() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.radius = Math.random() * 2.5 + 0.5;
      this.color = colors[Math.floor(Math.random() * colors.length)];
      this.dx = (Math.random() - 0.5) * 0.6;
      this.dy = (Math.random() - 0.5) * 0.6;
      this.opacity = Math.random() * 0.5 + 0.3;
    }

    draw() {
      ctx.save();
      ctx.globalAlpha = this.opacity;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = this.color;
      ctx.shadowBlur = 8;
      ctx.shadowColor = this.color;
      ctx.fill();
      ctx.restore();
    }

    update() {
      this.x += this.dx;
      this.y += this.dy;

      if (this.x < 0 || this.x > canvas.width) this.dx *= -1;
      if (this.y < 0 || this.y > canvas.height) this.dy *= -1;
    }
  }

  // Star class - twinkling stars
  class Star {
    constructor() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.radius = Math.random() * 1.5;
      this.opacity = Math.random();
      this.twinkleSpeed = Math.random() * 0.02 + 0.01;
      this.growing = Math.random() > 0.5;
    }

    draw() {
      ctx.save();
      ctx.globalAlpha = this.opacity;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = "#ffffff";
      ctx.shadowBlur = 3;
      ctx.shadowColor = "#ffffff";
      ctx.fill();
      ctx.restore();
    }

    update() {
      if (this.growing) {
        this.opacity += this.twinkleSpeed;
        if (this.opacity >= 1) this.growing = false;
      } else {
        this.opacity -= this.twinkleSpeed;
        if (this.opacity <= 0.2) this.growing = true;
      }
    }
  }

  // Floating orb class - large glowing orbs
  class FloatingOrb {
    constructor() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.radius = Math.random() * 40 + 30;
      this.color = colors[Math.floor(Math.random() * colors.length)];
      this.dx = (Math.random() - 0.5) * 0.3;
      this.dy = (Math.random() - 0.5) * 0.3;
      this.opacity = Math.random() * 0.1 + 0.05;
    }

    draw() {
      ctx.save();
      ctx.globalAlpha = this.opacity;
      
      // Create radial gradient for glow effect
      const gradient = ctx.createRadialGradient(
        this.x, this.y, 0,
        this.x, this.y, this.radius
      );
      gradient.addColorStop(0, this.color);
      gradient.addColorStop(1, 'transparent');
      
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = gradient;
      ctx.fill();
      ctx.restore();
    }

    update() {
      this.x += this.dx;
      this.y += this.dy;

      if (this.x < -this.radius) this.x = canvas.width + this.radius;
      if (this.x > canvas.width + this.radius) this.x = -this.radius;
      if (this.y < -this.radius) this.y = canvas.height + this.radius;
      if (this.y > canvas.height + this.radius) this.y = -this.radius;
    }
  }

  // Create particles
  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }

  // Create stars
  for (let i = 0; i < starCount; i++) {
    stars.push(new Star());
  }

  // Create floating orbs
  for (let i = 0; i < orbCount; i++) {
    floatingOrbs.push(new FloatingOrb());
  }

  // Draw connections between nearby particles
  function connectParticles() {
    const connectionDistance = 120;
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < connectionDistance) {
          ctx.save();
          ctx.globalAlpha = 0.1 * (1 - distance / connectionDistance);
          ctx.beginPath();
          ctx.strokeStyle = '#00e6ff';
          ctx.lineWidth = 0.5;
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
          ctx.restore();
        }
      }
    }
  }

  // Animation loop
  function animate() {
    // Create dark space background with gradient
    const bgGradient = ctx.createRadialGradient(
      canvas.width / 2, canvas.height / 2, 0,
      canvas.width / 2, canvas.height / 2, canvas.width / 2
    );
    bgGradient.addColorStop(0, '#0a0e27');
    bgGradient.addColorStop(1, '#000010');
    ctx.fillStyle = bgGradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw and update floating orbs (background layer)
    floatingOrbs.forEach(orb => {
      orb.update();
      orb.draw();
    });

    // Draw and update stars
    stars.forEach(star => {
      star.update();
      star.draw();
    });

    // Draw connections
    connectParticles();

    // Draw and update particles
    particles.forEach(particle => {
      particle.update();
      particle.draw();
    });

    requestAnimationFrame(animate);
  }

  animate();

  // Resize handler
  window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  });
}