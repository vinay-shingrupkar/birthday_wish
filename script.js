// -----------------------------
// AOS Animation
// -----------------------------

AOS.init({
    duration: 1000,
    once: true
});


// -----------------------------
// Typing Effect
// -----------------------------

const text =
"Keep Inspiring. Keep Leading. Keep Winning. Wishing you an incredible year ahead! 🏆";

let index = 0;

function typing() {

    if (index < text.length) {

        document.getElementById("typing").innerHTML += text.charAt(index);

        index++;

        setTimeout(typing, 45);

    }

}

typing();


// -----------------------------
// Confetti
// -----------------------------

const btn = document.getElementById("wishBtn");

btn.addEventListener("click", () => {

    confetti({

        particleCount: 250,

        spread: 180,

        origin: {
            y: 0.6
        }

    });

});


// -----------------------------
// Floating Stars
// -----------------------------

for (let i = 0; i < 70; i++) {

    const star = document.createElement("div");

    star.classList.add("star");

    star.style.left = Math.random() * 100 + "vw";

    star.style.top = Math.random() * 100 + "vh";

    star.style.animationDuration =
        (3 + Math.random() * 5) + "s";

    star.style.animationDelay =
        Math.random() * 5 + "s";

    document.body.appendChild(star);

}


// -----------------------------
// Mouse Glow
// -----------------------------

const glow = document.createElement("div");

glow.className = "cursor-glow";

document.body.appendChild(glow);

document.addEventListener("mousemove", e => {

    glow.style.left = e.clientX + "px";

    glow.style.top = e.clientY + "px";

});


// -----------------------------
// Button Animation
// -----------------------------

btn.addEventListener("mouseenter", () => {

    btn.style.transform = "scale(1.08)";

});

btn.addEventListener("mouseleave", () => {

    btn.style.transform = "scale(1)";

});


// -----------------------------
// Random Spark Effect
// -----------------------------

setInterval(() => {

    confetti({

        particleCount: 2,

        angle: 90,

        spread: 20,

        startVelocity: 15,

        origin: {

            x: Math.random(),

            y: Math.random()

        }

    });

}, 7000);