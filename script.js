/* =========================================
   1. PARTICLE BACKGROUND
========================================= */

const canvas = document.getElementById("particles");

const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

if (canvas && !prefersReducedMotion) {

    const ctx = canvas.getContext("2d");

    let particles = [];

    function resizeCanvas() {

        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        createParticles();

    }

    class Particle {

        constructor() {

            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;

            this.size = Math.random() * 2 + 1;

            this.speedX = (Math.random() - 0.5) * 0.5;
            this.speedY = (Math.random() - 0.5) * 0.5;

        }

        move() {

            this.x += this.speedX;
            this.y += this.speedY;

            if (this.x < 0 || this.x > canvas.width) {
                this.speedX *= -1;
            }

            if (this.y < 0 || this.y > canvas.height) {
                this.speedY *= -1;
            }

        }

        draw() {

            ctx.fillStyle = "#aebbd0";

            ctx.beginPath();

            ctx.arc(
                this.x,
                this.y,
                this.size,
                0,
                Math.PI * 2
            );

            ctx.fill();

        }

    }

    function createParticles() {

        particles = [];

        const count = window.innerWidth < 600 ? 40 : 90;

        for (let i = 0; i < count; i++) {

            particles.push(new Particle());

        }

    }

    function connectParticles() {

        for (let a = 0; a < particles.length; a++) {

            for (let b = a + 1; b < particles.length; b++) {

                const dx = particles[a].x - particles[b].x;
                const dy = particles[a].y - particles[b].y;

                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < 130) {

                    ctx.strokeStyle =
                        `rgba(160, 180, 210, ${1 - distance / 130})`;

                    ctx.lineWidth = 0.5;

                    ctx.beginPath();

                    ctx.moveTo(particles[a].x, particles[a].y);
                    ctx.lineTo(particles[b].x, particles[b].y);

                    ctx.stroke();

                }

            }

        }

    }

    function animate() {

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particles.forEach(particle => {

            particle.move();
            particle.draw();

        });

        connectParticles();

        requestAnimationFrame(animate);

    }

    window.addEventListener("resize", resizeCanvas);

    resizeCanvas();
    animate();

}


/* =========================================
   2. TYPING ANIMATION
========================================= */

const typingElement = document.getElementById("typing");

if (typingElement) {

    const roles = [
        "AWS Cloud Engineer",
        "DevOps Engineer",
        "Infrastructure Automation",
        "Cloud Enthusiast"
    ];

    let roleIndex = 0;
    let characterIndex = 0;
    let deleting = false;

    function typeEffect() {

        const currentRole = roles[roleIndex];

        if (deleting) {

            typingElement.textContent =
                currentRole.substring(0, characterIndex - 1);

            characterIndex--;

        } else {

            typingElement.textContent =
                currentRole.substring(0, characterIndex + 1);

            characterIndex++;

        }

        let speed = deleting ? 50 : 100;

        if (!deleting && characterIndex === currentRole.length) {

            deleting = true;
            speed = 1500;

        } else if (deleting && characterIndex === 0) {

            deleting = false;

            roleIndex = (roleIndex + 1) % roles.length;

        }

        setTimeout(typeEffect, speed);

    }

    typeEffect();

}


/* =========================================
   3. SCROLL REVEAL ANIMATION
========================================= */

const revealElements = document.querySelectorAll(".reveal");

if (prefersReducedMotion || !("IntersectionObserver" in window)) {

    revealElements.forEach(element => {

        element.classList.add("reveal-active");

    });

} else {

    const revealObserver = new IntersectionObserver(

        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("reveal-active");

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.12
        }

    );

    revealElements.forEach(element => {

        revealObserver.observe(element);

    });

}


/* =========================================
   4. CURRENT YEAR IN FOOTER
========================================= */

const footerYear = document.getElementById("year");

if (footerYear) {

    footerYear.textContent = new Date().getFullYear();

}


/* =========================================
   5. BACK TO TOP BUTTON
========================================= */

const backToTop = document.getElementById("backToTop");

if (backToTop) {

    backToTop.style.display = "none";

    window.addEventListener("scroll", () => {

        if (window.scrollY > 300) {

            backToTop.style.display = "block";

        } else {

            backToTop.style.display = "none";

        }

    });

    backToTop.addEventListener("click", () => {

        window.scrollTo({

            top: 0,

            behavior: prefersReducedMotion ? "instant" : "smooth"

        });

    });

}
// =========================================
// PROFILE PRELOADER
// =========================================

window.addEventListener("load", function () {

    const preloader = document.getElementById("preloader");

    if (preloader) {
        setTimeout(function () {
            preloader.classList.add("hide-loader");

            setTimeout(function () {
                preloader.remove();
            }, 650);

        }, 1000);
    }

});