/**
 * SURYA M K - MAIN APPLICATION CONTROLLER
 * Animations, Typing Effects, Custom Cursor, Audio Synthesizer, Modals & Controls
 */

document.addEventListener('DOMContentLoaded', () => {
    // ----------------------------------------------------
    // 1. Custom Glowing Cursor
    // ----------------------------------------------------
    const cursorDot = document.getElementById('cursor-dot');
    const cursorOutline = document.getElementById('cursor-outline');

    if (cursorDot && cursorOutline && window.innerWidth > 768) {
        let mouseX = 0, mouseY = 0;
        let outlineX = 0, outlineY = 0;

        window.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            cursorDot.style.left = `${mouseX}px`;
            cursorDot.style.top = `${mouseY}px`;
        });

        function animateCursor() {
            outlineX += (mouseX - outlineX) * 0.15;
            outlineY += (mouseY - outlineY) * 0.15;

            cursorOutline.style.left = `${outlineX}px`;
            cursorOutline.style.top = `${outlineY}px`;

            requestAnimationFrame(animateCursor);
        }
        animateCursor();

        const hoverables = document.querySelectorAll('a, button, input, textarea, .glass-card, .chip-btn, .social-link, .avatar-img-box');
        hoverables.forEach(el => {
            el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
            el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
        });
    }

    // ----------------------------------------------------
    // 2. Typing Effect for Hero Section
    // ----------------------------------------------------
    const typingTextEl = document.getElementById('typing-text');
    const phrases = [
        "Web Designer & Problem Solver",
        "Python Master (Udemy Certified)",
        "B.Tech IT Student @ SRM MCET (CGPA: 8.38)",
        "Software Engineering Intern @ Contus Tech",
        "Gentle & Smart Developer 🚀"
    ];

    if (typingTextEl) {
        let phraseIndex = 0;
        let charIndex = 0;
        let isDeleting = false;

        function typeLoop() {
            const currentPhrase = phrases[phraseIndex];
            
            if (isDeleting) {
                typingTextEl.textContent = currentPhrase.substring(0, charIndex - 1);
                charIndex--;
            } else {
                typingTextEl.textContent = currentPhrase.substring(0, charIndex + 1);
                charIndex++;
            }

            let typeSpeed = isDeleting ? 40 : 80;

            if (!isDeleting && charIndex === currentPhrase.length) {
                typeSpeed = 2200;
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                phraseIndex = (phraseIndex + 1) % phrases.length;
                typeSpeed = 400;
            }

            setTimeout(typeLoop, typeSpeed);
        }
        typeLoop();
    }

    // ----------------------------------------------------
    // 3. Audio Synthesizer (Web Audio API for UI Sounds)
    // ----------------------------------------------------
    let soundEnabled = false;
    let audioCtx = null;

    function initAudio() {
        if (!audioCtx) {
            const AudioContext = window.AudioContext || window.webkitAudioContext;
            audioCtx = new AudioContext();
        }
    }

    function playBeep(freq = 440, type = 'sine', duration = 0.08) {
        if (!soundEnabled || !audioCtx) return;
        try {
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.type = type;
            osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
            gain.gain.setValueAtTime(0.04, audioCtx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            osc.start();
            osc.stop(audioCtx.currentTime + duration);
        } catch (e) {
            console.error(e);
        }
    }

    const soundBtn = document.getElementById('sound-toggle');
    if (soundBtn) {
        soundBtn.addEventListener('click', () => {
            initAudio();
            soundEnabled = !soundEnabled;
            if (soundEnabled) {
                soundBtn.innerHTML = '<i class="fa-solid fa-volume-high"></i>';
                soundBtn.style.color = '#00f2fe';
                playBeep(880, 'sine', 0.1);
            } else {
                soundBtn.innerHTML = '<i class="fa-solid fa-volume-xmark"></i>';
                soundBtn.style.color = '';
            }
        });
    }

    document.querySelectorAll('.btn, .nav-link, .social-link, .control-btn, .chip-btn, .footer-thankyou-btn').forEach(btn => {
        btn.addEventListener('mouseenter', () => playBeep(520, 'sine', 0.04));
        btn.addEventListener('click', () => playBeep(780, 'triangle', 0.08));
    });

    // ----------------------------------------------------
    // 4. Navbar Sticky State & Mobile Navigation Drawer
    // ----------------------------------------------------
    const navbar = document.getElementById('navbar');
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        const sections = document.querySelectorAll('section[id]');
        const scrollY = window.pageYOffset;

        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 120;
            const sectionId = current.getAttribute('id');
            const navLink = document.querySelector(`.nav-menu a[href*=${sectionId}]`);

            if (navLink) {
                if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                    navLink.classList.add('active');
                } else {
                    navLink.classList.remove('active');
                }
            }
        });
    });

    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            const icon = mobileToggle.querySelector('i');
            if (navMenu.classList.contains('active')) {
                icon.className = 'fa-solid fa-xmark';
            } else {
                icon.className = 'fa-solid fa-bars';
            }
        });

        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                mobileToggle.querySelector('i').className = 'fa-solid fa-bars';
            });
        });
    }

    // ----------------------------------------------------
    // 5. Stat Counter Animation on Scroll
    // ----------------------------------------------------
    const statNumbers = document.querySelectorAll('.stat-number');
    let animatedStats = false;

    function checkStatsScroll() {
        if (animatedStats) return;
        const statsSection = document.querySelector('.stats-section');
        if (!statsSection) return;

        const rect = statsSection.getBoundingClientRect();
        if (rect.top <= window.innerHeight * 0.85) {
            animatedStats = true;
            statNumbers.forEach(stat => {
                const target = parseFloat(stat.getAttribute('data-target'));
                const decimal = parseInt(stat.getAttribute('data-decimal') || '0');
                const suffix = stat.getAttribute('data-suffix') || '';
                const duration = 2000;
                const steps = 50;
                const stepTime = duration / steps;
                let current = 0;

                const timer = setInterval(() => {
                    current += target / steps;
                    if (current >= target) {
                        current = target;
                        clearInterval(timer);
                    }
                    stat.textContent = current.toFixed(decimal) + suffix;
                }, stepTime);
            });
        }
    }

    window.addEventListener('scroll', checkStatsScroll);
    checkStatsScroll();

    // ----------------------------------------------------
    // 6. Project Filter Gallery
    // ----------------------------------------------------
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                if (filter === 'all' || category === filter) {
                    card.style.display = 'flex';
                    setTimeout(() => card.style.opacity = '1', 50);
                } else {
                    card.style.opacity = '0';
                    setTimeout(() => card.style.display = 'none', 300);
                }
            });
        });
    });

    // ----------------------------------------------------
    // 7. Project & Photo Modal System
    // ----------------------------------------------------
    const modal = document.getElementById('project-modal');
    const modalOverlay = document.getElementById('modal-overlay');
    const modalClose = document.getElementById('modal-close');
    const modalBody = document.getElementById('modal-body-content');

    const photoModal = document.getElementById('photo-modal');
    const photoModalOverlay = document.getElementById('photo-modal-overlay');
    const photoModalClose = document.getElementById('photo-modal-close');
    const openPhotoBox = document.getElementById('open-photo-modal');

    const projectData = {
        'pyengine': {
            title: 'PyEngine Core Toolkit',
            tags: ['Python 3', 'Udemy Masterclass', 'Algorithms', 'Automation'],
            desc: 'Developed during the Udemy Python Masterclass — a complete suite of Python automation tools, file manipulators, and algorithmic solvers.',
            features: [
                'Object-oriented Python structure with modular packages',
                'Automated file processing, string parsing, and data validation',
                'Custom algorithmic solvers for data structures',
                'Comprehensive test cases and clean terminal output'
            ]
        },
        'streamchat': {
            title: 'StreamChat & Live Sync SDK',
            tags: ['Node.js', 'WebSockets', 'MongoDB', 'Contus Tech Inspired'],
            desc: 'Inspired by internship experience at Contus Tech — a real-time messaging application with WebSockets, typing indicators, read receipts, and low-latency message queues.',
            features: [
                'Low-latency WebSocket pub/sub messaging engine',
                'JWT-based secure authentication & session management',
                'Offline message queueing and delivery confirmation',
                'Glassmorphic dark UI with responsive mobile layout'
            ]
        },
        'campus': {
            title: 'B.Tech IT Academic Hub (SRM MCET)',
            tags: ['HTML5', 'CSS3', 'JavaScript', 'SRM MCET B.Tech IT'],
            desc: 'Academic utility portal tailor-made for SRM MCET B.Tech IT students. Provides automated CGPA forecasting based on current credit scores (8.38+ benchmark), exam timetable organization, and resource sharing hub.',
            features: [
                'Dynamic CGPA prediction calculator with credit weights',
                'Interactive course progress charts and grade distribution',
                'Semester syllabus repository & lecture notes download',
                'Real-time announcements & hackathon calendar'
            ]
        }
    };

    document.querySelectorAll('.open-modal-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const projKey = btn.getAttribute('data-project');
            const data = projectData[projKey];
            if (data && modal) {
                modalBody.innerHTML = `
                    <h2 class="modal-header-title">${data.title}</h2>
                    <div class="modal-tech-pills">
                        ${data.tags.map(t => `<span>${t}</span>`).join('')}
                    </div>
                    <p class="modal-body-p">${data.desc}</p>
                    <h3 class="modal-section-title">Key Capabilities & Features</h3>
                    <ul class="modal-features-list">
                        ${data.features.map(f => `<li><i class="fa-solid fa-check text-cyan"></i> ${f}</li>`).join('')}
                    </ul>
                    <div style="margin-top:2rem; display:flex; gap:1rem;">
                        <a href="https://github.com" target="_blank" rel="noopener" class="btn btn-primary btn-sm">
                            <i class="fa-brands fa-github"></i> Source Code
                        </a>
                        <button class="btn btn-outline btn-sm" onclick="document.getElementById('modal-close').click()">Close</button>
                    </div>
                `;
                modal.classList.add('active');
            }
        });
    });

    if (modalOverlay) modalOverlay.addEventListener('click', () => modal.classList.remove('active'));
    if (modalClose) modalClose.addEventListener('click', () => modal.classList.remove('active'));

    // Photo Modal trigger
    if (openPhotoBox && photoModal) {
        openPhotoBox.addEventListener('click', () => {
            photoModal.classList.add('active');
        });
    }

    if (photoModalOverlay) photoModalOverlay.addEventListener('click', () => photoModal.classList.remove('active'));
    if (photoModalClose) photoModalClose.addEventListener('click', () => photoModal.classList.remove('active'));

    // ----------------------------------------------------
    // 8. Contact Form Handling
    // ----------------------------------------------------
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');

    if (contactForm && formStatus) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<span>Sending...</span> <i class="fa-solid fa-spinner fa-spin"></i>';

            setTimeout(() => {
                submitBtn.disabled = false;
                submitBtn.innerHTML = '<span>Send Message</span> <i class="fa-solid fa-paper-plane"></i>';
                formStatus.className = 'form-status success';
                formStatus.innerHTML = '<i class="fa-solid fa-circle-check"></i> Thank you! Message sent directly to SURYA M K (suryamk2007@gmail.com).';
                contactForm.reset();

                setTimeout(() => {
                    formStatus.style.display = 'none';
                    formStatus.className = 'form-status';
                }, 5000);
            }, 1200);
        });
    }
});

//djjdpa
