
function showJoke() {
    document.getElementById("message").innerHTML =
        "😂😂 Chelsea, I've been meaning to tell you... YOU OWE ME A SMILE! ❤️";

    document.getElementById("questionSection").style.display = "block";
}

function moveNoButton() {
    const button = document.getElementById("noButton");

    button.style.position = "fixed";
    button.style.zIndex = "9999";
    button.style.transform = "none";

    const maxX = window.innerWidth - button.offsetWidth - 20;
    const maxY = window.innerHeight - button.offsetHeight - 20;

    const x = Math.max(10, Math.random() * maxX);
    const y = Math.max(10, Math.random() * maxY);

    button.style.left = x + "px";
    button.style.top = y + "px";
}

function sayYes() {
    document.getElementById("questionSection").innerHTML = `
        <h2>YAAAAAY! 🥰❤️</h2>
        <p>Chelsea, you've made your Cuddle Bunny very happy!</p>
        <p>Sending you unlimited hugs and kisses! 🐰💋</p>
    `;
}

function showSweetMessage() {
    document.getElementById("message").innerHTML =
        "You are genuinely special to me, My Bunny. ❤️ Love, Your Cuddle Bunny! 🐰";
}

function createHeart() {
    const container = document.querySelector(".hearts");

    if (!container) return;

    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.innerHTML = "❤️";

    heart.style.left = Math.random() * 100 + "%";
    heart.style.animationDuration = (3 + Math.random() * 4) + "s";

    container.appendChild(heart);

    setTimeout(() => heart.remove(), 7000);
}

setInterval(createHeart, 500);

