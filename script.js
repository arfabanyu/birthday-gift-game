const start = document.querySelector(".start-button");
const startButton = document.querySelector(".start-celebration");
const inviteButton = document.querySelector(".invite-friends");
const inviteDoneButton = document.querySelector(".invite-done");
const inviteBox = document.querySelector(".invite-box");
const ammu = document.querySelector(".ammu");
const checkboxes = document.querySelectorAll('.invite-box input[type="checkbox"]');
const music = document.querySelector(".birthday-backsound");
const bday = document.querySelector("#bday");
const card = document.querySelector(".kartu-ucapan");
const cardContainer = document.querySelector(".kartu-ucapan .container");

const imageFor = (checkbox) => document.querySelector(".party ." + checkbox.value);

// show/hide a friend's picture when ticked
checkboxes.forEach((checkbox) => {
  checkbox.addEventListener("change", () => {
    imageFor(checkbox).classList.toggle("visible", checkbox.checked);
  });
});

function showCard(title, message) {
  card.style.display = "block";
  cardContainer.innerHTML = "";
  const h1 = document.createElement("h1");
  h1.textContent = title;
  const p = document.createElement("p");
  p.textContent = message;
  const btn = document.createElement("button");
  btn.textContent = "Back";
  btn.addEventListener("click", () => window.location.reload());
  cardContainer.append(h1, p, btn);
}

startButton.addEventListener("click", () => {
  start.style.display = "none";
  music.muted = true;
  releaseBalloons(25);

  const invited = [...checkboxes].filter((c) => c.checked);

  setTimeout(() => {
    bday.play();
    ammu.classList.add("dance");
    invited.forEach((c) => imageFor(c).classList.add("dance"));
    setTimeout(() => {
      showCard(
        "Happy 22nd Birthday Ammu! 🥳🥳🎉🎉",
        "Thank you so much for always being a wonderful person and a reliable friend that you are. It's always so lovely to be celebrating you! 🥂🎊 We are missing it this year so here's a virtual celebration from us 🎂🎈 Wishing you a healthy year ahead (you better slow down with the monsters and red bulls 🤥) with lots of love, happiness, and funny memories 💕💃🏻"
      );
    }, 5000);
  }, 2000);
});

inviteButton.addEventListener("click", () => inviteBox.classList.toggle("kotak-undang-active"));
inviteDoneButton.addEventListener("click", () => inviteBox.classList.toggle("kotak-undang-active"));

// balloons rising up the screen
const balloonColors = ["#1e88e5", "#fdd835", "#8e24aa", "#ff6d00", "#e53935", "#43a047", "#ec407a"];
const stringSvg =
  '<svg class="balloon-string" viewBox="0 0 14 30"><path d="M7 0 C1 6 13 10 7 16 C2 21 10 25 6 30" fill="none" stroke="rgba(0,0,0,0.35)" stroke-width="1.3"/></svg>';
function releaseBalloons(count) {
  for (let i = 0; i < count; i++) {
    const b = document.createElement("div");
    b.className = "balloon";
    b.style.left = Math.random() * 92 + "vw";
    b.style.setProperty("--c", balloonColors[i % balloonColors.length]);
    b.style.animationDuration = 5 + Math.random() * 4 + "s";
    b.style.animationDelay = Math.random() * 2 + "s";
    const scale = 0.8 + Math.random() * 0.5;
    b.innerHTML = `<div class="balloon-sway" style="scale:${scale};animation-delay:-${Math.random() * 2}s"><div class="balloon-body"></div>${stringSvg}</div>`;
    document.body.append(b);
    b.addEventListener("animationend", (e) => {
      if (e.animationName === "balloon-rise") b.remove();
    });
  }
}

// confetti trail behind the mouse / finger
let lastConfetti = 0;
const confettiShapes = ["rect", "circle", "triangle", "star", "heart", "streamer", "sparkle", "sparkle"];
const confettiColors = ["#ff4d6d", "#ffd166", "#06d6a0", "#118ab2", "#c77dff", "#ff8fab", "#ffd700", "#7bdff2"];
function dropConfetti(x, y) {
  const now = Date.now();
  if (now - lastConfetti < 30) return; // limit how many pieces are made
  lastConfetti = now;
  for (let i = 0; i < 3; i++) {
    const c = document.createElement("span");
    const shape = confettiShapes[Math.floor(Math.random() * confettiShapes.length)];
    c.className = "confetti " + shape;
    c.style.left = x + Math.random() * 16 - 8 + "px";
    c.style.top = y + Math.random() * 16 - 8 + "px";
    c.style.background = confettiColors[Math.floor(Math.random() * confettiColors.length)];
    c.style.setProperty("--drift", Math.random() * 80 - 40 + "px");
    c.style.setProperty("--spin", Math.random() * 720 + "deg");
    document.body.append(c);
    c.addEventListener("animationend", () => c.remove());
  }
}
document.addEventListener("mousemove", (e) => dropConfetti(e.clientX, e.clientY));
document.addEventListener(
  "touchmove",
  (e) => dropConfetti(e.touches[0].clientX, e.touches[0].clientY),
  { passive: true }
);
