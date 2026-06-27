/* ==========================================================================
   Transformation Fitness Studio - Interactive Script Engine
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // Initialize Systems
    initPreloader();
    initThemeManager();
    initScrollTracker();
    initNavigation();
    initScrollAnimations();
    initCounters();
    initCardTilt();
    initBeforeAfterSlider();
    initGalleryLightbox();
    initHealthCalculators();
    initTimeline();
    initQuoteGenerator();
    initModals();
    initChatAssistant();
    initFormHandlers();
});

/* --------------------------------------------------------------------------
   1. Preloader Screen
   -------------------------------------------------------------------------- */
function initPreloader() {
    const preloader = document.getElementById('preloader');
    if (preloader) {
        window.addEventListener('load', () => {
            // Slight delay for premium aesthetic feel
            setTimeout(() => {
                preloader.classList.add('fade-out');
            }, 600);
        });
    }
}

/* --------------------------------------------------------------------------
   2. Theme Manager (Dark / Light Mode Toggle)
   -------------------------------------------------------------------------- */
function initThemeManager() {
    const themeBtn = document.getElementById('theme-toggle');
    const body = document.body;
    
    if (!themeBtn) return;
    
    // Load local storage preference
    const savedTheme = localStorage.getItem('tf-theme') || 'dark';
    if (savedTheme === 'light') {
        body.classList.remove('dark-mode');
        body.classList.add('light-mode');
        themeBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
    } else {
        body.classList.add('dark-mode');
        body.classList.remove('light-mode');
        themeBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';
    }

    themeBtn.addEventListener('click', () => {
        if (body.classList.contains('dark-mode')) {
            body.classList.remove('dark-mode');
            body.classList.add('light-mode');
            themeBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
            localStorage.setItem('tf-theme', 'light');
        } else {
            body.classList.add('dark-mode');
            body.classList.remove('light-mode');
            themeBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';
            localStorage.setItem('tf-theme', 'dark');
        }
    });
}

/* --------------------------------------------------------------------------
   3. Scroll & Progress Tracking
   -------------------------------------------------------------------------- */
function initScrollTracker() {
    const progressBar = document.getElementById('scroll-progress-bar');
    const backToTopBtn = document.getElementById('back-to-top');
    const header = document.querySelector('.glass-header');

    window.addEventListener('scroll', () => {
        // Calculate scroll height
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        
        if (progressBar) {
            progressBar.style.width = scrolled + '%';
        }

        // Scroll back to top visibility
        if (backToTopBtn) {
            if (winScroll > 300) {
                backToTopBtn.classList.add('show');
            } else {
                backToTopBtn.classList.remove('show');
            }
        }

        // Sticky header transition
        if (header) {
            if (winScroll > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        }
    });

    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
}

/* --------------------------------------------------------------------------
   4. Custom Cursor Glow & Sticky Navigation Menus
   -------------------------------------------------------------------------- */
function initNavigation() {
    const hamburger = document.getElementById('hamburger-menu');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const cursorGlow = document.getElementById('cursor-glow');

    // Follow Mouse Glow
    document.addEventListener('mousemove', (e) => {
        if (cursorGlow) {
            cursorGlow.style.left = e.clientX + 'px';
            cursorGlow.style.top = e.clientY + 'px';
        }
    });

    // Mobile menu toggle
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    // Nav navigation link active styling on click & smooth close drawer
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            navLinks.forEach(item => item.classList.remove('active'));
            link.classList.add('active');

            if (hamburger && navMenu) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    });

    // Scroll Spy active styling link updates
    window.addEventListener('scroll', () => {
        const sections = document.querySelectorAll('section');
        const scrollPosition = document.documentElement.scrollTop || document.body.scrollTop;

        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    });
}

/* --------------------------------------------------------------------------
   5. Intersection Observer Scroll Entrance Animations
   -------------------------------------------------------------------------- */
function initScrollAnimations() {
    const animationElements = document.querySelectorAll('.scroll-reveal');
    
    if (animationElements.length === 0) return;

    const observerOptions = {
        root: null,
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                
                // Trigger statistics counter run if matches hero card or about us card
                if (entry.target.classList.contains('hero-stats-card') || entry.target.classList.contains('about-section')) {
                    triggerSectionCounters(entry.target);
                }
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    animationElements.forEach(el => observer.observe(el));
}

/* --------------------------------------------------------------------------
   6. Statistics Counters Animations
   -------------------------------------------------------------------------- */
function initCounters() {
    // Initialized within the intersection observer triggers, defined below.
}

function triggerSectionCounters(parent) {
    const counters = parent.querySelectorAll('.stat-number');
    counters.forEach(counter => {
        const updateCount = () => {
            const target = +counter.getAttribute('data-target');
            const count = +counter.innerText.replace('+', '').replace('★', '');
            
            // Speed scaling
            const increment = target / 80;

            if (count < target) {
                const rawVal = count + increment;
                if (target % 1 === 0) {
                    // Integer counting
                    counter.innerText = Math.ceil(rawVal) + (target === 178 || target === 10 || target === 45 ? '+' : '');
                } else {
                    // Floating point counting
                    counter.innerText = rawVal.toFixed(1) + '★';
                }
                setTimeout(updateCount, 15);
            } else {
                counter.innerText = target + (target === 178 || target === 10 || target === 45 ? '+' : (target === 4.7 ? '★' : ''));
            }
        };
        updateCount();
    });
}

/* --------------------------------------------------------------------------
   7. Card Tilt Interactive Mouse Effect
   -------------------------------------------------------------------------- */
function initCardTilt() {
    const tiltCards = document.querySelectorAll('[data-tilt]');
    
    tiltCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left; // x position inside elements.
            const y = e.clientY - rect.top;  // y position inside elements.
            
            // Calculate tilt angle parameters
            const cardWidth = rect.width;
            const cardHeight = rect.height;
            const centerX = cardWidth / 2;
            const centerY = cardHeight / 2;
            
            // Max tilt angle
            const maxTilt = 8;
            const tiltX = ((y - centerY) / centerY) * -maxTilt;
            const tiltY = ((x - centerX) / centerX) * maxTilt;
            
            card.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateY(-6px)`;
            
            // Update glow hover variable positions
            card.style.setProperty('--mouse-x', `${(x / cardWidth) * 100}%`);
            card.style.setProperty('--mouse-y', `${(y / cardHeight) * 100}%`);
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)';
        });
    });
}

/* --------------------------------------------------------------------------
   8. Before / After Interactive Slider (Drag / Swipe)
   -------------------------------------------------------------------------- */
function initBeforeAfterSlider() {
    const slider = document.querySelector('.before-after-slider');
    if (!slider) return;

    const handle = slider.querySelector('.slider-handle');
    const activeImage = slider.querySelector('.image-after');
    let isDragging = false;

    // Helper calculate position percentage
    const moveSlider = (clientX) => {
        const rect = slider.getBoundingClientRect();
        const position = clientX - rect.left;
        let percentage = (position / rect.width) * 100;

        // Boundaries checks
        if (percentage < 0) percentage = 0;
        if (percentage > 100) percentage = 100;

        handle.style.left = `${percentage}%`;
        activeImage.style.clipPath = `polygon(0 0, ${percentage}% 0, ${percentage}% 100%, 0 100%)`;
    };

    // Mouse Listeners
    handle.addEventListener('mousedown', () => isDragging = true);
    window.addEventListener('mouseup', () => isDragging = false);
    
    slider.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        moveSlider(e.clientX);
    });

    // Touch Listeners (Mobile compatibility)
    handle.addEventListener('touchstart', () => isDragging = true);
    window.addEventListener('touchend', () => isDragging = false);
    
    slider.addEventListener('touchmove', (e) => {
        if (!isDragging) return;
        moveSlider(e.touches[0].clientX);
    });
}

/* --------------------------------------------------------------------------
   9. Transformation Gallery & Lightbox Popup
   -------------------------------------------------------------------------- */
function initGalleryLightbox() {
    const filters = document.querySelectorAll('.filter-btn');
    const items = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox-modal');
    
    if (!lightbox) return;

    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const closeBtn = lightbox.querySelector('.lightbox-close');
    const prevBtn = document.getElementById('lightbox-prev-btn');
    const nextBtn = document.getElementById('lightbox-next-btn');

    let currentPhotoList = [];
    let currentIndex = 0;

    // Filter logic
    filters.forEach(btn => {
        btn.addEventListener('click', () => {
            filters.forEach(f => f.classList.remove('active'));
            btn.classList.add('active');
            
            const category = btn.getAttribute('data-filter');
            
            items.forEach(item => {
                if (category === 'all' || item.getAttribute('data-category') === category) {
                    item.style.display = 'block';
                    setTimeout(() => { item.style.opacity = '1'; item.style.transform = 'scale(1)'; }, 50);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.8)';
                    setTimeout(() => { item.style.display = 'none'; }, 300);
                }
            });
        });
    });

    // Lightbox open setup
    const openLightbox = (index) => {
        // Collect active files
        currentPhotoList = Array.from(items).filter(el => el.style.display !== 'none');
        currentIndex = index;

        const targetImg = currentPhotoList[currentIndex].querySelector('img');
        const captionText = currentPhotoList[currentIndex].querySelector('.gallery-overlay span').innerText;

        lightboxImg.src = targetImg.src;
        lightboxCaption.innerText = captionText;
        
        lightbox.classList.add('open');
    };

    items.forEach((item, index) => {
        item.addEventListener('click', () => {
            const currentFilteredItems = Array.from(items).filter(el => el.style.display !== 'none');
            const targetIdx = currentFilteredItems.indexOf(item);
            openLightbox(targetIdx);
        });
    });

    // Lightbox navigation controls
    const navigateLightbox = (direction) => {
        currentIndex += direction;
        if (currentIndex < 0) currentIndex = currentPhotoList.length - 1;
        if (currentIndex >= currentPhotoList.length) currentIndex = 0;

        const targetImg = currentPhotoList[currentIndex].querySelector('img');
        const captionText = currentPhotoList[currentIndex].querySelector('.gallery-overlay span').innerText;

        lightboxImg.src = targetImg.src;
        lightboxCaption.innerText = captionText;
    };

    if (prevBtn) prevBtn.addEventListener('click', (e) => { e.stopPropagation(); navigateLightbox(-1); });
    if (nextBtn) nextBtn.addEventListener('click', (e) => { e.stopPropagation(); navigateLightbox(1); });
    if (closeBtn) closeBtn.addEventListener('click', () => lightbox.classList.remove('open'));
    
    // Close on click backdrop
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) lightbox.classList.remove('open');
    });
}

/* --------------------------------------------------------------------------
   10. Interactive Health Calculators
   -------------------------------------------------------------------------- */
function initHealthCalculators() {
    const bmiForm = document.getElementById('bmi-form');
    const calorieForm = document.getElementById('calorie-form');
    const tipsDots = document.querySelectorAll('.tip-dot');
    const tipsSlider = document.querySelector('.tips-slider');

    // 1. BMI Form logic
    if (bmiForm) {
        bmiForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const w = parseFloat(document.getElementById('bmi-weight').value);
            const h = parseFloat(document.getElementById('bmi-height').value) / 100; // in meters
            const resultCard = document.getElementById('bmi-result-card');
            
            if (isNaN(w) || isNaN(h) || h === 0) return;

            const bmi = w / (h * h);
            
            document.getElementById('bmi-value').innerText = bmi.toFixed(1);

            let status = '';
            let suggestion = '';
            let indicatorPct = 0;

            if (bmi < 18.5) {
                status = 'Underweight';
                suggestion = 'We suggest a structured high-protein surplus calorie bulk plan paired with progressive strength training at our studio to build healthy lean muscle mass safely.';
                indicatorPct = 15;
            } else if (bmi >= 18.5 && bmi < 25) {
                status = 'Healthy Weight';
                suggestion = 'Superb balance! Maintain your physical posture with routine gym conditioning, circuit conditioning, and balanced macronutrient nutrition profiles.';
                indicatorPct = 40;
            } else if (bmi >= 25 && bmi < 30) {
                status = 'Overweight';
                suggestion = 'A balanced calorie deficit combined with high-intensity interval cardio and strength training at our facility is ideal for shedding weight and sculpting definition.';
                indicatorPct = 70;
            } else {
                status = 'Obese';
                suggestion = 'Prioritize cardio health, core strength exercises, and clean, low-sodium nutrition diets. Book a consultation with our trainers for a customized safety script.';
                indicatorPct = 95;
            }

            document.getElementById('bmi-status').innerText = status;
            document.getElementById('bmi-suggestion').innerText = suggestion;
            document.getElementById('bmi-indicator').style.width = `${indicatorPct}%`;
            
            resultCard.classList.remove('hidden');
        });
    }

    // 2. Calorie / TDEE Form Logic
    if (calorieForm) {
        calorieForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const age = parseInt(document.getElementById('calc-age').value);
            const gender = document.getElementById('calc-gender').value;
            const w = parseFloat(document.getElementById('calc-weight').value);
            const h = parseFloat(document.getElementById('calc-height').value);
            const activity = parseFloat(document.getElementById('calc-activity').value);
            const resultCard = document.getElementById('calorie-result-card');

            // Mifflin-St Jeor formula
            let bmr = 0;
            if (gender === 'male') {
                bmr = 10 * w + 6.25 * h - 5 * age + 5;
            } else {
                bmr = 10 * w + 6.25 * h - 5 * age - 161;
            }

            const tdee = Math.round(bmr * activity);

            document.getElementById('calorie-value').innerText = tdee;
            document.getElementById('cut-cal').innerText = Math.round(tdee - 500);
            document.getElementById('maintain-cal').innerText = tdee;
            document.getElementById('bulk-cal').innerText = Math.round(tdee + 350);

            resultCard.classList.remove('hidden');
        });
    }

    // 3. Fitness Tips Carousel Slider
    if (tipsSlider && tipsDots.length > 0) {
        tipsDots.forEach(dot => {
            dot.addEventListener('click', () => {
                const idx = parseInt(dot.getAttribute('data-index'));
                
                tipsDots.forEach(d => d.classList.remove('active'));
                dot.classList.add('active');

                tipsSlider.style.transform = `translateX(-${idx * 100}%)`;
            });
        });
    }
}

/* --------------------------------------------------------------------------
   11. Interactive Progress Timeline
   -------------------------------------------------------------------------- */
function initTimeline() {
    const steps = document.querySelectorAll('.timeline-step');
    const progressBar = document.querySelector('.timeline-progress');

    steps.forEach((step, index) => {
        step.addEventListener('click', () => {
            // Update active state triggers
            steps.forEach((s, idx) => {
                if (idx <= index) {
                    s.classList.add('active');
                } else {
                    s.classList.remove('active');
                }
            });

            // Update percentage bar length
            const pct = (index / (steps.length - 1)) * 100;
            if (progressBar) {
                progressBar.style.width = `${pct}%`;
            }
        });
    });
}

/* --------------------------------------------------------------------------
   12. Daily Motivation Quote Generator
   -------------------------------------------------------------------------- */
function initQuoteGenerator() {
    const quotes = [
        { text: "Success isn't always about greatness. It's about consistency. Consistent hard work gains success.", author: "Dwayne Johnson" },
        { text: "The only place where success comes before work is in the dictionary.", author: "Vidal Sassoon" },
        { text: "Your body can stand almost anything. It's your mind that you have to convince.", author: "Unknown" },
        { text: "The clock is ticking. Are you becoming the person you want to be?", author: "Greg Plitt" },
        { text: "I've failed over and over and over again in my life. And that is why I succeed.", author: "Michael Jordan" },
        { text: "What hurts today makes you stronger tomorrow.", author: "Jay Cutler" },
        { text: "Action is the foundational key to all success.", author: "Pablo Picasso" }
    ];

    const quoteText = document.getElementById('motivation-quote');
    const quoteAuthor = document.getElementById('motivation-author');
    const newQuoteBtn = document.getElementById('new-quote-btn');

    if (!quoteText || !quoteAuthor || !newQuoteBtn) return;

    newQuoteBtn.addEventListener('click', () => {
        // Trigger small spin animation on button
        const icon = newQuoteBtn.querySelector('i');
        icon.style.transform = 'rotate(360deg)';
        setTimeout(() => icon.style.transform = 'rotate(0deg)', 500);

        const randomIdx = Math.floor(Math.random() * quotes.length);
        const selected = quotes[randomIdx];

        // Smooth text transition
        quoteText.style.opacity = 0;
        quoteAuthor.style.opacity = 0;

        setTimeout(() => {
            quoteText.innerText = `"${selected.text}"`;
            quoteAuthor.innerText = `- ${selected.author}`;
            quoteText.style.opacity = 1;
            quoteAuthor.style.opacity = 1;
        }, 300);
    });
}

/* --------------------------------------------------------------------------
   13. Modals & Popups Handler
   -------------------------------------------------------------------------- */
function initModals() {
    const trialOverlay = document.getElementById('trial-modal');
    const inquiryOverlay = document.getElementById('inquiry-modal');

    // Select triggers
    const trialTriggers = document.querySelectorAll('.btn-trial-trigger');
    const inquiryTriggers = document.querySelectorAll('.btn-inquiry-trigger');
    const consultationTriggers = document.querySelectorAll('.btn-consultation-trigger');
    const closeBtns = document.querySelectorAll('.modal-close');

    // Open Trial Modal
    trialTriggers.forEach(btn => {
        btn.addEventListener('click', () => {
            if (trialOverlay) trialOverlay.classList.add('open');
        });
    });

    // Open Inquiry Modal (With selected package text integration)
    inquiryTriggers.forEach(btn => {
        btn.addEventListener('click', () => {
            const plan = btn.getAttribute('data-plan') || 'Premium Studio Access';
            const planText = document.getElementById('selected-plan-text');
            const planInput = document.getElementById('selected-plan-input');

            if (planText) planText.innerText = plan;
            if (planInput) planInput.value = plan;

            if (inquiryOverlay) inquiryOverlay.classList.add('open');
        });
    });

    // Open Consultation Modal (Sets query details context details)
    consultationTriggers.forEach(btn => {
        btn.addEventListener('click', () => {
            const trainer = btn.getAttribute('data-trainer') || 'Raj Sen';
            const planText = document.getElementById('selected-plan-text');
            const planInput = document.getElementById('selected-plan-input');

            if (planText) planText.innerText = `Consultation with ${trainer}`;
            if (planInput) planInput.value = `Trainer Consultation: ${trainer}`;

            if (inquiryOverlay) inquiryOverlay.classList.add('open');
        });
    });

    // Close Modals
    closeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            if (trialOverlay) trialOverlay.classList.remove('open');
            if (inquiryOverlay) inquiryOverlay.classList.remove('open');
        });
    });

    // Close modal on click backdrop
    window.addEventListener('click', (e) => {
        if (e.target === trialOverlay) trialOverlay.classList.remove('open');
        if (e.target === inquiryOverlay) inquiryOverlay.classList.remove('open');
    });
}

/* --------------------------------------------------------------------------
   14. Dynamic AI Chat Assistant
   -------------------------------------------------------------------------- */
function initChatAssistant() {
    const trigger = document.getElementById('ai-chat-trigger');
    const windowEl = document.getElementById('ai-chat-window');
    const closeBtn = document.getElementById('chat-close-btn');
    const msgContainer = document.getElementById('chat-messages');
    const chatForm = document.getElementById('chat-input-form');
    const chatInput = document.getElementById('chat-user-input');
    const quickReplies = document.querySelectorAll('.quick-reply-btn');

    if (!trigger || !windowEl) return;

    // Toggle Chat visibility
    trigger.addEventListener('click', () => {
        windowEl.classList.toggle('hidden');
        setTimeout(() => windowEl.classList.toggle('open'), 50);
        
        // Remove pulse notification dot
        const pulse = trigger.querySelector('.chat-pulse');
        if (pulse) pulse.style.display = 'none';

        // Auto-scroll messages to bottom
        msgContainer.scrollTop = msgContainer.scrollHeight;
    });

    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            windowEl.classList.remove('open');
            setTimeout(() => windowEl.classList.add('hidden'), 300);
        });
    }

    // Bot Response Logic Dictionary
    const getBotResponse = (userInput) => {
        const text = userInput.toLowerCase();

        if (text.includes('price') || text.includes('fees') || text.includes('package') || text.includes('membership') || text.includes('charge')) {
            return "Our studio memberships start at ₹1,499 per month. We offer discounts on longer plans: Quarterly is ₹3,999, Half-Year is ₹6,999, and our Annual plan is ₹11,999. Would you like me to open the membership inquiry sheet for you?";
        }
        if (text.includes('time') || text.includes('timing') || text.includes('hours') || text.includes('open')) {
            return "We are open Monday to Saturday from 6:00 AM to 10:00 PM. Sundays we operate from 7:00 AM to 1:00 PM. Best hours for less crowd is between 12:00 PM and 4:00 PM.";
        }
        if (text.includes('location') || text.includes('where') || text.includes('address') || text.includes('enclave') || text.includes('kolkata')) {
            return "We are located at 1st Floor, Satyam Enclave, 174/33A, Netaji Subhash Chandra Bose Road, Netaji Nagar, Kolkata - 700040. Right above the main street side!";
        }
        if (text.includes('trial') || text.includes('free') || text.includes('book')) {
            return "You can book a 1-Day Free Trial instantly! Click on the 'Free Trial' button at the top header of the site or tell me here and I will guide you to our scheduling system.";
        }
        if (text.includes('trainer') || text.includes('coaching') || text.includes('personal training') || text.includes('pt') || text.includes('raj') || text.includes('priya')) {
            return "We have certified, elite coaches like Raj Sen (Strength Specialist) and Priya Das (Cardio & Functional Coach) on floor. We offer customized 1-on-1 personal training packages to reach targets safely.";
        }
        if (text.includes('diet') || text.includes('nutrition') || text.includes('plan') || text.includes('eat')) {
            return "Yes, customized nutrition charts are included in our Half-Year and Annual packages. Our trainers Priya and Raj evaluate body metrics to customize diet sheets.";
        }
        if (text.includes('hello') || text.includes('hi') || text.includes('hey')) {
            return "Hello! Hope your fitness energy is high today. How can I help you with memberships, timings, or coordinates for Transformation Fitness Studio?";
        }
        
        return "Thanks for connecting! For specific details on that, you can talk directly with our coordinator at +91 7003693573, or send an inquiry via our contact form below.";
    };

    // User Message Append & Bot response simulation
    const sendMessage = (text) => {
        // 1. User Message
        const userMsgHtml = `
            <div class="msg user-msg">
                <p>${text}</p>
                <span class="time">Just now</span>
            </div>
        `;
        msgContainer.insertAdjacentHTML('beforeend', userMsgHtml);
        msgContainer.scrollTop = msgContainer.scrollHeight;

        // 2. Simulated Bot Typing delay
        setTimeout(() => {
            const botResponse = getBotResponse(text);
            const botMsgHtml = `
                <div class="msg bot-msg">
                    <p>${botResponse}</p>
                    <span class="time">Just now</span>
                </div>
            `;
            msgContainer.insertAdjacentHTML('beforeend', botMsgHtml);
            msgContainer.scrollTop = msgContainer.scrollHeight;
        }, 750);
    };

    // Form submit listener
    if (chatForm) {
        chatForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const text = chatInput.value.trim();
            if (!text) return;
            sendMessage(text);
            chatInput.value = '';
        });
    }

    // Quick reply click listener
    quickReplies.forEach(btn => {
        btn.addEventListener('click', () => {
            const query = btn.getAttribute('data-query');
            sendMessage(query);
        });
    });
}

/* --------------------------------------------------------------------------
   15. Form Handling (Validations & Success alerts)
   -------------------------------------------------------------------------- */
function initFormHandlers() {
    const contactForm = document.getElementById('contact-form');
    const trialForm = document.getElementById('trial-form');
    const inquiryForm = document.getElementById('inquiry-form');

    // FAQ Accordion Collapsible Logic
    const accordionHeaders = document.querySelectorAll('.accordion-header');
    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const item = header.parentElement;
            
            // Check if already active
            const isActive = item.classList.contains('active');
            
            // Close all accordions
            document.querySelectorAll('.accordion-item').forEach(i => i.classList.remove('active'));
            
            // If it wasn't active, open it
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });

    // Helper Success Notification
    const showSuccessToast = (title, message) => {
        alert(`${title}\n\n${message}`);
    };

    // Form Validations & WhatsApp redirect submit
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('form-name').value;
            const phone = document.getElementById('form-phone').value;
            const email = document.getElementById('form-email').value;
            const membership = document.getElementById('form-membership').value;
            const message = document.getElementById('form-msg').value || 'No additional message.';

            // Format message for WhatsApp
            const waMessage = `Hello Transformation Fitness Studio,\n\nI would like to inquire about membership.\n\n*My Details:*\n• Name: ${name}\n• Phone: ${phone}\n• Email: ${email}\n• Preferred Membership: ${membership}\n• Message: ${message}`;
            
            // Encode the message
            const encodedText = encodeURIComponent(waMessage);
            const waNumber = '917003693573';
            
            // Build the WhatsApp API url
            const waUrl = `https://wa.me/${waNumber}?text=${encodedText}`;

            // Open in new tab
            window.open(waUrl, '_blank');

            showSuccessToast(
                "WhatsApp Message Redirected!",
                `Hi ${name}, opening WhatsApp to send your inquiry detail for "${membership}". Please complete sending it on your phone/browser.`
            );
            
            contactForm.reset();
        });
    }

    if (trialForm) {
        trialForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('trial-name').value;
            const date = document.getElementById('trial-date').value;
            const trialOverlay = document.getElementById('trial-modal');
            
            if (trialOverlay) trialOverlay.classList.remove('open');

            showSuccessToast(
                "Trial Booked Successfully!",
                `Congratulations ${name}! Your 1-Day Free pass is locked for ${date}. See you on the workout floor!`
            );
            trialForm.reset();
        });
    }

    if (inquiryForm) {
        inquiryForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('inq-name').value;
            const phone = document.getElementById('inq-phone').value;
            const plan = document.getElementById('selected-plan-input').value;
            const notes = document.getElementById('inq-notes').value || 'No special requests.';
            const inquiryOverlay = document.getElementById('inquiry-modal');

            // Format message for WhatsApp
            const waMessage = `Hello Transformation Fitness Studio,\n\nI would like to inquire about joining a membership plan.\n\n*Inquiry Details:*\n• Name: ${name}\n• Phone: ${phone}\n• Selected Plan: ${plan}\n• Notes/Questions: ${notes}`;
            
            // Encode the message
            const encodedText = encodeURIComponent(waMessage);
            const waNumber = '917003693573';
            
            // Build the WhatsApp API url
            const waUrl = `https://wa.me/${waNumber}?text=${encodedText}`;

            // Open in new tab
            window.open(waUrl, '_blank');

            if (inquiryOverlay) inquiryOverlay.classList.remove('open');

            showSuccessToast(
                "WhatsApp Message Redirected!",
                `Hi ${name}, opening WhatsApp to send your enrollment inquiry for "${plan}". Please complete sending it on your phone/browser.`
            );
            inquiryForm.reset();
        });
    }
}
