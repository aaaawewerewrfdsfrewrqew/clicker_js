let score = 0;
let clickPower = 1;
let upgradePrice = 10;

const scoreEl = document.getElementById("score");
const powerEl = document.getElementById("power");
const priceEl = document.getElementById("price");

const clickBtn = document.getElementById("clickBtn");
const upgradeBtn = document.getElementById("upgradeBtn");
const clickSound = document.getElementById("clickSound");
const game = document.querySelector(".game");

clickBtn.addEventListener("click", () => {
    score += clickPower;
    playSound();
    animateButton();
    showFloatingText(`+${clickPower}`);
    updateUI();
});

upgradeBtn.addEventListener("click", () => {
    if (score >= upgradePrice) {
        score -= upgradePrice;
        clickPower++;
        upgradePrice = Math.floor(upgradePrice * 1.5);
        updateUI();
    } else {
        alert("Недостатньо очок!");
    }
});

function updateUI() {
    scoreEl.textContent = score;
    powerEl.textContent = clickPower;
    priceEl.textContent = upgradePrice;
}

function playSound() {
    clickSound.currentTime = 0;
    clickSound.play();
}

function animateButton() {
    clickBtn.classList.add("pulse");
    setTimeout(() => clickBtn.classList.remove("pulse"), 200);
}

function showFloatingText(text) {
    const el = document.createElement("div");
    el.className = "floating-text";
    el.textContent = text;

    el.style.left = Math.random() * 200 + 50 + "px";
    el.style.top = "140px";

    game.appendChild(el);

    setTimeout(() => el.remove(), 1000);
}
