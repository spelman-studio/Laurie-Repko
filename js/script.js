/* ==========================================
   Laurie Repko Website
   script.js
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* ===========================
       ELEMENTS
    =========================== */

    const body = document.body;

    const themeBtn = document.getElementById("theme-btn");

    const progressBar = document.getElementById("progress-bar");

    const searchBtn = document.getElementById("search-btn");

    const searchOverlay = document.getElementById("search-overlay");

    const searchInput = searchOverlay
        ? searchOverlay.querySelector("input")
        : null;

    const mobileBtn = document.querySelector(".mobile-btn");

    const navLinks = document.querySelector(".nav-links");

    const cards = document.querySelectorAll(".card");

    const sections = document.querySelectorAll("section");

    const navItems = document.querySelectorAll(".nav-links a");


    /* ===========================
       READING PROGRESS BAR
    =========================== */

    function updateProgress() {

        const scrollTop = document.documentElement.scrollTop;

        const height =
            document.documentElement.scrollHeight -
            document.documentElement.clientHeight;

        const progress =
            (scrollTop / height) * 100;

        if (progressBar)
            progressBar.style.width =
            progress + "%";

    }

    window.addEventListener("scroll", updateProgress);


    /* ===========================
       MOBILE MENU
    =========================== */

    if (mobileBtn) {

        mobileBtn.addEventListener("click", () => {

            navLinks.classList.toggle("show");

            mobileBtn.classList.toggle("active");

        });

    }


    /* ===========================
       SEARCH OVERLAY
    =========================== */

    if (searchBtn) {

        searchBtn.addEventListener("click", () => {

            searchOverlay.classList.toggle("open");

            if (searchInput)
                searchInput.focus();

        });

    }

    document.addEventListener("keydown", (e) => {

        if (e.key === "Escape") {

            searchOverlay.classList.remove("open");

        }

        if (e.key === "/") {

            e.preventDefault();

            searchOverlay.classList.add("open");

            if (searchInput)
                searchInput.focus();

        }

    });

    searchOverlay.addEventListener("click", (e) => {

        if (e.target === searchOverlay)

            searchOverlay.classList.remove("open");

    });


    /* ===========================
       SMOOTH SCROLLING
    =========================== */

    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", function (e) {

            e.preventDefault();

            const target =
                document.querySelector(this.getAttribute("href"));

            if (target) {

                target.scrollIntoView({

                    behavior: "smooth"

                });

            }

            navLinks.classList.remove("show");

        });

    });


    /* ===========================
       SCROLL REVEAL
    =========================== */

    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

            }

        });

    }, {

        threshold: 0.15

    });

    sections.forEach(section => {

        section.classList.add("hidden");

        observer.observe(section);

    });


    /* ===========================
       CARD HOVER EFFECT
    =========================== */

    cards.forEach(card => {

        card.addEventListener("mousemove", (e) => {

            const rect = card.getBoundingClientRect();

            const x = e.clientX - rect.left;

            const y = e.clientY - rect.top;

            card.style.setProperty("--x", `${x}px`);

            card.style.setProperty("--y", `${y}px`);

        });

    });


    /* ===========================
       ACTIVE NAVIGATION
    =========================== */

    window.addEventListener("scroll", () => {

        let current = "";

        sections.forEach(section => {

            const top = section.offsetTop - 150;

            const height = section.offsetHeight;

            if (pageYOffset >= top &&
                pageYOffset < top + height) {

                current = section.getAttribute("id");

            }

        });

        navItems.forEach(link => {

            link.classList.remove("active");

            if (link.getAttribute("href") === "#" + current)

                link.classList.add("active");

        });

    });


    /* ===========================
       NEWSLETTER
    =========================== */

    const form =
        document.querySelector(".newsletter form");

    if (form) {

        form.addEventListener("submit", function (e) {

            e.preventDefault();

            const email =
                this.querySelector("input").value;

            if (email === "") {

                alert("Please enter your email.");

                return;

            }

            alert("Thank you for subscribing!");

            this.reset();

        });

    }


    /* ===========================
       FADE HEADER
    =========================== */

    const header =
        document.querySelector("header");

    window.addEventListener("scroll", () => {

        if (window.scrollY > 80) {

            header.classList.add("scrolled");

        }

        else {

            header.classList.remove("scrolled");

        }

    });


    /* ===========================
       PARALLAX HERO IMAGE
    =========================== */

    const heroImage =
        document.querySelector(".hero-image img");

    window.addEventListener("scroll", () => {

        if (heroImage) {

            const offset = window.scrollY * 0.15;

            heroImage.style.transform =
                `translateY(${offset}px)`;

        }

    });

});