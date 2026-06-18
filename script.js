document.addEventListener('DOMContentLoaded', () => {
    // ----------------------------------------------------
    // 1. Mobile Menu Toggle
    // ----------------------------------------------------
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            navLinks.classList.toggle('active');
        });

        // Close menu when link is clicked
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('active');
                navLinks.classList.remove('active');
            });
        });
    }

    // Header scroll background change
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // ----------------------------------------------------
    // 2. Scroll Reveal Animation
    // ----------------------------------------------------
    const revealElements = document.querySelectorAll('.reveal');
    const revealOnScroll = () => {
        const triggerBottom = window.innerHeight * 0.85;
        revealElements.forEach(el => {
            const elTop = el.getBoundingClientRect().top;
            if (elTop < triggerBottom) {
                el.classList.add('active');
            }
        });
    };
    
    // Initial run in case elements are already visible
    revealOnScroll();
    window.addEventListener('scroll', revealOnScroll);

    // ----------------------------------------------------
    // 3. Stats Counter Animation
    // ----------------------------------------------------
    const stats = document.querySelectorAll('.stat-num');
    const startCounters = () => {
        stats.forEach(stat => {
            const target = +stat.getAttribute('data-target');
            let count = 0;
            const speed = target / 100; // adjust speed
            
            const updateCount = () => {
                count += speed;
                if (count < target) {
                    stat.innerText = Math.floor(count);
                    setTimeout(updateCount, 15);
                } else {
                    stat.innerText = target;
                }
            };
            updateCount();
        });
    };

    // Trigger counters when scrolled into view
    const statsSection = document.querySelector('.stats');
    if (statsSection) {
        let countersStarted = false;
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !countersStarted) {
                    startCounters();
                    countersStarted = true;
                }
            });
        }, { threshold: 0.5 });
        observer.observe(statsSection);
    }

    // ----------------------------------------------------
    // 4. Success Stories Carousel
    // ----------------------------------------------------
    const track = document.querySelector('.carousel-track');
    const slides = Array.from(document.querySelectorAll('.story-slide'));
    const nextBtn = document.querySelector('.carousel-btn.next');
    const prevBtn = document.querySelector('.carousel-btn.prev');
    const dotsContainer = document.querySelector('.carousel-dots');

    if (track && slides.length > 0) {
        let currentIndex = 0;

        // Create indicator dots dynamically
        slides.forEach((_, index) => {
            const dot = document.createElement('div');
            dot.classList.add('dot');
            if (index === 0) dot.classList.add('active');
            dot.addEventListener('click', () => moveToSlide(index));
            dotsContainer.appendChild(dot);
        });

        const dots = Array.from(dotsContainer.querySelectorAll('.dot'));

        const updateDots = (index) => {
            dots.forEach(dot => dot.classList.remove('active'));
            dots[index].classList.add('active');
        };

        const moveToSlide = (index) => {
            if (index < 0) index = slides.length - 1;
            if (index >= slides.length) index = 0;
            currentIndex = index;
            track.style.transform = `translateX(-${currentIndex * 100}%)`;
            updateDots(currentIndex);
        };

        if (nextBtn) {
            nextBtn.addEventListener('click', () => moveToSlide(currentIndex + 1));
        }
        if (prevBtn) {
            prevBtn.addEventListener('click', () => moveToSlide(currentIndex - 1));
        }

        // Auto slide
        setInterval(() => {
            moveToSlide(currentIndex + 1);
        }, 5000);
    }

    // ----------------------------------------------------
    // 5. Program Filtering (programs.html)
    // ----------------------------------------------------
    const filterBtns = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    if (filterBtns.length > 0 && galleryItems.length > 0) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Set active class
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                const filterValue = btn.getAttribute('data-filter');

                galleryItems.forEach(item => {
                    if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                        item.style.display = 'block';
                        setTimeout(() => {
                            item.style.opacity = '1';
                            item.style.transform = 'scale(1)';
                        }, 50);
                    } else {
                        item.style.opacity = '0';
                        item.style.transform = 'scale(0.8)';
                        setTimeout(() => {
                            item.style.display = 'none';
                        }, 300);
                    }
                });
            });
        });
    }

    // ----------------------------------------------------
    // 6. Donation Calculator (donate.html)
    // ----------------------------------------------------
    const presetBtns = document.querySelectorAll('.preset-btn');
    const customInput = document.getElementById('customAmount');
    const rangeSlider = document.getElementById('amountSlider');
    const impactIcon = document.getElementById('impactIcon');
    const impactTitle = document.getElementById('impactTitle');
    const impactDesc = document.getElementById('impactDesc');
    const selectedAmountField = document.getElementById('selectedAmountField');

    if (customInput && rangeSlider) {
        const impacts = [
            { limit: 500, icon: '🎒', title: 'School Kit Support', desc: 'Provides school bags, notebooks, and writing materials for 1 child for an entire semester.' },
            { limit: 1500, icon: '📚', title: 'Primary Education', desc: 'Covers supplementary tutoring class fees and digital learning access for 2 students for 3 months.' },
            { limit: 3000, icon: '👩‍💻', title: 'Skill Development', desc: 'Funds vocational training (tailoring or basic IT skills) for a woman to start her self-reliance journey.' },
            { limit: 1000000, icon: '🌟', title: 'Community Transformation', desc: 'Contributes to setting up a new smart classroom center in underprivileged clusters affecting 50+ children.' }
        ];

        const updateImpact = (amount) => {
            let selectedImpact = impacts[impacts.length - 1];
            for (let i = 0; i < impacts.length; i++) {
                if (amount <= impacts[i].limit) {
                    selectedImpact = impacts[i];
                    break;
                }
            }

            if (impactIcon) impactIcon.innerText = selectedImpact.icon;
            if (impactTitle) impactTitle.innerText = selectedImpact.title;
            if (impactDesc) impactDesc.innerText = selectedImpact.desc;
            if (selectedAmountField) selectedAmountField.value = amount;
        };

        const setActivePreset = (amount) => {
            presetBtns.forEach(btn => {
                if (+btn.getAttribute('data-amount') === amount) {
                    btn.classList.add('active');
                } else {
                    btn.classList.remove('active');
                }
            });
        };

        presetBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const amount = +btn.getAttribute('data-amount');
                customInput.value = amount;
                rangeSlider.value = amount;
                setActivePreset(amount);
                updateImpact(amount);
            });
        });

        customInput.addEventListener('input', (e) => {
            const amount = +e.target.value || 0;
            rangeSlider.value = amount;
            setActivePreset(amount);
            updateImpact(amount);
        });

        rangeSlider.addEventListener('input', (e) => {
            const amount = +e.target.value;
            customInput.value = amount;
            setActivePreset(amount);
            updateImpact(amount);
        });

        // Initial update
        updateImpact(1500);
    }

    // ----------------------------------------------------
    // 7. Interactive Form Submissions
    // ----------------------------------------------------
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerText;
            submitBtn.innerText = 'Sending...';
            submitBtn.disabled = true;

            setTimeout(() => {
                alert('Thank you for contacting NayePankh Foundation! We will get back to you shortly.');
                contactForm.reset();
                submitBtn.innerText = originalText;
                submitBtn.disabled = false;
            }, 1200);
        });
    }

    const donationForm = document.getElementById('donationForm');
    if (donationForm) {
        donationForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const amount = selectedAmountField ? selectedAmountField.value : '0';
            alert(`Redirecting to secure gateway to process your contribution of ₹${amount}. Thank you for your support!`);
            donationForm.reset();
        });
    }

    const volunteerForm = document.getElementById('volunteerForm');
    if (volunteerForm) {
        volunteerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Application submitted successfully! Our volunteer coordinator will reach out to schedule an orientation.');
            volunteerForm.reset();
        });
    }

    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Thank you for subscribing to our newsletter updates!');
            newsletterForm.reset();
        });
    }

    // ----------------------------------------------------
    // 8. FAQ Accordion (contact.html)
    // ----------------------------------------------------
    const accordionHeaders = document.querySelectorAll('.accordion-header');
    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const item = header.parentElement;
            const content = item.querySelector('.accordion-content');

            if (item.classList.contains('active')) {
                item.classList.remove('active');
                content.style.maxHeight = '0';
            } else {
                // Close other accordion items
                document.querySelectorAll('.accordion-item').forEach(otherItem => {
                    otherItem.classList.remove('active');
                    otherItem.querySelector('.accordion-content').style.maxHeight = '0';
                });

                item.classList.add('active');
                content.style.maxHeight = content.scrollHeight + 'px';
            }
        });
    });
});
