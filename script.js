
// CINEMATIC STAR ANIMATION

const canvas = document.getElementById("stars");
const ctx = canvas.getContext("2d");

let stars = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  stars = Array.from({ length: 140 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    radius: Math.random() * 1.5 + 0.3,
    alpha: Math.random(),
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


// DISCOVER SURPRISE BUTTON

document.getElementById("discoverBtn").addEventListener("click", () => {
  document.getElementById("message").scrollIntoView({
    behavior: "smooth"
  });
});


// FINAL BIRTHDAY SURPRISE

document.getElementById("wishBtn").addEventListener("click", () => {
  alert("Happy Birthday ZUZU! 💜✨\n\nMay all your beautiful dreams come true!");
});

// SCROLL REVEAL ANIMATION

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.15
});

document.querySelectorAll(".section, .photo").forEach(element => {
  observer.observe(element);
});
