document.addEventListener("DOMContentLoaded", () => {
  
  const sidebar = document.getElementById("sidebar");
  const btnMenu = document.getElementById("btnMenu");
  const btnCerrar = document.getElementById("btnCerrar");
  const velo = document.getElementById("velo");
  const escritorio = window.matchMedia("(min-width: 1024px)");

  const abrirBarra = () => {
    sidebar.classList.add("abierto");
    velo.hidden = false;
    document.body.classList.add("sin-scroll");
    btnMenu.setAttribute("aria-expanded", "true");
    btnCerrar.focus();
  };
  const cerrarBarra = () => {
    if (!sidebar.classList.contains("abierto")) return;
    sidebar.classList.remove("abierto");
    velo.hidden = true;
    document.body.classList.remove("sin-scroll");
    btnMenu.setAttribute("aria-expanded", "false");
    if (!escritorio.matches) btnMenu.focus();
  };
  btnMenu.addEventListener("click", abrirBarra);
  btnCerrar.addEventListener("click", cerrarBarra);
  velo.addEventListener("click", cerrarBarra);
  document.addEventListener("keydown", e => { if (e.key === "Escape") cerrarBarra(); });
  sidebar.querySelectorAll("a").forEach(a => a.addEventListener("click", cerrarBarra));
  escritorio.addEventListener("change", e => { if (e.matches) cerrarBarra(); });

  
  const filtros = document.querySelectorAll(".filtro");
  const enlacesCategoria = document.querySelectorAll(".side-nav a[data-filtro]");
  const bloques = document.querySelectorAll(".categoria");

  const alternarCategoria = (bloque, abrir) => {
    const total = bloque.querySelectorAll(".tarjeta").length;
    bloque.classList.toggle("abierta", abrir);
    bloque.querySelector(".categoria-portada").setAttribute("aria-expanded", abrir);
    bloque.querySelector(".categoria-accion span").textContent = abrir ? "Ocultar productos" : "Ver los " + total + " productos";
  };
  const aplicarFiltro = cat => {
    filtros.forEach(f => f.classList.toggle("activo", f.dataset.filtro === cat));
    enlacesCategoria.forEach(a => a.classList.toggle("activo", a.dataset.filtro === cat));
    bloques.forEach(b => {
      b.classList.toggle("oculto", cat !== "todos" && b.dataset.cat !== cat);
      alternarCategoria(b, false);
    });
  };
  bloques.forEach(b => b.querySelector(".categoria-portada").addEventListener("click", () => {
    alternarCategoria(b, !b.classList.contains("abierta"));
  }));
  filtros.forEach(btn => btn.addEventListener("click", () => aplicarFiltro(btn.dataset.filtro)));
  enlacesCategoria.forEach(a => a.addEventListener("click", () => aplicarFiltro(a.dataset.filtro)));

 
  const enlaces = document.querySelectorAll('.side-nav a[href^="#"]:not([data-filtro])');
  if ("IntersectionObserver" in window) {
    const observador = new IntersectionObserver(entradas => {
      entradas.forEach(en => {
        if (!en.isIntersecting) return;
        enlaces.forEach(a => {
          if (a.getAttribute("href") === "#" + en.target.id) a.setAttribute("aria-current", "location");
          else a.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    document.querySelectorAll("main section[id]").forEach(s => observador.observe(s));
  }

  
  const btnTema = document.getElementById("btnTema");
  try {
    const guardado = localStorage.getItem("tema");
    if (guardado) document.documentElement.dataset.tema = guardado;
  } catch (e) { /* sin almacenamiento */ }
  btnTema.addEventListener("click", () => {
    const nuevo = document.documentElement.dataset.tema === "oscuro" ? "claro" : "oscuro";
    document.documentElement.dataset.tema = nuevo;
    try { localStorage.setItem("tema", nuevo); } catch (e) {}
  });

  
  const form = document.getElementById("formContacto");
  const exito = document.getElementById("exito");
  const campos = [
    { id: "nombre", err: "errNombre", validar: v => v.trim().length >= 3 || "Escribe tu nombre (mínimo 3 letras)." },
    { id: "correo", err: "errCorreo", validar: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || "Escribe un correo válido, por ejemplo nombre@correo.com." },
    { id: "mensaje", err: "errMensaje", validar: v => v.trim().length >= 10 || "Cuéntanos un poco más (mínimo 10 caracteres)." }
  ];
  const revisar = c => {
    const input = document.getElementById(c.id);
    const res = c.validar(input.value);
    document.getElementById(c.err).textContent = res === true ? "" : res;
    input.classList.toggle("invalido", res !== true);
    return res === true;
  };

  campos.forEach(c => {
    const input = document.getElementById(c.id);
    input.addEventListener("input", () => { if (input.classList.contains("invalido")) revisar(c); });
  });
  form.addEventListener("submit", e => {
    e.preventDefault();
    exito.textContent = "";
    const todoOk = campos.map(revisar).every(Boolean);
    if (todoOk) {
      exito.textContent = "Mensaje enviado. Te responderemos pronto.";
      form.reset();
    }
  });
});
