const roles = [
  {
    title: "Sports Broadcaster",
    description: "Sports Broadcaster, presenter & storyteller.",
    image: "https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=2000&q=85",
    focalPoint: "center 42%",
    summary: "Bringing the atmosphere, people and pivotal moments of sport to audiences everywhere.",
    intro: "The buzz before the first whistle. The split-second that changes everything. Live sport is full of stories, and being there to bring them to life is what I love most.",
    details: "As a sports broadcaster and presenter, I connect audiences to the action and the people behind it. I’m drawn to the energy of live events, the detail that makes a match memorable and the voices that deserve to be heard.",
    fact: "Live coverage · Hosting · Storytelling"
  },
  {
    title: "Writer",
    description: "Writer, curious listener & keeper of stories.",
    image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=2000&q=85",
    focalPoint: "center 48%",
    summary: "Finding the words for the people, perspectives and moments behind the score.",
    intro: "A score tells you what happened. A story helps you understand why it mattered — and who made it so.",
    details: "I write about sport with curiosity and care: the people, the context and the small details that stay with you long after the final whistle. Every good story starts by listening closely.",
    fact: "Features · Interviews · Sports stories"
  },
  {
    title: "Creative Entrepreneur",
    description: "Creative Entrepreneur, collaborator & idea person.",
    image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=2000&q=85",
    focalPoint: "center 45%",
    summary: "Turning thoughtful ideas into fresh ways to connect with sport and its communities.",
    intro: "The best ideas happen when different perspectives meet — and when there’s room to try something new.",
    details: "I’m interested in creative projects that bring sport and people together in unexpected ways. From early conversations to collaborative storytelling, I enjoy building ideas with purpose, personality and a point of view.",
    fact: "Creative projects · Partnerships · New ideas"
  }
];

const cardImages = [
  "https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1000&q=85"
];

const hero = document.querySelector(".hero");
const heroImage = document.querySelector(".hero-image");
const heroDescription = document.querySelector(".hero-description");
const heroDots = [...document.querySelectorAll(".hero-dot")];
const roleProgress = document.querySelector(".role-progress i");
const portrait = document.querySelector(".about-photo");
portrait.addEventListener("error", () => {
  portrait.hidden = true;
  document.querySelector(".portrait-placeholder").hidden = false;
});
let activeRole = 0;
let carouselTimer;

function showRole(index) {
  activeRole = (index + roles.length) % roles.length;
  const role = roles[activeRole];
  heroImage.style.backgroundImage = `url("${role.image}")`;
  heroImage.style.backgroundPosition = role.focalPoint;
  heroDescription.textContent = role.description;
  heroDots.forEach((dot, dotIndex) => {
    const active = dotIndex === activeRole;
    dot.classList.toggle("is-active", active);
    dot.setAttribute("aria-pressed", String(active));
  });
  roleProgress.style.width = `${((activeRole + 1) / roles.length) * 100}%`;
}

function startCarousel() {
  window.clearInterval(carouselTimer);
  carouselTimer = window.setInterval(() => showRole(activeRole + 1), 6500);
}

heroDots.forEach((dot, index) => dot.addEventListener("click", () => {
  showRole(index);
  startCarousel();
}));
hero.addEventListener("mouseenter", () => window.clearInterval(carouselTimer));
hero.addEventListener("mouseleave", startCarousel);
hero.addEventListener("focusin", () => window.clearInterval(carouselTimer));
hero.addEventListener("focusout", startCarousel);

let touchStartX = 0;
hero.addEventListener("touchstart", event => {
  touchStartX = event.changedTouches[0].clientX;
  window.clearInterval(carouselTimer);
}, { passive: true });
hero.addEventListener("touchend", event => {
  const distance = event.changedTouches[0].clientX - touchStartX;
  if (Math.abs(distance) > 45) showRole(activeRole + (distance < 0 ? 1 : -1));
  startCarousel();
}, { passive: true });

const workGrid = document.querySelector("#work-grid");
roles.forEach((role, index) => {
  const card = document.createElement("button");
  card.className = "work-card";
  card.type = "button";
  card.style.setProperty("--card-image", `url("${cardImages[index]}")`);
  card.setAttribute("aria-label", `Learn more about ${role.title}`);
  card.innerHTML = `<span class="card-arrow" aria-hidden="true">↗</span><span><h3>${role.title}</h3><p>${role.summary}</p><span class="card-prompt">Explore this side <span aria-hidden="true">→</span></span></span>`;
  card.addEventListener("click", () => openWorkDialog(index));
  workGrid.append(card);
});

const workDialog = document.querySelector("#work-dialog");
const dialogContent = document.querySelector(".dialog-content");
const closeDialogButton = document.querySelector(".dialog-close");

function openWorkDialog(index) {
  const role = roles[index];
  dialogContent.innerHTML = `<section class="dialog-hero" style="background-image:url('${cardImages[index]}')"><p class="eyebrow">Annesha Ghosh</p><h2>${role.title}</h2></section><div class="dialog-body"><p class="dialog-intro">${role.intro}</p><p>${role.details}</p><div class="dialog-facts"><span>${role.fact}</span><span>Open to thoughtful collaborations</span></div><a class="button button-dark dialog-cta" href="about:blank" target="_blank" rel="noopener noreferrer">Know more <span aria-hidden="true">↗</span></a></div>`;
  workDialog.showModal();
  document.body.classList.add("dialog-open");
  closeDialogButton.focus();
}

function closeWorkDialog() {
  workDialog.close();
  document.body.classList.remove("dialog-open");
}

closeDialogButton.addEventListener("click", closeWorkDialog);
workDialog.addEventListener("click", event => {
  if (event.target === workDialog) closeWorkDialog();
});
workDialog.addEventListener("close", () => document.body.classList.remove("dialog-open"));

const logoWindow = document.querySelector(".logo-window");
logoWindow.addEventListener("touchstart", () => logoWindow.classList.add("is-paused"), { passive: true });
logoWindow.addEventListener("touchend", () => {
  window.setTimeout(() => logoWindow.classList.remove("is-paused"), 900);
}, { passive: true });

document.querySelector("#year").textContent = new Date().getFullYear();
showRole(0);
startCarousel();
