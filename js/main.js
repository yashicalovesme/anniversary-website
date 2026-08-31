/* ===================================
   MAIN APPLICATION FILE
   =================================== */

const anniversaryConfig = {
    person1: "Saksham",
    person2: "Yashica",
    anniversaryDate: "2026-09-01T00:20:00",
    photos: [
        {
            src: "assets/photos/placeholder.png",
            caption: "That moment ♡"
        },
        {
            src: "assets/photos/placeholder.png",
            caption: "One of my favorites"
        },
        {
            src: "assets/photos/placeholder.png",
            caption: "Still makes me smile"
        },
        {
            src: "assets/photos/placeholder.png",
            caption: "A tiny memory"
        },
        {
            src: "assets/photos/placeholder.png",
            caption: "This one :)"
        }
    ],
    colors: {
        primary: "#ff77b7",
        secondary: "#ffb6d9",
        background: "#030105"
    }
};

// ===================================
// MAIN APPLICATION
// ===================================

class AnniversaryWebsite {
    constructor() {
        this.openingScreen = document.getElementById('opening-screen');
        this.mainWebsite = document.getElementById('main-website');
        this.enterButton = document.getElementById('enter-button');
        this.hydrangeasContainer = document.getElementById('hydrangeas');
        this.secretHydrangea = document.getElementById('secret-hydrangea');
        this.envelope = document.getElementById('envelope');
        this.letterContent = document.getElementById('letter-content');
        this.particleHeart = null;
        this.secretClickCount = 0;
        
        this.init();
    }
    
    init() {
        this.createHydrangeas();
        this.setupEventListeners();
        this.initializeMusic();
        this.createSecretHydrangea();
        this.updateCountdown();
    }
    
    createHydrangeas() {
        const flowerCount = 5;
        const containerWidth = this.hydrangeasContainer.offsetWidth;
        const containerHeight = this.hydrangeasContainer.offsetHeight;
        
        for (let i = 0; i < flowerCount; i++) {
            const x = (containerWidth / (flowerCount + 1)) * (i + 1) - 60;
            const y = containerHeight / 2 - 60;
            const delay = i * 0.3;
            
            new HydrangeaFlower(this.hydrangeasContainer, x, y, delay);
        }
    }
    
    setupEventListeners() {
        this.enterButton.addEventListener('click', () => this.enterMainWebsite());
        
        // Hamburger menu
        const hamburger = document.getElementById('hamburger');
        const navMenu = document.getElementById('nav-menu');
        
        if (hamburger) {
            hamburger.addEventListener('click', () => {
                navMenu.classList.toggle('active');
            });
            
            document.querySelectorAll('.nav-link').forEach(link => {
                link.addEventListener('click', () => {
                    navMenu.classList.remove('active');
                });
            });
        }
        
        // Secret hydrangea clicks
        this.secretHydrangea.addEventListener('click', () => {
            this.secretClickCount++;
            
            if (this.secretClickCount >= 5) {
                this.triggerSecretHydrangea();
                this.secretClickCount = 0;
            }
        });
        
        // Envelope click
        this.envelope.addEventListener('click', () => this.openEnvelope());
        
        // Particle heart canvas interaction
        window.addEventListener('load', () => {
            const canvas = document.getElementById('particle-heart-canvas');
            if (canvas) {
                canvas.addEventListener('click', (e) => {
                    if (this.particleHeart) {
                        const rect = canvas.getBoundingClientRect();
                        const x = e.clientX - rect.left;
                        const y = e.clientY - rect.top;
                        this.particleHeart.handleHeartClick(x, y);
                    }
                });
            }
        });
    }
    
    enterMainWebsite() {
        // Bloom animation for flowers
        const flowers = this.hydrangeasContainer.querySelectorAll('.hydrangeas div');
        flowers.forEach((flower, index) => {
            setTimeout(() => {
                flower.style.animation = 'float-away 0.8s ease-out forwards';
            }, index * 100);
        });
        
        // Create petal burst
        this.createEnterBurst();
        
        // Transition to main website
        setTimeout(() => {
            this.openingScreen.style.opacity = '0';
            this.openingScreen.style.pointerEvents = 'none';
            this.mainWebsite.classList.remove('hidden');
            
            // Initialize particle heart when reaching final section
            this.setupFinalSection();
            
            // Scroll to top
            window.scrollTo(0, 0);
        }, 1000);
    }
    
    createEnterBurst() {
        const containerRect = this.hydrangeasContainer.getBoundingClientRect();
        const x = containerRect.left + containerRect.width / 2;
        const y = containerRect.top + containerRect.height / 2;
        
        for (let i = 0; i < 30; i++) {
            const particle = document.createElement('div');
            particle.style.position = 'fixed';
            particle.style.left = x + 'px';
            particle.style.top = y + 'px';
            particle.style.width = '6px';
            particle.style.height = '6px';
            particle.style.background = '#ff4f9a';
            particle.style.borderRadius = '50%';
            particle.style.pointerEvents = 'none';
            particle.style.boxShadow = '0 0 8px #ff4f9a';
            particle.style.zIndex = '2000';
            
            const angle = (i / 30) * Math.PI * 2;
            const velocity = 4;
            const vx = Math.cos(angle) * velocity;
            const vy = Math.sin(angle) * velocity;
            
            document.body.appendChild(particle);
            
            let life = 0.8;
            const particleInterval = setInterval(() => {
                life -= 0.02;
                particle.style.left = (x + vx * (0.8 - life) * 60) + 'px';
                particle.style.top = (y + vy * (0.8 - life) * 60) + 'px';
                particle.style.opacity = Math.max(0, life / 0.8);
                
                if (life <= 0) {
                    clearInterval(particleInterval);
                    particle.remove();
                }
            }, 16);
        }
    }
    
    setupFinalSection() {
        const finalSection = document.getElementById('final');
        
        // Intersection Observer to initialize particle heart when section comes into view
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !this.particleHeart) {
                    const canvas = document.getElementById('particle-heart-canvas');
                    if (canvas) {
                        this.particleHeart = new ParticleHeart('particle-heart-canvas');
                        observer.unobserve(finalSection);
                    }
                }
            });
        }, { threshold: 0.3 });
        
        observer.observe(finalSection);
    }
    
    createSecretHydrangea() {
        // Create a small hydrangea as a clickable secret
        const flowerSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        flowerSvg.setAttribute('viewBox', '0 0 50 50');
        flowerSvg.setAttribute('width', '40');
        flowerSvg.setAttribute('height', '40');
        
        // Create flower petals
        for (let i = 0; i < 15; i++) {
            const angle = (i / 15) * Math.PI * 2;
            const cx = 25 + Math.cos(angle) * 12;
            const cy = 25 + Math.sin(angle) * 12;
            
            const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
            circle.setAttribute('cx', cx);
            circle.setAttribute('cy', cy);
            circle.setAttribute('r', '3');
            circle.setAttribute('fill', '#ffb6d9');
            circle.style.opacity = '0.7';
            
            flowerSvg.appendChild(circle);
        }
        
        this.secretHydrangea.appendChild(flowerSvg);
    }
    
    triggerSecretHydrangea() {
        // Create blooming animation
        const finalSection = document.getElementById('final');
        const finalContainer = document.querySelector('.final-container');
        
        // Dim the screen
        const overlay = document.createElement('div');
        overlay.style.position = 'fixed';
        overlay.style.top = '0';
        overlay.style.left = '0';
        overlay.style.width = '100%';
        overlay.style.height = '100%';
        overlay.style.background = 'rgba(0, 0, 0, 0.3)';
        overlay.style.zIndex = '999';
        overlay.style.animation = 'fade-in 0.6s ease-out';
        overlay.style.pointerEvents = 'none';
        
        document.body.appendChild(overlay);
        
        // Show secret message
        const secretMessage = document.createElement('div');
        secretMessage.style.position = 'fixed';
        secretMessage.style.top = '50%';
        secretMessage.style.left = '50%';
        secretMessage.style.transform = 'translate(-50%, -50%)';
        secretMessage.style.background = 'rgba(3, 1, 5, 0.95)';
        secretMessage.style.border = '2px solid #ff4f9a';
        secretMessage.style.borderRadius = '20px';
        secretMessage.style.padding = '40px';
        secretMessage.style.textAlign = 'center';
        secretMessage.style.zIndex = '1000';
        secretMessage.style.maxWidth = '500px';
        secretMessage.style.animation = 'message-appear 0.8s ease-out';
        secretMessage.style.boxShadow = '0 0 30px rgba(255, 77, 154, 0.4)';
        
        secretMessage.innerHTML = `
            <h2 style="color: #ff77b7; font-size: 1.8rem; margin-bottom: 20px;">You Found Something...</h2>
            <p style="color: #ffb6d9; font-size: 1.1rem; line-height: 1.6; margin-bottom: 15px;">
                Yashica, you were curious enough to explore everything. ♡
            </p>
            <p style="color: #ff4f9a; font-size: 1.3rem; font-weight: 600; margin-top: 25px;">
                Happy One Month
            </p>
            <p style="color: #ffb6d9; font-size: 1rem; margin-top: 15px;">
                — Saksham
            </p>
        `;
        
        document.body.appendChild(secretMessage);
        
        // Close on click
        const closeSecret = () => {
            overlay.style.animation = 'fade-out 0.6s ease-out forwards';
            secretMessage.style.animation = 'message-disappear 0.6s ease-out forwards';
            
            setTimeout(() => {
                overlay.remove();
                secretMessage.remove();
                document.body.removeEventListener('click', closeSecret);
            }, 600);
        };
        
        setTimeout(() => {
            document.body.addEventListener('click', closeSecret);
        }, 500);
    }
    
    openEnvelope() {
        const envelopeFront = this.envelope.querySelector('.envelope-front');
        const letterContentDiv = this.letterContent;
        
        // Hide envelope, show letter
        envelopeFront.style.opacity = '0';
        envelopeFront.style.pointerEvents = 'none';
        letterContentDiv.classList.remove('hidden');
        
        // Create background overlay
        const overlay = document.createElement('div');
        overlay.style.position = 'fixed';
        overlay.style.top = '0';
        overlay.style.left = '0';
        overlay.style.width = '100%';
        overlay.style.height = '100%';
        overlay.style.background = 'rgba(0, 0, 0, 0.5)';
        overlay.style.zIndex = '1999';
        overlay.style.animation = 'fade-in 0.6s ease-out';
        
        document.body.appendChild(overlay);
        
        // Close letter on overlay click
        overlay.addEventListener('click', () => {
            this.closeEnvelope(overlay);
        });
    }
    
    closeEnvelope(overlay) {
        const letterContentDiv = this.letterContent;
        const envelopeFront = this.envelope.querySelector('.envelope-front');
        
        letterContentDiv.classList.add('hidden');
        envelopeFront.style.opacity = '1';
        envelopeFront.style.pointerEvents = 'auto';
        
        overlay.style.animation = 'fade-out 0.6s ease-out forwards';
        
        setTimeout(() => {
            overlay.remove();
        }, 600);
    }
    
    initializeMusic() {
        const musicButton = document.getElementById('music-button');
        const audio = document.getElementById('background-music');
        
        if (musicButton && audio) {
            let isPlaying = false;
            
            musicButton.addEventListener('click', () => {
                if (isPlaying) {
                    audio.pause();
                    musicButton.style.opacity = '0.5';
                    isPlaying = false;
                } else {
                    audio.play().catch(() => {
                        // Autoplay blocked, silently fail
                    });
                    musicButton.style.opacity = '1';
                    isPlaying = true;
                }
            });
        }
    }
    
    updateCountdown() {
        const targetDate = new Date(anniversaryConfig.anniversaryDate).getTime();
        
        const updateDisplay = () => {
            const now = new Date().getTime();
            const difference = targetDate - now;
            
            if (difference > 0) {
                const days = Math.floor(difference / (1000 * 60 * 60 * 24));
                const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
                const minutes = Math.floor((difference / 1000 / 60) % 60);
                const seconds = Math.floor((difference / 1000) % 60);
                
                // You can display this in the opening screen if needed
                console.log(`Countdown: ${days}d ${hours}h ${minutes}m ${seconds}s`);
            }
        };
        
        updateDisplay();
        setInterval(updateDisplay, 1000);
    }
}

// ===================================
// ANIMATION KEYFRAMES
// ===================================

const globalStyles = document.createElement('style');
globalStyles.textContent = `
    @keyframes fade-in {
        from {
            opacity: 0;
        }
        to {
            opacity: 1;
        }
    }
    
    @keyframes fade-out {
        from {
            opacity: 1;
        }
        to {
            opacity: 0;
        }
    }
    
    @keyframes message-appear {
        from {
            opacity: 0;
            transform: translate(-50%, -60%);
        }
        to {
            opacity: 1;
            transform: translate(-50%, -50%);
        }
    }
    
    @keyframes message-disappear {
        from {
            opacity: 1;
            transform: translate(-50%, -50%);
        }
        to {
            opacity: 0;
            transform: translate(-50%, -40%);
        }
    }
`;
document.head.appendChild(globalStyles);

// ===================================
// INITIALIZE ON LOAD
// ===================================

document.addEventListener('DOMContentLoaded', () => {
    window.anniversaryWebsite = new AnniversaryWebsite();
    
    // Initialize floating petals
    new FloatingPetals(document.body);
});

// ===================================
// SMOOTH SCROLL BEHAVIOR
// ===================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// ===================================
// RESPONSIVE ADJUSTMENTS
// ===================================

window.addEventListener('resize', () => {
    if (window.anniversaryWebsite && window.anniversaryWebsite.particleHeart) {
        window.anniversaryWebsite.particleHeart.resizeCanvas();
    }
});

// ===================================
// PERFORMANCE OPTIMIZATION
// ===================================

// Reduce animations on mobile
if (window.innerWidth < 768) {
    document.documentElement.style.setProperty('--transition', 'all 0.2s ease');
}

// Detect reduced motion preference
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.documentElement.style.setProperty('--smooth-transition', 'none');
    document.documentElement.style.setProperty('--transition', 'none');
}
