// Apparitions au défilement et texte qui s'éclaire.
const calme = matchMedia("(prefers-reduced-motion: reduce)").matches;
const vus = new IntersectionObserver((l) => l.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("vu"); vus.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
document.querySelectorAll("[data-entree]").forEach((e) => vus.observe(e));
const mots = [...document.querySelectorAll(".manifeste span")], barre = document.querySelector(".avance"), pile = [...document.querySelectorAll(".panneau")];
let attente = false;
const suivre = () => {
  attente = false; const h = innerHeight;
  barre.style.transform = `scaleX(${scrollY / Math.max(document.documentElement.scrollHeight - h, 1)})`;
  if (calme) return;
  if (mots.length) { const b = mots[0].parentElement.getBoundingClientRect(), p = (h * 0.86 - b.top) / (b.height + h * 0.36); mots.forEach((m, i) => m.style.setProperty("--l", Math.min(Math.max(p * mots.length - i, 0), 1))); }
  pile.forEach((p, i) => { const s = pile[i + 1]; if (s) p.firstElementChild.style.setProperty("--r", Math.min(Math.max(1 - s.getBoundingClientRect().top / h, 0), 1)); });
};
addEventListener("scroll", () => { if (!attente) { attente = true; requestAnimationFrame(suivre); } }, { passive: true });
addEventListener("resize", suivre); suivre();
