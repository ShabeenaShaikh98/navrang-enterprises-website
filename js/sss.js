// ========================================
// NAVRANG ENTERPRISES - COMPLETE JAVASCRIPT
// ========================================

// ========================================
// MOBILE MENU TOGGLE
// ========================================
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu when clicking on a link
    const navLinks = navMenu.querySelectorAll('a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', function(event) {
        const isClickInsideNav = navMenu.contains(event.target);
        const isClickOnHamburger = hamburger.contains(event.target);
        
        if (!isClickInsideNav && !isClickOnHamburger && navMenu.classList.contains('active')) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
}

// ========================================
// HERO SLIDER
// ========================================
let slideIndex = 0;
const slides = document.querySelectorAll(".hero-slide");

if (slides.length > 0) {
    function showSlide(index) {
        slides.forEach(slide => slide.classList.remove("active"));
        slides[index].classList.add("active");
    }

    function nextSlide() {
        slideIndex = (slideIndex + 1) % slides.length;
        showSlide(slideIndex);
    }

    showSlide(slideIndex);
    setInterval(nextSlide, 5000); // Change slide every 5 seconds
}

// ========================================
// KP IMAGE SWITCHER
// ========================================
const kpItems = document.querySelectorAll(".kp-item");
const kpImage = document.getElementById("kpImage");

if (kpItems.length > 0 && kpImage) {
    // Set first image on load
    kpImage.style.backgroundImage = `url('${kpItems[0].dataset.img}')`;
    kpImage.classList.add("show");

    kpItems.forEach(item => {
        item.addEventListener("mouseenter", () => {
            // Remove active from all items
            kpItems.forEach(i => i.classList.remove("active"));
            
            // Add active to current item
            item.classList.add("active");

            const newImg = item.dataset.img;

            // Fade out current image
            kpImage.classList.remove("show");

            // Change image after fade out
            setTimeout(() => {
                kpImage.style.backgroundImage = `url('${newImg}')`;
                kpImage.classList.add("show");
            }, 200);
        });
    });
}

// ========================================
// COUNTER ANIMATION
// ========================================
const counters = document.querySelectorAll('.skill-number');

let counterStarted = false;

const runCounter = (counter) => {
    const target = +counter.getAttribute('data-target');
    const speed = 200;
    const increment = target / speed;

    const update = () => {
        const current = +counter.innerText;
        if (current < target) {
            counter.innerText = Math.ceil(current + increment);
            requestAnimationFrame(update);
        } else {
            counter.innerText = target;
        }
    };
    update();
};

const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !counterStarted) {
            runCounter(entry.target);
            counterObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

counters.forEach(counter => counterObserver.observe(counter));

// ========================================
// PROCESS CIRCLE PAUSE ON HOVER
// ========================================
const processCircle = document.querySelector(".process-circle");

if (processCircle) {
    processCircle.addEventListener("mouseenter", () => {
        processCircle.querySelectorAll("*").forEach(el => {
            el.style.animationPlayState = "paused";
        });
    });

    processCircle.addEventListener("mouseleave", () => {
        processCircle.querySelectorAll("*").forEach(el => {
            el.style.animationPlayState = "running";
        });
    });
}

// ========================================
// SMOOTH SCROLLING FOR ANCHOR LINKS
// ========================================
const anchorLinks = document.querySelectorAll('a[href^="#"]');
anchorLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href !== '#' && href.length > 1) {
            e.preventDefault();
            const targetId = href.substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// ========================================
// NAVBAR SCROLL EFFECT
// ========================================
const navbar = document.querySelector('.navbar');

if (navbar) {
    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 100) {
            navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.05)';
        }
    });
}

// ========================================
// TEAM SLIDER (FOR ABOUT PAGE)
// ========================================
const teamSlider = document.getElementById('teamSlider');
const teamPrev = document.getElementById('teamPrev');
const teamNext = document.getElementById('teamNext');

if (teamSlider && teamPrev && teamNext) {
    let teamScrollPosition = 0;
    const scrollAmount = 320; // width of card + gap

    teamNext.addEventListener('click', () => {
        const maxScroll = teamSlider.scrollWidth - teamSlider.clientWidth;
        teamScrollPosition = Math.min(teamScrollPosition + scrollAmount, maxScroll);
        teamSlider.scrollTo({
            left: teamScrollPosition,
            behavior: 'smooth'
        });
    });

    teamPrev.addEventListener('click', () => {
        teamScrollPosition = Math.max(teamScrollPosition - scrollAmount, 0);
        teamSlider.scrollTo({
            left: teamScrollPosition,
            behavior: 'smooth'
        });
    });
}

// ========================================
// PROJECT FILTERING (FOR PROJECTS PAGE)
// ========================================
const filterButtons = document.querySelectorAll('.filter-btn');
const projectItems = document.querySelectorAll('.project-item');

if (filterButtons.length > 0 && projectItems.length > 0) {
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');

            const filterValue = this.getAttribute('data-filter');

            projectItems.forEach(item => {
                if (filterValue === 'all') {
                    item.classList.remove('hidden');
                    setTimeout(() => {
                        item.style.opacity = '1';
                    }, 10);
                } else {
                    const category = item.getAttribute('data-category');
                    if (category === filterValue) {
                        item.classList.remove('hidden');
                        setTimeout(() => {
                            item.style.opacity = '1';
                        }, 10);
                    } else {
                        item.style.opacity = '0';
                        setTimeout(() => {
                            item.classList.add('hidden');
                        }, 300);
                    }
                }
            });
        });
    });
}

// ========================================
// CONTACT FORM HANDLING
// ========================================
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

if (contactForm && formMessage) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        // Get form values
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const service = document.getElementById('service').value;
        const message = document.getElementById('message').value.trim();

        // Basic validation
        if (!name || !email || !phone || !service || !message) {
            showFormMessage('Please fill in all required fields.', 'error');
            return;
        }

        // Email validation
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email)) {
            showFormMessage('Please enter a valid email address.', 'error');
            return;
        }

        // Phone validation (basic)
        const phonePattern = /^[0-9+\s-()]+$/;
        if (!phonePattern.test(phone)) {
            showFormMessage('Please enter a valid phone number.', 'error');
            return;
        }

        // Simulate form submission
        const submitButton = contactForm.querySelector('button[type="submit"]');
        const originalButtonText = submitButton.textContent;
        submitButton.textContent = 'Sending...';
        submitButton.disabled = true;

        // Simulate server delay
        setTimeout(() => {
            // Success message
            showFormMessage('Thank you for your inquiry! We will get back to you within 24 hours.', 'success');
            
            // Reset form
            contactForm.reset();
            
            // Reset button
            submitButton.textContent = originalButtonText;
            submitButton.disabled = false;

            // Hide message after 5 seconds
            setTimeout(() => {
                formMessage.style.display = 'none';
            }, 5000);
        }, 1500);
    });

    function showFormMessage(message, type) {
        formMessage.textContent = message;
        formMessage.className = 'form-message ' + type;
        formMessage.style.display = 'block';
    }
}

// ========================================
// SCROLL ANIMATIONS
// ========================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
const animatedElements = document.querySelectorAll('.service-card, .project-card, .strength-card, .team-card');
animatedElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// ========================================
// LAZY LOAD IMAGES
// ========================================
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.classList.add('loaded');
                    imageObserver.unobserve(img);
                }
            }
        });
    });

    const images = document.querySelectorAll('img[data-src]');
    images.forEach(img => imageObserver.observe(img));
}

// ========================================
// UTILITY FUNCTIONS
// ========================================
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// ========================================
// PAGE LOAD ANIMATION
// ========================================
window.addEventListener('load', function() {
    document.body.classList.add('loaded');
});

// ========================================
// CONSOLE MESSAGE
// ========================================
console.log('%c Navrang Enterprises - Website Loaded Successfully! ', 'background: #2563eb; color: white; font-size: 16px; padding: 10px;');
console.log('%c Developed with ❤️ for Navrang Enterprises ', 'background: #1e293b; color: white; font-size: 12px; padding: 5px;');


const otherBtn = document.getElementById("otherProjectsBtn");
const otherSection = document.getElementById("otherProjects");

otherBtn.addEventListener("click", () => {
    // sab project cards hide
    document.querySelectorAll(".project-item").forEach(item => {
        item.style.display = "none";
    });

    // scroll to other projects section
    otherSection.style.display = "block";
    otherSection.scrollIntoView({ behavior: "smooth" });

    // active class update
    document.querySelectorAll(".filter-btn").forEach(btn => btn.classList.remove("active"));
    otherBtn.classList.add("active");
});

/* ===============================
   NAVRANG SAFE COUNTER JS
================================ */

// (function () {
//     const counters = document.querySelectorAll('.ne-counter-number');
//     if (!counters.length) return;

//     const animateCounter = (el) => {
//         const target = +el.dataset.target;
//         let count = 0;
//         const speed = target / 80;

//         const update = () => {
//             if (count < target) {
//                 count += speed;
//                 el.textContent = Math.ceil(count);
//                 requestAnimationFrame(update);
//             } else {
//                 el.textContent = target;
//             }
//         };

//         update();
//     };

//     const observer = new IntersectionObserver((entries) => {
//         entries.forEach(entry => {
//             if (entry.isIntersecting) {
//                 animateCounter(entry.target);
//                 observer.unobserve(entry.target);
//             }
//         });
//     }, { threshold: 0.6 });

//     counters.forEach(counter => observer.observe(counter));
// })();




/* IMAGE STYLE CIRCULAR COUNTER – SAFE */

(function () {
    const cards = document.querySelectorAll(".skill-card");
    if (!cards.length) return;

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;

            const number = entry.target.querySelector(".skill-number");
            const circle = entry.target.querySelector(".circle-progress");

            const target = +number.dataset.target;
            let count = 0;

            const circumference = 327;
            const visualFill = 75; // image jaisa fixed ring
            circle.style.strokeDashoffset =
                circumference - (visualFill / 100) * circumference;

            const step = Math.ceil(target / 80);

            const timer = setInterval(() => {
                count += step;
                if (count >= target) {
                    number.textContent = target;
                    clearInterval(timer);
                } else {
                    number.textContent = count;
                }
            }, 20);

            observer.unobserve(entry.target);
        });
    }, { threshold: 0.6 });

    cards.forEach(card => observer.observe(card));
})();
/* ===============================
   CLIENT LOGO CONTINUOUS SLIDER
================================ */

const clientsTrack = document.getElementById("clientsTrack");

if (clientsTrack) {
    let position = 0;
    const speed = 0.5; // speed control

    // duplicate logos for infinite loop
    clientsTrack.innerHTML += clientsTrack.innerHTML;

    function moveClients() {
        position += speed;

        if (position >= clientsTrack.scrollWidth / 2) {
            position = 0;
        }

        clientsTrack.style.transform = `translateX(-${position}px)`;
        requestAnimationFrame(moveClients);
    }

    moveClients();
}

document.querySelectorAll(".skill-card").forEach(card => {

    const number = card.querySelector(".skill-number");
    const circle = card.querySelector(".circle-progress");

    const target = +number.dataset.target;
    let count = 0;

    const circumference = 327;
    const maxFill = 75; // image jaisa fill

    const step = Math.ceil(target / 80);

    const interval = setInterval(() => {
        count += step;

        if (count >= target) {
            count = target;
            clearInterval(interval);
        }

        number.innerText = count;

        const percent = (count / target) * maxFill;
        circle.style.strokeDashoffset =
            circumference - (percent / 100) * circumference;

    }, 20);
});
// ========================================
// HERO SLIDER
// ========================================
let slideIndex = 0;
const slides = document.querySelectorAll(".hero-slide");

if (slides.length > 0) {
    function showSlide(index) {
        slides.forEach(slide => slide.classList.remove("active"));
        slides[index].classList.add("active");
    }

    function nextSlide() {
        slideIndex = (slideIndex + 1) % slides.length;
        showSlide(slideIndex);
    }

    // Initial slide
    showSlide(slideIndex);
    
    // Auto change every 5 seconds
    setInterval(nextSlide, 5000);
}
// ========================================
// HERO SLIDER
// ========================================
let slideIndex = 0;
const slides = document.querySelectorAll(".hero-slide");

if (slides.length > 0) {
    function showSlide(index) {
        slides.forEach(slide => slide.classList.remove("active"));
        slides[index].classList.add("active");
    }

    function nextSlide() {
        slideIndex = (slideIndex + 1) % slides.length;
        showSlide(slideIndex);
    }

    // Initial slide
    showSlide(slideIndex);
    
    // Auto change every 5 seconds
    setInterval(nextSlide, 5000);
}
