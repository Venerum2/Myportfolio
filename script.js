// Main JavaScript for Bakery Landing Page

// Products data
const products = [
    {
        id: 1,
        name: 'Ржаной хлеб на закваске',
        category: 'bread',
        description: 'Натуральная закваска, цельнозерновая мука, без дрожжей. Идеален для здорового питания.',
        price: '250 ₽',
        image: 'images/ржаной хлеб на закваске.jpg' ,
        alt: 'Свежий домашний хлеб на закваске'
    },
    {
        id: 2,
        name: 'Бородинский хлеб',
        category: 'bread',
        description: 'С тмином и кориандром, по традиционному рецепту. Ароматный и полезный.',
        price: '220 ₽',
        image: 'images/бородинский хлеб.png',
        alt: 'Бородинский хлеб с тмином'
    },
    {
        id: 3,
        name: 'Пирог с яблоками',
        category: 'pies',
        description: 'Слоеное тесто, кисло-сладкие яблоки, корица. Классика домашней выпечки.',
        price: '450 ₽',
        image: 'images/яблочный пирог.jpg',
        alt: 'Домашний пирог с яблоками'
    },
    {
        id: 4,
        name: 'Мясной пирог',
        category: 'pies',
        description: 'Сочная говядина, лук, специи в нежном тесте. Сытный и ароматный.',
        price: '520 ₽',
        image: 'images/мясной пирог.jpg',
        alt: 'Мясной пирог с говядиной'
    },
    {
        id: 5,
        name: 'Шоколадный эклер',
        category: 'desserts',
        description: 'Воздушное заварное тесто, нежный крем, глазурь. Для истинных сладкоежек.',
        price: '180 ₽',
        image: 'images/Шоколадный эклер.jpg',
        alt: 'Шоколадный эклер с кремом'
    },
    {
        id: 6,
        name: 'Медовик',
        category: 'desserts',
        description: 'Нежные медовые коржи, сметанный крем. Любимый торт с детства.',
        price: '650 ₽',
        image: 'images/Медовик.jpg',
        alt: 'Торт медовик домашний'
    },
    {
        id: 7,
        name: 'Тыквенный пирог',
        category: 'seasonal',
        description: 'Сезонный пирог с тыквой и пряностями. Осеннее настроение в каждой крошке.',
        price: '480 ₽',
        image: 'images/Тыквенный пирог.jpg',
        alt: 'Осенний тыквенный пирог'
    },
    {
        id: 8,
        name: 'Клюквенные маффины',
        category: 'seasonal',
        description: 'Свежая клюква в нежном бисквите. Идеальный осенний десерт.',
        price: '120 ₽',
        image: 'images/клюквенные маффины.jpg',
        alt: 'Маффины с клюквой'
    }
];

// DOM Elements
const burger = document.querySelector('.nav__burger');
const navList = document.querySelector('.nav__list');
const productsGrid = document.getElementById('productsGrid');
const filterButtons = document.querySelectorAll('.filter-btn');
const orderForm = document.getElementById('orderForm');
const successMessage = document.getElementById('successMessage');
const carouselContainer = document.getElementById('carouselContainer');
const prevBtn = document.querySelector('.carousel-btn.prev');
const nextBtn = document.querySelector('.carousel-btn.next');
const dots = document.querySelectorAll('.dot');
const scrollToOrderBtn = document.querySelector('.scroll-to-order');

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize mobile navigation
    initMobileNav();
    
    // Initialize products gallery
    initProductsGallery();
    
    // Initialize testimonials carousel
    initCarousel();
    
    // Initialize order form
    initOrderForm();
    
    // Initialize phone mask
    initPhoneMask();
    
    // Initialize smooth scroll
    initSmoothScroll();
    
    // Initialize image modal
    initImageModal();
});

// Mobile Navigation
function initMobileNav() {
    burger.addEventListener('click', function() {
        this.classList.toggle('active');
        navList.classList.toggle('active');
    });
    
    // Close menu when clicking on a link
    document.querySelectorAll('.nav__link').forEach(link => {
        link.addEventListener('click', () => {
            burger.classList.remove('active');
            navList.classList.remove('active');
        });
    });
}

// Products Gallery
function initProductsGallery() {
    // Render all products initially
    renderProducts(products);
    
    // Add event listeners to filter buttons
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // Get filter value
            const filter = this.getAttribute('data-filter');
            
            // Filter products
            const filteredProducts = filter === 'all' 
                ? products 
                : products.filter(product => product.category === filter);
            
            // Render filtered products
            renderProducts(filteredProducts);
        });
    });
}

function renderProducts(productsArray) {
    productsGrid.innerHTML = '';
    
    productsArray.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <img src="${product.image}" 
                 alt="${product.alt}"
                 class="product-card__image"
                 loading="lazy"
                 data-full-image="${product.image}">
            <div class="product-card__content">
                <h3 class="product-card__title">${product.name}</h3>
                <p class="product-card__desc">${product.description}</p>
                <p class="product-card__price">${product.price}</p>
                <button class="btn btn--primary product-card__order" 
                        data-product="${product.name}">
                    Заказать
                </button>
            </div>
        `;
        
        productsGrid.appendChild(productCard);
    });
    
    // Add event listeners to order buttons
    document.querySelectorAll('.product-card__order').forEach(button => {
        button.addEventListener('click', function() {
            const productName = this.getAttribute('data-product');
            const productSelect = document.getElementById('product');
            
            // Set product in select
            for (let option of productSelect.options) {
                if (option.text.includes(productName)) {
                    productSelect.value = option.value;
                    break;
                }
            }
            
            // Scroll to order form
            document.getElementById('order').scrollIntoView({ 
                behavior: 'smooth',
                block: 'start'
            });
        });
    });
    
    // Add event listeners to product images for modal view
    document.querySelectorAll('.product-card__image').forEach(img => {
        img.addEventListener('click', function() {
            const fullImage = this.getAttribute('data-full-image');
            showImageModal(fullImage, this.alt);
        });
    });
}

// Testimonials Carousel
function initCarousel() {
    let currentSlide = 0;
    const slides = document.querySelectorAll('.testimonial-slide');
    
    function showSlide(n) {
        // Hide all slides
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));
        
        // Calculate current slide index
        if (n >= slides.length) {
            currentSlide = 0;
        } else if (n < 0) {
            currentSlide = slides.length - 1;
        } else {
            currentSlide = n;
        }
        
        // Show current slide
        slides[currentSlide].classList.add('active');
        dots[currentSlide].classList.add('active');
    }
    
    function nextSlide() {
        showSlide(currentSlide + 1);
    }
    
    function prevSlide() {
        showSlide(currentSlide - 1);
    }
    
    // Auto-rotate slides every 5 seconds
    let slideInterval = setInterval(nextSlide, 5000);
    
    // Pause on hover
    const carousel = document.querySelector('.testimonials-carousel');
    carousel.addEventListener('mouseenter', () => {
        clearInterval(slideInterval);
    });
    
    carousel.addEventListener('mouseleave', () => {
        slideInterval = setInterval(nextSlide, 5000);
    });
    
    // Event listeners for buttons
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            prevSlide();
            clearInterval(slideInterval);
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            nextSlide();
            clearInterval(slideInterval);
        });
    }
    
    // Event listeners for dots
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            showSlide(index);
            clearInterval(slideInterval);
        });
    });
    
    // Initialize first slide
    showSlide(0);
}

// Order Form
function initOrderForm() {
    if (!orderForm) return;
    
    orderForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (validateForm()) {
            submitForm();
        }
    });
    
    // Real-time validation
    document.getElementById('name').addEventListener('blur', validateName);
    document.getElementById('phone').addEventListener('blur', validatePhone);
    document.getElementById('email').addEventListener('blur', validateEmail);
}

function validateForm() {
    let isValid = true;
    
    // Clear previous errors
    document.querySelectorAll('.error-message').forEach(el => {
        el.textContent = '';
    });
    document.querySelectorAll('.error').forEach(el => {
        el.classList.remove('error');
    });
    
    // Validate all fields
    if (!validateName()) isValid = false;
    if (!validatePhone()) isValid = false;
    if (!validateEmail()) isValid = false;
    
    // Validate agreement
    const agree = document.getElementById('agree');
    if (!agree.checked) {
        document.getElementById('agreeError').textContent = 'Необходимо согласие';
        agree.classList.add('error');
        isValid = false;
    }
    
    return isValid;
}

function validateName() {
    const nameInput = document.getElementById('name');
    const errorElement = document.getElementById('nameError');
    
    if (!nameInput.value.trim()) {
        errorElement.textContent = 'Введите имя';
        nameInput.classList.add('error');
        return false;
    }
    
    nameInput.classList.remove('error');
    errorElement.textContent = '';
    return true;
}

function validatePhone() {
    const phoneInput = document.getElementById('phone');
    const errorElement = document.getElementById('phoneError');
    const phoneRegex = /^(\+7|8)?[\s\-]?\(?\d{3}\)?[\s\-]?\d{3}[\s\-]?\d{2}[\s\-]?\d{2}$/;
    
    if (!phoneInput.value.trim()) {
        errorElement.textContent = 'Введите телефон';
        phoneInput.classList.add('error');
        return false;
    }
    
    // Remove all non-digit characters except +
    const cleanPhone = phoneInput.value.replace(/[^\d+]/g, '');
    
    if (!phoneRegex.test(phoneInput.value)) {
        errorElement.textContent = 'Введите корректный телефон';
        phoneInput.classList.add('error');
        return false;
    }
    
    phoneInput.classList.remove('error');
    errorElement.textContent = '';
    return true;
}

function validateEmail() {
    const emailInput = document.getElementById('email');
    const errorElement = document.getElementById('emailError');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    // Email is optional, only validate if filled
    if (emailInput.value.trim() && !emailRegex.test(emailInput.value)) {
        errorElement.textContent = 'Введите корректный email';
        emailInput.classList.add('error');
        return false;
    }
    
    emailInput.classList.remove('error');
    errorElement.textContent = '';
    return true;
}

function submitForm() {
    // Get form data
    const formData = new FormData(orderForm);
    const data = Object.fromEntries(formData);
    
    // In a real application, you would send this to a server
    console.log('Form data:', data);
    
    // Show success message
    orderForm.style.display = 'none';
    successMessage.style.display = 'block';
    
    // Scroll to success message
    successMessage.scrollIntoView({ 
        behavior: 'smooth',
        block: 'center'
    });
    
    // Reset form after 5 seconds
    setTimeout(() => {
        orderForm.reset();
        orderForm.style.display = 'block';
        successMessage.style.display = 'none';
    }, 5000);
}

// Phone Mask
function initPhoneMask() {
    const phoneInput = document.getElementById('phone');
    
    if (!phoneInput) return;
    
    phoneInput.addEventListener('input', function(e) {
        let value = this.value.replace(/\D/g, '');
        
        // Remove leading 7 or 8
        if (value.startsWith('7') || value.startsWith('8')) {
            value = value.substring(1);
        }
        
        let formattedValue = '+7';
        
        if (value.length > 0) {
            formattedValue += ' (' + value.substring(0, 3);
        }
        if (value.length >= 4) {
            formattedValue += ') ' + value.substring(3, 6);
        }
        if (value.length >= 7) {
            formattedValue += '-' + value.substring(6, 8);
        }
        if (value.length >= 9) {
            formattedValue += '-' + value.substring(8, 10);
        }
        
        this.value = formattedValue;
    });
    
    // Handle paste event
    phoneInput.addEventListener('paste', function(e) {
        e.preventDefault();
        const pastedText = (e.clipboardData || window.clipboardData).getData('text');
        this.value = pastedText.replace(/\D/g, '');
        this.dispatchEvent(new Event('input'));
    });
}

// Smooth Scroll
function initSmoothScroll() {
    // Smooth scroll for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href === '#' || href === '#hero') {
                e.preventDefault();
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
                return;
            }
            
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = target.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Scroll to order button
    if (scrollToOrderBtn) {
        scrollToOrderBtn.addEventListener('click', function() {
            const orderSection = document.getElementById('order');
            if (orderSection) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = orderSection.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    }
}

// Image Modal
function initImageModal() {
    // Create modal element
    const modal = document.createElement('div');
    modal.className = 'image-modal';
    modal.innerHTML = `
        <div class="image-modal__content">
            <button class="image-modal__close">&times;</button>
            <img class="image-modal__img" src="" alt="">
        </div>
    `;
    document.body.appendChild(modal);
    
    const modalImg = modal.querySelector('.image-modal__img');
    const closeBtn = modal.querySelector('.image-modal__close');
    
    // Close modal on click
    closeBtn.addEventListener('click', () => {
        modal.classList.remove('active');
    });
    
    // Close modal on outside click
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
        }
    });
    
    // Close modal on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            modal.classList.remove('active');
        }
    });
}

function showImageModal(src, alt) {
    const modal = document.querySelector('.image-modal');
    const modalImg = modal.querySelector('.image-modal__img');
    
    modalImg.src = src;
    modalImg.alt = alt;
    modal.classList.add('active');
}

// Lazy loading for images
document.addEventListener('DOMContentLoaded', function() {
    const lazyImages = document.querySelectorAll('img[loading="lazy"]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src || img.src;
                    imageObserver.unobserve(img);
                }
            });
        });
        
        lazyImages.forEach(img => {
            if (!img.src) {
                img.dataset.src = img.getAttribute('src');
                img.removeAttribute('src');
                imageObserver.observe(img);
            }
        });
    }
});
