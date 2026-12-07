/*
    Sizzle Drop — Interactive JavaScript
    Handles:
    1. Mobile navigation menu toggle
    2. Entry-page hero video & photo switcher
    3. Smooth scroll reveal animation for page sections
    4. Homemade snacks menu category filter
    5. Gallery page photo slider
    6. Contact & catering booking form check + WhatsApp message link
*/

document.addEventListener("DOMContentLoaded", function () {
    /* --------------------------------------------------------
       1. Mobile Navigation Menu Toggle
       -------------------------------------------------------- */
    const menuToggle = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", function () {
            navLinks.classList.toggle("open");
            const isOpen = navLinks.classList.contains("open");
            menuToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
            menuToggle.textContent = isOpen ? "Close" : "Menu";
        });
    }

    /* --------------------------------------------------------
       2. Hero Video & Photo Switcher (index.html)
       -------------------------------------------------------- */
    const heroVideo = document.getElementById("hero-video");
    const heroImage = document.getElementById("hero-photo");
    const heroCaption = document.getElementById("hero-caption");
    const heroDots = document.querySelectorAll(".hero-dot");

    if (heroVideo && heroImage && heroCaption && heroDots.length > 0) {
        const heroMediaItems = [
            {
                type: "video",
                src: "assets/aistudio/WhatsApp_Video_2026-12-03_at_8.57.45_PM_0d5bedae.mp4",
                caption: "Biryani, Pulao & Curries Spread"
            },
            {
                type: "video",
                src: "assets/aistudio/WhatsApp_Video_2026-12-04_at_3.59.55_PM_b0c26508.mp4",
                caption: "Full Catering Order Ready to Serve"
            },
            {
                type: "image",
                src: "assets/aistudio/WhatsApp_Image_2026-12-04_at_4.17.54_PM__2__bf17fd89.jpeg",
                alt: "Steaming vegetable pulao prepared fresh for catering",
                caption: "Vegetable Pulao cooked fresh in small batches"
            },
            {
                type: "image",
                src: "assets/aistudio/WhatsApp_Image_2026-12-04_at_4.17.53_PM_ec2506aa.jpeg",
                alt: "Crispy masala vada packed for event catering",
                caption: "Crispy Masala Vada fried fresh to order"
            },
            {
                type: "image",
                src: "assets/aistudio/WhatsApp_Image_2026-12-04_at_4.17.54_PM_09b955fb.jpeg",
                alt: "Golden homemade bonda in stainless vessel",
                caption: "Golden Bonda served hot for guests"
            }
        ];

        function showHeroMedia(index) {
            const item = heroMediaItems[index];

            if (item.type === "video") {
                heroImage.classList.add("hero-media-hidden");
                heroVideo.classList.remove("hero-media-hidden");
                heroVideo.setAttribute("src", item.src);
                heroVideo.load();
                heroVideo.play().catch(function () {});
            } else {
                heroVideo.pause();
                heroVideo.classList.add("hero-media-hidden");
                heroImage.classList.remove("hero-media-hidden");
                heroImage.setAttribute("src", item.src);
                heroImage.setAttribute("alt", item.alt);
            }

            heroCaption.textContent = item.caption;

            for (let i = 0; i < heroDots.length; i++) {
                if (i === index) {
                    heroDots[i].classList.add("active");
                } else {
                    heroDots[i].classList.remove("active");
                }
            }
        }

        for (let d = 0; d < heroDots.length; d++) {
            heroDots[d].addEventListener("click", function (e) {
                const targetIndex = parseInt(e.currentTarget.getAttribute("data-slide"), 10);
                showHeroMedia(targetIndex);
            });
        }
    }

    /* --------------------------------------------------------
       3. Scroll Reveal Animation
       -------------------------------------------------------- */
    const revealItems = document.querySelectorAll(".reveal");

    if (revealItems.length > 0) {
        if ("IntersectionObserver" in window) {
            const observer = new IntersectionObserver(function (entries) {
                for (let i = 0; i < entries.length; i++) {
                    if (entries[i].isIntersecting) {
                        entries[i].target.classList.add("is-visible");
                    }
                }
            }, { threshold: 0.12 });

            for (let r = 0; r < revealItems.length; r++) {
                observer.observe(revealItems[r]);
            }
        } else {
            for (let r = 0; r < revealItems.length; r++) {
                revealItems[r].classList.add("is-visible");
            }
        }
    }

    /* --------------------------------------------------------
       4. Homemade Snacks Category Filter (menu.html)
       -------------------------------------------------------- */
    const filterButtons = document.querySelectorAll(".filter-btn");
    const menuSections = document.querySelectorAll(".menu-category-card");

    if (filterButtons.length > 0 && menuSections.length > 0) {
        for (let i = 0; i < filterButtons.length; i++) {
            filterButtons[i].addEventListener("click", function (e) {
                const selectedCategory = e.currentTarget.getAttribute("data-category");

                for (let j = 0; j < filterButtons.length; j++) {
                    filterButtons[j].classList.remove("active");
                }
                e.currentTarget.classList.add("active");

                for (let k = 0; k < menuSections.length; k++) {
                    const sectionCategory = menuSections[k].getAttribute("data-category");
                    if (selectedCategory === "all" || sectionCategory === selectedCategory) {
                        menuSections[k].classList.remove("is-hidden");
                    } else {
                        menuSections[k].classList.add("is-hidden");
                    }
                }
            });
        }
    }

    /* --------------------------------------------------------
       5. Gallery Photo Slider (gallery.html)
       -------------------------------------------------------- */
    const slideImage = document.getElementById("slide-image");
    const slideCaption = document.getElementById("slide-caption");
    const slideCounter = document.getElementById("slide-counter");
    const prevSlideBtn = document.getElementById("prev-slide");
    const nextSlideBtn = document.getElementById("next-slide");

    if (slideImage && slideCaption && prevSlideBtn && nextSlideBtn) {
        const gallerySlides = [
            {
                src: "assets/aistudio/WhatsApp_Image_2026-12-04_at_4.17.54_PM__1__30598cfb.jpeg",
                alt: "Dondakaya fry, spinach dal, curries, chutney, and fresh salad prepared for catering",
                caption: "Fresh curries, dondakaya fry, dal, pachadi, and salad packed for an order"
            },
            {
                src: "assets/aistudio/WhatsApp_Image_2026-12-04_at_4.17.54_PM__2__bf17fd89.jpeg",
                alt: "Steaming vegetable pulao prepared in a large catering pot",
                caption: "Hot vegetable pulao cooked fresh for event catering"
            },
            {
                src: "assets/aistudio/WhatsApp_Image_2026-12-04_at_4.17.53_PM_ec2506aa.jpeg",
                alt: "Crispy homemade masala vada packed in steel vessel",
                caption: "Freshly fried crispy masala vada"
            },
            {
                src: "assets/aistudio/WhatsApp_Image_2026-12-04_at_4.17.54_PM_09b955fb.jpeg",
                alt: "Golden punugulu and bonda prepared for catering order",
                caption: "Golden homemade bonda ready to serve"
            }
        ];

        let currentSlide = 0;

        function updateSlider() {
            const slide = gallerySlides[currentSlide];
            slideImage.setAttribute("src", slide.src);
            slideImage.setAttribute("alt", slide.alt);
            slideCaption.textContent = slide.caption;
            if (slideCounter) {
                slideCounter.textContent = (currentSlide + 1) + " / " + gallerySlides.length;
            }
        }

        prevSlideBtn.addEventListener("click", function () {
            currentSlide = (currentSlide - 1 + gallerySlides.length) % gallerySlides.length;
            updateSlider();
        });

        nextSlideBtn.addEventListener("click", function () {
            currentSlide = (currentSlide + 1) % gallerySlides.length;
            updateSlider();
        });

        updateSlider();
    }

    /* --------------------------------------------------------
       6. Contact & Catering Booking Form Validation
       -------------------------------------------------------- */
    const contactForm = document.getElementById("contact-form");
    const formFeedback = document.getElementById("form-feedback");
    const whatsappBox = document.getElementById("whatsapp-result-box");
    const whatsappOrderLink = document.getElementById("whatsapp-order-link");

    if (contactForm && formFeedback) {
        contactForm.addEventListener("submit", function (e) {
            e.preventDefault();

            const customerName = document.getElementById("customer-name").value.trim();
            const customerPhone = document.getElementById("customer-phone").value.trim();
            const orderType = document.getElementById("order-type").value;
            const guestCountInput = document.getElementById("guest-count").value.trim();
            const eventDate = document.getElementById("event-date").value.trim();
            const customNotes = document.getElementById("custom-notes").value.trim();

            if (customerName.length < 2) {
                showFeedback("Please enter your full name.", "error");
                return;
            }

            if (customerPhone.length < 10) {
                showFeedback("Please enter a valid 10-digit phone or WhatsApp number.", "error");
                return;
            }

            if (orderType === "Custom Catering (10-100 People)") {
                const guests = parseInt(guestCountInput, 10);
                if (!guests || guests < 10 || guests > 100) {
                    showFeedback("Please enter between 10 and 100 guests for catering.", "error");
                    return;
                }
            }

            const messageText =
                "Hello Sizzle Drop! I would like to book catering / place an order.\n" +
                "Name: " + customerName + "\n" +
                "Phone: " + customerPhone + "\n" +
                "Order Type: " + orderType + "\n" +
                "Guests / Packs: " + (guestCountInput || "Not specified") + "\n" +
                "Date (2 days advance): " + (eventDate || "Flexible") + "\n" +
                "Dishes Wanted: " + (customNotes || "Please share catering options");

            const encodedMessage = encodeURIComponent(messageText);
            const whatsappUrl = "https://wa.me/919849359438?text=" + encodedMessage;

            showFeedback(
                "Details ready! Tap the button below to send your booking on WhatsApp.",
                "success"
            );

            if (whatsappBox && whatsappOrderLink) {
                whatsappOrderLink.setAttribute("href", whatsappUrl);
                whatsappBox.classList.add("visible");
            }
        });
    }

    function showFeedback(message, type) {
        formFeedback.textContent = message;
        formFeedback.className = "form-feedback " + type;
    }
});
