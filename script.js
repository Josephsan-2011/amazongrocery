// Create floating particles
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    const particleCount = 50;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 6 + 's';
        particle.style.animationDuration = (Math.random() * 3 + 3) + 's';
        particlesContainer.appendChild(particle);
    }
}

// Smooth scrolling for navigation links
function setupSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Scroll animations
function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-in').forEach(el => {
        observer.observe(el);
    });
}

// Navigation background on scroll
function setupNavScroll() {
    const nav = document.querySelector('nav');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            nav.style.background = 'rgba(0, 0, 0, 0.3)';
            nav.style.backdropFilter = 'blur(20px)';
        } else {
            nav.style.background = 'rgba(255, 255, 255, 0.1)';
            nav.style.backdropFilter = 'blur(20px)';
        }

        lastScroll = currentScroll;
    });
}

// Parallax effect for hero
function setupParallax() {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero-content');
        const rate = scrolled * -0.5;
        hero.style.transform = `translateY(${rate}px)`;
    });
}

// Form submission handling
function setupForm() {
    const form = document.querySelector('.contact-form form');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Add loading state
        const submitBtn = form.querySelector('.cta-button');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Sending...';
        submitBtn.style.opacity = '0.7';
        
        // Simulate form submission
        setTimeout(() => {
            submitBtn.textContent = 'Message Sent!';
            submitBtn.style.background = 'linear-gradient(45deg, #4CAF50, #45a049)';
            
            setTimeout(() => {
                submitBtn.textContent = originalText;
                submitBtn.style.background = '';
                submitBtn.style.opacity = '';
                form.reset();
            }, 2000);
        }, 1500);
    });
}

// Shopping cart functionality
let cart = [];

function updateCartCount() {
    const cartCount = document.querySelector('.cart-count');
    if (cartCount) {
        cartCount.textContent = cart.length;
    }
}

function addToCart(productName, price) {
    cart.push({ name: productName, price: price });
    updateCartCount();
    
    // Show success feedback
    showNotification(`${productName} added to cart!`, 'success');
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? 'linear-gradient(45deg, #4CAF50, #45a049)' : 'linear-gradient(45deg, #2196F3, #1976D2)'};
        color: white;
        padding: 15px 25px;
        border-radius: 25px;
        backdrop-filter: blur(20px);
        box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
        z-index: 10000;
        transform: translateX(300px);
        transition: all 0.3s ease;
        font-weight: 600;
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(300px)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

function setupShoppingCart() {
    const addToCartButtons = document.querySelectorAll('.add-to-cart-btn, .add-to-cart-amazon');
    
    addToCartButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            const productCard = button.closest('.deal-card, .product-item');
            const productName = productCard.querySelector('h3').textContent;
            const price = parseFloat(button.dataset.price);
            
            // Add animation feedback
            button.style.transform = 'scale(0.95)';
            button.textContent = 'Added!';
            setTimeout(() => {
                button.style.transform = '';
                button.textContent = 'Add to Cart';
            }, 1000);
            
            addToCart(productName, price);
        });
    });
    
    // Cart icon click handler
    const cartSection = document.querySelector('.cart-section');
    cartSection.addEventListener('click', (e) => {
        e.preventDefault();
        showCartModal();
    });
}

function showCartModal() {
    if (cart.length === 0) {
        showNotification('Your cart is empty', 'info');
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + item.price, 0);
    const cartItems = cart.map(item => `${item.name} - $${item.price.toFixed(2)}`).join('\n');
    
    const modal = document.createElement('div');
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        backdrop-filter: blur(20px);
        z-index: 10000;
        display: flex;
        align-items: center;
        justify-content: center;
        opacity: 0;
        transition: all 0.3s ease;
    `;
    
    modal.innerHTML = `
        <div class="cart-modal glass" style="
            max-width: 500px;
            width: 90%;
            padding: 40px;
            border-radius: 20px;
            text-align: center;
            transform: scale(0.8);
            transition: all 0.3s ease;
        ">
            <h3 style="color: white; margin-bottom: 20px; font-size: 24px;">🛒 Your Cart</h3>
            <div style="color: rgba(255, 255, 255, 0.9); margin-bottom: 20px; line-height: 1.6;">
                ${cart.map(item => `<div style="display: flex; justify-content: space-between; margin-bottom: 10px;"><span>${item.name}</span><span>$${item.price.toFixed(2)}</span></div>`).join('')}
            </div>
            <div style="border-top: 1px solid rgba(255, 255, 255, 0.2); padding-top: 20px; margin-bottom: 30px;">
                <strong style="color: white; font-size: 20px;">Total: $${total.toFixed(2)}</strong>
            </div>
            <div>
                <button class="checkout-btn cta-button primary" style="margin-right: 10px;">Checkout</button>
                <button class="close-modal cta-button">Close</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Animate in
    setTimeout(() => {
        modal.style.opacity = '1';
        modal.querySelector('.cart-modal').style.transform = 'scale(1)';
    }, 100);
    
    // Close modal handlers
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });
    
    modal.querySelector('.close-modal').addEventListener('click', closeModal);
    modal.querySelector('.checkout-btn').addEventListener('click', () => {
        closeModal();
        showNotification('Thank you! We\'ll contact you to complete your order.', 'success');
        cart = [];
        updateCartCount();
    });
    
    function closeModal() {
        modal.style.opacity = '0';
        modal.querySelector('.cart-modal').style.transform = 'scale(0.8)';
        setTimeout(() => {
            document.body.removeChild(modal);
        }, 300);
    }
}

// Search functionality
function setupSearch() {
    const searchInput = document.querySelector('.search-input');
    const searchBtn = document.querySelector('.search-btn');
    
    function performSearch() {
        const query = searchInput.value.toLowerCase().trim();
        if (query) {
            showNotification(`Searching for "${query}"...`, 'info');
            // In a real app, this would filter products
        }
    }
    
    searchBtn.addEventListener('click', performSearch);
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            performSearch();
        }
    });
}

// Category navigation
function setupCategoryNavigation() {
    const categoryCards = document.querySelectorAll('.category-card');
    
    categoryCards.forEach(card => {
        card.addEventListener('click', () => {
            const categoryName = card.querySelector('h3').textContent;
            showNotification(`Browsing ${categoryName}...`, 'info');
            // In a real app, this would navigate to category page
        });
    });
}

// Initialize all features
document.addEventListener('DOMContentLoaded', () => {
    setupShoppingCart();
    setupSearch();
    setupCategoryNavigation();
    updateCartCount();
});
