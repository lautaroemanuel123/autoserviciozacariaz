(() => {
  const data = Array.isArray(window.PRODUCTOS_INICIALES) ? window.PRODUCTOS_INICIALES : [];
  const tienda = window.TIENDA_INFO || { nombre: "Autoservicio Zacarías", whatsapp: "" };
  const imgBase = window.IMG_BASE_URL || "/static/img/";

  const searchEl = document.getElementById("search");
  const brandEl = document.getElementById("brandSelect");
  const catsEl = document.getElementById("categories");
  const gridEl = document.getElementById("products");
  const totalEl = document.getElementById("total");
  const soloMesBtn = document.getElementById("btnSoloMes");
  const limpiarBtn = document.getElementById("btnLimpiar");

  let catActiva = "Todos";
  let soloMes = false;

  const ICONOS_CATEGORIA = {
    "Almacén": "🛒",
    "Bebidas": "🥤",
    "Lácteos": "🥛",
    "Golosinas": "🍪",
    "Limpieza": "🧼",
    "Perfumería": "🧴",
    "Congelados": "🍨"
  };

  function iconoProducto(prod) {
    const t = `${prod.n} ${prod.c}`.toLowerCase();
    if (t.includes("arroz")) return "🍚";
    if (t.includes("fideos")) return "🍝";
    if (t.includes("harina")) return "🌾";
    if (t.includes("azúcar") || t.includes("azucar")) return "🍬";
    if (t.includes("aceite")) return "🫗";
    if (t.includes("yerba")) return "🧉";
    if (t.includes("agua")) return "💧";
    if (t.includes("gaseosa") || t.includes("jugo")) return "🥤";
    if (t.includes("leche")) return "🥛";
    if (t.includes("dulce de leche")) return "🍯";
    if (t.includes("galletitas")) return "🍪";
    if (t.includes("detergente") || t.includes("lavandina") || t.includes("jabón") || t.includes("jabon")) return "🧽";
    if (t.includes("shampoo") || t.includes("papel")) return "🧴";
    if (t.includes("helado")) return "🍨";
    return ICONOS_CATEGORIA[prod.c] || "🛍️";
  }

  function escapaAtributo(texto) {
    return String(texto || "")
      .replace(/&/g, "&amp;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function renderVisualProducto(prod) {
    const archivo = typeof prod.img === "string" ? prod.img.trim() : "";
    const fallbackIcono = iconoProducto(prod);

    if (!archivo) {
      return fallbackIcono;
    }

    const src = archivo.startsWith("http://") || archivo.startsWith("https://") || archivo.startsWith("/")
      ? archivo
      : `${imgBase}${encodeURIComponent(archivo)}`;

    const alt = escapaAtributo(`${prod.n} - ${prod.b}`);
    return `<img src="${escapaAtributo(src)}" alt="${alt}" loading="lazy" />`;
  }

  const norm = s =>
    String(s || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .trim();

  function poblarMarcas() {
    if (!brandEl) return;
    brandEl.innerHTML = `<option value="Todas">Todas las marcas</option>`;
    const marcas = [...new Set(data.map(p => p.b))].sort((a, b) => a.localeCompare(b));
    marcas.forEach(m => {
      const opt = document.createElement("option");
      opt.value = m;
      opt.textContent = m;
      brandEl.appendChild(opt);
    });
  }

  function renderCategorias() {
    if (!catsEl) return;
    const categorias = ["Todos", ...new Set(data.map(p => p.c))];
    catsEl.innerHTML = "";
    categorias.forEach(cat => {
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

  function consultarProducto(prod) {
    const msg = `Hola ${tienda.nombre}, quisiera consultar precio y disponibilidad de: ${prod.n} (${prod.b}).`;
    const num = String(tienda.whatsapp || "").replace(/\D+/g, "");
    const base = num ? `https://wa.me/${num}` : "https://wa.me/";
    window.open(`${base}?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
  }

  function renderProductos() {
    if (!gridEl) return;
    const q = norm(searchEl ? searchEl.value : "");
    const marca = brandEl ? brandEl.value : "Todas";

    const filtrados = data.filter(p => {
      const okCat = catActiva === "Todos" || p.c === catActiva;
      const okMarca = marca === "Todas" || p.b === marca;
      const okMes = !soloMes || Boolean(p.mes);
      const okTxt = !q || norm(`${p.n} ${p.b} ${p.c} ${p.d}`).includes(q);
      return okCat && okMarca && okMes && okTxt;
    });

    if (totalEl) {
      totalEl.textContent = `${filtrados.length} productos`;
    }

    gridEl.innerHTML = "";

    if (!filtrados.length) {
      gridEl.innerHTML = `<p style="color: var(--muted);">No hay productos que coincidan con ese filtro.</p>`;
      return;
    }

    const frag = document.createDocumentFragment();
    filtrados.forEach(p => {
      const art = document.createElement("article");
      art.className = "card";
      art.innerHTML = `
        <div class="card-visual">${renderVisualProducto(p)}</div>
        <span class="badge">${escapaAtributo(p.c)}${p.mes ? " · MES" : ""}</span>
        <div class="card-brand">${escapaAtributo(p.b)}</div>
        <h3>${escapaAtributo(p.n)}</h3>
        <p>${escapaAtributo(p.d)}</p>
        <div class="card-foot">
          <span>Consultar precio</span>
          <button type="button" class="btn-consultar">Consultar</button>
        </div>
      `;

      const imgEl = art.querySelector(".card-visual img");
      if (imgEl) {
        imgEl.addEventListener("error", () => {
          const visualBox = imgEl.parentElement;
          if (visualBox) {
            visualBox.textContent = iconoProducto(p);
          }
        }, { once: true });
      }

      art.querySelector(".btn-consultar").addEventListener("click", () => consultarProducto(p));
      frag.appendChild(art);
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
})();