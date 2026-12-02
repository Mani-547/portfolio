
/* =========================
   TYPEWRITER ANIMATION
========================= */

const typingElement = document.getElementById("typing");

const roles = [
    "Web Developer",
    "Creative Developer",
    "Frontend Developer"
];

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeRole() {

    if (!typingElement) return;

    const current = roles[roleIndex];

    typingElement.textContent = current.slice(0, charIndex);

    if (!deleting && charIndex < current.length) {

        charIndex++;

        setTimeout(typeRole, 95);

    } else if (!deleting) {

        deleting = true;

        setTimeout(typeRole, 1300);

    } else if (charIndex > 0) {

        charIndex--;

        setTimeout(typeRole, 45);

    } else {

        deleting = false;

        roleIndex = (roleIndex + 1) % roles.length;

        setTimeout(typeRole, 250);
    }
}

typeRole();


/* =========================
   SCROLL REVEAL
========================= */

const revealElements = document.querySelectorAll(
    ".section, .project-card, .skill"
);

revealElements.forEach((element) => {
    element.classList.add("reveal");
});

if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(
        (entries, obs) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("active");

                    obs.unobserve(entry.target);
                }
            });

        },
        {
            threshold: 0.12
        }
    );

    revealElements.forEach((element) => {
        observer.observe(element);
    });

} else {

    revealElements.forEach((element) => {
        element.classList.add("active");
    });
}


/* =========================
   MOBILE NAVIGATION
========================= */

const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");

if (menuToggle && navMenu) {

    const navLinks = navMenu.querySelectorAll("a");

    function closeMenu() {

        navMenu.classList.remove("open");

        menuToggle.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.setAttribute(
            "aria-label",
            "Open navigation"
        );
    }

    menuToggle.addEventListener("click", () => {

        const isOpen = navMenu.classList.toggle("open");

        menuToggle.classList.toggle("active", isOpen);

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation" : "Open navigation"
        );
    });

    navLinks.forEach((link) => {

        link.addEventListener("click", closeMenu);

    });

    document.addEventListener("keydown", (event) => {

        if (event.key === "Escape") {

            closeMenu();

        }

    });
}


/* =========================
   FOOTER YEAR
========================= */

const yearElement = document.getElementById("year");

if (yearElement) {

    yearElement.textContent = new Date().getFullYear();

}


/* =========================
   CONTACT FORM
========================= */


const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

if (contactForm) {
    contactForm.addEventListener("submit", async function (e) {
        e.preventDefault();

        const submitButton = contactForm.querySelector(
            'button[type="submit"]'
        );

        submitButton.textContent = "Sending...";
        submitButton.disabled = true;

        try {
            const response = await fetch(contactForm.action, {
                method: "POST",
                body: new FormData(contactForm),
                headers: {
                    Accept: "application/json"
                }
            });

            if (response.ok) {
                formStatus.textContent =
                    "Message sent successfully! I'll get back to you soon.";

                formStatus.style.color = "#22c55e";

                contactForm.reset();
            } else {
                formStatus.textContent =
                    "Something went wrong. Please try again.";

                formStatus.style.color = "#ef4444";
            }

        } catch (error) {
            formStatus.textContent =
                "Unable to send your message. Please try again.";

            formStatus.style.color = "#ef4444";
        }

        submitButton.textContent = "Send Message";
        submitButton.disabled = false;
    });
}
