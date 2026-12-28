
/* ==========================================
   LUXE BY AMARA - MAIN JAVASCRIPT
========================================== */

document.addEventListener("DOMContentLoaded", function () {


    /* ==========================================
       1. MOBILE NAVIGATION
    ========================================== */

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", function () {
            const isOpen = navLinks.classList.toggle("active");

            menuToggle.textContent = isOpen ? "✕" : "☰";

            menuToggle.setAttribute("aria-expanded", String(isOpen));

            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Close navigation menu" : "Open navigation menu"
            );
        });

        navLinks.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                navLinks.classList.remove("active");
                menuToggle.textContent = "☰";

                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.setAttribute(
                    "aria-label",
                    "Open navigation menu"
                );
            });
        });
    }


    /* ==========================================
       2. HOMEPAGE PRODUCT FILTERS
    ========================================== */

    const filterButtons = document.querySelectorAll(".filter-btn");
    const productCards = document.querySelectorAll(".product-card");

    filterButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            const selectedCategory = button.dataset.filter;

            filterButtons.forEach(function (btn) {
                btn.classList.remove("active");
            });

            button.classList.add("active");

            productCards.forEach(function (card) {
                const productCategory = card.dataset.category;

                const matches =
                    selectedCategory === "all" ||
                    productCategory === selectedCategory;

                card.style.display = matches ? "" : "none";
            });
        });
    });


    /* ==========================================
       3. COLLECTION.HTML GALLERY FILTERS
    ========================================== */

    const collectionFilters =
        document.querySelectorAll(".collection-filter");

    const collectionCards =
        document.querySelectorAll(".collection-card");

    collectionFilters.forEach(function (button) {
        button.addEventListener("click", function () {
            const selectedCategory = button.dataset.filter;

            collectionFilters.forEach(function (filter) {
                filter.classList.remove("active");
            });

            button.classList.add("active");

            collectionCards.forEach(function (card) {
                const cardCategory = card.dataset.category;

                const matches =
                    selectedCategory === "all" ||
                    cardCategory === selectedCategory;

                card.style.display = matches ? "" : "none";
            });
        });
    });


    /* ==========================================
       4. HOMEPAGE FAVOURITE HEARTS
    ========================================== */

    const heartButtons = document.querySelectorAll(".heart-btn");

    heartButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            const isFavourite =
                button.classList.toggle("is-favourite");

            const productCard = button.closest(".product-card");

            const nameElement = productCard
                ? productCard.querySelector("h3")
                : null;

            const productName = nameElement
                ? nameElement.textContent.trim()
                : "this outfit";

            button.textContent = isFavourite ? "♥" : "♡";

            button.setAttribute(
                "aria-pressed",
                String(isFavourite)
            );

            button.setAttribute(
                "aria-label",
                isFavourite
                    ? `Remove ${productName} from favourites`
                    : `Add ${productName} to favourites`
            );
        });
    });


    /* ==========================================
       5. COLLECTION GALLERY FAVOURITE HEARTS
    ========================================== */

    const collectionHearts =
        document.querySelectorAll(".collection-heart");

    collectionHearts.forEach(function (button, index) {
        const storageKey = "luxe-collection-favourite-" + index;

        let savedFavourite = false;

        try {
            savedFavourite =
                localStorage.getItem(storageKey) === "true";
        } catch (error) {
            savedFavourite = false;
        }

        function updateHeart(isFavourite) {
            button.textContent = isFavourite ? "♥" : "♡";

            button.setAttribute(
                "aria-pressed",
                String(isFavourite)
            );

            const card = button.closest(".collection-card");

            const label = card
                ? card.querySelector(".design-info span")
                : null;

            const designName = label
                ? label.textContent.trim()
                : "this design";

            button.setAttribute(
                "aria-label",
                isFavourite
                    ? `Remove ${designName} from favourites`
                    : `Add ${designName} to favourites`
            );
        }

        updateHeart(savedFavourite);

        button.addEventListener("click", function () {
            const isFavourite =
                button.getAttribute("aria-pressed") !== "true";

            updateHeart(isFavourite);

            try {
                localStorage.setItem(
                    storageKey,
                    String(isFavourite)
                );
            } catch (error) {
                // Hearts still work if storage is unavailable.
            }
        });
    });


    /* ==========================================
       6. AUTOMATIC CUSTOMER REVIEW SLIDER
    ========================================== */

    const slider = document.querySelector(".review-slider");

    if (slider) {
        const reviews = slider.querySelectorAll(".review-slide");

        const prevButton = slider.querySelector(".prev-review");
        const nextButton = slider.querySelector(".next-review");

        const currentCounter =
            slider.querySelector(".current-review");

        const totalCounter =
            slider.querySelector(".total-reviews");

        if (reviews.length > 0) {
            let currentIndex = 0;
            let autoSlide;

            const slideDuration = 5000;

            // Display one review at a time.
            function showReview(index) {
                currentIndex =
                    (index + reviews.length) % reviews.length;

                reviews.forEach(function (review, i) {
                    const isActive = i === currentIndex;

                    review.classList.toggle("active", isActive);

                    review.setAttribute(
                        "aria-hidden",
                        String(!isActive)
                    );
                });

                if (currentCounter) {
                    currentCounter.textContent =
                        String(currentIndex + 1).padStart(2, "0");
                }

                if (totalCounter) {
                    totalCounter.textContent =
                        String(reviews.length).padStart(2, "0");
                }
            }

            function stopAutoSlide() {
                clearInterval(autoSlide);
            }

            function startAutoSlide() {
                stopAutoSlide();

                if (
                    !window.matchMedia(
                        "(prefers-reduced-motion: reduce)"
                    ).matches
                ) {
                    autoSlide = setInterval(function () {
                        showReview(currentIndex + 1);
                    }, slideDuration);
                }
            }

            // Next review
            if (nextButton) {
                nextButton.addEventListener("click", function () {
                    showReview(currentIndex + 1);
                    startAutoSlide();
                });
            }

            // Previous review
            if (prevButton) {
                prevButton.addEventListener("click", function () {
                    showReview(currentIndex - 1);
                    startAutoSlide();
                });
            }

            // Pause while the visitor interacts with the slider.
            slider.addEventListener("mouseenter", stopAutoSlide);
            slider.addEventListener("mouseleave", startAutoSlide);

            slider.addEventListener("focusin", stopAutoSlide);

            slider.addEventListener("focusout", function (event) {
                if (!slider.contains(event.relatedTarget)) {
                    startAutoSlide();
                }
            });

            // Initialise the slider.
            showReview(0);
            startAutoSlide();
        }
    }

});
