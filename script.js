```javascript
// ===================================
// CINEMATIC STAR ANIMATION
// ===================================

const canvas = document.getElementById("stars");

if (canvas) {
    const ctx = canvas.getContext("2d");

    let stars = [];

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        stars = Array.from({ length: 140 }, () => ({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            radius: Math.random() * 1.5 + 0.3,
            alpha: Math.random() * Math.PI * 2,
            speed: Math.random() * 0.015 + 0.003
        }));
    }

    function animateStars() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        stars.forEach(star => {
            star.alpha += star.speed;

            ctx.beginPath();
            ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);

            ctx.fillStyle =
                `rgba(224,183,255,${0.25 + Math.abs(Math.sin(star.alpha)) * 0.75})`;

            ctx.fill();
        });

        requestAnimationFrame(animateStars);
    }

    resizeCanvas();
    animateStars();

    window.addEventListener("resize", resizeCanvas);
}


// ===================================
// SMOOTH NAVIGATION
// ===================================

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function(event) {

        const target = document.querySelector(
            this.getAttribute("href")
        );

        if (target) {
            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }

    });

});


// ===================================
// SCROLL REVEAL ANIMATION
// ===================================

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.12
    });

    revealElements.forEach(element => {
        observer.observe(element);
    });

} else {

    revealElements.forEach(element => {
        element.classList.add("show");
    });

}


// ===================================
// IMAGE LOADING CHECK
// ===================================

document.querySelectorAll(".gallery-item img").forEach(img => {

    img.addEventListener("error", () => {
        console.error("Image not found:", img.src);
    });

});


// ===================================
// BIRTHDAY CONSOLE MESSAGE
// ===================================

console.log("Happy Birthday ZUZU! 💜✨");
```
