/* =========================
   SETTINGS
========================= */

// Change this to your secret 4-digit password
const correctPasscode = "1234";

let enteredCode = "";


/* =========================
   PASSCODE
========================= */

function pressKey(number) {

    if (enteredCode.length >= 4) {
        return;
    }

    enteredCode += number;

    updateDots();

    // Automatically check after 4 digits
    if (enteredCode.length === 4) {

        setTimeout(() => {

            if (enteredCode === correctPasscode) {

                successAnimation();

                setTimeout(() => {
                    switchScreen(2);
                }, 700);

            } else {

                wrongPassword();

            }

        }, 250);
    }
}


function updateDots() {

    for (let i = 1; i <= 4; i++) {

        const dot = document.getElementById("dot" + i);

        if (i <= enteredCode.length) {
            dot.classList.add("active");
        } else {
            dot.classList.remove("active");
        }
    }
}


function successAnimation() {

    document.querySelector(".passcode-box")
        .animate(
            [
                {
                    transform: "scale(1)"
                },
                {
                    transform: "scale(1.08)"
                },
                {
                    transform: "scale(1)"
                }
            ],
            {
                duration: 500
            }
        );
}


function wrongPassword() {

    const box = document.querySelector(".passcode-box");

    box.animate(
        [
            { transform: "translateX(0)" },
            { transform: "translateX(-15px)" },
            { transform: "translateX(15px)" },
            { transform: "translateX(-10px)" },
            { transform: "translateX(10px)" },
            { transform: "translateX(0)" }
        ],
        {
            duration: 500
        }
    );

    enteredCode = "";

    updateDots();
}


/* =========================
   SCREEN SWITCHING
========================= */

function switchScreen(screenNumber) {

    document.querySelectorAll(".screen").forEach(screen => {
        screen.classList.remove("active");
    });

    const nextScreen =
        document.getElementById("screen" + screenNumber);

    nextScreen.classList.add("active");

    if (screenNumber === 2) {
        startPhotoAnimation();
    }

    if (screenNumber === 4) {
        startCelebration();
    }
}


/* =========================
   PHOTO ANIMATION
========================= */

function startPhotoAnimation() {

    const photos =
        document.querySelectorAll(".polaroid");

    photos.forEach((photo, index) => {

        photo.animate(
            [
                {
                    opacity: 0,
                    transform:
                        "translateY(100px) rotate(0deg) scale(0.5)"
                },

                {
                    opacity: 1,
                    transform:
                        "translateY(0) rotate(" +
                        getRotation(index) +
                        "deg) scale(1)"
                }
            ],
            {
                duration: 1000,
                delay: index * 120,
                fill: "both",
                easing: "cubic-bezier(.17,.67,.38,1.2)"
            }
        );
    });
}


function getRotation(index) {

    const rotations = [
        -12,
        7,
        -5,
        9,
        -8,
        6,
        -7,
        10,
        -5,
        8
    ];

    return rotations[index];
}


/* =========================
   BLOW CANDLES
========================= */

function blowCandles() {

    const candles =
        document.querySelectorAll(".candle");

    candles.forEach((candle, index) => {

        setTimeout(() => {
            candle.classList.add("off");
        }, index * 200);

    });

    setTimeout(() => {

        createWishParticles();

    }, 600);

    setTimeout(() => {

        switchScreen(4);

    }, 1800);
}


/* =========================
   WISH PARTICLES
========================= */

function createWishParticles() {

    const cakeArea =
        document.querySelector(".cake-area");

    for (let i = 0; i < 25; i++) {

        const particle =
            document.createElement("div");

        particle.innerHTML = "✨";

        particle.style.position = "absolute";

        particle.style.left =
            Math.random() * 200 - 100 + "px";

        particle.style.top =
            Math.random() * 100 - 50 + "px";

        particle.style.fontSize =
            Math.random() * 20 + 10 + "px";

        particle.style.pointerEvents = "none";

        cakeArea.appendChild(particle);

        particle.animate(
            [
                {
                    opacity: 1,
                    transform: "scale(1)"
                },
                {
                    opacity: 0,
                    transform:
                        `translate(
                            ${Math.random() * 300 - 150}px,
                            ${Math.random() * -300}px
                        ) scale(2)`
                }
            ],
            {
                duration: 1200,
                easing: "ease-out"
            }
        );

        setTimeout(() => {
            particle.remove();
        }, 1200);
    }
}


/* =========================
   CELEBRATION
========================= */

function startCelebration() {

    createConfetti();

    createFloatingHearts();

    // Keep creating confetti
    setTimeout(() => {
        createConfetti();
    }, 2000);

    setTimeout(() => {
        createConfetti();
    }, 4000);
}


/* =========================
   CONFETTI
========================= */

function createConfetti() {

    const container =
        document.getElementById(
            "confetti-container"
        );

    const symbols = [
        "🎉",
        "✨",
        "🎊",
        "💖",
        "🌸",
        "⭐"
    ];

    for (let i = 0; i < 70; i++) {

        const confetti =
            document.createElement("div");

        confetti.className = "confetti";

        confetti.innerHTML =
            symbols[
                Math.floor(
                    Math.random() * symbols.length
                )
            ];

        confetti.style.left =
            Math.random() * 100 + "%";

        confetti.style.fontSize =
            Math.random() * 15 + 10 + "px";

        confetti.style.animationDuration =
            Math.random() * 3 + 3 + "s";

        confetti.style.animationDelay =
            Math.random() * 2 + "s";

        container.appendChild(confetti);

        setTimeout(() => {
            confetti.remove();
        }, 7000);
    }
}


/* =========================
   FLOATING HEARTS
========================= */

function createFloatingHearts() {

    const container =
        document.getElementById(
            "floating-hearts"
        );

    setInterval(() => {

        const heart =
            document.createElement("div");

        heart.className = "heart";

        heart.innerHTML =
            Math.random() > 0.5
                ? "❤️"
                : "💖";

        heart.style.left =
            Math.random() * 100 + "%";

        heart.style.fontSize =
            Math.random() * 20 + 15 + "px";

        heart.style.animationDuration =
            Math.random() * 5 + 5 + "s";

        container.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 10000);

    }, 700);
}


/* =========================
   REPLAY
========================= */

function replay() {

    enteredCode = "";

    updateDots();

    // Reset candles
    document.querySelectorAll(".candle")
        .forEach(candle => {
            candle.classList.remove("off");
        });

    // Clear confetti
    document.getElementById(
        "confetti-container"
    ).innerHTML = "";

    switchScreen(1);
}