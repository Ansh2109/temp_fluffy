document.addEventListener('DOMContentLoaded', () => {
    /* ═══════════ LOADING SCREEN ═══════════ */
    const loadingScreen = document.getElementById('loading-screen');
    
    // Simulate loading time
    setTimeout(() => {
        loadingScreen.classList.add('hidden');
        // Trigger initial reveal animations after load
        setTimeout(revealOnScroll, 100);
    }, 2000);

    /* ═══════════ MOBILE NAVIGATION ═══════════ */
    const hamburger = document.getElementById('hamburger');
    const mobileNavOverlay = document.getElementById('mobile-nav-overlay');
    const mobileLinks = document.querySelectorAll('.mobile-nav-link');
    let isMenuOpen = false;

    function toggleMenu() {
        isMenuOpen = !isMenuOpen;
        hamburger.classList.toggle('active');
        hamburger.setAttribute('aria-expanded', isMenuOpen);
        mobileNavOverlay.classList.toggle('active');
        document.body.style.overflow = isMenuOpen ? 'hidden' : '';
    }

    hamburger.addEventListener('click', toggleMenu);

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            toggleMenu();
        });
    });

    /* ═══════════ STICKY HEADER & ACTIVE LINKS ═══════════ */
    const header = document.getElementById('main-header');
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        // Sticky Header
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Active Navigation Link
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });

    /* ═══════════ ANTI-GRAVITY 3D PARALLAX (MOUSE & TOUCH) ═══════════ */
    const initAntiGravity = (wrapperId, objId, shadowId) => {
        const wrapper = document.getElementById(wrapperId);
        const obj = document.getElementById(objId);
        const shadow = document.getElementById(shadowId);
        
        if (!wrapper || !obj || !shadow) return;

        // Mouse move (Desktop)
        wrapper.addEventListener('mousemove', (e) => {
            // Get mouse position relative to wrapper center
            const rect = wrapper.getBoundingClientRect();
            const x = e.clientX - rect.left; // x position within the element.
            const y = e.clientY - rect.top;  // y position within the element.
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            // Calculate rotation (max 15 deg)
            const rotateX = ((y - centerY) / centerY) * -15;
            const rotateY = ((x - centerX) / centerX) * 15;
            
            // Calculate translation (parallax offset)
            const translateX = ((x - centerX) / centerX) * 20;
            const translateY = ((y - centerY) / centerY) * 10;

            // Apply transform overriding the CSS animation temporarily
            obj.style.animation = 'none';
            obj.style.transform = `translate3d(${translateX}px, ${translateY}px, 0) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.1)`;
            
            // Adjust shadow
            shadow.style.transform = `translateX(calc(-50% + ${translateX * 0.5}px)) scale(${1 - Math.abs(translateY) * 0.01})`;
        });

        // Reset on mouse leave
        wrapper.addEventListener('mouseleave', () => {
            obj.style.transition = 'transform 0.5s ease';
            obj.style.transform = '';
            shadow.style.transform = '';
            
            // Restore animations after transition
            setTimeout(() => {
                obj.style.transition = '';
                obj.style.animation = ''; // restores original CSS animation
            }, 500);
        });

        // Click interaction (Bounce)
        wrapper.addEventListener('click', () => {
            obj.style.animation = 'none';
            obj.style.transform = 'scale(0.9) translateY(20px)';
            
            setTimeout(() => {
                obj.style.transform = 'scale(1.2) translateY(-40px)';
                
                setTimeout(() => {
                    obj.style.transform = '';
                    setTimeout(() => {
                        obj.style.animation = '';
                        
                        // Scroll to contact if it's the bunny
                        if(wrapperId === 'bunny-wrapper') {
                            document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
                        }
                    }, 300);
                }, 300);
            }, 150);
        });

        // Device Orientation (Mobile fallback)
        if (window.DeviceOrientationEvent) {
            window.addEventListener('deviceorientation', (e) => {
                // Limit values
                let gamma = e.gamma; // left-to-right tilt in degrees, where right is positive
                let beta = e.beta;   // front-to-back tilt in degrees, where front is positive

                if (gamma > 30) gamma = 30;
                if (gamma < -30) gamma = -30;
                if (beta > 30) beta = 30;
                if (beta < -30) beta = -30;

                const rotateY = gamma ? gamma * 0.5 : 0;
                const rotateX = beta ? (beta - 45) * -0.5 : 0; // Assume device is held at 45deg

                // Don't override if hover is active (desktop)
                if(!wrapper.matches(':hover')) {
                     // Add subtle device tilt to the base animation via CSS vars (would require refactoring CSS animation)
                     // For simplicity, we just let the CSS float animation run on mobile.
                }
            });
        }
    };

    initAntiGravity('bunny-wrapper', 'floating-bunny', 'bunny-shadow');
    initAntiGravity('heart-wrapper', 'floating-heart', 'heart-shadow');

    /* ═══════════ FLOATING PARTICLES (HERO) ═══════════ */
    const createParticles = () => {
        const container = document.getElementById('hero-particles');
        if(!container) return;
        
        const particleCount = 20;
        const colors = ['#D4A0A0', '#A8C5A0', '#E8D5A0', '#FFF'];

        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            
            // Random properties
            const size = Math.random() * 6 + 2;
            const left = Math.random() * 100;
            const top = Math.random() * 100;
            const duration = Math.random() * 10 + 10;
            const delay = Math.random() * 5;
            const color = colors[Math.floor(Math.random() * colors.length)];
            
            particle.style.position = 'absolute';
            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;
            particle.style.left = `${left}%`;
            particle.style.top = `${top}%`;
            particle.style.backgroundColor = color;
            particle.style.borderRadius = '50%';
            particle.style.opacity = Math.random() * 0.5 + 0.1;
            particle.style.pointerEvents = 'none';
            particle.style.filter = 'blur(1px)';
            
            // Animation
            particle.animate([
                { transform: 'translate(0, 0) rotate(0deg)' },
                { transform: `translate(${Math.random() * 100 - 50}px, ${-Math.random() * 100 - 50}px) rotate(180deg)` }
            ], {
                duration: duration * 1000,
                delay: delay * 1000,
                iterations: Infinity,
                direction: 'alternate',
                easing: 'ease-in-out'
            });

            container.appendChild(particle);
        }
    };
    createParticles();

    /* ═══════════ GALLERY FILTER & LIGHTBOX ═══════════ */
    const filterBtns = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    // Filtering
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add active class
            btn.classList.add('active');
            
            const filter = btn.getAttribute('data-filter');
            
            galleryItems.forEach(item => {
                if (filter === 'all' || item.getAttribute('data-category') === filter) {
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

    // Lightbox
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const closeBtn = document.getElementById('lightbox-close');
    const prevBtn = document.getElementById('lightbox-prev');
    const nextBtn = document.getElementById('lightbox-next');
    
    let currentImageIndex = 0;
    // Get array of visible image src strings
    const getVisibleImages = () => {
        return Array.from(galleryItems)
            .filter(item => item.style.display !== 'none')
            .map(item => item.querySelector('img').src);
    };

    galleryItems.forEach((item, index) => {
        item.addEventListener('click', () => {
            const images = getVisibleImages();
            const imgSrc = item.querySelector('img').src;
            currentImageIndex = images.indexOf(imgSrc);
            
            lightboxImg.src = imgSrc;
            lightbox.classList.add('active');
            document.body.style.overflow = 'hidden'; // Prevent scrolling
        });
    });

    const closeLightbox = () => {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    };

    closeBtn.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
    });

    const updateLightboxImage = (direction) => {
        const images = getVisibleImages();
        if (images.length === 0) return;
        
        currentImageIndex += direction;
        
        if (currentImageIndex >= images.length) currentImageIndex = 0;
        if (currentImageIndex < 0) currentImageIndex = images.length - 1;
        
        lightboxImg.src = images[currentImageIndex];
    };

    nextBtn.addEventListener('click', () => updateLightboxImage(1));
    prevBtn.addEventListener('click', () => updateLightboxImage(-1));

    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowRight') updateLightboxImage(1);
        if (e.key === 'ArrowLeft') updateLightboxImage(-1);
    });

    /* ═══════════ CONTACT FORM ═══════════ */
    const fileInput = document.getElementById('contact-file');
    const fileNamesDisplay = document.getElementById('file-names');
    const contactForm = document.getElementById('contact-form');
    const formSuccess = document.getElementById('form-success');

    // Display selected file names
    if(fileInput) {
        fileInput.addEventListener('change', (e) => {
            const files = e.target.files;
            if (files.length > 0) {
                const names = Array.from(files).map(f => f.name).join(', ');
                fileNamesDisplay.textContent = `Attached: ${names}`;
            } else {
                fileNamesDisplay.textContent = '';
            }
        });
    }

    // Handle submission
    if(contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Basic validation check (browser does most of it due to 'required' attributes)
            if(contactForm.checkValidity()) {
                const btn = document.getElementById('btn-submit');
                const originalText = btn.innerHTML;
                btn.innerHTML = '<span>Sending... 🌸</span>';
                
                const formData = new FormData(contactForm);
                const email = formData.get('email');

                // Strict validation: Only allow trusted email providers
                const allowedDomains = [
                    'gmail.com', 'yahoo.com', 'hotmail.com', 'outlook.com', 
                    'icloud.com', 'aol.com', 'mail.com', 'protonmail.com', 
                    'ymail.com', 'live.com'
                ];
                
                const emailDomain = email.split('@')[1]?.toLowerCase();

                if (!allowedDomains.includes(emailDomain)) {
                    alert("To prevent spam, we only accept standard email addresses (like Gmail, Yahoo, Outlook, etc.). Please use a valid personal email so we can reply to you.");
                    btn.innerHTML = originalText;
                    return; // Stop form submission
                }
                
                // If it is a trusted domain, submit to Web3Forms
                fetch('https://api.web3forms.com/submit', {
                    method: 'POST',
                    body: formData
                })
                .then(response => response.json())
                .then(data => {
                    contactForm.reset();
                    if(fileNamesDisplay) fileNamesDisplay.textContent = '';
                    btn.innerHTML = originalText;
                    
                    if (data.success) {
                        formSuccess.classList.add('active');
                        setTimeout(() => {
                            formSuccess.classList.remove('active');
                        }, 5000);
                    } else {
                        alert('Something went wrong! Please try again.');
                    }
                })
                .catch(error => {
                    console.error('Error:', error);
                    btn.innerHTML = originalText;
                    alert('An error occurred while sending the message.');
                });
            }
        });
    }

    /* ═══════════ SCROLL REVEAL ANIMATIONS ═══════════ */
    const revealElements = document.querySelectorAll('.reveal-up');

    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const revealPoint = 100; // Trigger point offset

        revealElements.forEach(el => {
            const revealTop = el.getBoundingClientRect().top;
            if (revealTop < windowHeight - revealPoint) {
                el.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', revealOnScroll);

    /* ═══════════ BACK TO TOP BUTTON ═══════════ */
    const backToTopBtn = document.getElementById('back-to-top');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
});
