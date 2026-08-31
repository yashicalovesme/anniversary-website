/* ===================================
   PARTICLE SYSTEM & HEART ANIMATION
   =================================== */

class ParticleHeart {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        if (!this.canvas) return;
        
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.backgroundParticles = [];
        this.heartPoints = [];
        this.animationId = null;
        this.isAnimating = true;
        this.time = 0;
        
        this.resizeCanvas();
        this.createHeartPoints();
        this.createParticles();
        this.createBackgroundParticles();
        this.animate();
        
        window.addEventListener('resize', () => this.resizeCanvas());
    }
    
    resizeCanvas() {
        this.canvas.width = this.canvas.offsetWidth;
        this.canvas.height = this.canvas.offsetHeight;
    }
    
    createHeartPoints() {
        this.heartPoints = [];
        const scale = Math.min(this.canvas.width, this.canvas.height) / 400;
        
        for (let t = 0; t < Math.PI * 2; t += 0.02) {
            const x = 16 * Math.pow(Math.sin(t), 3);
            const y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
            
            this.heartPoints.push({
                x: x * scale * 6,
                y: -y * scale * 6
            });
        }
    }
    
    createParticles() {
        this.particles = [];
        const particleCount = this.getParticleCount();
        const centerX = this.canvas.width / 2;
        const centerY = this.canvas.height / 2;
        
        for (let i = 0; i < particleCount; i++) {
            const angle = Math.random() * Math.PI * 2;
            const distance = Math.random() * 300 + 50;
            
            this.particles.push({
                x: centerX + Math.cos(angle) * distance,
                y: centerY + Math.sin(angle) * distance,
                targetX: 0,
                targetY: 0,
                vx: (Math.random() - 0.5) * 2,
                vy: (Math.random() - 0.5) * 2,
                size: Math.random() * 1.5 + 0.5,
                opacity: Math.random() * 0.7 + 0.3,
                targetOpacity: Math.random() * 0.7 + 0.3,
                speed: Math.random() * 2 + 1,
                phase: Math.random() * Math.PI * 2,
                drift: (Math.random() - 0.5) * 0.5,
                color: this.getParticleColor(),
                delay: Math.random() * 2,
                arrived: false
            });
        }
    }
    
    createBackgroundParticles() {
        this.backgroundParticles = [];
        const count = 100;
        
        for (let i = 0; i < count; i++) {
            this.backgroundParticles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                vx: (Math.random() - 0.5) * 0.3,
                vy: (Math.random() - 0.5) * 0.3,
                size: Math.random() * 1 + 0.3,
                opacity: Math.random() * 0.3,
                targetOpacity: Math.random() * 0.3,
                color: this.getParticleColor()
            });
        }
    }
    
    getParticleCount() {
        if (window.innerWidth < 480) return 800;
        if (window.innerWidth < 768) return 1200;
        if (window.innerWidth < 1024) return 1800;
        return 2500;
    }
    
    getParticleColor() {
        const colors = [
            '#ff4f9a',
            '#ff77b7',
            '#ff9ecf',
            '#ffb6d9',
            '#ffd6e8',
            '#ffffff'
        ];
        return colors[Math.floor(Math.random() * colors.length)];
    }
    
    updateParticles() {
        const centerX = this.canvas.width / 2;
        const centerY = this.canvas.height / 2;
        
        this.particles.forEach((particle, index) => {
            if (this.time < particle.delay) {
                particle.arrived = false;
                return;
            }
            
            const heartIndex = index % this.heartPoints.length;
            const heartPoint = this.heartPoints[heartIndex];
            
            particle.targetX = centerX + heartPoint.x;
            particle.targetY = centerY + heartPoint.y;
            
            const dx = particle.targetX - particle.x;
            const dy = particle.targetY - particle.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance < 50) {
                particle.arrived = true;
                particle.vx = dx * 0.05;
                particle.vy = dy * 0.05;
            } else {
                const angle = Math.atan2(dy, dx);
                particle.vx = Math.cos(angle) * particle.speed;
                particle.vy = Math.sin(angle) * particle.speed;
            }
            
            particle.x += particle.vx;
            particle.y += particle.vy;
            
            if (particle.arrived) {
                particle.phase += 0.02;
                particle.x += Math.sin(particle.phase + this.time * 0.005) * particle.drift;
                particle.y += Math.cos(particle.phase + this.time * 0.005) * particle.drift;
                
                // Gentle pulsing
                particle.opacity = particle.targetOpacity + Math.sin(this.time * 0.005 + particle.phase) * 0.1;
            } else {
                particle.opacity = Math.max(0.1, particle.targetOpacity * (1 - (distance / 300)));
            }
        });
    }
    
    updateBackgroundParticles() {
        this.backgroundParticles.forEach(particle => {
            particle.x += particle.vx;
            particle.y += particle.vy;
            
            // Wrap around
            if (particle.x < -10) particle.x = this.canvas.width + 10;
            if (particle.x > this.canvas.width + 10) particle.x = -10;
            if (particle.y < -10) particle.y = this.canvas.height + 10;
            if (particle.y > this.canvas.height + 10) particle.y = -10;
            
            // Gentle opacity change
            particle.opacity = particle.targetOpacity + Math.sin(this.time * 0.003) * 0.1;
        });
    }
    
    drawParticles() {
        this.particles.forEach(particle => {
            this.ctx.fillStyle = this.hexToRgba(particle.color, particle.opacity);
            this.ctx.beginPath();
            this.ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            this.ctx.fill();
            
            // Glow effect for arrived particles
            if (particle.arrived) {
                this.ctx.strokeStyle = this.hexToRgba(particle.color, particle.opacity * 0.5);
                this.ctx.lineWidth = 0.5;
                this.ctx.beginPath();
                this.ctx.arc(particle.x, particle.y, particle.size + 1, 0, Math.PI * 2);
                this.ctx.stroke();
            }
        });
    }
    
    drawBackgroundParticles() {
        this.backgroundParticles.forEach(particle => {
            this.ctx.fillStyle = this.hexToRgba(particle.color, particle.opacity * 0.5);
            this.ctx.beginPath();
            this.ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            this.ctx.fill();
        });
    }
    
    hexToRgba(hex, alpha) {
        const r = parseInt(hex.slice(1, 3), 16);
        const g = parseInt(hex.slice(3, 5), 16);
        const b = parseInt(hex.slice(5, 7), 16);
        return `rgba(${r}, ${g}, ${b}, ${alpha})`;
    }
    
    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Draw background
        this.ctx.fillStyle = 'rgba(3, 1, 5, 0.95)';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.updateBackgroundParticles();
        this.drawBackgroundParticles();
        
        this.updateParticles();
        this.drawParticles();
        
        // Heartbeat effect
        const beatPhase = (this.time * 0.005) % (Math.PI * 2);
        const beatScale = 1 + Math.sin(beatPhase) * 0.01;
        
        this.time += 1;
        
        if (this.isAnimating) {
            this.animationId = requestAnimationFrame(() => this.animate());
        }
    }
    
    createParticleBurst(x, y) {
        const burstCount = 40;
        const centerX = this.canvas.width / 2;
        const centerY = this.canvas.height / 2;
        
        for (let i = 0; i < burstCount; i++) {
            const angle = (i / burstCount) * Math.PI * 2;
            const speed = 3 + Math.random() * 2;
            
            this.particles.push({
                x: centerX,
                y: centerY,
                targetX: centerX + Math.cos(angle) * 100,
                targetY: centerY + Math.sin(angle) * 100,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,
                size: Math.random() * 1.5 + 0.5,
                opacity: 1,
                targetOpacity: 0,
                speed: speed,
                phase: Math.random() * Math.PI * 2,
                drift: (Math.random() - 0.5) * 0.5,
                color: this.getParticleColor(),
                delay: 0,
                arrived: false,
                isBurst: true,
                burstLife: 30
            });
        }
    }
    
    handleHeartClick(x, y) {
        this.createParticleBurst(x, y);
    }
    
    destroy() {
        this.isAnimating = false;
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
        }
    }
}

// ===================================
// HYDRANGEA FLOWER GENERATOR
// ===================================

class HydrangeaFlower {
    constructor(container, x, y, delay = 0) {
        this.container = container;
        this.x = x;
        this.y = y;
        this.delay = delay;
        this.bloomStage = 0;
        this.maxStage = 5;
        this.petalCount = 60;
        this.element = null;
        this.petals = [];
        
        this.createFlower();
    }
    
    createFlower() {
        this.element = document.createElement('div');
        this.element.style.position = 'absolute';
        this.element.style.left = this.x + 'px';
        this.element.style.top = this.y + 'px';
        this.element.style.width = '120px';
        this.element.style.height = '120px';
        this.element.style.opacity = '0';
        this.element.style.transition = 'opacity 0.6s ease-out';
        
        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('viewBox', '0 0 120 120');
        svg.setAttribute('width', '120');
        svg.setAttribute('height', '120');
        
        this.element.appendChild(svg);
        this.container.appendChild(this.element);
        
        this.svg = svg;
        this.bloom();
    }
    
    bloom() {
        setTimeout(() => {
            this.element.style.opacity = '1';
            this.animateBloom();
        }, this.delay * 1000);
    }
    
    animateBloom() {
        for (let i = 0; i < this.petalCount; i++) {
            const petal = this.createPetal(i);
            this.svg.appendChild(petal);
            this.petals.push(petal);
            
            setTimeout(() => {
                petal.style.opacity = '1';
                petal.style.transform = 'scale(1) translate(0, 0)';
            }, (i / this.petalCount) * 400);
        }
    }
    
    createPetal(index) {
        const angle = (index / this.petalCount) * Math.PI * 2;
        const radius = 30 + Math.random() * 15;
        const cx = 60 + Math.cos(angle) * radius;
        const cy = 60 + Math.sin(angle) * radius;
        
        const petal = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        petal.setAttribute('cx', cx);
        petal.setAttribute('cy', cy);
        petal.setAttribute('r', '4');
        petal.setAttribute('fill', this.getFlowerColor());
        petal.style.opacity = '0';
        petal.style.transition = `all ${0.3 + Math.random() * 0.3}s ease-out`;
        petal.style.transform = 'scale(0) translate(' + (Math.random() - 0.5) * 20 + 'px, ' + (Math.random() - 0.5) * 20 + 'px)';
        
        // Add subtle sway animation
        petal.style.animation = `subtle-sway ${2 + Math.random() * 2}s ease-in-out infinite`;
        petal.style.animationDelay = (index / this.petalCount) * 0.5 + 's';
        
        return petal;
    }
    
    getFlowerColor() {
        const colors = [
            '#ffb6d9',
            '#ffd6e8',
            '#ffffff',
            '#ffb6d9',
            '#ffb6d9'
        ];
        return colors[Math.floor(Math.random() * colors.length)];
    }
}

// Add animation keyframes
const styleSheet = document.createElement('style');
styleSheet.textContent = `
    @keyframes subtle-sway {
        0%, 100% { transform: translate(0, 0); }
        25% { transform: translate(2px, -1px); }
        75% { transform: translate(-2px, 1px); }
    }
    
    @keyframes float-away {
        0% {
            opacity: 1;
            transform: translateY(0) translateX(0);
        }
        100% {
            opacity: 0;
            transform: translateY(-50px) translateX(20px) rotate(45deg);
        }
    }
`;
document.head.appendChild(styleSheet);

// ===================================
// FLOATING PETALS
// ===================================

class FloatingPetals {
    constructor(container) {
        this.container = container;
        this.petals = [];
        this.createFloatingPetals();
    }
    
    createFloatingPetals() {
        const petalCount = 15;
        
        for (let i = 0; i < petalCount; i++) {
            setTimeout(() => {
                this.createPetal();
            }, Math.random() * 3000);
        }
        
        // Create new petals periodically
        setInterval(() => {
            if (this.petals.length < petalCount) {
                this.createPetal();
            }
        }, 2000);
    }
    
    createPetal() {
        const petal = document.createElement('div');
        petal.style.position = 'fixed';
        petal.style.width = '8px';
        petal.style.height = '8px';
        petal.style.borderRadius = '50%';
        petal.style.background = this.getRandomPetalColor();
        petal.style.left = Math.random() * 100 + '%';
        petal.style.top = '-10px';
        petal.style.pointerEvents = 'none';
        petal.style.opacity = Math.random() * 0.5 + 0.2;
        petal.style.zIndex = '1';
        petal.style.boxShadow = '0 0 10px ' + this.getRandomPetalColor();
        
        const duration = Math.random() * 3 + 4;
        petal.style.animation = `float-down ${duration}s linear forwards`;
        
        this.container.appendChild(petal);
        
        setTimeout(() => {
            petal.remove();
        }, duration * 1000);
    }
    
    getRandomPetalColor() {
        const colors = [
            '#ff4f9a',
            '#ff77b7',
            '#ffb6d9',
            '#ffd6e8',
            '#ffffff'
        ];
        return colors[Math.floor(Math.random() * colors.length)];
    }
}

// Add float-down animation
const petalStyleSheet = document.createElement('style');
petalStyleSheet.textContent = `
    @keyframes float-down {
        0% {
            opacity: 1;
            transform: translateY(0) translateX(0) rotate(0deg);
        }
        100% {
            opacity: 0;
            transform: translateY(100vh) translateX(50px) rotate(360deg);
        }
    }
`;
document.head.appendChild(petalStyleSheet);
