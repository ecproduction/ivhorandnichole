// PETALS
const petalsContainer = document.getElementById("petals-container");
const colors = ["#F7E7CE","#FFE5B4","#FFF0E1","#FAD6BF","#FFDAB9"];

function createPetal() {
  const petal = document.createElement("div");
  petal.classList.add("petal");

  const size = 20 + Math.random() * 20;
  petal.style.width = size + "px";
  petal.style.height = size + "px";
  petal.style.left = Math.random() * 100 + "vw";

  const duration = 6 + Math.random() * 4;
  petal.style.animationDuration = duration + "s";

  petal.innerHTML = `
    <svg viewBox="0 0 64 64" width="${size}" height="${size}">
      <path d="M32,2 C42,20 42,44 32,62 C22,44 22,20 32,2"
      fill="${colors[Math.floor(Math.random()*colors.length)]}" />
    </svg>
  `;

  petalsContainer.appendChild(petal);
  setTimeout(() => petal.remove(), duration * 1000);
}

setInterval(createPetal, 300);


// MAIN LOAD
window.addEventListener("load", function () {

  const splash = document.getElementById("splash-screen");
  const intro = document.getElementById("intro-overlay");
  const music = document.getElementById("weddingMusic");

  let musicStarted = false;

  // Click anywhere to start music
  document.addEventListener("click", function() {
    if (!musicStarted && music) {
      music.volume = 0.5;
      music.play().catch(() => console.log("User interaction required to play audio"));
      musicStarted = true;
    }
  });

  // SPLASH FADE
  if (splash) {
    setTimeout(() => {
      splash.style.transition = "opacity 0.5s ease";
      splash.style.opacity = 0;
      setTimeout(() => splash.remove(), 500);
    }, 3000);
  }

  // INTRO FADE
  if (intro) {
    setTimeout(() => {
      intro.style.transition = "opacity 0.5s ease";
      intro.style.opacity = 0;
      setTimeout(() => {
        intro.remove();
        document.body.style.overflow = "auto";
      }, 500);
    }, 6000);
  }

});