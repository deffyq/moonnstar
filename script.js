const introText = document.getElementById("introText");
const intro = document.getElementById("intro");
const mainPage = document.getElementById("mainPage");

const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

const finalScreen = document.getElementById("finalScreen");

// --------------------
// Açılış Yazıları
// --------------------

setTimeout(() => {
    introText.innerHTML = "I have something to ask you... 💙";
}, 2500);

setTimeout(() => {
    introText.innerHTML = "But first...";
}, 5000);

setTimeout(() => {
    intro.style.display = "none";
    mainPage.style.display = "block";
}, 7500);

// --------------------
// NO BUTONU KAÇSIN
// --------------------

noBtn.addEventListener("mouseover", () => {

    const x = Math.random() * (window.innerWidth - noBtn.offsetWidth);

    const y = Math.random() * (window.innerHeight - noBtn.offsetHeight);

    noBtn.style.position = "absolute";
    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";

});

// --------------------
// YES BUTONU
// --------------------

yesBtn.addEventListener("click", () => {

    // Konfeti
    confetti({
        particleCount: 300,
        spread: 180,
        startVelocity: 55,
        origin: {
            y: 0.6
        }
    });

    // İkinci konfeti
    setTimeout(() => {

        confetti({
            particleCount: 200,
            spread: 120,
            origin: {
                x: 0.2,
                y: 0.7
            }
        });

    }, 500);

    // Üçüncü konfeti
    setTimeout(() => {

        confetti({
            particleCount: 200,
            spread: 120,
            origin: {
                x: 0.8,
                y: 0.7
            }
        });

    }, 900);

    // Ana ekranı gizle

    setTimeout(() => {

        mainPage.style.display = "none";

        finalScreen.style.display = "block";

    }, 1200);

});