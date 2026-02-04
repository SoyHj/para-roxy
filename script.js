const noBtn = document.getElementById("no");
const yesBtn = document.getElementById("yes");
const errorSound = document.getElementById("errorSound");

// BOTÓN NO
noBtn.addEventListener("click", () => {
    errorSound.currentTime = 0;
    errorSound.play();

    noBtn.classList.remove("shake");

    const maxX = window.innerWidth - noBtn.offsetWidth;
    const maxY = window.innerHeight - noBtn.offsetHeight;

    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;

    noBtn.style.left = `${randomX}px`;
    noBtn.style.top = `${randomY}px`;

    noBtn.offsetWidth;
    noBtn.classList.add("shake");
});

// BOTÓN SÍ → CAMBIA DE PÁGINA
yesBtn.addEventListener("click", () => {
    window.location.href = "si.html";
});
