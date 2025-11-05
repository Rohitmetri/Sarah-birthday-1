// Complete Optimized Birthday Website JavaScript
class CompleteBirthdayWebsite {
    constructor() {
        this.assetsLoaded = false;
        this.musicPlaying = false;
        this.init();
    }

    init() {
        this.showLoadingSpinner();
        this.preloadAssets().then(() => {
            this.hideLoadingSpinner();
            this.assetsLoaded = true;
            this.initComponents();
        }).catch(error => {
            console.log('Asset loading failed:', error);
            this.hideLoadingSpinner();
            this.assetsLoaded = true;
            this.initComponents();
        });
    }

    showLoadingSpinner() {
        const spinner = document.getElementById('loadingSpinner');
        if (spinner) {
            spinner.classList.remove('hidden');
        }
    }

    hideLoadingSpinner() {
        const spinner = document.getElementById('loadingSpinner');
        if (spinner) {
            spinner.classList.add('hidden');
        }
    }

    async preloadAssets() {
        const assets = [
            'images/sarah-birthday.jpg',
            'images/memory1.jpg',
            'images/memory2.jpg',
            'images/memory3.jpg',
            'images/memory4.jpg',
            'images/memory5.jpg',
            'images/memory6.jpg',
            'images/memory7.jpg',
            'images/memory8.jpg',
            'images/timeline1.jpg',
            'images/timeline2.jpg',
            'images/timeline3.jpg',
            'images/timeline4.jpg'
        ];

        const promises = assets.map(src => {
            return new Promise((resolve, reject) => {
                const img = new Image();
                img.src = src;
                img.onload = resolve;
                img.onerror = resolve; // Continue even if some images fail
            });
        });

        await Promise.all(promises);
    }

    initComponents() {
        this.initOptimizedParticles();
        this.initAnimations();
        this.setupEventListeners();
        this.initGalleryLightbox();
        this.initWishesSystem();
        this.initGiftBox();
        this.initSurpriseGenerator();
        this.initChatbot();
        this.startCountdown();
        this.loadWishes();
        
        // Initialize AOS
        if (typeof AOS !== 'undefined') {
            AOS.init({
                duration: 1000,
                once: true,
                offset: 100,
                throttleDelay: 99,
                debounceDelay: 50
            });
        }
    }

    initOptimizedParticles() {
        const container = document.getElementById('optimized-particles');
        if (!container) return;

        // Create limited number of particles for better performance
        const particleCount = window.innerWidth < 768 ? 15 : 30;
        
        for (let i = 0; i < particleCount; i++) {
            this.createParticle(container, i);
        }
    }

    createParticle(container, index) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        // Random position
        const left = Math.random() * 100;
        const top = Math.random() * 100;
        const delay = Math.random() * 5;
        
        particle.style.cssText = `
            left: ${left}%;
            top: ${top}%;
            animation-delay: ${delay}s;
        `;

        container.appendChild(particle);
    }

    initAnimations() {
        this.setupWelcomeAnimations();
        this.setupScrollAnimations();
    }

    setupWelcomeAnimations() {
        if (typeof gsap === 'undefined') return;

        // Animate welcome text
        gsap.from('.glowing-title span', {
            duration: 1.5,
            y: 100,
            opacity: 0,
            stagger: 0.2,
            ease: 'power3.out',
            willChange: 'transform, opacity'
        });

        // Animate subtitle
        gsap.from('.welcome-subtitle', {
            duration: 1,
            delay: 1,
            y: 50,
            opacity: 0,
            ease: 'power2.out',
            willChange: 'transform, opacity'
        });

        // Animate photo container
        gsap.from('.glowing-circle', {
            duration: 2,
            delay: 0.5,
            scale: 0,
            rotation: 360,
            opacity: 0,
            ease: 'back.out(1.7)',
            willChange: 'transform, opacity'
        });

        // Animate buttons
        gsap.from('.control-btn', {
            duration: 0.8,
            delay: 1.5,
            y: 30,
            opacity: 0,
            stagger: 0.1,
            ease: 'back.out(1.7)',
            willChange: 'transform, opacity'
        });
    }

    setupScrollAnimations() {
        if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

        gsap.registerPlugin(ScrollTrigger);

        // Optimized scroll animations
        gsap.utils.toArray('.section').forEach((section) => {
            gsap.from(section, {
                opacity: 0,
                y: 100,
                duration: 1,
                scrollTrigger: {
                    trigger: section,
                    start: 'top 80%',
                    end: 'bottom 20%',
                    toggleActions: 'play none none reverse',
                    markers: false
                },
                willChange: 'transform, opacity'
            });
        });

        // Lightweight parallax
        gsap.to('.galaxy-background', {
            yPercent: -20,
            ease: 'none',
            scrollTrigger: {
                trigger: '.welcome-section',
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1,
                markers: false
            },
            willChange: 'transform'
        });
    }

    setupEventListeners() {
        // Music toggle
        const musicToggle = document.getElementById('musicToggle');
        const music = document.getElementById('romanticMusic');

        musicToggle.addEventListener('click', () => {
            if (!this.assetsLoaded) return;

            if (this.musicPlaying) {
                music.pause();
                musicToggle.innerHTML = '<i class="fas fa-music"></i><span>Play Music</span>';
            } else {
                music.load();
                music.play().catch(e => {
                    console.log('Audio play failed:', e);
                });
                musicToggle.innerHTML = '<i class="fas fa-pause"></i><span>Pause Music</span>';
            }
            this.musicPlaying = !this.musicPlaying;
        });

        // Start journey button
        document.getElementById('startJourney').addEventListener('click', () => {
            document.getElementById('gallery').scrollIntoView({ 
                behavior: 'smooth' 
            });
        });

        // Light sync toggle
        document.getElementById('lightSync').addEventListener('click', (e) => {
            const btn = e.target.closest('.control-btn');
            btn.classList.toggle('active');
            this.toggleLightSync(btn.classList.contains('active'));
        });

        // Replay surprise
        document.getElementById('replaySurprise').addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
            setTimeout(() => {
                location.reload();
            }, 1000);
        });

        this.optimizeScrollPerformance();
    }

    optimizeScrollPerformance() {
        window.addEventListener('scroll', this.throttle(() => {
            // Scroll handlers
        }, 16), { passive: true });
    }

    throttle(func, limit) {
        let inThrottle;
        return function(...args) {
            if (!inThrottle) {
                func.apply(this, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }

    // Gallery Lightbox Functionality
    initGalleryLightbox() {
        this.currentIndex = 0;
        this.images = [];
        this.cacheGalleryElements();
        this.bindGalleryEvents();
        this.preloadGalleryImages();
    }

    cacheGalleryElements() {
        this.lightbox = document.getElementById('galleryLightbox');
        this.lightboxImage = document.getElementById('lightboxImage');
        this.lightboxCaption = document.getElementById('lightboxCaption');
        this.closeBtn = document.querySelector('.lightbox-close');
        this.prevBtn = document.querySelector('.lightbox-prev');
        this.nextBtn = document.querySelector('.lightbox-next');
        this.galleryItems = document.querySelectorAll('.gallery-item');
    }

    bindGalleryEvents() {
        // Gallery item clicks
        this.galleryItems.forEach((item, index) => {
            const viewBtn = item.querySelector('.view-btn');
            const photoFrame = item.querySelector('.photo-frame');
            
            viewBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.openLightbox(index);
            });
            
            photoFrame.addEventListener('click', () => {
                this.openLightbox(index);
            });
        });

        // Lightbox controls
        this.closeBtn.addEventListener('click', () => this.closeLightbox());
        this.prevBtn.addEventListener('click', () => this.showPrevious());
        this.nextBtn.addEventListener('click', () => this.showNext());

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (!this.lightbox.classList.contains('active')) return;
            
            switch(e.key) {
                case 'Escape':
                    this.closeLightbox();
                    break;
                case 'ArrowLeft':
                    this.showPrevious();
                    break;
                case 'ArrowRight':
                    this.showNext();
                    break;
            }
        });

        // Close lightbox when clicking outside image
        this.lightbox.addEventListener('click', (e) => {
            if (e.target === this.lightbox) {
                this.closeLightbox();
            }
        });
    }

    preloadGalleryImages() {
        // Extract image data from gallery items
        this.images = Array.from(this.galleryItems).map(item => {
            const img = item.querySelector('.gallery-photo');
            const caption = item.querySelector('.photo-caption').textContent;
            return {
                src: img.src,
                alt: img.alt,
                caption: caption
            };
        });
    }

    openLightbox(index) {
        this.currentIndex = index;
        this.updateLightboxContent();
        this.lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
        
        // Add entrance animation
        if (typeof gsap !== 'undefined') {
            gsap.fromTo(this.lightbox, 
                { opacity: 0 },
                { opacity: 1, duration: 0.3, ease: 'power2.out' }
            );
            gsap.fromTo(this.lightbox.querySelector('.lightbox-content'), 
                { scale: 0.8, opacity: 0 },
                { scale: 1, opacity: 1, duration: 0.3, ease: 'back.out(1.7)' }
            );
        }
    }

    closeLightbox() {
        this.lightbox.classList.remove('active');
        document.body.style.overflow = '';
        
        // Add exit animation
        if (typeof gsap !== 'undefined') {
            gsap.to(this.lightbox, {
                opacity: 0,
                duration: 0.2,
                ease: 'power2.in',
                onComplete: () => {
                    this.lightbox.classList.remove('active');
                }
            });
        }
    }

    showPrevious() {
        this.currentIndex = (this.currentIndex - 1 + this.images.length) % this.images.length;
        this.updateLightboxContent();
        this.animateNavigation('left');
    }

    showNext() {
        this.currentIndex = (this.currentIndex + 1) % this.images.length;
        this.updateLightboxContent();
        this.animateNavigation('right');
    }

    updateLightboxContent() {
        const currentImage = this.images[this.currentIndex];
        this.lightboxImage.src = currentImage.src;
        this.lightboxImage.alt = currentImage.alt;
        this.lightboxCaption.textContent = currentImage.caption;
    }

    animateNavigation(direction) {
        if (typeof gsap !== 'undefined') {
            const tl = gsap.timeline();
            
            // Slide out current image
            tl.to(this.lightboxImage, {
                x: direction === 'left' ? 100 : -100,
                opacity: 0,
                duration: 0.2,
                ease: 'power2.in'
            });
            
            // Update image source
            tl.add(() => this.updateLightboxContent());
            
            // Slide in new image
            tl.fromTo(this.lightboxImage, 
                { x: direction === 'left' ? -100 : 100, opacity: 0 },
                { x: 0, opacity: 1, duration: 0.3, ease: 'power2.out' }
            );
        } else {
            // Fallback without GSAP
            this.updateLightboxContent();
        }
    }

    // Wishes System
    initWishesSystem() {
        const addWishBtn = document.getElementById('addWishBtn');
        const wishForm = document.getElementById('wishForm');
        const submitWish = document.getElementById('submitWish');
        const cancelWish = document.getElementById('cancelWish');

        addWishBtn.addEventListener('click', () => {
            wishForm.classList.remove('hidden');
            addWishBtn.style.display = 'none';
        });

        cancelWish.addEventListener('click', () => {
            wishForm.classList.add('hidden');
            addWishBtn.style.display = 'block';
            document.getElementById('wishMessage').value = '';
            document.getElementById('wishAuthor').value = '';
        });

        submitWish.addEventListener('click', () => {
            const message = document.getElementById('wishMessage').value.trim();
            const author = document.getElementById('wishAuthor').value.trim() || 'Anonymous';

            if (message) {
                this.addWish(message, author);
                wishForm.classList.add('hidden');
                addWishBtn.style.display = 'block';
                document.getElementById('wishMessage').value = '';
                document.getElementById('wishAuthor').value = '';
            }
        });
    }

    addWish(message, author = 'Anonymous') {
        const wishes = JSON.parse(localStorage.getItem('birthdayWishes')) || [];
        const newWish = {
            id: Date.now(),
            message,
            author,
            timestamp: new Date().toISOString()
        };

        wishes.push(newWish);
        localStorage.setItem('birthdayWishes', JSON.stringify(wishes));
        
        this.displayWish(newWish);
        this.createConfetti();
    }

    loadWishes() {
        const wishes = JSON.parse(localStorage.getItem('birthdayWishes')) || [];
        const defaultWishes = [
            {
                message: "Happy Birthday Sarah Di! May your day be as beautiful as you are! ✨",
                author: "Family"
            },
            {
                message: "Wishing you endless joy, laughter, and wonderful memories! 🎉",
                author: "Friends"
            },
            {
                message: "You light up every room you enter! Have an amazing birthday! 💫",
                author: "Loved Ones"
            }
        ];

        if (wishes.length === 0) {
            defaultWishes.forEach(wish => this.addWish(wish.message, wish.author));
        } else {
            wishes.forEach(wish => this.displayWish(wish));
        }
    }

    displayWish(wish) {
        const container = document.getElementById('wishesContainer');
        const wishCard = document.createElement('div');
        wishCard.className = 'wish-card';
        wishCard.innerHTML = `
            <div class="wish-card-inner">
                <div class="wish-card-front glass-card">
                    <div class="wish-icon">💖</div>
                    <h4>Click to reveal wish</h4>
                </div>
                <div class="wish-card-back glass-card">
                    <div class="wish-text">${wish.message}</div>
                    <div class="wish-author">- ${wish.author}</div>
                </div>
            </div>
        `;

        container.appendChild(wishCard);
        
        if (typeof gsap !== 'undefined') {
            gsap.from(wishCard, {
                duration: 0.8,
                scale: 0,
                rotation: 180,
                ease: 'back.out(1.7)'
            });
        }
    }

    // Gift Box
    initGiftBox() {
        const giftBox = document.getElementById('giftBox');
        const surpriseMessage = document.getElementById('surpriseMessage');
        const randomMessage = document.getElementById('randomMessage');

        const messages = [
            "You're the best sister ever! 💖",
            "A big hug from Rohit! 🤗",
            "You make every day brighter! ✨",
            "So grateful to have you in my life! 🌟",
            "Your smile lights up the world! 😊",
            "Wishing you endless happiness! 🎉"
        ];

        giftBox.addEventListener('click', () => {
            if (!giftBox.classList.contains('open')) {
                giftBox.classList.add('open');
                
                const randomMsg = messages[Math.floor(Math.random() * messages.length)];
                randomMessage.textContent = randomMsg;
                
                setTimeout(() => {
                    surpriseMessage.classList.remove('hidden');
                    this.createConfetti();
                    this.createHearts();
                }, 1000);
            }
        });
    }

    // Surprise Generator
    initSurpriseGenerator() {
        const generateBtn = document.getElementById('generateSurprise');
        const output = document.getElementById('surpriseOutput');

        const surprises = [
            () => this.showRomanticQuote(),
            () => this.createFireworks(),
            () => this.revealPhotoMemory(),
            () => this.balloonDrop(),
            () => this.createHeartBurst()
        ];

        generateBtn.addEventListener('click', () => {
            generateBtn.disabled = true;
            output.innerHTML = '';
            
            const randomSurprise = surprises[Math.floor(Math.random() * surprises.length)];
            randomSurprise();
            
            setTimeout(() => {
                generateBtn.disabled = false;
            }, 3000);
        });
    }

    showRomanticQuote() {
        const quotes = [
            "The best thing about having a sister like you is that I never run out of reasons to smile. 💖",
            "Your presence in my life is the greatest gift I could ever ask for. ✨",
            "Sisters are like stars - you may not always see them, but you know they're always there. 🌟",
            "Your kindness and love make the world a better place. 🥰",
            "Growing up with you has been the most beautiful adventure of my life. 🎉"
        ];

        const output = document.getElementById('surpriseOutput');
        const quote = quotes[Math.floor(Math.random() * quotes.length)];
        
        output.innerHTML = `
            <div class="glass-card" style="padding: 2rem; text-align: center;">
                <div class="message-icon">💫</div>
                <h3 style="margin-bottom: 1rem; color: var(--neon-pink);">Beautiful Thought</h3>
                <p style="font-size: 1.2rem; line-height: 1.6;">${quote}</p>
            </div>
        `;

        if (typeof gsap !== 'undefined') {
            gsap.from(output.children[0], {
                duration: 1,
                scale: 0,
                rotation: 360,
                ease: 'back.out(1.7)'
            });
        }
    }

    createFireworks() {
        const output = document.getElementById('surpriseOutput');
        output.innerHTML = '<div class="fireworks-container"></div>';
        
        for (let i = 0; i < 5; i++) {
            setTimeout(() => {
                this.createFirework();
            }, i * 300);
        }

        setTimeout(() => {
            output.innerHTML = '';
        }, 3000);
    }

    createFirework() {
        const container = document.querySelector('.fireworks-container') || document.body;
        const firework = document.createElement('div');
        firework.style.cssText = `
            position: absolute;
            width: 4px;
            height: 4px;
            background: var(--neon-pink);
            border-radius: 50%;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            pointer-events: none;
        `;

        container.appendChild(firework);

        if (typeof gsap !== 'undefined') {
            gsap.to(firework, {
                duration: 0.5,
                scale: 20,
                opacity: 0,
                ease: 'power2.out',
                onComplete: () => firework.remove()
            });
        }
    }

    revealPhotoMemory() {
        const output = document.getElementById('surpriseOutput');
        const memories = ['images/memory1.jpg', 'images/memory2.jpg', 'images/memory3.jpg'];
        const randomMemory = memories[Math.floor(Math.random() * memories.length)];
        
        output.innerHTML = `
            <div class="glass-card" style="padding: 1rem; text-align: center;">
                <h3 style="margin-bottom: 1rem; color: var(--neon-pink);">Special Memory Revealed! 📸</h3>
                <div style="width: 200px; height: 200px; margin: 0 auto; border-radius: 10px; overflow: hidden; background: #333;">
                    <img src="${randomMemory}" alt="Special Memory" style="width: 100%; height: 100%; object-fit: cover;">
                </div>
                <p style="margin-top: 1rem; color: rgba(255,255,255,0.8);">A beautiful moment to cherish forever 💖</p>
            </div>
        `;

        if (typeof gsap !== 'undefined') {
            gsap.from(output.children[0], {
                duration: 1,
                y: 100,
                opacity: 0,
                ease: 'bounce.out'
            });
        }
    }

    balloonDrop() {
        const output = document.getElementById('surpriseOutput');
        output.innerHTML = '<div class="balloons-drop-container"></div>';
        
        const balloons = ['🎈', '🎈', '🎈', '🎈', '🎈'];
        balloons.forEach((balloon, index) => {
            setTimeout(() => {
                this.createFallingBalloon(balloon);
            }, index * 200);
        });

        setTimeout(() => {
            output.innerHTML = '';
        }, 4000);
    }

    createFallingBalloon(balloon) {
        const container = document.querySelector('.balloons-drop-container') || document.body;
        const balloonEl = document.createElement('div');
        balloonEl.textContent = balloon;
        balloonEl.style.cssText = `
            position: absolute;
            font-size: 2rem;
            top: -50px;
            left: ${Math.random() * 100}%;
            pointer-events: none;
            z-index: 1000;
        `;

        container.appendChild(balloonEl);

        if (typeof gsap !== 'undefined') {
            gsap.to(balloonEl, {
                duration: 3,
                y: '100vh',
                rotation: 360,
                ease: 'bounce.out',
                onComplete: () => balloonEl.remove()
            });
        }
    }

    createHeartBurst() {
        for (let i = 0; i < 20; i++) {
            setTimeout(() => {
                this.createFloatingHeart();
            }, i * 100);
        }
    }

    createFloatingHeart() {
        const heart = document.createElement('div');
        heart.textContent = '💖';
        heart.style.cssText = `
            position: fixed;
            font-size: ${Math.random() * 20 + 15}px;
            top: 100vh;
            left: ${Math.random() * 100}vw;
            pointer-events: none;
            z-index: 1000;
        `;

        document.body.appendChild(heart);

        if (typeof gsap !== 'undefined') {
            gsap.to(heart, {
                duration: Math.random() * 3 + 2,
                y: '-100vh',
                x: Math.random() * 100 - 50,
                rotation: Math.random() * 360,
                ease: 'power1.out',
                onComplete: () => heart.remove()
            });
        }
    }

    createConfetti() {
        const colors = ['#ff2a6d', '#8a2be2', '#05d9e8', '#ffd700', '#b76e79'];
        
        for (let i = 0; i < 50; i++) {
            const confetti = document.createElement('div');
            confetti.style.cssText = `
                position: fixed;
                width: 10px;
                height: 10px;
                background: ${colors[Math.floor(Math.random() * colors.length)]};
                top: -20px;
                left: ${Math.random() * 100}vw;
                border-radius: ${Math.random() > 0.5 ? '50%' : '0'};
                pointer-events: none;
                z-index: 1000;
            `;

            document.body.appendChild(confetti);

            if (typeof gsap !== 'undefined') {
                gsap.to(confetti, {
                    duration: Math.random() * 3 + 2,
                    y: '100vh',
                    x: Math.random() * 200 - 100,
                    rotation: Math.random() * 360,
                    ease: 'power2.out',
                    onComplete: () => confetti.remove()
                });
            }
        }
    }

    createHearts() {
        for (let i = 0; i < 10; i++) {
            setTimeout(() => {
                this.createFloatingHeart();
            }, i * 200);
        }
    }

    // Chatbot
    initChatbot() {
        const chatbotToggle = document.getElementById('chatbotToggle');
        const chatbox = document.getElementById('chatbox');
        const closeChatbox = document.getElementById('closeChatbox');
        const sendMessage = document.getElementById('sendMessage');
        const chatInput = document.getElementById('chatInput');
        const chatMessages = document.getElementById('chatMessages');

        const botResponses = [
            "You're amazing! 💖",
            "Sarah Di is so lucky to have you! ✨",
            "Sending lots of love and birthday wishes! 🎉",
            "Your kindness makes the world better! 🌟",
            "Hope you're having a magical day! 💫",
            "You deserve all the happiness in the world! 🥰"
        ];

        chatbotToggle.addEventListener('click', () => {
            chatbox.classList.toggle('hidden');
        });

        closeChatbox.addEventListener('click', () => {
            chatbox.classList.add('hidden');
        });

        const addMessage = (message, isUser = false) => {
            const messageDiv = document.createElement('div');
            messageDiv.className = `message ${isUser ? 'user-message' : 'bot-message'}`;
            messageDiv.textContent = message;
            chatMessages.appendChild(messageDiv);
            chatMessages.scrollTop = chatMessages.scrollHeight;
        };

        sendMessage.addEventListener('click', () => {
            const message = chatInput.value.trim();
            if (message) {
                addMessage(message, true);
                chatInput.value = '';

                setTimeout(() => {
                    const randomResponse = botResponses[Math.floor(Math.random() * botResponses.length)];
                    addMessage(randomResponse);
                }, 1000);
            }
        });

        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                sendMessage.click();
            }
        });
    }

    // Countdown Timer
   // Countdown Timer
startCountdown() {
    const startTime = new Date(); // Current date & time
    const endTime = new Date(startTime.getTime() + 365 * 24 * 60 * 60 * 1000); // +1 year (365 days)

    const updateCountdown = () => {
        const now = new Date();
        const diff = endTime - now;

        if (diff <= 0) {
            this.updateFlipCard('days', '00');
            this.updateFlipCard('hours', '00');
            this.updateFlipCard('minutes', '00');
            this.updateFlipCard('seconds', '00');
            clearInterval(timer);
            return;
        }

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);

        this.updateFlipCard('days', days.toString().padStart(2, '0'));
        this.updateFlipCard('hours', hours.toString().padStart(2, '0'));
        this.updateFlipCard('minutes', minutes.toString().padStart(2, '0'));
        this.updateFlipCard('seconds', seconds.toString().padStart(2, '0'));
    };

    updateCountdown();
    const timer = setInterval(updateCountdown, 1000);
}


    // s

    updateFlipCard(unit, newValue) {
        const topEl = document.getElementById(`${unit}Top`);
        const bottomEl = document.getElementById(`${unit}Bottom`);
        
        if (topEl.textContent !== newValue) {
            if (typeof gsap !== 'undefined') {
                gsap.to(topEl, {
                    duration: 0.3,
                    rotationX: -90,
                    ease: 'power2.in',
                    onComplete: () => {
                        topEl.textContent = newValue;
                        bottomEl.textContent = newValue;
                        gsap.to(topEl, {
                            duration: 0.3,
                            rotationX: 0,
                            ease: 'power2.out'
                        });
                    }
                });
            } else {
                topEl.textContent = newValue;
                bottomEl.textContent = newValue;
            }
        }
    }

    toggleLightSync(enabled) {
        if (enabled) {
            this.lightSyncInterval = setInterval(() => {
                document.body.style.background = `linear-gradient(135deg, 
                    hsl(${Math.random() * 360}, 70%, 10%), 
                    hsl(${Math.random() * 360}, 70%, 15%))`;
            }, 500);
        } else {
            clearInterval(this.lightSyncInterval);
            document.body.style.background = 'var(--deep-black)';
        }
    }
}

// Initialize the website when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new CompleteBirthdayWebsite();
});

// Optimized shooting stars
function createOptimizedShootingStar() {
    const star = document.createElement('div');
    star.innerHTML = '💖';
    star.style.cssText = `
        position: fixed;
        font-size: 1.5rem;
        top: ${Math.random() * 100}vh;
        left: -50px;
        pointer-events: none;
        z-index: 1;
        will-change: transform;
    `;

    document.body.appendChild(star);

    if (typeof gsap !== 'undefined') {
        gsap.to(star, {
            duration: 3,
            x: '100vw',
            y: Math.random() * 100 - 50,
            ease: 'power1.in',
            onComplete: () => star.remove()
        });
    }
}

// Create shooting stars less frequently
setInterval(createOptimizedShootingStar, 10000);

// Optimized twinkling stars
function createOptimizedTwinklingStars() {
    const starsContainer = document.querySelector('.galaxy-background');
    if (!starsContainer) return;

    const starCount = window.innerWidth < 768 ? 20 : 30;
    
    for (let i = 0; i < starCount; i++) {
        const star = document.createElement('div');
        star.style.cssText = `
            position: absolute;
            width: 2px;
            height: 2px;
            background: white;
            border-radius: 50%;
            top: ${Math.random() * 100}%;
            left: ${Math.random() * 100}%;
            animation: twinkle ${Math.random() * 3 + 2}s ease-in-out infinite;
            will-change: transform, opacity;
        `;

        starsContainer.appendChild(star);
    }
}

// Add twinkle animation to CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes twinkle {
        0%, 100% { opacity: 0.3; transform: scale(1); }
        50% { opacity: 1; transform: scale(1.5); }
    }
`;
document.head.appendChild(style);

// Initialize optimized twinkling stars
createOptimizedTwinklingStars();