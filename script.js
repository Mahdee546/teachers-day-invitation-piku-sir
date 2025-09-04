document.addEventListener('DOMContentLoaded', function() {
    // Elements
    const surpriseScreen = document.getElementById('surpriseScreen');
    const revealBtn = document.getElementById('revealBtn');
    const invitationCard = document.getElementById('invitationCard');
    const celebrateBtn = document.getElementById('celebrateBtn');
    const successModal = document.getElementById('successModal');
    const modalClose = document.getElementById('modalClose');
    
    // Hide invitation initially
    invitationCard.style.display = 'none';
    
    // Auto-show reveal button after loading animation
    setTimeout(() => {
        revealBtn.style.opacity = '1';
    }, 4000);
    
    // Reveal button click handler
    revealBtn.addEventListener('click', function() {
        // Button animation
        revealBtn.style.transform = 'scale(0.95)';
        setTimeout(() => {
            revealBtn.style.transform = 'scale(1)';
        }, 150);
        
        // Hide surprise screen and show invitation
        setTimeout(() => {
            surpriseScreen.style.animation = 'fadeOut 1s ease-in-out forwards';
            setTimeout(() => {
                surpriseScreen.style.display = 'none';
                invitationCard.style.display = 'block';
            }, 1000);
        }, 500);
    });
    
    // Celebrate button handler
    celebrateBtn.addEventListener('click', function() {
        successModal.style.display = 'block';
        createCelebrationEffect();
    });
    
    // Close modal handlers
    modalClose.addEventListener('click', function() {
        successModal.style.display = 'none';
    });
    
    successModal.addEventListener('click', function(event) {
        if (event.target === successModal || event.target.classList.contains('modal-backdrop')) {
            successModal.style.display = 'none';
        }
    });
    
    // Create celebration effect
    function createCelebrationEffect() {
        const colors = ['#2C5F5D', '#8B4B6B', '#fff', '#FFD700'];
        const confettiCount = 100;
        
        for (let i = 0; i < confettiCount; i++) {
            const confetti = document.createElement('div');
            confetti.style.position = 'fixed';
            confetti.style.width = Math.random() * 8 + 4 + 'px';
            confetti.style.height = confetti.style.width;
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.left = Math.random() * window.innerWidth + 'px';
            confetti.style.top = '-20px';
            confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
            confetti.style.pointerEvents = 'none';
            confetti.style.zIndex = '3000';
            confetti.style.animation = `confettiFall ${Math.random() * 2 + 2}s ease-out forwards`;
            
            document.body.appendChild(confetti);
            
            // Remove confetti after animation
            setTimeout(() => {
                if (confetti.parentNode) {
                    confetti.parentNode.removeChild(confetti);
                }
            }, 4000);
        }
    }
    
    // Add confetti animation to CSS
    const style = document.createElement('style');
    style.textContent = `
        @keyframes confettiFall {
            to {
                transform: translateY(${window.innerHeight + 100}px) rotate(${Math.random() * 360}deg);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
    
    // Add interactive hover effects to buttons
    const buttons = document.querySelectorAll('.celebrate-btn, .reveal-btn');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px) scale(1.02)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Add parallax effect to curved backgrounds
    document.addEventListener('mousemove', function(e) {
        const curveTop = document.querySelector('.curve-top');
        const curveBottom = document.querySelector('.curve-bottom');
        
        if (curveTop && curveBottom) {
            const x = e.clientX / window.innerWidth;
            const y = e.clientY / window.innerHeight;
            
            curveTop.style.transform = `translate(${x * 10 - 5}px, ${y * 10 - 5}px)`;
            curveBottom.style.transform = `translate(${x * -10 + 5}px, ${y * -10 + 5}px)`;
        }
    });
    
    // Add typing effect to loading title
    function typeWriter(element, text, speed = 50) {
        let i = 0;
        element.innerHTML = '';
        
        function type() {
            if (i < text.length) {
                element.innerHTML += text.charAt(i);
                i++;
                setTimeout(type, speed);
            }
        }
        
        type();
    }
    
    // Initialize typing effect
    setTimeout(() => {
        const loadingTitle = document.querySelector('.loading-title');
        if (loadingTitle) {
            typeWriter(loadingTitle, 'Calculating Inspiration...', 80);
        }
    }, 1500);
    
    // Add progressive data point animation
    function animateDataPoints() {
        const points = document.querySelectorAll('.data-point-chart');
        points.forEach((point, index) => {
            setTimeout(() => {
                point.style.animation = `popIn 0.6s ease-out forwards`;
            }, index * 200);
        });
    }
    
    // Trigger data point animation when card is revealed
    setTimeout(() => {
        if (invitationCard.style.display !== 'none') {
            animateDataPoints();
        }
    }, 4000);
    
    // Add interactive regression line effect
    const regressionLine = document.querySelector('.regression-line');
    if (regressionLine) {
        regressionLine.addEventListener('mouseover', function() {
            this.style.filter = 'url(#glow) brightness(1.2)';
            this.style.strokeWidth = '4';
        });
        
        regressionLine.addEventListener('mouseout', function() {
            this.style.filter = 'url(#glow)';
            this.style.strokeWidth = '3';
        });
    }
    
    // Add smooth scroll effect for better UX
    document.documentElement.style.scrollBehavior = 'smooth';
    
    // Add keyboard accessibility
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && successModal.style.display === 'block') {
            successModal.style.display = 'none';
        }
        
        if (e.key === 'Enter' && document.activeElement === revealBtn) {
            revealBtn.click();
        }
        
        if (e.key === 'Enter' && document.activeElement === celebrateBtn) {
            celebrateBtn.click();
        }
    });
});
