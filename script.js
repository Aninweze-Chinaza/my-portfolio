
/* AUTO-UPDATE FOOTER YEAR */
document.getElementById("year").textContent = new Date().getFullYear();


/* MOBILE NAVIGATION */
const menuToggle = document.getElementById("menu-toggle");
const navbar = document.querySelector(".navbar");
const navLinks = document.getElementById("nav-links");

function closeMenu() {
    menuToggle.classList.remove("active");
    navbar.classList.remove("menu-open");

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
}

menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";

    if (isOpen) {
        closeMenu();
    } else {
        menuToggle.classList.add("active");
        navbar.classList.add("menu-open");

        menuToggle.setAttribute("aria-expanded", "true");
        menuToggle.setAttribute("aria-label", "Close navigation menu");
    }
});

// Close menu when a navigation link is selected
navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", closeMenu);
});

// Close menu when clicking outside
document.addEventListener("click", (event) => {
    if (!navbar.contains(event.target)) {
        closeMenu();
    }
});

// Close menu with Escape key
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        closeMenu();
        menuToggle.focus();
    }
});


/* ONE-CLICK EMAIL COPY BUTTON */
const copyBtn = document.getElementById("copy-email-btn");
const copyStatus = document.getElementById("copy-status");

if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
        const email = copyBtn.getAttribute("data-email");
        const originalText = copyBtn.textContent;

        try {
            await navigator.clipboard.writeText(email);

            copyBtn.textContent = "Email Copied!";

            if (copyStatus) {
                copyStatus.textContent =
                    "Email address copied to clipboard.";
            }

        } catch (error) {
            copyBtn.textContent = "Copy Failed";

            if (copyStatus) {
                copyStatus.textContent =
                    "Unable to copy email. Please use: " + email;
            }
        }

        setTimeout(() => {
            copyBtn.textContent = originalText;

            if (copyStatus) {
                copyStatus.textContent = "";
            }
        }, 3000);
    });
}
