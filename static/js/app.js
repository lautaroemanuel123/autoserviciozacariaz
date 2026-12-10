(() => {
  const tienda = {
    nombre: "Autoservicio Zacarías",
    whatsapp: "" // Opcional: poné tu número sin + ni espacios, ej: "5491112345678"
  };

  const imgBase = "./static/img/";

  const productos = [
    { n: "Arroz largo fino", b: "Gallo", c: "Almacén", d: "Clásico para comidas diarias", mes: true, img: "arroz-largo-fino.jpg" },
    { n: "Arroz", b: "Lucchetti", c: "Almacén", d: "Rinde bien en la compra del mes", mes: true, img: "arroz-lucchetti.jpg" },
    { n: "Fideos spaghetti", b: "Matarazzo", c: "Almacén", d: "Pasta seca tradicional", mes: true, img: "fideos-spaghetti.jpg" },
    { n: "Fideos tirabuzón", b: "Lucchetti", c: "Almacén", d: "Ideal para salsas y guisos", mes: true, img: "fideos-tirabuzon.jpg" },
    { n: "Aceite de girasol", b: "Cocinero", c: "Almacén", d: "Uso diario en cocina", mes: true, img: "aceite-girasol.jpg" },
    { n: "Harina 000", b: "Pureza", c: "Almacén", d: "Básica para panificados y masas", mes: true, img: "harina-000.jpg" },
    { n: "Azúcar", b: "Ledesma", c: "Almacén", d: "Infaltable en la alacena", mes: true, img: "azucar.jpg" },
    { n: "Yerba mate", b: "Playadito", c: "Almacén", d: "Yerba suave para todos los días", mes: true, img: "yerba-playadito.jpg" },
    { n: "Yerba mate", b: "Taragüí", c: "Almacén", d: "Sabor tradicional", mes: true, img: "yerba-taragui.jpg" },
    { n: "Yerba mate", b: "Amanda", c: "Almacén", d: "Rendidora para el mes", mes: true, img: "yerba-amanda.jpg" },
    { n: "Mayonesa", b: "Hellmann's", c: "Almacén", d: "Aderezo clásico", mes: false, img: "mayonesa.jpg" },
    { n: "Ketchup", b: "Hellmann's", c: "Almacén", d: "Para acompañar comidas", mes: false, img: "ketchup.jpg" },
    { n: "Puré de tomate", b: "Arcor", c: "Almacén", d: "Base para salsas y guisos", mes: true, img: "pure-tomate.jpg" },
    { n: "Lentejas", b: "Arcor", c: "Almacén", d: "Legumbre para platos de olla", mes: true, img: "lentejas.jpg" },

    { n: "Coca-Cola", b: "Coca-Cola", c: "Bebidas", d: "Gaseosa cola para compartir", mes: true, img: "coca-cola.jpg" },
    { n: "Sprite", b: "Sprite", c: "Bebidas", d: "Gaseosa lima limón", mes: false, img: "sprite.jpg" },
    { n: "Fanta naranja", b: "Fanta", c: "Bebidas", d: "Gaseosa sabor naranja", mes: false, img: "fanta-naranja.jpg" },
    { n: "Pepsi", b: "Pepsi", c: "Bebidas", d: "Gaseosa cola", mes: true, img: "pepsi.jpg" },
    { n: "Agua mineral", b: "Villavicencio", c: "Bebidas", d: "Agua mineral natural", mes: true, img: "agua-mineral.jpg" },
    { n: "Agua saborizada", b: "Levité", c: "Bebidas", d: "Refrescante para el día", mes: false, img: "agua-saborizada.jpg" },
    { n: "Jugo en polvo", b: "Tang", c: "Bebidas", d: "Rinde litros para la casa", mes: true, img: "jugo-tang.jpg" },
    { n: "Gaseosa", b: "Manaos", c: "Bebidas", d: "Opción económica para el mes", mes: true, img: "gaseosa-manaos.jpg" },
    { n: "Bebida deportiva", b: "Gatorade", c: "Bebidas", d: "Hidratación y rehidratación", mes: false, img: "gatorade.jpg" },

    { n: "Leche entera", b: "La Serenísima", c: "Lácteos", d: "Consumo diario y desayunos", mes: true, img: "leche-entera.jpg" },
    { n: "Leche descremada", b: "Ilolay", c: "Lácteos", d: "Opción descremada", mes: true, img: "leche-descremada.jpg" },
    { n: "Yogur bebible", b: "Yogurísimo", c: "Lácteos", d: "Práctico para merienda", mes: false, img: "yogur-bebible.jpg" },
    { n: "Yogur", b: "Ser", c: "Lácteos", d: "Yogur para todos los días", mes: false, img: "yogur-ser.jpg" },
    { n: "Manteca", b: "La Serenísima", c: "Lácteos", d: "Básico de heladera", mes: true, img: "manteca.jpg" },
    { n: "Queso cremoso", b: "Cremón", c: "Lácteos", d: "Ideal para tartas y comidas", mes: true, img: "queso-cremoso.jpg" },
    { n: "Queso rallado", b: "La Paulina", c: "Lácteos", d: "Para pastas y gratinados", mes: false, img: "queso-rallado.jpg" },

    { n: "Galletitas Oreo", b: "Oreo", c: "Golosinas", d: "Galletitas rellenas de chocolate", mes: false, img: "oreo.jpg" },
    { n: "Pepitos", b: "Bagley", c: "Golosinas", d: "Galletitas con chips de chocolate", mes: false, img: "pepitos.jpg" },
    { n: "Sonrisas", b: "Bagley", c: "Golosinas", d: "Clásicas para la merienda", mes: true, img: "sonrisas.jpg" },
    { n: "Chocolinas", b: "Bagley", c: "Golosinas", d: "Para merienda o postres", mes: true, img: "chocolinas.jpg" },
    { n: "Alfajor", b: "Jorgito", c: "Golosinas", d: "Alfajor clásico", mes: false, img: "alfajor-jorgito.jpg" },
    { n: "Chocolate", b: "Águila", c: "Golosinas", d: "Tableta para repostería o snack", mes: false, img: "chocolate-aguila.jpg" },
    { n: "Caramelos", b: "Sugus", c: "Golosinas", d: "Caramelos masticables", mes: false, img: "caramelos-sugus.jpg" },

    { n: "Detergente", b: "Magistral", c: "Limpieza", d: "Rendimiento para vajilla", mes: true, img: "detergente.jpg" },
    { n: "Lavandina", b: "Ayudín", c: "Limpieza", d: "Limpieza y desinfección del hogar", mes: true, img: "lavandina.jpg" },
    { n: "Jabón en polvo", b: "Ala", c: "Limpieza", d: "Para lavado de ropa mensual", mes: true, img: "jabon-polvo.jpg" },
    { n: "Suavizante", b: "Vivere", c: "Limpieza", d: "Aroma y suavidad para prendas", mes: true, img: "suavizante.jpg" },
    { n: "Limpiador de pisos", b: "Poett", c: "Limpieza", d: "Fragancia para pisos y ambientes", mes: true, img: "limpiador-poett.jpg" },

    { n: "Shampoo", b: "Sedal", c: "Perfumería", d: "Cuidado diario del cabello", mes: true, img: "shampoo.jpg" },
    { n: "Acondicionador", b: "Pantene", c: "Perfumería", d: "Suavidad y desenredo", mes: true, img: "acondicionador.jpg" },
    { n: "Jabón", b: "Dove", c: "Perfumería", d: "Higiene personal diaria", mes: true, img: "jabon-dove.jpg" },
    { n: "Desodorante", b: "Rexona", c: "Perfumería", d: "Protección diaria", mes: true, img: "desodorante.jpg" },
    { n: "Pasta dental", b: "Colgate", c: "Perfumería", d: "Higiene bucal para el mes", mes: true, img: "pasta-dental.jpg" },

    { n: "Helado de chocolate", b: "Grido", c: "Congelados", d: "Postre frío para compartir", mes: false, img: "helado-chocolate.jpg" },
    { n: "Helado de dulce de leche", b: "Grido", c: "Congelados", d: "Clásico helado cremoso", mes: false, img: "helado-ddl.jpg" },
    { n: "Helado de frutilla", b: "Grido", c: "Congelados", d: "Sabor frutal", mes: false, img: "helado-frutilla.jpg" },
    { n: "Bombón helado", b: "Grido", c: "Congelados", d: "Ideal para postre", mes: false, img: "bombon-helado.jpg" },
    { n: "Palitos helados", b: "Grido", c: "Congelados", d: "Para chicos y grandes", mes: false, img: "palitos-helados.jpg" },
    { n: "Torta helada", b: "Grido", c: "Congelados", d: "Para reuniones y cumpleaños", mes: false, img: "torta-helada.jpg" }
  ];

  function buscarElemento(ids) {
    for (const id of ids) {
      const el = document.getElementById(id);
      if (el) return el;
    }
    return null;
  }

  function init() {
    const searchEl = buscarElemento(["search", "buscador", "buscar-producto"]);
    const brandEl = buscarElemento(["brandSelect", "filtro-marca", "marcas"]);
    const catsEl = buscarElemento(["categories", "categorias", "filtro-categorias"]);
    let gridEl = buscarElemento(["products", "catalogo-productos", "productos", "lista-productos"]);
    const totalEl = buscarElemento(["total", "contador-productos"]);
    const soloMesBtn = buscarElemento(["btnSoloMes", "btn-solo-mes"]);
    const limpiarBtn = buscarElemento(["btnLimpiar", "btn-limpiar"]);

    if (!gridEl) {
      const main = document.querySelector("main") || document.body;
      gridEl = document.createElement("div");
      gridEl.id = "products";
      main.appendChild(gridEl);
    }

    let catActiva = "Todos";
    let soloMes = false;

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

    function construirLinkWhatsApp(prod) {
      const texto = `Hola ${tienda.nombre}, quisiera consultar disponibilidad de ${prod.n} (${prod.b}).`;
      const numero = String(tienda.whatsapp || "").replace(/\D+/g, "");
      const base = numero ? `https://wa.me/${numero}` : "https://wa.me/";
      return `${base}?text=${encodeURIComponent(texto)}`;
    }

    function renderVisual(prod) {
      const archivo = typeof prod.img === "string" ? prod.img.trim() : "";
      if (!archivo) {
        return `<div class="sin-foto">Foto no disponible</div>`;
      }
      const src = archivo.startsWith("http") ? archivo : `${imgBase}${encodeURIComponent(archivo)}`;
      return `<img src="${esc(src)}" alt="${esc(`${prod.n} - ${prod.b}`)}" loading="lazy" />`;
    }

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
        btn.textContent = cat;
        btn.addEventListener("click", () => {
          catActiva = cat;
          renderCategorias();
          renderProductos();
        });
        catsEl.appendChild(btn);
      });
    }

    function renderProductos() {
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
        gridEl.innerHTML = `<p class="sin-foto">No hay productos que coincidan con ese filtro.</p>`;
        return;
      }

      const frag = document.createDocumentFragment();
      filtrados.forEach((p) => {
        const card = document.createElement("article");
        card.className = "card";
        card.innerHTML = `
          <div class="card-visual">${renderVisual(p)}</div>
          <span class="badge">${esc(p.c)}${p.mes ? " · MES" : ""}</span>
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
              if (box) box.innerHTML = `<div class="sin-foto">Foto no disponible</div>`;
            },
            { once: true }
          );
        }

        frag.appendChild(card);
      });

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
        soloMesBtn.textContent = soloMes ? "Mostrando: Solo compra del mes" : "Ver solo compra del mes";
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
          soloMesBtn.textContent = "Ver solo compra del mes";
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
