document.addEventListener('DOMContentLoaded', () => {

    /* 
    =====================================
        TERMINAL BOOT SEQUENCE
    =====================================
    */
    const terminalLoader = document.getElementById('terminal-loader');
    const bootTextContainer = document.getElementById('boot-text');

    // Force scroll to top on load
    if (history.scrollRestoration) {
        history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);

    const bootMessages = [
        { text: "INITIALIZING ROOT ACCESS...", class: "success" },
        { text: "LOADING SECURITY MODULES...", class: "success" },
        { text: "BYPASSING FIREWALLS...", class: "warning" },
        { text: "ESTABLISHING SECURE CONNECTION...", class: "success" },
        { text: "ACCESS GRANTED. WELCOME, USER.", class: "success" }
    ];

    let delay = 0;

    bootMessages.forEach((line, index) => {
        setTimeout(() => {
            const p = document.createElement('p');
            p.textContent = `> ${line.text}`;
            if (line.class) p.className = line.class;
            bootTextContainer.appendChild(p);

            // Auto scroll terminal to bottom
            bootTextContainer.scrollTop = bootTextContainer.scrollHeight;
        }, delay);
        delay += 800;
    });

    // Finish Boot Sequence & Reveal Site
    setTimeout(() => {
        terminalLoader.style.opacity = '0';
        terminalLoader.style.transition = 'opacity 1s ease';

        setTimeout(() => {
            terminalLoader.style.display = 'none';

            // Show Navbar
            const navbar = document.querySelector('.navbar');
            if (navbar) {
                navbar.classList.remove('hidden');
                navbar.classList.add('visible');
            }

            // Show Hero with Staggered Animation
            const hero = document.getElementById('home');
            if (hero) {
                hero.classList.remove('hidden');
                hero.classList.add('visible');

                // Add specific slide-up animation class to hero content
                const heroContent = document.querySelector('.hero-content');
                if (heroContent) {
                    heroContent.style.opacity = '0';
                    heroContent.style.transform = 'translateY(30px)';
                    heroContent.style.transition = 'opacity 1s ease, transform 1s ease';

                    setTimeout(() => {
                        heroContent.style.opacity = '1';
                        heroContent.style.transform = 'translateY(0)';
                        // Start typing effect only after hero is visible
                        startTyping();
                    }, 100);
                }
            }

            // Re-enable smooth scrolling after load
            document.documentElement.style.scrollBehavior = 'smooth';

        }, 1000);
    }, delay + 1000);

    /* 
    =====================================
        TYPING EFFECT
    =====================================
    */
    let typingStarted = false;
    function startTyping() {
        if (typingStarted) return;
        typingStarted = true;

        const typingElement = document.querySelector('.typing-text');
        const roles = [
            "Security-Focused Engineer",
            "Full Stack Developer",
            "Kali Linux User",
            "Network Enthusiast"
        ];
        let roleIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let typeSpeed = 100;

        function type() {
            const currentRole = roles[roleIndex];

            if (isDeleting) {
                typingElement.textContent = currentRole.substring(0, charIndex - 1);
                charIndex--;
                typeSpeed = 50;
            } else {
                typingElement.textContent = currentRole.substring(0, charIndex + 1);
                charIndex++;
                typeSpeed = 100;
            }

            if (!isDeleting && charIndex === currentRole.length) {
                isDeleting = true;
                typeSpeed = 2000; // Pause at end
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                roleIndex = (roleIndex + 1) % roles.length;
                typeSpeed = 500;
            }

            setTimeout(type, typeSpeed);
        }

        type();
    }

    /* 
    =====================================
        MATRIX BACKGROUND
    =====================================
    */
    const canvas = document.getElementById('matrix-bg');
    const ctx = canvas.getContext('2d');

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const katakana = 'アァカサタナハマヤャラワガザダバパイィキシチニヒミリヰギジヂビピウゥクスツヌフムユュルグズブヅプエェケセテネヘメレヱゲゼデベペオォコソトノホモヨョロヲゴゾドボポヴッン';
    const latin = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const nums = '0123456789';

    const alphabet = katakana + latin + nums;

    const fontSize = 16;
    const columns = canvas.width / fontSize;

    const rainDrops = [];

    for (let x = 0; x < columns; x++) {
        rainDrops[x] = 1;
    }

    function draw() {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.fillStyle = '#0F0'; // Neon Green
        ctx.font = fontSize + 'px monospace';

        for (let i = 0; i < rainDrops.length; i++) {
            const text = alphabet.charAt(Math.floor(Math.random() * alphabet.length));
            ctx.fillText(text, i * fontSize, rainDrops[i] * fontSize);

            if (rainDrops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                rainDrops[i] = 0;
            }
            rainDrops[i]++;
        }
    }

    setInterval(draw, 30);

    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });

    /* 
    =====================================
        INTERACTIONS
    =====================================
    */

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });

            // Close mobile menu if open
            const navLinks = document.querySelector('.nav-links');
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
            }
        });
    });

    // Mobile Menu Toggle
    const mobileMenu = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');

    if (mobileMenu) {
        mobileMenu.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // Contact Form Handling with EmailJS
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const btn = contactForm.querySelector('button');
            const originalText = btn.innerHTML;

            // Loading State
            btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Establishing Uplink...';
            btn.style.opacity = '0.7';

            // Replace these with your actual IDs from EmailJS Dashboard
            const serviceID = 'service_d0y5x18';
            const templateID = 'template_3owj4lk';

            emailjs.sendForm(serviceID, templateID, contactForm)
                .then(() => {
                    // Success State
                    btn.innerHTML = '<i class="fas fa-check"></i> Uplink Established (Sent)';
                    btn.style.borderColor = '#00ff9d';
                    btn.style.color = '#00ff9d';

                    // Reset Form
                    contactForm.reset();

                    setTimeout(() => {
                        btn.innerHTML = originalText;
                        btn.style.borderColor = '';
                        btn.style.color = '';
                        btn.style.opacity = '1';
                    }, 4000);
                }, (err) => {
                    // Error State
                    btn.innerHTML = '<i class="fas fa-exclamation-triangle"></i> Uplink Failed';
                    btn.style.borderColor = '#e74c3c';
                    btn.style.color = '#e74c3c';
                    console.error('EmailJS Error:', JSON.stringify(err));

                    // Show specific error to user for debugging
                    alert('Transmission Failed: ' + JSON.stringify(err));

                    setTimeout(() => {
                        btn.innerHTML = originalText;
                        btn.style.borderColor = '';
                        btn.style.color = '';
                        btn.style.opacity = '1';
                    }, 4000);
                });
        });
    }

    // Profile Reveal Handler
    const profileFrame = document.querySelector('.profile-frame');
    if (profileFrame) {
        profileFrame.addEventListener('click', () => {
            profileFrame.classList.toggle('revealed');

            // Optional: Play a sound effect or console log
            if (profileFrame.classList.contains('revealed')) {
                console.log('>> ACCESS GRANTED: IDENTITY REVEALED');
            } else {
                console.log('>> ACCESS DENIED: IDENTITY CONCEALED');
            }
        });
    }

    // Initialize Animate on Scroll
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Once visible, we can stop observing if we want it to stay visible
                // observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('section').forEach(section => {
        // Hero is handled manually by boot sequence
        if (section.id !== 'home') {
            observer.observe(section);
        }
    });

    // Back to Top Button
    const backToTopBtn = document.getElementById('back-to-top');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTopBtn.classList.add('active');
        } else {
            backToTopBtn.classList.remove('active');
        }
    });

});
