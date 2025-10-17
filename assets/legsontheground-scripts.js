/* ===================================
   Legs on the Ground - Shopify Theme JavaScript
   =================================== */

document.addEventListener('DOMContentLoaded', function() {
    
    // ===================================
    // Header Scroll Effect
    // ===================================
    const header = document.querySelector('.header') || document.querySelector('header') || document.getElementById('shopify-section-header');
    
    if (header) {
        window.addEventListener('scroll', function() {
            const currentScroll = window.pageYOffset;
            
            if (currentScroll > 100) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }
    
    // ===================================
    // Enhanced Button Interactions
    // ===================================
    const buttons = document.querySelectorAll('.btn, button, .button, .shopify-payment-button__button');
    
    buttons.forEach(button => {
        const buttonElement = button;
        buttonElement.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
        });
        
        buttonElement.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // ===================================
    // Product Card Hover Effects
    // ===================================
    const productCards = document.querySelectorAll('.product-card, .card, .collection-card');
    
    productCards.forEach(card => {
        const cardElement = card;
        cardElement.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-4px)';
            this.style.boxShadow = 'var(--shadow-md)';
        });
        
        cardElement.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = 'var(--shadow-sm)';
        });
    });
    
    // ===================================
    // Smooth Scroll for Anchor Links
    // ===================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href === '#') {
                e.preventDefault();
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
                return;
            }
            
            const target = document.querySelector(href);
            if (target && header) {
                e.preventDefault();
                const headerHeight = (header instanceof HTMLElement) ? header.offsetHeight : 80;
                const targetPosition = (target instanceof HTMLElement) ? target.offsetTop - headerHeight - 20 : 0;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // ===================================
    // Form Enhancements
    // ===================================
    const inputs = document.querySelectorAll('input, textarea, select');
    
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.style.borderColor = 'var(--blush-500)';
            this.style.boxShadow = '0 0 0 3px rgb(255 143 179 / 0.1)';
        });
        
        input.addEventListener('blur', function() {
            this.style.borderColor = 'var(--gray-200)';
            this.style.boxShadow = 'none';
        });
    });
    
    // ===================================
    // Add to Cart Enhancement
    // ===================================
    const addToCartButtons = document.querySelectorAll('[name="add"], .product-form__cart-submit');
    
    addToCartButtons.forEach(button => {
        const buttonElement = button;
        buttonElement.addEventListener('click', function(e) {
            const originalText = this.textContent || 'Add to Cart';
            this.textContent = 'Adding...';
            if ('disabled' in this) {
                (this).disabled = true;
            }
            
            // Re-enable after animation
            setTimeout(() => {
                this.textContent = originalText;
                if ('disabled' in this) {
                    (this).disabled = false;
                }
            }, 2000);
        });
    });
    
    // ===================================
    // Notification/Toast System
    // ===================================
    function showNotification(message, type = 'success') {
        const notification = document.createElement('div');
        notification.className = `notification notification--${type}`;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'success' ? 'var(--blush-500)' : 'var(--sunset-500)'};
            color: white;
            padding: var(--space-md) var(--space-lg);
            border-radius: var(--radius-lg);
            box-shadow: var(--shadow-md);
            z-index: 9999;
            transform: translateX(100%);
            transition: transform 0.3s ease;
            font-family: var(--font-display);
            font-weight: var(--font-weight-medium);
        `;
        notification.textContent = String(message);
        
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        // Animate out and remove
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }
    
    // Listen for cart additions
    document.addEventListener('cart:item-added', function() {
        showNotification('Added to cart! ✨', 'success');
    });
    
    // ===================================
    // Lazy Loading Images Enhancement
    // ===================================
    const images = document.querySelectorAll('img[data-src]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    if (img instanceof HTMLImageElement) {
                        const dataSrc = img.dataset.src;
                        if (dataSrc) {
                            img.src = dataSrc;
                            img.removeAttribute('data-src');
                            img.classList.add('loaded');
                        }
                    }
                    observer.unobserve(img);
                }
            });
        });
        
        images.forEach(img => imageObserver.observe(img));
    }
});

// ===================================
// CSS for header scroll effect
// ===================================
const headerScrollStyles = `
    .header.scrolled,
    header.scrolled {
        box-shadow: var(--shadow-md);
        backdrop-filter: blur(10px);
        background: rgba(255, 255, 255, 0.95);
    }
    
    .notification {
        animation: slideIn 0.3s ease;
    }
    
    @keyframes slideIn {
        from { transform: translateX(100%); }
        to { transform: translateX(0); }
    }
    
    img.loaded {
        opacity: 1;
        transition: opacity 0.3s ease;
    }
    
    img[data-src] {
        opacity: 0;
    }
`;

// Inject styles
const styleSheet = document.createElement('style');
styleSheet.textContent = headerScrollStyles;
document.head.appendChild(styleSheet);