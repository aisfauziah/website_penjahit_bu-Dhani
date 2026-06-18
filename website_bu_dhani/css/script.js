/* =====================================================
   Diamond Land - Website JavaScript
   ===================================================== */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functions
    initLoadingScreen();
    initNavigation();
    initDarkMode();
    initScrollAnimations();
    initPropertyFilters();
    initPropertyCards();
    initStatistics();
    initContactForm();
    initNewsletter();
    initBackToTop();
    initSmoothScroll();
    initAOS();
});

// =====================================================
// Loading Screen
// =====================================================
function initLoadingScreen() {
    const loadingScreen = document.getElementById('loadingScreen');
    
    // Hide loading screen after page load
    window.addEventListener('load', function() {
        setTimeout(() => {
            loadingScreen.classList.add('hidden');
        }, 1500);
    });
}

// =====================================================
// Navigation
// =====================================================
function initNavigation() {
    const header = document.getElementById('header');
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const navMenu = document.getElementById('navMenu');
    
    // Scroll effect for header
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
            
            // Check if dark mode is active
            if (document.body.getAttribute('data-theme') === 'dark') {
                header.classList.remove('dark-mode');
            }
        } else {
            header.classList.remove('scrolled');
            
            // Check if dark mode is active and we're at top
            if (document.body.getAttribute('data-theme') === 'dark') {
                header.classList.add('dark-mode');
            }
        }
    });
    
    // Mobile menu toggle
    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', function() {
            this.classList.toggle('active');
            navMenu.classList.toggle('active');
            document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
        });
    }
    
    // Close mobile menu when clicking a link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            mobileMenuToggle.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
}

// =====================================================
// Dark Mode
// =====================================================
function initDarkMode() {
    const darkModeToggle = document.getElementById('darkModeToggle');
    const html = document.documentElement;
    
    // Check for saved preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        html.setAttribute('data-theme', savedTheme);
        document.body.setAttribute('data-theme', savedTheme);
        
        if (savedTheme === 'dark') {
            updateDarkModeIcon(true);
        }
    } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
        // Check for system preference
        html.setAttribute('data-theme', 'dark');
        document.body.setAttribute('data-theme', 'dark');
        updateDarkModeIcon(true);
    }
    
    // Toggle dark mode
    if (darkModeToggle) {
        darkModeToggle.addEventListener('click', function() {
            const currentTheme = html.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            
            html.setAttribute('data-theme', newTheme);
            document.body.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            
            updateDarkModeIcon(newTheme === 'dark');
            
            // Update header style
            const header = document.getElementById('header');
            if (newTheme === 'dark' && window.scrollY <= 100) {
                header.classList.add('dark-mode');
            } else {
                header.classList.remove('dark-mode');
            }
        });
    }
}

function updateDarkModeIcon(isDark) {
    const darkModeToggle = document.getElementById('darkModeToggle');
    if (!darkModeToggle) return;
    
    const icon = darkModeToggle.querySelector('i');
    if (isDark) {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    } else {
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
    }
}

// =====================================================
// Scroll Animations
// =====================================================
function initScrollAnimations() {
    // Animate elements on scroll
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('aos-animate');
            }
        });
    }, observerOptions);
    
    // Observe all elements with data-aos attribute
    document.querySelectorAll('[data-aos]').forEach(el => {
        observer.observe(el);
    });
}

// =====================================================
// Property Filters
// =====================================================
function initPropertyFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const propertyCards = document.querySelectorAll('.property-card');
    
    if (!filterBtns.length || !propertyCards.length) return;
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Update active button
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            const filter = this.getAttribute('data-filter');
            
            // Filter properties
            propertyCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                if (filter === 'all' || category === filter) {
                    card.style.display = 'block';
                    animateCard(card);
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
}

function animateCard(card) {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    
    setTimeout(() => {
        card.style.transition = 'all 0.3s ease';
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
    }, 50);
}

// =====================================================
// Property Cards
// =====================================================
function initPropertyCards() {
    // Add hover effects
    const propertyCards = document.querySelectorAll('.property-card');
    
    propertyCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.zIndex = '1';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.zIndex = '0';
        });
    });
    
    // Wishlist functionality
    const wishlistBtns = document.querySelectorAll('.action-btn');
    
    wishlistBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            this.classList.toggle('active');
            
            if (this.classList.contains('active')) {
                this.querySelector('i').classList.remove('far');
                this.querySelector('i').classList.add('fas');
                showToast('Ditambahkan ke wishlist');
            } else {
                this.querySelector('i').classList.remove('fas');
                this.querySelector('i').classList.add('far');
                showToast('Dihapus dari wishlist');
            }
        });
    });
}

// Property data for modal
const propertyData = {
    1: {
        title: 'Villa Mewah di Pondok Indah',
        price: 'Rp 4,5 Miliar',
        location: 'Pondok Indah, Jakarta Selatan',
        area: '450 m²',
        beds: 5,
        baths: 4,
        description: 'Villa mewah dengan desain modern dan elegan. Dilengkapi dengan kolam renang pribadi, taman yang asri, dan sistem keamanan 24 jam.',
        image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80'
    },
    2: {
        title: 'Apartemen Prestige Tower',
        price: 'Rp 1,2 Miliar',
        location: 'SCBD, Jakarta Selatan',
        area: '120 m²',
        beds: 2,
        baths: 2,
        description: 'Apartemen premium di lokasi strategis SCBD. Fasilitas lengkap termasuk gym, swimming pool, dan concierge service.',
        image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80'
    },
    3: {
        title: 'Rumah Minimalis di Dago',
        price: 'Rp 2,8 Miliar',
        location: 'Dago, Bandung',
        area: '280 m²',
        beds: 4,
        baths: 3,
        description: 'Rumah minimalis modern dengan konsep open space. Lokasi strategis di area premium Dago dengan pemandangan pegunungan yang indah.',
        image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80'
    },
    4: {
        title: 'Ruko Premium di Sudirman',
        price: 'Rp 3,5 Miliar',
        location: 'Jl. Sudirman, Jakarta Pusat',
        area: '200 m²',
        beds: 0,
        baths: 0,
        description: 'Ruko 3 lantai di lokasi超级 strategis Sudirman. Sangat cocok untuk investasi atau tempat usaha.',
        image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80'
    },
    5: {
        title: 'Beachfront Villa Seminyak',
        price: 'Rp 2,5 Miliar',
        location: 'Seminyak, Bali',
        area: '180 m²',
        beds: 3,
        baths: 3,
        description: 'Villa beachfront dengan akses langsung ke pantai. Pemandangan matahari terbenam yang menakjubkan dari kamar tidur.',
        image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80'
    },
    6: {
        title: 'Kavling Elite di Yogyakarta',
        price: 'Rp 1,8 Miliar',
        location: 'Sleman, Yogyakarta',
        area: '1000 m²',
        beds: 0,
        baths: 0,
        description: 'Kavling tanah harga elite di area strategis Sleman. Sudah tersedia utilitas jalan, listrik, dan air bersih.',
        image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&q=80'
    }
};

function showPropertyDetail(id) {
    const property = propertyData[id];
    if (!property) return;
    
    const modal = document.getElementById('propertyModal');
    const modalContent = document.getElementById('propertyModalContent');
    
    modalContent.innerHTML = `
        <img src="${property.image}" alt="${property.title}" style="width: 100%; height: 300px; object-fit: cover;">
        <div style="padding: 2rem;">
            <div style="font-size: 1.75rem; font-weight: 700; color: var(--gold); margin-bottom: 0.5rem;">${property.price}</div>
            <h2 style="font-size: 1.5rem; margin-bottom: 1rem;">${property.title}</h2>
            <p style="display: flex; align-items: center; gap: 0.5rem; color: var(--gray); margin-bottom: 1.5rem;">
                <i class="fas fa-map-marker-alt"></i> ${property.location}
            </p>
            <div style="display: flex; flex-wrap: wrap; gap: 1rem; padding: 1rem 0; border-top: 1px solid var(--gray-light); border-bottom: 1px solid var(--gray-light); margin-bottom: 1.5rem;">
                <span style="display: flex; align-items: center; gap: 0.375rem;"><i class="fas fa-ruler-combined"></i> ${property.area}</span>
                ${property.beds > 0 ? `<span style="display: flex; align-items: center; gap: 0.375rem;"><i class="fas fa-bed"></i> ${property.beds} Kamar Tidur</span>` : ''}
                ${property.baths > 0 ? `<span style="display: flex; align-items: center; gap: 0.375rem;"><i class="fas fa-bath"></i> ${property.baths} Kamar Mandi</span>` : ''}
            </div>
            <p style="color: var(--gray-dark); line-height: 1.7; margin-bottom: 2rem;">${property.description}</p>
            <a href="#contact" class="btn btn-primary" onclick="closePropertyModal(); scrollToSection('contact');" style="width: 100%; text-align: center;">
                <i class="fas fa-phone"></i> Hubungi Kami
            </a>
        </div>
    `;
    
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closePropertyModal() {
    const modal = document.getElementById('propertyModal');
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

// Close modal when clicking outside
document.addEventListener('click', function(e) {
    const modal = document.getElementById('propertyModal');
    if (e.target === modal) {
        closePropertyModal();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closePropertyModal();
    }
});

// =====================================================
// Statistics Counter
// =====================================================
function initStatistics() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    if (!statNumbers.length) return;
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.5
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const count = parseInt(target.getAttribute('data-count'));
                animateCounter(target, count);
                observer.unobserve(target);
            }
        });
    }, observerOptions);
    
    statNumbers.forEach(num => {
        observer.observe(num);
    });
}

function animateCounter(element, target) {
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;
    
    const timer = setInterval(() => {
        current += step;
        if (current >= target) {
            element.textContent = target + '+';
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current) + '+';
        }
    }, 16);
}

// =====================================================
// Contact Form
// =====================================================
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (!contactForm) return;
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(this);
        const data = Object.fromEntries(formData.entries());
        
        // Basic validation
        if (!data.name || !data.email || !data.phone || !data.message) {
            showToast('Mohon lengkapi semua fields!', 'error');
            return;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(data.email)) {
            showToast('Mohon masukkan email yang valid!', 'error');
            return;
        }
        
        // Phone validation (basic)
        const phoneRegex = /^\+?[\d\s-]{10,}$/;
        if (!phoneRegex.test(data.phone.replace(/\s/g, ''))) {
            showToast('Mohon masukkan nomor telepon yang valid!', 'error');
            return;
        }
        
        // Simulate form submission
        const submitBtn = this.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Mengirim...';
        submitBtn.disabled = true;
        
        setTimeout(() => {
            showToast('Pesan berhasil dikirim! Tim kami akan menghubungi Anda segera.', 'success');
            this.reset();
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }, 2000);
    });
}

// =====================================================
// Newsletter
// =====================================================
function initNewsletter() {
    window.subscribeNewsletter = function(e) {
        e.preventDefault();
        
        const form = e.target;
        const emailInput = form.querySelector('input[type="email"]');
        const email = emailInput.value;
        
        if (!email) {
            showToast('Mohon masukkan email Anda!', 'error');
            return;
        }
        
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showToast('Mohon masukkan email yang valid!', 'error');
            return;
        }
        
        showToast('Terima kasih! Anda telah berlangganan newsletter kami.', 'success');
        emailInput.value = '';
    };
}

// =====================================================
// Back to Top
// =====================================================
function initBackToTop() {
    const backToTop = document.getElementById('backToTop');
    
    if (!backToTop) return;
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 500) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });
    
    backToTop.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// =====================================================
// Smooth Scroll
// =====================================================
function initSmoothScroll() {
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Skip if it's just "#"
            if (href === '#') return;
            
            // Skip external links
            if (href.startsWith('http')) return;
            
            e.preventDefault();
            
            const target = document.querySelector(href);
            if (target) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Global scroll to section function
window.scrollToSection = function(sectionId) {
    const section = document.querySelector('#' + sectionId);
    if (section) {
        const header = document.querySelector('.header');
        const headerHeight = header ? header.offsetHeight : 0;
        const targetPosition = section.getBoundingClientRect().top + window.pageYOffset - headerHeight - 20;
        
        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    }
};

// =====================================================
// Property Search
// =====================================================
function searchProperties() {
    const location = document.getElementById('searchLocation').value;
    const type = document.getElementById('searchType').value;
    const price = document.getElementById('searchPrice').value;
    
    // Show results section
    const propertiesSection = document.getElementById('properties');
    if (propertiesSection) {
        scrollToSection('properties');
        
        // Apply filters if available
        if (type) {
            const filterBtns = document.querySelectorAll('.filter-btn');
            filterBtns.forEach(btn => {
                if (btn.getAttribute('data-filter') === type) {
                    btn.click();
                }
            });
        }
        
        let message = 'Mencari properti';
        if (location) message += ` di ${location}`;
        if (type) message += ` tipe ${type}`;
        if (price) message += ` dengan harga tertentu`;
        
        showToast(message + '...');
    }
}

// =====================================================
// AOS (Animate On Scroll) - Simple Implementation
// =====================================================
function initAOS() {
    // Add data-aos attributes to elements
    const sections = document.querySelectorAll('section');
    
    sections.forEach((section, index) => {
        // Add AOS attributes to children
        const cards = section.querySelectorAll('.feature-card, .property-card, .service-card, .testimonial-card, .blog-card');
        cards.forEach((card, i) => {
            if (!card.hasAttribute('data-aos')) {
                card.setAttribute('data-aos', 'fade-up');
                card.setAttribute('data-aos-delay', (i * 100).toString());
            }
        });
    });
}

// =====================================================
// Toast Notifications
// =====================================================
function showToast(message, type = 'info') {
    // Check if toast container exists
    let toastContainer = document.querySelector('.toast-container');
    
    if (!toastContainer) {
        toastContainer = document.createElement('div');
        toastContainer.className = 'toast-container';
        toastContainer.style.cssText = `
            position: fixed;
            bottom: 2rem;
            left: 50%;
            transform: translateX(-50%);
            z-index: 9999;
            display: flex;
            flex-direction: column;
            gap: 0.5rem;
            pointer-events: none;
        `;
        document.body.appendChild(toastContainer);
    }
    
    // Create toast
    const toast = document.createElement('div');
    let bgColor = '#1a365d';
    let icon = 'fa-info-circle';
    
    switch (type) {
        case 'success':
            bgColor = '#28a745';
            icon = 'fa-check-circle';
            break;
        case 'error':
            bgColor = '#dc3545';
            icon = 'fa-exclamation-circle';
            break;
        case 'warning':
            bgColor = '#ffc107';
            icon = 'fa-exclamation-triangle';
            break;
        default:
            bgColor = '#1a365d';
            icon = 'fa-info-circle';
    }
    
    toast.style.cssText = `
        background: ${bgColor};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        display: flex;
        align-items: center;
        gap: 0.75rem;
        font-size: 0.9375rem;
        font-weight: 500;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        animation: slideUp 0.3s ease;
        pointer-events: auto;
    `;
    
    toast.innerHTML = `
        <i class="fas ${icon}"></i>
        <span>${message}</span>
    `;
    
    toastContainer.appendChild(toast);
    
    // Auto remove toast
    setTimeout(() => {
        toast.style.animation = 'slideDown 0.3s ease';
        setTimeout(() => {
            toast.remove();
        }, 300);
    }, 3000);
    
    // Add toast animations
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideUp {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideDown {
            from { opacity: 1; transform: translateY(0); }
            to { opacity: 0; transform: translateY(20px); }
        }
    `;
    document.head.appendChild(style);
}

// =====================================================
// Mobile Detection
// =====================================================
function isMobile() {
    return window.innerWidth <= 768;
}

// =====================================================
// Resize Handler
// =====================================================
window.addEventListener('resize', function() {
    // Handle resize events if needed
    if (!isMobile()) {
        const navMenu = document.getElementById('navMenu');
        const mobileMenuToggle = document.getElementById('mobileMenuToggle');
        
        if (navMenu) navMenu.classList.remove('active');
        if (mobileMenuToggle) mobileMenuToggle.classList.remove('active');
        document.body.style.overflow = '';
    }
});

// =====================================================
// Utility Functions
// =====================================================

// Format currency
function formatCurrency(amount) {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0
    }).format(amount);
}

// Debounce function
function debounce(func, delay) {
    let timeout;
    return function(...args) {
        clearTimeout(timeout);
        timeout = setTimeout(() => func.apply(this, args), delay);
    };
}

// Throttle function
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// =====================================================
// Additional Features
// =====================================================

// Copy to clipboard
function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        showToast('Tersalin ke clipboard!');
    }).catch(() => {
        showToast('Gagal menyalin!', 'error');
    });
}

// Print page
function printPage() {
    window.print();
}

// Add smooth reveal animation for sections
function initRevealAnimations() {
    const reveals = document.querySelectorAll('.reveal');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    reveals.forEach(el => observer.observe(el));
}

// Console message
console.log('%c Diamond Land ', 'background: #d4af37; color: #0a1628; padding: 10px 20px; font-size: 20px; font-weight: bold;');
console.log('%c Properti Premium Terpercaya ', 'color: #d4af37; font-size: 14px;');
console.log('%c © 2026 Diamond Land. All rights reserved. ', 'color: #666; font-size: 12px;');

// Export functions for global use
window.DiamondLand = {
    showPropertyDetail,
    closePropertyModal,
    scrollToSection,
    searchProperties,
    showToast,
    formatCurrency,
    copyToClipboard,
    printPage
};

console.log('Diamond Land JavaScript initialized successfully!');
