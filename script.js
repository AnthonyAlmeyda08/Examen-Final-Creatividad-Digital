/* ==========================
   MENU MOVIL
========================== */

const menuBtn = document.querySelector(".menu-btn");
const nav = document.querySelector("nav");

if (menuBtn) {
  menuBtn.addEventListener("click", () => {
    nav.classList.toggle("activo");
  });
}

/* ==========================
   CERRAR MENU AL SELECCIONAR
========================== */

const enlaces = document.querySelectorAll("nav a");

enlaces.forEach((enlace) => {
  enlace.addEventListener("click", () => {
    nav.classList.remove("activo");
  });
});

/* ==========================
   ANIMACIONES AL SCROLL
========================== */

const elementos = document.querySelectorAll(
  ".tarjeta, .practica, .bloque-visual, .cta",
);

const observador = new IntersectionObserver(
  (entradas) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        entrada.target.classList.add("mostrar");
      }
    });
  },
  {
    threshold: 0.2,
  },
);

elementos.forEach((elemento) => {
  observador.observe(elemento);
});

/* ==========================
   BOTON COMENZAR AHORA
========================== */

const botonInicio = document.querySelector(".cta .boton");

if (botonInicio) {
  botonInicio.addEventListener("click", (e) => {
    e.preventDefault();

    alert(
      "La IA es una herramienta de apoyo. Aprende, analiza y crea tus propias conclusiones.",
    );

    document.querySelector("#inicio").scrollIntoView({
      behavior: "smooth",
    });
  });
}

/* ==========================
   MODO OSCURO
========================== */

const botonModo = document.querySelector(".modo");

if (botonModo) {
  botonModo.addEventListener("click", () => {
    document.body.classList.toggle("oscuro");

    if (document.body.classList.contains("oscuro")) {
      botonModo.textContent = "☀️";
    } else {
      botonModo.textContent = "🌙";
    }
  });
}
