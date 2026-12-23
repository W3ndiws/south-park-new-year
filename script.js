// === 1. ТАЙМЕР В РЕАЛЬНОМ ВРЕМЕНИ ДО НОВОГО ГОДА ===
function updateCountdown() {
    const now = new Date();
    const nextYear = now.getFullYear() + 1;
    const newYearDate = new Date(nextYear, 0, 1, 0, 0, 0);
    const diff = newYearDate - now;

    document.getElementById("next-year").textContent = nextYear;

    if (diff <= 0) {
        document.getElementById("days").textContent = "00";
        document.getElementById("hours").textContent = "00";
        document.getElementById("minutes").textContent = "00";
        document.getElementById("seconds").textContent = "00";
        return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    document.getElementById("days").textContent = String(days).padStart(2, "0");
    document.getElementById("hours").textContent = String(hours).padStart(2, "0");
    document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
    document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);

// === 2. ГЕНЕРАЦИЯ ГИРЛЯНДЫ ===
const garland = document.getElementById("garland");
const bulbColors = ["#ff4d4d", "#ffda44", "#4dff88", "#4db8ff", "#ff66d9"];
const bulbCount = Math.floor(window.innerWidth / 45);

for (let i = 0; i < bulbCount; i++) {
    const bulb = document.createElement("div");
    bulb.className = "bulb";
    const color = bulbColors[i % bulbColors.length];
    bulb.style.background = color;
    bulb.style.color = color;
    bulb.style.animationDelay = `${(i * 0.15) % 1.2}s`;
    garland.appendChild(bulb);
}

// === 3. СНЕГОПАД И ИНТЕРАКТИВНЫЙ РЕЖИМ «МЕТЕЛЬ» ===
const snowContainer = document.getElementById("snow-container");
let blizzardMode = false;
let snowInterval = null;

function createSnowflake() {
    const flake = document.createElement("div");
    flake.className = "snowflake";
    const size = Math.random() * (blizzardMode ? 9 : 5) + 3;
    flake.style.width = `${size}px`;
    flake.style.height = `${size}px`;
    flake.style.left = `${Math.random() * 100}vw`;
    flake.style.animationDuration = `${Math.random() * (blizzardMode ? 2 : 5) + 3}s`;
    snowContainer.appendChild(flake);

    setTimeout(() => flake.remove(), 8000);
}

function startSnow() {
    if (snowInterval) clearInterval(snowInterval);
    snowInterval = setInterval(createSnowflake, blizzardMode ? 45 : 180);
}

startSnow();

const btnSnow = document.getElementById("btn-snow");
btnSnow.addEventListener("click", () => {
    blizzardMode = !blizzardMode;
    btnSnow.textContent = blizzardMode ? "❄️ Метель: ВКЛ" : "❄️ Метель: ВЫКЛ";
    startSnow();
});

// === 4. ИНТЕРАКТИВ: ЦИТАТЫ КАРТМАНА ===
const quotes = [
    "«Уважайте мой новогодний авторитет! И дайте побольше оливье!»",
    "«Если мне не подарят приставку, я всем испорчу праздник. Шучу... нет, не шучу.»",
    "«Желаю, чтобы в новом году зачеты ставились сами, а снег не падал за шиворот!»",
    "«Я не толстый, у меня просто праздничная зимняя комплекция!»",
    "«С Новым годом! Пусть в кармане будет больше денег, чем у Кайла... ладно, мир вам!»"
];

const quoteBox = document.getElementById("quote-box");
const btnQuote = document.getElementById("btn-quote");

btnQuote.addEventListener("click", () => {
    const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
    quoteBox.textContent = randomQuote;
    launchConfetti(18);
});

// === 5. ИНТЕРАКТИВ: КОНФЕТТИ / САЛЮТ ===
const confettiContainer = document.getElementById("confetti-container");
const btnConfetti = document.getElementById("btn-confetti");

function launchConfetti(amount = 65) {
    const colors = ["#ff3b30", "#ffcc00", "#34c759", "#007aff", "#ff2d55", "#5856d6"];
    for (let i = 0; i < amount; i++) {
        const piece = document.createElement("div");
        piece.className = "confetti";
        piece.style.left = `${Math.random() * 100}vw`;
        piece.style.background = colors[Math.floor(Math.random() * colors.length)];
        piece.style.animationDuration = `${Math.random() * 2 + 1.8}s`;
        piece.style.animationDelay = `${Math.random() * 0.4}s`;
        confettiContainer.appendChild(piece);

        setTimeout(() => piece.remove(), 4200);
    }
}

btnConfetti.addEventListener("click", () => launchConfetti(75));

// === 6. ИНТЕРАКТИВ: КЕННИ ===
const kenny = document.getElementById("kenny");
const kennyLabel = document.getElementById("kenny-label");
let kennyDead = false;

kenny.addEventListener("click", () => {
    kennyDead = !kennyDead;
    kenny.classList.toggle("dead", kennyDead);

    if (kennyDead) {
        kennyLabel.textContent = "О боже, они убили Кенни!";
        quoteBox.textContent = "«О боже, они убили Кенни! Сволочи! (Нажми на него ещё раз, чтобы воскресить)»";
    } else {
        kennyLabel.textContent = "Кенни (нажми)";
        quoteBox.textContent = "«Ммм-мпф-мфф!» (Перевод: С Новым годом, я снова жив!)";
    }
});

// === 7. ИНТЕРАКТИВ: РЕЖИМ ВЕЧЕРИНКИ ===
const btnParty = document.getElementById("btn-party");
btnParty.addEventListener("click", () => {
    document.body.classList.toggle("party-mode");
    const isParty = document.body.classList.contains("party-mode");
    btnParty.textContent = isParty ? "✨ Остановить диско" : "✨ Режим вечеринки";
    if (isParty) launchConfetti(50);
});