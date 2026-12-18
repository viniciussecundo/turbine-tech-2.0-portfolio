// Turbine Tech — interações do site
document.documentElement.classList.add("js");

// Ano no rodapé
const ano = document.getElementById("ano");
if (ano) ano.textContent = new Date().getFullYear();

// Menu mobile
const toggle = document.querySelector(".menu-toggle");
const menu = document.getElementById("menu");
if (toggle && menu) {
  const fechar = () => {
    menu.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Abrir menu");
  };
  toggle.addEventListener("click", () => {
    const aberto = menu.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(aberto));
    toggle.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
  });
  menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", fechar));
  document.addEventListener("keydown", (e) => e.key === "Escape" && fechar());
}

// Faixa animada: duplica o conteúdo para o loop ficar contínuo
const track = document.querySelector(".marquee-track");
if (track) track.innerHTML += track.innerHTML;

// Animação de entrada ao rolar
const reveals = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); }
    }),
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  reveals.forEach((el) => io.observe(el));
} else {
  reveals.forEach((el) => el.classList.add("is-visible"));
}

// Destaca o item do menu da seção visível
const links = [...document.querySelectorAll('.main-nav a[href^="#"]')];
const secoes = links.map((l) => document.querySelector(l.getAttribute("href"))).filter(Boolean);
if ("IntersectionObserver" in window && secoes.length) {
  const navIo = new IntersectionObserver(
    (entries) => entries.forEach((en) => {
      if (en.isIntersecting) {
        links.forEach((l) => l.classList.toggle("is-active", l.getAttribute("href") === "#" + en.target.id));
      }
    }),
    { rootMargin: "-45% 0px -50% 0px" }
  );
  secoes.forEach((s) => navIo.observe(s));
}
