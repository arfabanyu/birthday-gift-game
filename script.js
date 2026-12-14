const start = document.querySelector(".start-button");
const startButton = document.querySelector(".start-celebration");
const inviteButton = document.querySelector(".invite-friends");
const inviteDoneButton = document.querySelector(".invite-done");
const inviteBox = document.querySelector(".invite-box");
const ammu = document.querySelector(".ammu");
const checkboxes = document.querySelectorAll('.invite-box input[type="checkbox"]');
const music = document.querySelector(".birthday-backsound");
const bday = document.querySelector("#bday");
const cry = document.querySelector("#cry");
const card = document.querySelector(".kartu-ucapan");
const cardContainer = document.querySelector(".kartu-ucapan .container");
const colors = ["#ff4d6d", "#ffd166", "#06d6a0", "#118ab2", "#c77dff", "#ff8fab"];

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
  const total = checkboxes.length;

  setTimeout(() => {
    if (invited.length === 0) {
      cry.play();
      setTimeout(
        () =>
          showCard(
            "Sad Ending",
            "Nobody was invited... Ammu is celebrating alone. Go back and invite some friends!"
          ),
        5000
      );
      return;
    }
    bday.play();
    ammu.classList.add("dance");
    invited.forEach((c) => imageFor(c).classList.add("dance"));
    setTimeout(() => {
      if (invited.length === total) {
        showCard(
          "Happy Ending",
          "Happy 22nd birthday Ammu! Everyone came to celebrate you. Wishing you a long, healthy, happy and successful year ahead!"
        );
      } else {
        showCard(
          "Almost Happy Ending",
          `${invited.length} of ${total} friends made it to the party! The rest are sulking at home because they weren't invited.`
        );
      }
    }, 5000);
  }, 2000);
});

inviteButton.addEventListener("click", () => inviteBox.classList.toggle("kotak-undang-active"));
inviteDoneButton.addEventListener("click", () => inviteBox.classList.toggle("kotak-undang-active"));

// balloons rising up the screen
const stringSvg =
  '<svg class="balloon-string" viewBox="0 0 20 70"><path d="M10 0 C2 12 18 22 10 35 C2 48 18 58 10 70" fill="none" stroke="rgba(0,0,0,0.35)" stroke-width="1.5"/></svg>';
function releaseBalloons(count) {
  for (let i = 0; i < count; i++) {
    const b = document.createElement("div");
    b.className = "balloon";
    b.style.left = Math.random() * 92 + "vw";
    b.style.setProperty("--c", colors[i % colors.length]);
    b.style.animationDuration = 5 + Math.random() * 4 + "s";
    b.style.animationDelay = Math.random() * 2 + "s";
    const scale = 0.8 + Math.random() * 0.5;
    const face =
      Math.random() < 0.6
        ? '<div class="balloon-face"><div class="balloon-smile"></div><div class="balloon-cheeks"></div></div>'
        : "";
    b.innerHTML = `<div class="balloon-sway" style="scale:${scale};animation-delay:-${Math.random() * 2}s"><div class="balloon-body">${face}</div>${stringSvg}</div>`;
    document.body.append(b);
    b.addEventListener("animationend", (e) => {
      if (e.animationName === "balloon-rise") b.remove();
    });
  }
}

// confetti trail behind the mouse / finger
let lastConfetti = 0;
function dropConfetti(x, y) {
  const now = Date.now();
  if (now - lastConfetti < 30) return; // limit how many pieces are made
  lastConfetti = now;
  for (let i = 0; i < 3; i++) {
    const c = document.createElement("span");
    c.className = "confetti";
    c.style.left = x + "px";
    c.style.top = y + "px";
    c.style.background = colors[Math.floor(Math.random() * colors.length)];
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
