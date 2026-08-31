/* ===================================
   MINI GAMES
   =================================== */

class GameManager {
    constructor() {
        this.currentGame = null;
        this.modal = document.getElementById('game-modal');
        this.closeButton = document.querySelector('.close-modal');
        
        this.setupEventListeners();
    }
    
    setupEventListeners() {
        document.querySelectorAll('.game-start-button').forEach(button => {
            button.addEventListener('click', (e) => {
                const gameType = button.dataset.game;
                this.startGame(gameType);
            });
        });
        
        this.closeButton.addEventListener('click', () => {
            this.closeGame();
        });
        
        this.modal.addEventListener('click', (e) => {
            if (e.target === this.modal) {
                this.closeGame();
            }
        });
    }
    
    startGame(gameType) {
        if (gameType === 'catch-hearts') {
            this.currentGame = new CatchHeartsGame();
        } else if (gameType === 'memory-match') {
            this.currentGame = new MemoryMatchGame();
        } else if (gameType === 'hidden-heart') {
            this.currentGame = new HiddenHeartGame();
        }
        
        this.showModal();
    }
    
    showModal() {
        this.modal.classList.remove('hidden');
    }
    
    closeGame() {
        this.modal.classList.add('hidden');
        if (this.currentGame) {
            this.currentGame.cleanup();
            this.currentGame = null;
        }
    }
    
    showRewardLetter(title, message, gameType) {
        // Create reward modal
        const rewardModal = document.createElement('div');
        rewardModal.className = 'reward-modal';
        rewardModal.style.position = 'fixed';
        rewardModal.style.top = '0';
        rewardModal.style.left = '0';
        rewardModal.style.width = '100%';
        rewardModal.style.height = '100%';
        rewardModal.style.background = 'rgba(0, 0, 0, 0.7)';
        rewardModal.style.display = 'flex';
        rewardModal.style.alignItems = 'center';
        rewardModal.style.justifyContent = 'center';
        rewardModal.style.zIndex = '3000';
        rewardModal.style.animation = 'fade-in 0.5s ease-out';
        
        // Reward content
        const rewardContent = document.createElement('div');
        rewardContent.style.background = 'linear-gradient(135deg, #ff77b7, #ffb6d9)';
        rewardContent.style.borderRadius = '20px';
        rewardContent.style.padding = '50px';
        rewardContent.style.maxWidth = '600px';
        rewardContent.style.width = '90%';
        rewardContent.style.maxHeight = '80vh';
        rewardContent.style.overflow = 'auto';
        rewardContent.style.boxShadow = '0 20px 60px rgba(255, 77, 154, 0.5)';
        rewardContent.style.textAlign = 'center';
        rewardContent.style.animation = 'message-appear 0.6s ease-out';
        
        // Title
        const titleEl = document.createElement('h2');
        titleEl.textContent = title;
        titleEl.style.color = '#fff';
        titleEl.style.fontSize = '2.5rem';
        titleEl.style.marginBottom = '20px';
        titleEl.style.textShadow = '0 2px 10px rgba(0, 0, 0, 0.2)';
        
        // Message
        const messageEl = document.createElement('p');
        messageEl.textContent = message;
        messageEl.style.color = '#fff';
        messageEl.style.fontSize = '1.1rem';
        messageEl.style.lineHeight = '1.8';
        messageEl.style.marginBottom = '30px';
        messageEl.style.textShadow = '0 1px 5px rgba(0, 0, 0, 0.1)';
        
        // Close button
        const closeBtn = document.createElement('button');
        closeBtn.textContent = '✨ Continue ✨';
        closeBtn.style.background = '#fff';
        closeBtn.style.color = '#ff4f9a';
        closeBtn.style.border = 'none';
        closeBtn.style.padding = '15px 40px';
        closeBtn.style.fontSize = '1rem';
        closeBtn.style.fontWeight = '700';
        closeBtn.style.borderRadius = '50px';
        closeBtn.style.cursor = 'pointer';
        closeBtn.style.transition = 'all 0.3s ease';
        closeBtn.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.2)';
        
        closeBtn.addEventListener('mouseover', () => {
            closeBtn.style.transform = 'scale(1.05)';
        });
        
        closeBtn.addEventListener('mouseout', () => {
            closeBtn.style.transform = 'scale(1)';
        });
        
        closeBtn.addEventListener('click', () => {
            rewardModal.style.animation = 'fade-out 0.5s ease-out forwards';
            setTimeout(() => {
                rewardModal.remove();
            }, 500);
        });
        
        rewardContent.appendChild(titleEl);
        rewardContent.appendChild(messageEl);
        rewardContent.appendChild(closeBtn);
        rewardModal.appendChild(rewardContent);
        document.body.appendChild(rewardModal);
    }
}

// ===================================
// CATCH THE HEARTS GAME
// ===================================

class CatchHeartsGame {
    constructor() {
        this.container = document.getElementById('catch-container');
        this.scoreDisplay = document.getElementById('catch-score');
        this.timeDisplay = document.getElementById('catch-time');
        this.resultDiv = document.getElementById('catch-result');
        this.gameContent = document.getElementById('catch-hearts-game');
        
        this.score = 0;
        this.timeLeft = 30;
        this.targetScore = 10;
        this.hearts = [];
        this.gameActive = true;
        
        this.gameContent.classList.remove('hidden');
        this.resultDiv.classList.add('hidden');
        this.container.innerHTML = '';
        
        this.startGame();
    }
    
    startGame() {
        this.spawnHeart();
        
        this.timerInterval = setInterval(() => {
            this.timeLeft--;
            this.timeDisplay.textContent = this.timeLeft;
            
            if (this.timeLeft <= 0) {
                this.endGame();
            }
        }, 1000);
    }
    
    spawnHeart() {
        if (!this.gameActive) return;
        
        const heart = document.createElement('div');
        heart.className = 'heart-object';
        heart.textContent = '♡';
        
        const x = Math.random() * (this.container.offsetWidth - 40);
        const y = Math.random() * (this.container.offsetHeight - 40);
        
        heart.style.left = x + 'px';
        heart.style.top = y + 'px';
        
        heart.addEventListener('click', (e) => {
            e.stopPropagation();
            this.catchHeart(heart);
        });
        
        this.container.appendChild(heart);
        this.hearts.push(heart);
        
        // Remove heart after 2 seconds if not caught
        setTimeout(() => {
            if (heart.parentNode) {
                heart.remove();
            }
        }, 2000);
    }
    
    catchHeart(heart) {
        heart.style.animation = 'heart-burst 0.6s ease-out forwards';
        
        // Create burst particles
        this.createBurstParticles(heart);
        
        this.score++;
        this.scoreDisplay.textContent = this.score;
        
        setTimeout(() => {
            heart.remove();
        }, 600);
        
        if (this.score >= this.targetScore) {
            this.endGame();
        } else {
            this.spawnHeart();
        }
    }
    
    createBurstParticles(heart) {
        const rect = heart.getBoundingClientRect();
        const containerRect = this.container.getBoundingClientRect();
        
        const x = rect.left - containerRect.left + 20;
        const y = rect.top - containerRect.top + 20;
        
        for (let i = 0; i < 8; i++) {
            const particle = document.createElement('div');
            particle.style.position = 'absolute';
            particle.style.left = x + 'px';
            particle.style.top = y + 'px';
            particle.style.width = '6px';
            particle.style.height = '6px';
            particle.style.background = '#ff4f9a';
            particle.style.borderRadius = '50%';
            particle.style.pointerEvents = 'none';
            particle.style.boxShadow = '0 0 5px #ff4f9a';
            
            const angle = (i / 8) * Math.PI * 2;
            const velocity = 3;
            const vx = Math.cos(angle) * velocity;
            const vy = Math.sin(angle) * velocity;
            
            this.container.appendChild(particle);
            
            let life = 0.6;
            const particleInterval = setInterval(() => {
                life -= 0.02;
                particle.style.left = (x + vx * (0.6 - life) * 50) + 'px';
                particle.style.top = (y + vy * (0.6 - life) * 50) + 'px';
                particle.style.opacity = Math.max(0, life / 0.6);
                
                if (life <= 0) {
                    clearInterval(particleInterval);
                    particle.remove();
                }
            }, 16);
        }
    }
    
    endGame() {
        this.gameActive = false;
        clearInterval(this.timerInterval);
        
        setTimeout(() => {
            this.resultDiv.classList.remove('hidden');
            
            // Show reward letter
            const gameManager = window.gameManager;
            if (gameManager) {
                const rewardTitle = this.score >= this.targetScore ? '🎉 Congratulations! 🎉' : '💕 Nice Try! 💕';
                const rewardMessage = this.score >= this.targetScore 
                    ? 'You caught all my hearts! Just like how you caught my heart with your love. This game was all about how quick and active my love for you is. ♡'
                    : `You caught ${this.score} hearts! You make my heart flutter like these hearts flutter around. Keep catching more moments with me! ♡`;
                
                setTimeout(() => {
                    gameManager.showRewardLetter(rewardTitle, rewardMessage, 'catch-hearts');
                }, 1000);
            }
        }, 500);
    }
    
    cleanup() {
        clearInterval(this.timerInterval);
        this.hearts.forEach(heart => heart.remove());
    }
}

// Add burst animation
const catchGameStyle = document.createElement('style');
catchGameStyle.textContent = `
    @keyframes heart-burst {
        0% {
            transform: scale(1);
            opacity: 1;
        }
        100% {
            transform: scale(0);
            opacity: 0;
        }
    }
`;
document.head.appendChild(catchGameStyle);

// ===================================
// MEMORY MATCH GAME
// ===================================

class MemoryMatchGame {
    constructor() {
        this.container = document.getElementById('memory-container');
        this.movesDisplay = document.getElementById('memory-moves');
        this.matchedDisplay = document.getElementById('memory-matched');
        this.resultDiv = document.getElementById('memory-result');
        this.gameContent = document.getElementById('memory-match-game');
        
        this.cards = [];
        this.flipped = [];
        this.matched = [];
        this.moves = 0;
        this.gameActive = true;
        
        this.gameContent.classList.remove('hidden');
        this.resultDiv.classList.add('hidden');
        this.container.innerHTML = '';
        
        this.symbols = ['♡', '🌸', '✨', '⭐', '♡', '🌸', '✨', '⭐'];
        this.shuffleSymbols();
        this.createCards();
    }
    
    shuffleSymbols() {
        for (let i = this.symbols.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [this.symbols[i], this.symbols[j]] = [this.symbols[j], this.symbols[i]];
        }
    }
    
    createCards() {
        for (let i = 0; i < this.symbols.length; i++) {
            const button = document.createElement('button');
            button.className = 'memory-card';
            button.dataset.index = i;
            button.dataset.symbol = this.symbols[i];
            button.textContent = '';
            
            button.addEventListener('click', () => this.flipCard(button, i));
            
            this.container.appendChild(button);
            this.cards.push(button);
        }
    }
    
    flipCard(card, index) {
        if (!this.gameActive) return;
        if (this.flipped.includes(index)) return;
        if (this.matched.includes(index)) return;
        
        card.classList.add('flipped');
        card.textContent = card.dataset.symbol;
        this.flipped.push(index);
        
        if (this.flipped.length === 2) {
            this.checkMatch();
        }
    }
    
    checkMatch() {
        this.gameActive = false;
        this.moves++;
        this.movesDisplay.textContent = this.moves;
        
        const [first, second] = this.flipped;
        const firstSymbol = this.cards[first].dataset.symbol;
        const secondSymbol = this.cards[second].dataset.symbol;
        
        setTimeout(() => {
            if (firstSymbol === secondSymbol) {
                this.cards[first].classList.add('matched');
                this.cards[second].classList.add('matched');
                this.matched.push(first, second);
                this.matchedDisplay.textContent = this.matched.length / 2;
                
                if (this.matched.length === this.cards.length) {
                    this.endGame();
                    return;
                }
            } else {
                this.cards[first].classList.remove('flipped');
                this.cards[second].classList.remove('flipped');
                this.cards[first].textContent = '';
                this.cards[second].textContent = '';
            }
            
            this.flipped = [];
            this.gameActive = true;
        }, 800);
    }
    
    endGame() {
        this.gameActive = false;
        
        setTimeout(() => {
            this.resultDiv.classList.remove('hidden');
            
            // Show reward letter
            const gameManager = window.gameManager;
            if (gameManager) {
                const rewardTitle = '🧩 Perfect Match! 🧩';
                const rewardMessage = `You matched all pairs in ${this.moves} moves! Our hearts are a perfect match too. Every moment with you feels like finding the perfect pair. Thank you for being my perfect match! ♡`;
                
                setTimeout(() => {
                    gameManager.showRewardLetter(rewardTitle, rewardMessage, 'memory-match');
                }, 1000);
            }
        }, 500);
    }
    
    cleanup() {
        // Cleanup if needed
    }
}

// ===================================
// HIDDEN HEART GAME
// ===================================

class HiddenHeartGame {
    constructor() {
        this.container = document.getElementById('garden-container');
        this.resultDiv = document.getElementById('hidden-heart-result');
        this.gameContent = document.getElementById('hidden-heart-game');
        
        this.gameActive = true;
        this.heartFound = false;
        
        this.gameContent.classList.remove('hidden');
        this.resultDiv.classList.add('hidden');
        this.container.innerHTML = '';
        
        this.createGarden();
    }
    
    createGarden() {
        // Create background hydrangeas (clickable but not the hidden heart)
        const flowerCount = 8;
        
        for (let i = 0; i < flowerCount; i++) {
            const flower = document.createElement('div');
            flower.className = 'garden-flower';
            flower.innerHTML = '🌸';
            flower.style.left = Math.random() * 80 + 10 + '%';
            flower.style.top = Math.random() * 70 + 10 + '%';
            flower.style.fontSize = '3rem';
            flower.style.cursor = 'pointer';
            
            flower.addEventListener('click', (e) => {
                e.stopPropagation();
                this.checkFlower(flower);
            });
            
            this.container.appendChild(flower);
        }
        
        // Hide a heart somewhere in the garden
        this.createHiddenHeart();
    }
    
    createHiddenHeart() {
        const heart = document.createElement('div');
        heart.className = 'hidden-heart-marker';
        heart.innerHTML = '♡';
        heart.style.left = Math.random() * 80 + 10 + '%';
        heart.style.top = Math.random() * 70 + 10 + '%';
        heart.style.fontSize = '1.5rem';
        heart.style.color = '#ff4f9a';
        heart.style.opacity = '0.6';
        
        heart.addEventListener('click', (e) => {
            e.stopPropagation();
            this.foundHeart(heart);
        });
        
        this.container.appendChild(heart);
    }
    
    checkFlower(flower) {
        flower.style.animation = 'pulse-flower 0.4s ease-out';
        
        setTimeout(() => {
            flower.style.animation = 'none';
        }, 400);
    }
    
    foundHeart(heart) {
        if (this.heartFound) return;
        
        this.heartFound = true;
        this.gameActive = false;
        
        // Bloom animation
        heart.style.fontSize = '3rem';
        heart.style.animation = 'heart-glow 0.8s ease-out';
        
        // Create burst particles
        this.createHeartBurst(heart);
        
        setTimeout(() => {
            this.resultDiv.classList.remove('hidden');
            
            // Show reward letter
            const gameManager = window.gameManager;
            if (gameManager) {
                const rewardTitle = '💕 You Found My Heart! 💕';
                const rewardMessage = 'Among all the flowers in my garden of life, you\'re the only heart that matters. Finding you was like finding the most precious treasure. You\'ll always be my hidden heart. ♡';
                
                setTimeout(() => {
                    gameManager.showRewardLetter(rewardTitle, rewardMessage, 'hidden-heart');
                }, 1000);
            }
        }, 800);
    }
    
    createHeartBurst(heart) {
        const rect = heart.getBoundingClientRect();
        const containerRect = this.container.getBoundingClientRect();
        
        const x = (rect.left - containerRect.left) / this.container.offsetWidth * 100;
        const y = (rect.top - containerRect.top) / this.container.offsetHeight * 100;
        
        for (let i = 0; i < 12; i++) {
            const particle = document.createElement('div');
            particle.style.position = 'absolute';
            particle.style.left = x + '%';
            particle.style.top = y + '%';
            particle.style.width = '8px';
            particle.style.height = '8px';
            particle.style.background = '#ff4f9a';
            particle.style.borderRadius = '50%';
            particle.style.pointerEvents = 'none';
            particle.style.boxShadow = '0 0 8px #ff4f9a';
            
            const angle = (i / 12) * Math.PI * 2;
            const vx = Math.cos(angle) * 100;
            const vy = Math.sin(angle) * 100;
            
            this.container.appendChild(particle);
            
            let life = 0.8;
            const particleInterval = setInterval(() => {
                life -= 0.02;
                particle.style.transform = `translate(${vx * (0.8 - life)}px, ${vy * (0.8 - life)}px)`;
                particle.style.opacity = Math.max(0, life / 0.8);
                
                if (life <= 0) {
                    clearInterval(particleInterval);
                    particle.remove();
                }
            }, 16);
        }
    }
    
    cleanup() {
        // Cleanup if needed
    }
}

// Add garden animations
const gardenStyle = document.createElement('style');
gardenStyle.textContent = `
    @keyframes pulse-flower {
        0% {
            transform: scale(1);
        }
        50% {
            transform: scale(1.2);
        }
        100% {
            transform: scale(1);
        }
    }
    
    @keyframes heart-glow {
        0% {
            transform: scale(1);
            filter: drop-shadow(0 0 0px #ff4f9a);
        }
        50% {
            transform: scale(1.2);
            filter: drop-shadow(0 0 10px #ff4f9a);
        }
        100% {
            transform: scale(1.3);
            filter: drop-shadow(0 0 20px #ff4f9a);
        }
    }
`;
document.head.appendChild(gardenStyle);

// ===================================
// INITIALIZE GAMES
// ===================================

document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('game-modal')) {
        window.gameManager = new GameManager();
    }
});
