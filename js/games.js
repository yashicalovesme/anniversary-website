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
    
    showRewardLetter(gameType) {
        // Create overlay
        const overlay = document.createElement('div');
        overlay.style.position = 'fixed';
        overlay.style.top = '0';
        overlay.style.left = '0';
        overlay.style.width = '100%';
        overlay.style.height = '100%';
        overlay.style.background = 'rgba(0, 0, 0, 0.8)';
        overlay.style.display = 'flex';
        overlay.style.alignItems = 'center';
        overlay.style.justifyContent = 'center';
        overlay.style.zIndex = '4000';
        overlay.style.animation = 'fade-in 0.5s ease-out';
        
        // Congratulations container
        const congrats = document.createElement('div');
        congrats.className = 'reward-congrats';
        congrats.style.textAlign = 'center';
        congrats.style.color = '#fff';
        congrats.style.animation = 'bounce-in 0.6s ease-out';
        
        // Congratulations text
        const congratsText = document.createElement('h1');
        congratsText.textContent = '🎉 Yay! You Won! 🎉';
        congratsText.style.fontSize = '3rem';
        congratsText.style.marginBottom = '30px';
        congratsText.style.textShadow = '0 4px 20px rgba(0, 0, 0, 0.5)';
        
        const rewardText = document.createElement('p');
        rewardText.textContent = 'You got a reward! Open it →';
        rewardText.style.fontSize = '1.5rem';
        rewardText.style.marginBottom = '50px';
        rewardText.style.opacity = '0.9';
        
        // Envelope (clickable)
        const envelope = document.createElement('div');
        envelope.className = 'reward-envelope';
        envelope.style.cursor = 'pointer';
        envelope.style.transition = 'all 0.3s ease';
        
        const envelopeInner = document.createElement('div');
        envelopeInner.style.width = '300px';
        envelopeInner.style.height = '200px';
        envelopeInner.style.background = 'linear-gradient(135deg, #ff77b7, #ffb6d9)';
        envelopeInner.style.borderRadius = '10px';
        envelopeInner.style.display = 'flex';
        envelopeInner.style.alignItems = 'center';
        envelopeInner.style.justifyContent = 'center';
        envelopeInner.style.fontSize = '3rem';
        envelopeInner.style.boxShadow = '0 10px 40px rgba(255, 77, 154, 0.5)';
        envelopeInner.textContent = '💌';
        
        envelope.appendChild(envelopeInner);
        
        envelope.addEventListener('mouseover', () => {
            envelope.style.transform = 'scale(1.05) rotateY(5deg)';
        });
        
        envelope.addEventListener('mouseout', () => {
            envelope.style.transform = 'scale(1)';
        });
        
        congrats.appendChild(congratsText);
        congrats.appendChild(rewardText);
        congrats.appendChild(envelope);
        
        overlay.appendChild(congrats);
        document.body.appendChild(overlay);
        
        // Open letter when envelope is clicked
        envelope.addEventListener('click', () => {
            overlay.style.animation = 'fade-out 0.5s ease-out forwards';
            congrats.style.animation = 'bounce-out 0.5s ease-out forwards';
            
            setTimeout(() => {
                overlay.remove();
                this.showRewardLetterContent(gameType);
            }, 500);
        });
    }
    
    showRewardLetterContent(gameType) {
        // Get reward content based on game type
        const rewards = {
            'catch-hearts': {
                title: '💗 My Speedster 💗',
                message: `You caught all my hearts so quickly! That\'s exactly how fast you made me fall for you. Your speed, your energy, your quick thinking – everything about you makes my heart race. Thank you for always being so swift to make me smile. You\'re the fastest way to my heart! ♡`
            },
            'memory-match': {
                title: '💕 Perfect Match 💕',
                message: `Every pair you matched reminded me of how perfectly we match. Two hearts, one soul – that\'s what we are. Finding matching pairs was like finding you... the perfect fit for my heart. Thank you for being my perfect match in every way. You\'ll always be my matching heart! ♡`
            },
            'hidden-heart': {
                title: '🌸 My Hidden Treasure 🌸',
                message: `You found the hidden heart just like you found your way into my heart. Among all the flowers in my garden of life, you\'re the only heart that truly matters. Finding you was like finding the most precious treasure. You\'ll always be my hidden treasure, my secret garden, my everything. ♡`
            }
        };
        
        const reward = rewards[gameType] || rewards['catch-hearts'];
        
        // Create letter modal
        const letterModal = document.createElement('div');
        letterModal.style.position = 'fixed';
        letterModal.style.top = '0';
        letterModal.style.left = '0';
        letterModal.style.width = '100%';
        letterModal.style.height = '100%';
        letterModal.style.background = 'rgba(0, 0, 0, 0.7)';
        letterModal.style.display = 'flex';
        letterModal.style.alignItems = 'center';
        letterModal.style.justifyContent = 'center';
        letterModal.style.zIndex = '4000';
        letterModal.style.animation = 'fade-in 0.5s ease-out';
        
        // Letter content
        const letterContent = document.createElement('div');
        letterContent.style.background = 'linear-gradient(135deg, #fff, #fff0f7)';
        letterContent.style.borderRadius = '15px';
        letterContent.style.padding = '60px';
        letterContent.style.maxWidth = '700px';
        letterContent.style.width = '90%';
        letterContent.style.maxHeight = '80vh';
        letterContent.style.overflow = 'auto';
        letterContent.style.boxShadow = '0 20px 60px rgba(255, 77, 154, 0.4)';
        letterContent.style.position = 'relative';
        letterContent.style.animation = 'letter-appear 0.8s ease-out';
        
        // Letter title
        const letterTitle = document.createElement('h2');
        letterTitle.textContent = reward.title;
        letterTitle.style.color = '#ff4f9a';
        letterTitle.style.fontSize = '2rem';
        letterTitle.style.marginBottom = '30px';
        letterTitle.style.textAlign = 'center';
        
        // Letter message
        const letterMessage = document.createElement('p');
        letterMessage.textContent = reward.message;
        letterMessage.style.color = '#220914';
        letterMessage.style.fontSize = '1.1rem';
        letterMessage.style.lineHeight = '1.9';
        letterMessage.style.marginBottom = '30px';
        letterMessage.style.fontStyle = 'italic';
        
        // Signature
        const signature = document.createElement('p');
        signature.textContent = 'Forever yours, Saksham ♡';
        signature.style.color = '#d84f8d';
        signature.style.fontSize = '1.2rem';
        signature.style.textAlign = 'right';
        signature.style.marginTop = '40px';
        signature.style.fontStyle = 'italic';
        
        // Close button
        const closeBtn = document.createElement('button');
        closeBtn.textContent = '✨ Close ✨';
        closeBtn.style.position = 'absolute';
        closeBtn.style.top = '20px';
        closeBtn.style.right = '20px';
        closeBtn.style.background = '#ff4f9a';
        closeBtn.style.color = '#fff';
        closeBtn.style.border = 'none';
        closeBtn.style.padding = '10px 20px';
        closeBtn.style.borderRadius = '50px';
        closeBtn.style.cursor = 'pointer';
        closeBtn.style.fontSize = '0.9rem';
        closeBtn.style.transition = 'all 0.3s ease';
        
        closeBtn.addEventListener('mouseover', () => {
            closeBtn.style.transform = 'scale(1.05)';
        });
        
        closeBtn.addEventListener('mouseout', () => {
            closeBtn.style.transform = 'scale(1)';
        });
        
        closeBtn.addEventListener('click', () => {
            letterModal.style.animation = 'fade-out 0.5s ease-out forwards';
            letterContent.style.animation = 'letter-disappear 0.5s ease-out forwards';
            
            setTimeout(() => {
                letterModal.remove();
            }, 500);
        });
        
        letterContent.appendChild(closeBtn);
        letterContent.appendChild(letterTitle);
        letterContent.appendChild(letterMessage);
        letterContent.appendChild(signature);
        letterModal.appendChild(letterContent);
        document.body.appendChild(letterModal);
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
            if (this.score >= this.targetScore) {
                setTimeout(() => {
                    const gameManager = window.gameManager;
                    if (gameManager) {
                        gameManager.showRewardLetter('catch-hearts');
                    }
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
            setTimeout(() => {
                const gameManager = window.gameManager;
                if (gameManager) {
                    gameManager.showRewardLetter('memory-match');
                }
            }, 1000);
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
            setTimeout(() => {
                const gameManager = window.gameManager;
                if (gameManager) {
                    gameManager.showRewardLetter('hidden-heart');
                }
            }, 1000);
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
    
    @keyframes bounce-in {
        0% {
            opacity: 0;
            transform: scale(0.8) translateY(30px);
        }
        100% {
            opacity: 1;
            transform: scale(1) translateY(0);
        }
    }
    
    @keyframes bounce-out {
        0% {
            opacity: 1;
            transform: scale(1) translateY(0);
        }
        100% {
            opacity: 0;
            transform: scale(0.8) translateY(30px);
        }
    }
    
    @keyframes letter-appear {
        0% {
            opacity: 0;
            transform: scale(0.9) rotateX(-10deg);
        }
        100% {
            opacity: 1;
            transform: scale(1) rotateX(0deg);
        }
    }
    
    @keyframes letter-disappear {
        0% {
            opacity: 1;
            transform: scale(1) rotateX(0deg);
        }
        100% {
            opacity: 0;
            transform: scale(0.9) rotateX(-10deg);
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
