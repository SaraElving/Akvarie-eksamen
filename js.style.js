/* Oplysninger om den første fisk */
const fisk1 = {
    navn: "fisk1",
    info: "Fisk, der stammer fra den mystiske sø ...",
    image: "Christianfisk.png",
    xPos: 400,
    yPos: 150,
    speed: 12
}

/* Oplysninger om den anden fisk */
const fisk2 = {
    navn: "fisk1",
    info: "Fisk, der stammer fra den mystiske sø ...",
    image: "Christianfisk.png",
    xPos: 200,
    yPos: 150,
    speed: 12
}

/* Oplysninger om den tredje fisk */
const fisk3 = {
    navn: "fisk1",
    info: "Fisk, der stammer fra den mystiske sø ...",
    image: "Christianfisk.png",
    xPos: -200,
    yPos: 150,
    speed: 12
}

/* Oplysninger om den fjerde fisk */
const fisk4 = {
    navn: "fisk1",
    info: "Fisk, der stammer fra den mystiske sø ...",
    image: "Christianfisk.png",
    xPos: -400,
    yPos: 150,
    speed: 12
}

/* Gennemgår lydknapperne 1 til 4 */
for (let number = 1; number <= 4; number++) {
  // Finder knappen og dens lyd på siden
  const button = document.getElementById(`lydknap${number}`);
  const audio = document.getElementById(`voice${number}`);

  // Afspiller lyden fra starten ved klik
  if (button && audio) {
    button.addEventListener("click", () => {
      audio.currentTime = 0;
      audio.play();
    });
  }
}

/* Jonas' fisk går videre, når animationen slutter */
const jonasFish = document.querySelector(".fisk5");

if (jonasFish) {
  jonasFish.addEventListener("animationend", () => {
    window.location.href = "Fisk2side.html";
  }, { once: true });
}

/* Christians fisk går videre, når animationen slutter */
const christianFish = document.querySelector(".fisk6");

if (christianFish) {
  christianFish.addEventListener("animationend", () => {
    window.location.href = "Fisk1side.html";
  }, { once: true });
}

/* Saras fisk går videre, når animationen slutter */
const saraFish = document.querySelector(".fisk7");

if (saraFish) {
  saraFish.addEventListener("animationend", () => {
    window.location.href = "Fisk3side.html";
  }, { once: true });
}

/* Yasmins fisk går videre, når animationen slutter */
const yasminFish = document.querySelector(".fisk8");

if (yasminFish) {
  yasminFish.addEventListener("animationend", () => {
    window.location.href = "Fisk4side.html";
  }, { once: true });
}