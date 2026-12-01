/* =========================================
   AS COCOA TREAT CORNER
   WEBSITE INTERACTIONS & ANIMATIONS
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================
       1. SMOOTH SCROLLING
    ===================================== */

    const internalLinks = document.querySelectorAll(
        'a[href^="#"]'
    );

    internalLinks.forEach(link => {

        link.addEventListener("click", function (event) {

            const targetId = this.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const target = document.querySelector(targetId);

            if (target) {
                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }

        });

    });


    /* =====================================
       2. STEP INSIDE BUTTON
    ===================================== */

    const enterButton = document.querySelector("#enterOurShop");

    if (enterButton) {

        enterButton.addEventListener("click", event => {

            const shopSection = document.querySelector("#shop");

            if (shopSection) {
                event.preventDefault();

                shopSection.scrollIntoView({
                    behavior: "smooth"
                });
            }

        });

    }


    /* =====================================
       3. NAVBAR SCROLL EFFECT
    ===================================== */

    const navbar = document.querySelector(".navbar");

    function updateNavbar() {

        if (!navbar) return;

        if (window.scrollY > 50) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }

    }

    window.addEventListener("scroll", updateNavbar);

    updateNavbar();


    /* =====================================
       4. SECTION REVEAL ANIMATION
    ===================================== */

    const revealSections = document.querySelectorAll(
        "section, .section-content, .product-card, .contact-card"
    );

    if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.12
            }
        );

        revealSections.forEach(section => {
            revealObserver.observe(section);
        });

    } else {

        revealSections.forEach(section => {
            section.classList.add("visible");
        });

    }


    /* =====================================
       5. COCO & LUMI CHARACTER EFFECTS
    ===================================== */

    const characters = document.querySelectorAll(
        ".as-character, .section-character"
    );

    characters.forEach(character => {

        character.addEventListener("mouseenter", () => {
            character.classList.add("character-active");
        });

        character.addEventListener("mouseleave", () => {
            character.classList.remove("character-active");
        });

    });


    /* =====================================
       6. PRODUCT CARD HOVER EFFECT
    ===================================== */

    const productCards = document.querySelectorAll(
        ".product-card, .collection-card, .special-card, .offer-card"
    );

    productCards.forEach(card => {

        card.addEventListener("mouseenter", () => {
            card.classList.add("card-active");
        });

        card.addEventListener("mouseleave", () => {
            card.classList.remove("card-active");
        });

    });


    /* =====================================
       7. NAVIGATION ACTIVE LINK
    ===================================== */

    const pageLinks = document.querySelectorAll(
        ".navbar a"
    );

    pageLinks.forEach(link => {

        const currentPage = window.location.pathname.split("/").pop();
        const linkPage = link.getAttribute("href");

        if (
            linkPage &&
            !linkPage.startsWith("#") &&
            linkPage.toLowerCase() === currentPage.toLowerCase()
        ) {
            link.classList.add("active");
        }

    });


    /* =====================================
       8. FOOTER YEAR
    ===================================== */

    const yearElement = document.querySelector("#current-year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }


    /* =====================================
       9. WEBSITE READY
    ===================================== */

    console.log("AS Cocoa Treat Corner website is ready! 🍫");

});