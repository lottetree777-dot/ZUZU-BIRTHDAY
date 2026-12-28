
function startCelebration() {

    document.getElementById("welcome").classList.add("hidden");

    document.getElementById("celebration").classList.remove("hidden");

    launchConfetti();
}

function showFinalMessage() {

    document.getElementById("celebration").classList.add("hidden");

    document.getElementById("final").classList.remove("hidden");

    launchConfetti();
}

function launchConfetti() {

    const colors = [
        "#ff5caa",
        "#b995ff",
        "#ffd166",
        "#7df9ff",
        "#9df5c2"
    ];

    for (let i = 0; i < 100; i++) {

        const piece = document.createElement("div");

        piece.classList.add("confetti-piece");

        piece.style.left = Math.random() * 100 + "vw";

        piece.style.backgroundColor =
            colors[Math.floor(Math.random() * colors.length)];

        piece.style.animationDelay = Math.random() * 2 + "s";

        document.getElementById("confetti").appendChild(piece);

        setTimeout(() => {
            piece.remove();
        }, 6000);
    }
}
