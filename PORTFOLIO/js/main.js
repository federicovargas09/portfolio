function interpolar(a, b, t) {
  return a + (b - a) * t;
}

function actualizarColorFondo() {
  const scrollTop = window.scrollY;
  const alturaTotal = document.documentElement.scrollHeight - window.innerHeight;

  let progreso = scrollTop / alturaTotal;
  progreso = Math.min(Math.max(progreso, 0), 1);

  let r, g, b;

  if (progreso <= 0.5) {
    const t = progreso * 2;
    r = interpolar(29, 75, t);
    g = interpolar(157, 85, t);
    b = interpolar(236, 99, t);
  } else {
    const t = (progreso - 0.5) * 2;
    r = interpolar(75, 0, t);
    g = interpolar(85, 0, t);
    b = interpolar(99, 0, t);
  }

  document.body.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
}

window.addEventListener("scroll", actualizarColorFondo);
window.addEventListener("load", actualizarColorFondo);

const navToggle = document.querySelector(".nav-toggle");
const navList = document.querySelector(".nav-list");

if (navToggle && navList) {
  navToggle.addEventListener("click", () => {
    navList.classList.toggle("nav-abierto");
  });

  navList.addEventListener("click", (e) => {
    if (e.target.tagName === "A") {
      navList.classList.remove("nav-abierto");
    }
  });
}

const secciones = document.querySelectorAll(".seccion-revelar");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.2,
  }
);

secciones.forEach((seccion) => observer.observe(seccion));

const seccionesConId = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-list a");

function actualizarNavActiva() {
  let scrollPos = window.scrollY + window.innerHeight / 3;

  seccionesConId.forEach((section) => {
    const top = section.offsetTop;
    const height = section.offsetHeight;
    const id = section.getAttribute("id");

    if (scrollPos >= top && scrollPos < top + height) {
      navLinks.forEach((link) => {
        link.classList.toggle(
          "activo",
          link.getAttribute("href") === `#${id}`
        );
      });
    }
  });
}

window.addEventListener("scroll", actualizarNavActiva);
window.addEventListener("load", actualizarNavActiva);

const yearSpan = document.getElementById("year");
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}
