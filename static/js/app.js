(() => {
  const tienda = {
    nombre: "Autoservicio Zacarías",
    whatsapp: "" // Opcional: poné tu número con código de país, ej: "5491112345678"
  };

  const imgBase = "./static/img/";

  const ICONOS_CATEGORIA = {
    "Todos": "🛍️",
    "Almacén": "🛒",
    "Bebidas": "🥤",
    "Lácteos": "🥛",
    "Golosinas": "🍪",
    "Limpieza": "🧼",
    "Perfumería": "🧴",
    "Congelados": "🍨"
  };

  const productos = [
    { n: "Arroz largo fino", b: "Gallo", c: "Almacén", d: "Clásico para comidas diarias · 1 kg", mes: true, oferta: true, img: "arroz-largo-fino.jpg" },
    { n: "Arroz", b: "Lucchetti", c: "Almacén", d: "Rinde bien en la compra del mes", mes: true, oferta: false, img: "arroz-lucchetti.jpg" },
    { n: "Fideos spaghetti", b: "Matarazzo", c: "Almacén", d: "Pasta seca tradicional · 500 g", mes: true, oferta: false, img: "fideos-spaghetti.jpg" },
    { n: "Fideos tirabuzón", b: "Lucchetti", c: "Almacén", d: "Ideal para salsas y guisos · 500 g", mes: true, oferta: false, img: "fideos-tirabuzon.jpg" },
    { n: "Aceite de girasol", b: "Cocinero", c: "Almacén", d: "Uso diario en cocina", mes: true, oferta: true, img: "aceite-girasol.jpg" },
    { n: "Harina 000", b: "Pureza", c: "Almacén", d: "Básica para panificados y masas · 1 kg", mes: true, oferta: false, img: "harina-000.jpg" },
    { n: "Azúcar", b: "Ledesma", c: "Almacén", d: "Infaltable en la alacena · 1 kg", mes: true, oferta: false, img: "azucar.jpg" },
    { n: "Yerba mate", b: "Playadito", c: "Almacén", d: "Yerba suave para todos los días · 1 kg", mes: true, oferta: true, img: "yerba-playadito.jpg" },
    { n: "Yerba mate", b: "Taragüí", c: "Almacén", d: "Sabor tradicional · 1 kg", mes: true, oferta: false, img: "yerba-taragui.jpg" },
    { n: "Yerba mate", b: "Amanda", c: "Almacén", d: "Rendidora para el mes · 1 kg", mes: true, oferta: false, img: "yerba-amanda.jpg" },
    { n: "Mayonesa", b: "Hellmann's", c: "Almacén", d: "Aderezo clásico", mes: false, oferta: false, img: "mayonesa.jpg" },
    { n: "Ketchup", b: "Hellmann's", c: "Almacén", d: "Para acompañar comidas", mes: false, oferta: false, img: "ketchup.jpg" },
    { n: "Puré de tomate", b: "Arcor", c: "Almacén", d: "Base para salsas y guisos", mes: true, oferta: false, img: "pure-tomate.jpg" },
    { n: "Lentejas", b: "Arcor", c: "Almacén", d: "Legumbre para platos de olla", mes: true, oferta: false, img: "lentejas.jpg" },

    { n: "Coca-Cola", b: "Coca-Cola", c: "Bebidas", d: "Gaseosa cola para compartir", mes: true, oferta: true, img: "coca-cola.jpg" },
    { n: "Sprite", b: "Sprite", c: "Bebidas", d: "Gaseosa lima limón", mes: false, oferta: false, img: "sprite.jpg" },
    { n: "Fanta naranja", b: "Fanta", c: "Bebidas", d: "Gaseosa sabor naranja", mes: false, oferta: false, img: "fanta-naranja.jpg" },
    { n: "Pepsi", b: "Pepsi", c: "Bebidas", d: "Gaseosa cola", mes: true, oferta: false, img: "pepsi.jpg" },
    { n: "Agua mineral", b: "Villavicencio", c: "Bebidas", d: "Agua mineral natural", mes: true, oferta: false, img: "agua-mineral.jpg" },
    { n: "Agua saborizada", b: "Levité", c: "Bebidas", d: "Refrescante para el día", mes: false, oferta: false, img: "agua-saborizada.jpg" },
    { n: "Jugo en polvo", b: "Tang", c: "Bebidas", d: "Rinde litros para la casa", mes: true, oferta: false, img: "jugo-tang.jpg" },
    { n: "Gaseosa", b: "Manaos", c: "Bebidas", d: "Opción económica para el mes", mes: true, oferta: false, img: "gaseosa-manaos.jpg" },
    { n: "Bebida deportiva", b: "Gatorade", c: "Bebidas", d: "Hidratación y rehidratación", mes: false, oferta: false, img: "gatorade.jpg" },

    { n: "Leche entera", b: "La Serenísima", c: "Lácteos", d: "Consumo diario y desayunos", mes: true, oferta: false, img: "leche-entera.jpg" },
    { n: "Leche descremada", b: "Ilolay", c: "Lácteos", d: "Opción descremada", mes: true, oferta: false, img: "leche-descremada.jpg" },
    { n: "Yogur bebible", b: "Yogurísimo", c: "Lácteos", d: "Práctico para merienda", mes: false, oferta: false, img: "yogur-bebible.jpg" },
    { n: "Yogur", b: "Ser", c: "Lácteos", d: "Yogur para todos los días", mes: false, oferta: false, img: "yogur-ser.jpg" },
    { n: "Manteca", b: "La Serenísima", c: "Lácteos", d: "Básico de heladera", mes: true, oferta: false, img: "manteca.jpg" },
    { n: "Queso cremoso", b: "Cremón", c: "Lácteos", d: "Ideal para tartas y comidas", mes: true, oferta: false, img: "queso-cremoso.jpg" },
    { n: "Queso rallado", b: "La Paulina", c: "Lácteos", d: "Para pastas y gratinados", mes: false, oferta: false, img: "queso-rallado.jpg" },

    { n: "Galletitas Oreo", b: "Oreo", c: "Golosinas", d: "Galletitas rellenas de chocolate", mes: false, oferta: false, img: "oreo.jpg" },
    { n: "Pepitos", b: "Bagley", c: "Golosinas", d: "Galletitas con chips de chocolate", mes: false, oferta: false, img: "pepitos.jpg" },
    { n: "Sonrisas", b: "Bagley", c: "Golosinas", d: "Clásicas para la merienda", mes: true, oferta: false, img: "sonrisas.jpg" },
    { n: "Chocolinas", b: "Bagley", c: "Golosinas", d: "Para merienda o postres", mes: true, oferta: false, img: "chocolinas.jpg" },
    { n: "Alfajor", b: "Jorgito", c: "Golosinas", d: "Alfajor clásico", mes: false, oferta: false, img: "alfajor-jorgito.jpg" },
    { n: "Chocolate", b: "Águila", c: "Golosinas", d: "Tableta para repostería o snack", mes: false, oferta: false, img: "chocolate-aguila.jpg" },
    { n: "Caramelos", b: "Sugus", c: "Golosinas", d: "Caramelos masticables", mes: false, oferta: false, img: "caramelos-sugus.jpg" },

    { n: "Detergente", b: "Magistral", c: "Limpieza", d: "Alto rendimiento para vajilla", mes: true, oferta: false, img: "detergente.jpg" },
    { n: "Lavandina", b: "Ayudín", c: "Limpieza", d: "Limpieza y desinfección del hogar", mes: true, oferta: false, img: "lavandina.jpg" },
    { n: "Jabón en polvo", b: "Ala", c: "Limpieza", d: "Para lavado de ropa mensual", mes: true, oferta: false, img: "jabon-polvo.jpg" },
    { n: "Suavizante", b: "Vivere", c: "Limpieza", d: "Aroma y suavidad para prendas", mes: true, oferta: false, img: "suavizante.jpg" },
    { n: "Limpiador de pisos", b: "Poett", c: "Limpieza", d: "Fragancia para pisos y ambientes", mes: true, oferta: false, img: "limpiador-poett.jpg" },

    { n: "Shampoo", b: "Sedal", c: "Perfumería", d: "Cuidado diario del cabello", mes: true, oferta: false, img: "shampoo.jpg" },
    { n: "Acondicionador", b: "Pantene", c: "Perfumería", d: "Suavidad y desenredo", mes: true, oferta: false, img: "acondicionador.jpg" },
    { n: "Jabón", b: "Dove", c: "Perfumería", d: "Higiene personal diaria", mes: true, oferta: false, img: "jabon-dove.jpg" },
    { n: "Desodorante", b: "Rexona", c: "Perfumería", d: "Protección diaria", mes: true, oferta: false, img: "desodorante.jpg" },
    { n: "Pasta dental", b: "Colgate", c: "Perfumería", d: "Higiene bucal para el mes", mes: true, oferta: false, img: "pasta-dental.jpg" },

    { n: "Helado de chocolate", b: "Grido", c: "Congelados", d: "Postre frío para compartir", mes: false, oferta: false, img: "helado-chocolate.jpg" },
    { n: "Helado de dulce de leche", b: "Grido", c: "Congelados", d: "Clásico helado cremoso", mes: false, oferta: false, img: "helado-ddl.jpg" },
    { n: "Helado de frutilla", b: "Grido", c: "Congelados", d: "Sabor frutal", mes: false, oferta: false, img: "helado-frutilla.jpg" },
    { n: "Bombón helado", b: "Grido", c: "Congelados", d: "Ideal para postre", mes: false, oferta: false, img: "bombon-helado.jpg" },
    { n: "Palitos helados", b: "Grido", c: "Congelados", d: "Para chicos y grandes", mes: false, oferta: false, img: "palitos-helados.jpg" },
    { n: "Torta helada", b: "Grido", c: "Congelados", d: "Para reuniones y cumpleaños", mes: false, oferta: false, img: "torta-helada.jpg" }
  ];

  const norm = (s) =>
    String(s || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .trim();

  const esc = (s) =>
    String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");

  function iconoProducto(prod) {
    const t = norm(`${prod.n} ${prod.c}`);
    if (t.includes("arroz")) return "🍚";
    if (t.includes("fideos")) return "🍝";
    if (t.includes("harina")) return "🌾";
    if (t.includes("azucar")) return "🍬";
    if (t.includes("aceite")) return "🫗";
    if (t.includes("yerba")) return "🧉";
    if (t.includes("mayonesa") || t.includes("ketchup") || t.includes("tomate")) return "🥫";
    if (t.includes("lentejas")) return "🫘";
    if (t.includes("agua")) return "💧";
    if (t.includes("gaseosa") || t.includes("coca") || t.includes("sprite") || t.includes("fanta") || t.includes("pepsi") || t.includes("jugo") || t.includes("gatorade")) return "🥤";
    if (t.includes("leche") || t.includes("yogur")) return "🥛";
    if (t.includes("manteca") || t.includes("queso")) return "🧀";
    if (t.includes("galletitas") || t.includes("oreo") || t.includes("pepitos") || t.includes("sonrisas") || t.includes("chocolinas")) return "🍪";
    if (t.includes("alfajor") || t.includes("chocolate") || t.includes("caramelos")) return "🍫";
    if (t.includes("detergente") || t.includes("lavandina") || t.includes("jabon en polvo") || t.includes("suavizante") || t.includes("limpiador")) return "🧽";
    if (t.includes("shampoo") || t.includes("acondicionador") || t.includes("jabon") || t.includes("desodorante") || t.includes("pasta dental")) return "🧴";
    if (t.includes("helado") || t.includes("bombon") || t.includes("palitos") || t.includes("torta helada")) return "🍨";
    return ICONOS_CATEGORIA[prod.c] || "🛍️";
  }

  function placeholderHTML(prod) {
    return `
      <div class="visual-placeholder">
        <span class="visual-emoji">${iconoProducto(prod)}</span>
        <span class="visual-sub">${esc(prod.b)}</span>
      </div>
    `;
  }

  function construirLinkWhatsApp(prod) {
    const texto = `Hola ${tienda.nombre}, quisiera consultar disponibilidad y precio de ${prod.n} (${prod.b}).`;
    const numero = String(tienda.whatsapp || "").replace(/\D+/g, "");
    const base = numero ? `https://wa.me/${numero}` : "https://wa.me/";
    return `${base}?text=${encodeURIComponent(texto)}`;
  }

  function crearTarjeta(p, esOferta = false) {
    const card = document.createElement("article");
    card.className = "card";
    const archivo = typeof p.img === "string" ? p.img.trim() : "";
    const visual = archivo
      ? `<img src="${esc(`${imgBase}${encodeURIComponent(archivo)}`)}" alt="${esc(`${p.n} - ${p.b}`)}" loading="lazy" />`
      : placeholderHTML(p);

    const etiqueta = esOferta ? "OFERTA DEL MES" : `${esc(p.c)}${p.mes ? " · MES" : ""}`;

    card.innerHTML = `
      <div class="card-visual">${visual}</div>
      <span class="badge">${etiqueta}</span>
      <h3>${esc(p.n)}</h3>
      <div class="card-brand">${esc(p.b)}</div>
      <p>${esc(p.d)}</p>
      <div class="card-foot">
        <a class="btn-consultar" href="${esc(construirLinkWhatsApp(p))}" target="_blank" rel="noopener noreferrer">Consultar disponibilidad</a>
      </div>
    `;

    const img = card.querySelector(".card-visual img");
    if (img) {
      img.addEventListener(
        "error",
        () => {
          const box = img.parentElement;
          if (box) box.innerHTML = placeholderHTML(p);
        },
        { once: true }
      );
    }

    return card;
  }

  function init() {
    const searchEl = document.getElementById("search");
    const brandEl = document.getElementById("brandSelect");
    const catsEl = document.getElementById("categories");
    const gridEl = document.getElementById("products");
    const ofertasEl = document.getElementById("ofertasGrid");
    const totalEl = document.getElementById("total");
    const soloMesBtn = document.getElementById("btnSoloMes");
    const limpiarBtn = document.getElementById("btnLimpiar");
    const waGeneralBtn = document.getElementById("btnWhatsappGeneral");

    if (waGeneralBtn) {
      const numero = String(tienda.whatsapp || "").replace(/\D+/g, "");
      const base = numero ? `https://wa.me/${numero}` : "https://wa.me/";
      waGeneralBtn.href = `${base}?text=${encodeURIComponent(`Hola ${tienda.nombre}, quisiera hacer una consulta.`)}`;
    }

    if (ofertasEl) {
      const destacadas = productos.filter((p) => p.oferta);
      ofertasEl.innerHTML = "";
      destacadas.forEach((p) => ofertasEl.appendChild(crearTarjeta(p, true)));
    }

    let catActiva = "Todos";
    let soloMes = false;

    function poblarMarcas() {
      if (!brandEl) return;
      brandEl.innerHTML = `<option value="Todas">Todas las marcas</option>`;
      const marcas = [...new Set(productos.map((p) => p.b))].sort((a, b) => a.localeCompare(b));
      marcas.forEach((m) => {
        const opt = document.createElement("option");
        opt.value = m;
        opt.textContent = m;
        brandEl.appendChild(opt);
      });
    }

    function renderCategorias() {
      if (!catsEl) return;
      const categorias = ["Todos", ...new Set(productos.map((p) => p.c))];
      catsEl.innerHTML = "";
      categorias.forEach((cat) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "cat-btn" + (cat === catActiva ? " active" : "");
        btn.textContent = `${ICONOS_CATEGORIA[cat] || "📦"} ${cat}`;
        btn.addEventListener("click", () => {
          catActiva = cat;
          renderCategorias();
          renderProductos();
          const secProd = document.getElementById("productos");
          if (secProd && cat !== "Todos") {
            secProd.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        });
        catsEl.appendChild(btn);
      });
    }

    function renderProductos() {
      if (!gridEl) return;
      const q = norm(searchEl ? searchEl.value : "");
      const marca = brandEl ? brandEl.value : "Todas";

      const filtrados = productos.filter((p) => {
        const okCat = catActiva === "Todos" || p.c === catActiva;
        const okMarca = marca === "Todas" || p.b === marca;
        const okMes = !soloMes || Boolean(p.mes);
        const okTxt = !q || norm(`${p.n} ${p.b} ${p.c} ${p.d}`).includes(q);
        return okCat && okMarca && okMes && okTxt;
      });

      if (totalEl) totalEl.textContent = `${filtrados.length} productos`;
      gridEl.innerHTML = "";

      if (!filtrados.length) {
        gridEl.innerHTML = `<p class="visual-sub">No hay productos que coincidan con ese filtro.</p>`;
        return;
      }

      const frag = document.createDocumentFragment();
      filtrados.forEach((p) => frag.appendChild(crearTarjeta(p, false)));
      gridEl.appendChild(frag);
    }

    poblarMarcas();
    renderCategorias();
    renderProductos();

    if (searchEl) searchEl.addEventListener("input", renderProductos);
    if (brandEl) brandEl.addEventListener("change", renderProductos);

    if (soloMesBtn) {
      soloMesBtn.addEventListener("click", () => {
        soloMes = !soloMes;
        soloMesBtn.classList.toggle("active", soloMes);
        soloMesBtn.textContent = soloMes ? "Mostrando: Solo compra del mes" : "Solo compra del mes";
        renderProductos();
      });
    }

    if (limpiarBtn) {
      limpiarBtn.addEventListener("click", () => {
        catActiva = "Todos";
        soloMes = false;
        if (searchEl) searchEl.value = "";
        if (brandEl) brandEl.value = "Todas";
        if (soloMesBtn) {
          soloMesBtn.classList.remove("active");
          soloMesBtn.textContent = "Solo compra del mes";
        }
        renderCategorias();
        renderProductos();
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
