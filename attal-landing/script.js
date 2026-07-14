/* ============================================
   ATTAL Landing Page - JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

    // ---- Cursor Glow Effect ----
    const cursorGlow = document.getElementById('cursorGlow');
    if (window.matchMedia('(hover: hover)').matches && cursorGlow) {
        let mouseX = 0, mouseY = 0;
        let glowX = 0, glowY = 0;

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            cursorGlow.style.opacity = '1';
        });

        document.addEventListener('mouseleave', () => {
            cursorGlow.style.opacity = '0';
        });

        function animateGlow() {
            glowX += (mouseX - glowX) * 0.08;
            glowY += (mouseY - glowY) * 0.08;
            cursorGlow.style.left = glowX + 'px';
            cursorGlow.style.top = glowY + 'px';
            requestAnimationFrame(animateGlow);
        }
        animateGlow();
    }

    // ---- Hero Particles ----
    const particleContainer = document.getElementById('heroParticles');
    if (particleContainer) {
        for (let i = 0; i < 30; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.top = Math.random() * 100 + '%';
            particle.style.width = (Math.random() * 3 + 1) + 'px';
            particle.style.height = particle.style.width;
            particle.style.animationDuration = (Math.random() * 6 + 4) + 's';
            particle.style.animationDelay = (Math.random() * 4) + 's';
            particleContainer.appendChild(particle);
        }
    }

    // ---- Navbar Scroll Effect ----
    const navbar = document.getElementById('navbar');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        if (currentScroll > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        lastScroll = currentScroll;
    });

    // ---- Mobile Menu ----
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');

    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenuBtn.classList.toggle('active');
            mobileMenu.classList.toggle('active');
            document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
        });

        mobileMenu.querySelectorAll('.mobile-link').forEach(link => {
            link.addEventListener('click', () => {
                mobileMenuBtn.classList.remove('active');
                mobileMenu.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }

    // ---- Counter Animation ----
    const counters = document.querySelectorAll('.stat-number');
    let countersAnimated = false;

    function animateCounters() {
        if (countersAnimated) return;
        countersAnimated = true;

        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-count'));
            const duration = 2000;
            const startTime = Date.now();

            function updateCounter() {
                const elapsed = Date.now() - startTime;
                const progress = Math.min(elapsed / duration, 1);
                const easeOut = 1 - Math.pow(1 - progress, 3);
                const current = Math.round(target * easeOut);
                counter.textContent = current;

                if (progress < 1) {
                    requestAnimationFrame(updateCounter);
                }
            }
            updateCounter();
        });
    }

    // Observe hero stats for counter animation
    const statsSection = document.querySelector('.hero-stats');
    if (statsSection) {
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounters();
                    statsObserver.disconnect();
                }
            });
        }, { threshold: 0.5 });
        statsObserver.observe(statsSection);
    }

    // ---- Hero Image Rotation ----
    const heroImage = document.getElementById('heroImage');
    const heroImages = ['images/tshirt-black.jpg', 'images/tshirt-olive.jpg', 'images/tshirt-maroon.jpg'];
    let heroImgIndex = 0;

    if (heroImage) {
        setInterval(() => {
            heroImgIndex = (heroImgIndex + 1) % heroImages.length;
            heroImage.style.opacity = '0';
            heroImage.style.transform = 'scale(0.95)';
            setTimeout(() => {
                heroImage.src = heroImages[heroImgIndex];
                heroImage.style.opacity = '1';
                heroImage.style.transform = 'scale(1)';
            }, 400);
        }, 4000);

        heroImage.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
    }

    // ---- Product Showcase Carousel ----
    const showcaseTrack = document.getElementById('showcaseTrack');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const dots = document.querySelectorAll('#showcaseDots .dot');
    let currentSlide = 0;
    const totalSlides = 3;

    function getCardWidth() {
        const card = showcaseTrack?.querySelector('.showcase-card');
        if (!card) return 0;
        const style = getComputedStyle(showcaseTrack);
        const gap = parseInt(style.gap) || 32;
        return card.offsetWidth + gap;
    }

    function goToSlide(index) {
        if (!showcaseTrack) return;
        currentSlide = Math.max(0, Math.min(index, totalSlides - 1));
        const offset = currentSlide * getCardWidth();
        showcaseTrack.scrollTo({ left: offset, behavior: 'smooth' });

        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === currentSlide);
        });
    }

    if (prevBtn) prevBtn.addEventListener('click', () => goToSlide(currentSlide - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => goToSlide(currentSlide + 1));

    dots.forEach(dot => {
        dot.addEventListener('click', () => {
            goToSlide(parseInt(dot.dataset.index));
        });
    });

    // Auto-scroll carousel
    let carouselInterval = setInterval(() => {
        goToSlide((currentSlide + 1) % totalSlides);
    }, 5000);

    if (showcaseTrack) {
        showcaseTrack.addEventListener('mouseenter', () => clearInterval(carouselInterval));
        showcaseTrack.addEventListener('mouseleave', () => {
            carouselInterval = setInterval(() => {
                goToSlide((currentSlide + 1) % totalSlides);
            }, 5000);
        });
    }

    // ---- Order Form - Color Selection ----
    const colorSelector = document.getElementById('colorSelector');
    const orderPreviewImg = document.getElementById('orderPreviewImg');
    const orderPreviewColor = document.getElementById('orderPreviewColor');

    if (colorSelector) {
        colorSelector.querySelectorAll('.color-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                colorSelector.querySelectorAll('.color-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                if (orderPreviewImg) {
                    orderPreviewImg.style.opacity = '0.5';
                    orderPreviewImg.style.transform = 'scale(0.98)';
                    setTimeout(() => {
                        orderPreviewImg.src = btn.dataset.img;
                        orderPreviewImg.style.opacity = '1';
                        orderPreviewImg.style.transform = 'scale(1)';
                    }, 300);
                    orderPreviewImg.style.transition = 'all 0.3s ease';
                }

                if (orderPreviewColor) {
                    orderPreviewColor.textContent = btn.dataset.name;
                }
            });
        });
    }

    // ---- Order Form - Size Selection ----
    const sizeSelector = document.getElementById('sizeSelector');
    if (sizeSelector) {
        sizeSelector.querySelectorAll('.size-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                sizeSelector.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
            });
        });
    }

    // ---- Quantity Selector ----
    const qtyMinus = document.getElementById('qtyMinus');
    const qtyPlus = document.getElementById('qtyPlus');
    const qtyValue = document.getElementById('qtyValue');
    let quantity = 1;

    if (qtyMinus) {
        qtyMinus.addEventListener('click', () => {
            if (quantity > 1) {
                quantity--;
                qtyValue.textContent = quantity;
                animateElement(qtyValue);
            }
        });
    }

    if (qtyPlus) {
        qtyPlus.addEventListener('click', () => {
            if (quantity < 10) {
                quantity++;
                qtyValue.textContent = quantity;
                animateElement(qtyValue);
            }
        });
    }

    function animateElement(el) {
        el.style.transform = 'scale(1.3)';
        setTimeout(() => { el.style.transform = 'scale(1)'; }, 200);
        el.style.transition = 'transform 0.2s ease';
    }

    // ---- Payment Method Toggle ----
    const paymentDetails = document.getElementById('paymentDetails');
    const paymentRadios = document.querySelectorAll('input[name="payment"]');

    paymentRadios.forEach(radio => {
        radio.addEventListener('change', () => {
            if (radio.value === 'instapay' || radio.value === 'wallet') {
                paymentDetails.classList.add('visible');
            } else {
                paymentDetails.classList.remove('visible');
            }
        });
    });

    // ---- Copy Payment Number ----
    const copyBtn = document.getElementById('copyPaymentBtn');
    if (copyBtn) {
        copyBtn.addEventListener('click', () => {
            const number = document.getElementById('paymentNumber').textContent;
            navigator.clipboard.writeText(number).then(() => {
                copyBtn.classList.add('copied');
                copyBtn.querySelector('span').textContent = 'تم النسخ ✓';
                setTimeout(() => {
                    copyBtn.classList.remove('copied');
                    copyBtn.querySelector('span').textContent = 'نسخ';
                }, 2000);
            });
        });
    }

    // ---- Quick Order Buttons ----
    document.querySelectorAll('.quick-order-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const color = btn.dataset.color;
            const colorCode = btn.dataset.colorCode;

            // Scroll to order section
            document.getElementById('order').scrollIntoView({ behavior: 'smooth' });

            // Set the color
            setTimeout(() => {
                const targetBtn = colorSelector?.querySelector(`[data-color="${colorCode}"]`);
                if (targetBtn) targetBtn.click();
            }, 600);
        });
    });

    // ---- Order Form Submission ----
    const orderForm = document.getElementById('orderForm');
    const submitBtn = document.getElementById('submitOrderBtn');
    const successModal = document.getElementById('successModal');
    const closeModal = document.getElementById('closeModal');

    if (orderForm) {
        orderForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Validate size selection
            const selectedSize = sizeSelector?.querySelector('.size-btn.active');
            if (!selectedSize) {
                shakeElement(sizeSelector);
                alert('من فضلك اختار المقاس');
                return;
            }

            // Get form data
            const formData = {
                name: document.getElementById('customerName').value.trim(),
                phone: document.getElementById('customerPhone').value.trim(),
                city: document.getElementById('customerCity').value.trim(),
                area: document.getElementById('customerArea').value.trim(),
                address: document.getElementById('customerAddress').value.trim(),
                notes: document.getElementById('customerNotes').value.trim(),
                color: colorSelector?.querySelector('.color-btn.active')?.dataset.name || 'Shadow Black',
                size: selectedSize.dataset.size,
                quantity: quantity,
                payment: document.querySelector('input[name="payment"]:checked')?.value || 'cod'
            };

            // Validate required fields
            if (!formData.name || !formData.phone || !formData.city || !formData.address) {
                alert('من فضلك املأ كل البيانات المطلوبة');
                return;
            }

            // Loading state
            submitBtn.classList.add('loading');

            // Build WhatsApp message
            const paymentText = {
                'cod': 'الدفع عند الاستلام',
                'instapay': 'انستا باي',
                'wallet': 'محفظة إلكترونية'
            };

            const message = `🏋️ *طلب جديد من ATTAL*

━━━━━━━━━━━━━━
📦 *تفاصيل المنتج:*
• اللون: ${formData.color}
• المقاس: ${formData.size}
• الكمية: ${formData.quantity}

━━━━━━━━━━━━━━
👤 *بيانات العميل:*
• الاسم: ${formData.name}
• الموبايل: ${formData.phone}
• المحافظة: ${formData.city}
• المنطقة: ${formData.area}
• العنوان: ${formData.address}
${formData.notes ? `• ملاحظات: ${formData.notes}` : ''}

━━━━━━━━━━━━━━
💳 *طريقة الدفع:* ${paymentText[formData.payment]}`;

            const encodedMessage = encodeURIComponent(message);
            const whatsappUrl = `https://wa.me/201229976327?text=${encodedMessage}`;

            // Simulate loading then open WhatsApp
            setTimeout(() => {
                submitBtn.classList.remove('loading');

                // Show success modal
                successModal.classList.add('active');

                // Open WhatsApp
                window.open(whatsappUrl, '_blank');

                // Reset form
                orderForm.reset();
                sizeSelector?.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
                quantity = 1;
                if (qtyValue) qtyValue.textContent = '1';
            }, 1500);
        });
    }

    // Close modal
    if (closeModal) {
        closeModal.addEventListener('click', () => {
            successModal.classList.remove('active');
        });
    }

    if (successModal) {
        successModal.addEventListener('click', (e) => {
            if (e.target === successModal) {
                successModal.classList.remove('active');
            }
        });
    }

    function shakeElement(el) {
        if (!el) return;
        el.style.animation = 'none';
        el.offsetHeight; // reflow
        el.style.animation = 'shake 0.5s ease';
    }

    // ---- Scroll Reveal ----
    const revealElements = document.querySelectorAll(
        '.feature-card, .grid-card, .section-header, .order-product-panel, .order-form-panel'
    );

    revealElements.forEach(el => el.classList.add('reveal'));

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // ---- Smooth scroll for all anchor links ----
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offset = 80;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - offset;
                window.scrollTo({ top: targetPosition, behavior: 'smooth' });
            }
        });
    });

    // ---- Keyboard shake animation ----
    const style = document.createElement('style');
    style.textContent = `
        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            20% { transform: translateX(-8px); }
            40% { transform: translateX(8px); }
            60% { transform: translateX(-4px); }
            80% { transform: translateX(4px); }
        }
    `;
    document.head.appendChild(style);

});
