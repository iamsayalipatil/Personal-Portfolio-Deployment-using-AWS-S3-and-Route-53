```javascript
// ===============================
// Cloud Engineer Portfolio Script
// ===============================

// Wait until DOM loads
document.addEventListener("DOMContentLoaded", () => {

    // ===============================
    // Mobile Menu Toggle
    // ===============================
    const menuBtn = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");

    if (menuBtn) {
        menuBtn.addEventListener("click", () => {
            navLinks.classList.toggle("active");
        });
    }

    // ===============================
    // Smooth Scroll Navigation
    // ===============================
    const links = document.querySelectorAll("a[href^='#']");

    links.forEach(link => {
        link.addEventListener("click", function(e) {
            e.preventDefault();

            const target = document.querySelector(this.getAttribute("href"));
            if (target) {
                target.scrollIntoView({
                    behavior: "smooth"
                });
            }

            if (navLinks.classList.contains("active")) {
                navLinks.classList.remove("active");
            }
        });
    });

    // ===============================
    // Sticky Navbar on Scroll
    // ===============================
    const navbar = document.querySelector(".navbar");

    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            navbar.classList.add("sticky");
        } else {
            navbar.classList.remove("sticky");
        }
    });

    // ===============================
    // Ac
```
