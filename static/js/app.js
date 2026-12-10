
"use strict";

/* =====================================================
   AUTOSERVICIO ZACARIAS
   Catálogo con fotografías de envases reales
   Fuente: Open Food Facts / Open Beauty Facts
   ===================================================== */

const productos = [
  // ALMACÉN
  { nombre: "Arroz largo fino", marca: "Gallo", categoria: "Almacén", busqueda: "arroz largo fino" },
  { nombre: "Arroz", marca: "Lucchetti", categoria: "Almacén", busqueda: "arroz" },
  { nombre: "Fideos spaghetti", marca: "Matarazzo", categoria: "Almacén", busqueda: "spaghetti" },
  { nombre: "Fideos tirabuzón", marca: "Lucchetti", categoria: "Almacén", busqueda: "tirabuzon" },
  { nombre: "Aceite de girasol", marca: "Cocinero", categoria: "Almacén", busqueda: "aceite girasol" },
  { nombre: "Harina 000", marca: "Pureza", categoria: "Almacén", busqueda: "harina" },
  { nombre: "Azúcar", marca: "Ledesma", categoria: "Almacén", busqueda: "azucar" },
  { nombre: "Yerba mate", marca: "Playadito", categoria: "Almacén", busqueda: "yerba mate" },
  { nombre: "Yerba mate", marca: "Taragüí", categoria: "Almacén", busqueda: "yerba mate" },
  { nombre: "Yerba mate", marca: "Amanda", categoria: "Almacén", busqueda: "yerba mate" },
  { nombre: "Mayonesa", marca: "Hellmann's", categoria: "Almacén", busqueda: "mayonesa" },
  { nombre: "Ketchup", marca: "Hellmann's", categoria: "Almacén", busqueda: "ketchup" },
  { nombre: "Purê de tomate", marca: "Arcor", categoria: "Almacén", busqueda: "pure tomate" },
  { nombre: "Lentejas", marca: "Arcor", categoria: "Almacén", busqueda: "lentejas" },

  // BEBIDAS
  { nombre: "Coca-Cola", marca: "Coca-Cola", categoria: "Bebidas", busqueda: "coca cola" },
  { nombre: "Sprite", marca: "Sprite", categoria: "Bebidas", busqueda: "sprite" },
  { nombre: "Fanta naranja", marca: "Fanta", categoria: "Bebidas", busqueda: "fanta naranja" },
  { nombre: "Pepsi", marca: "Pepsi", categoria: "Bebidas", busqueda: "pepsi" },
  { nombre: "Agua mineral", marca: "Villavicencio", categoria: "Bebidas", busqueda: "agua mineral" },
  { nombre: "Agua saborizada", marca: "Levité", categoria: "Bebidas", busqueda: "agua saborizada" },
  { nombre: "Jugo en polvo", marca: "Tang", categoria: "Bebidas", busqueda: "jugo polvo" },
  { nombre: "Gaseosa", marca: "Manaos", categoria: "Bebidas", busqueda: "gaseosa" },
  { nombre: "Bebida deportiva", marca: "Gatorade", categoria: "Bebidas", busqueda: "bebida deportiva" },

  // LÁCTEOS
  { nombre: "Leche entera", marca: "La Serenísima", categoria: "Lácteos", busqueda: "leche entera" },
  { nombre: "Leche descremada", marca: "Ilolay", categoria: "Lácteos", busqueda: "leche descremada" },
  { nombre: "Yogur bebible", marca: "Yogurísimo", categoria: "Lácteos", busqueda: "yogur bebible" },
  { nombre: "Yogur", marca: "Ser", categoria: "Lácteos", busqueda: "yogur" },
  { nombre: "Manteca", marca: "La Serenísima", categoria: "Lácteos", busqueda: "manteca" },
  { nombre: "Queso cremoso", marca: "Cremón", categoria: "Lácteos", busqueda: "queso cremoso" },
  { nombre: "Queso rallado", marca: "La Paulina", categoria: "Lácteos", busqueda: "queso rallado" },

  // GALLETITAS Y GOLOSINAS
  { nombre: "Galletitas Oreo", marca: "Oreo", categoria: "Golosinas", busqueda: "oreo galletitas" },
  { nombre: "Pepitos", marca: "Bagley", categoria: "Golosinas", busqueda: "pepitos galletitas" },
  { nombre: "Sonrisas", marca: "Bagley", categoria: "Golosinas", busqueda: "sonrisas galletitas" },
  { nombre: "Chocolinas", marca: "Bagley", categoria: "Golosinas", busqueda: "chocolinas" },
  { nombre: "Alfajor", marca: "Jorgito", categoria: "Golosinas", busqueda: "alfajor" },
  { nombre: "Chocolate", marca: "Águila", categoria: "Golosinas", busqueda: "chocolate" },
  { nombre: "Caramelos", marca: "Sugus", categoria: "Golosinas", busqueda: "caramelos" },

  // LIMPIEZA
  { nombre: "Detergente", marca: "Magistral", categoria: "Limpieza", busqueda: "detergente", fuente: "productos" },
  { nombre: "Lavandina", marca: "Ayudín", categoria: "Limpieza", busqueda: "lavandina", fuente: "productos" },
  { nombre: "Jabón en polvo", marca: "Ala", categoria: "Limpieza", busqueda: "jabon polvo", fuente: "productos" },
  { nombre: "Suavizante", marca: "Vivere", categoria: "Limpieza", busqueda: "suavizante", fuente: "productos" },
  { nombre: "Limpiador de pisos", marca: "Poett", categoria: "Limpieza", busqueda: "limpiador pisos", fuente: "productos" },

  // PERFUMERÍA
  { nombre: "Shampoo", marca: "Sedal", categoria: "Perfumería", busqueda: "shampoo", fuente: "belleza" },
  { nombre: "Acondicionador", marca: "Pantene", categoria: "Perfumería", busqueda: "acondicionador", fuente: "belleza" },
  { nombre: "Jabón", marca: "Dove", categoria: "Perfumería", busqueda: "jabon", fuente: "belleza" },
  { nombre: "Desodorante", marca: "Rexona", categoria: "Perfumería", busqueda: "desodorante", fuente: "belleza" },
  { nombre: "Pasta dental", marca: "Colgate", categoria: "Perfumería", busqueda: "pasta dental", fuente: "belleza" },

  // CONGELADOS
  { nombre: "Helado de chocolate", marca: "Grido", categoria: "Congelados", busqueda: "helado chocolate" },
  { nombre: "Helado de dulce de leche", marca: "Grido", categoria: "Congelados", busqueda: "helado dulce de leche" },
  { nombre: "Helado de frutilla", marca: "Grido", categoria: "Congelados", busqueda: "helado frutilla" },
  { nombre: "Bombón helado", marca: "Grido", categoria: "Congelados", busqueda: "bombon helado" },
  { nombre: "Palitos helados", marca: "Grido", categoria: "Congelados", busqueda: "palitos helados" },
  { nombre: "Torta helada", marca: "Grido", categoria: "Congelados", busqueda: "torta helada" }
];

const contenedor = document.getElementById("products");
const buscador = document.getElementById("search");
const categorias = document.getElementById("categories");
const total = document.getElementById("total");

let categoriaActiva = "Todos";
let categoriasPreparadas = false;

function normalizar(texto) {
  return String(texto || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function escapar(texto) {
  return String(texto).replace(/[&<>"']/g, caracter => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[caracter]);
}

function obtenerDominio(producto) {
  if (producto.fuente === "belleza") {
    return "world.openbeautyfacts.org";
  }

  if (producto.fuente === "productos") {
    return "world.openproductsfacts.org";
  }

  return "world.openfoodfacts.org";
}

function coincideConProducto(resultado, producto) {
  const marcaEncontrada = normalizar(resultado.brands);
  const nombreEncontrado = normalizar(resultado.product_name);
  const marcaBuscada = normalizar(producto.marca);

  // Evita mostrar envases de otra marca.
  if (!marcaEncontrada.includes(marcaBuscada)) {
    return false;
  }

  const palabras = normalizar(producto.busqueda)
    .split(/\s+/)
    .filter(palabra => palabra.length > 3);

  // Debe coincidir al menos una palabra significativa.
  return palabras.some(palabra => nombreEncontrado.includes(palabra));
}

async function buscarFotografia(producto) {
  const dominio = obtenerDominio(producto);

  const parametros = new URLSearchParams({
    search_terms: `${producto.marca} ${producto.busqueda}`,
    fields: "product_name,brands,image_front_url,image_url",
    page_size: "20"
  });

  const url = `https://${dominio}/api/v2/search?${parametros}`;

  try {
    const respuesta = await fetch(url);

    if (!respuesta.ok) {
      throw new Error("No se pudo consultar la base de datos");
    }

    const datos = await respuesta.json();
    const resultados = datos.products || [];

    const coincidencia = resultados.find(resultado =>
      resultado.image_front_url &&
      coincideConProducto(resultado, producto)
    );

    if (coincidencia) {
      producto.imagen = coincidencia.image_front_url;
      producto.nombreEncontrado = coincidencia.product_name;
      producto.fotoDisponible = true;
    } else {
      producto.fotoDisponible = false;
    }
  } catch (error) {
    console.warn("No se pudo buscar la foto de:", producto.nombre, error);
    producto.fotoDisponible = false;
  }

  renderizarProductos();
}

function crearTarjeta(producto, indice) {
  const foto = producto.imagen
    ? `<img src="${escapar(producto.imagen)}" alt="${escapar(producto.nombreEncontrado || producto.nombre)}" loading="lazy">`
    : producto.fotoDisponible === false
      ? `<div class="no-product-image">Foto no disponible</div>`
      : `<div class="loading-product-image">Buscando envase real...</div>`;

  const mensaje = `Hola, quisiera consultar por ${producto.nombre} marca ${producto.marca}.`;

  return `
    <article class="product-card">
      <div class="product-image">
        ${foto}
      </div>

      <div class="product-info">
        <span class="product-category">${escapar(producto.categoria)}</span>
        <h3>${escapar(producto.nombre)}</h3>
        <p class="product-brand">${escapar(producto.marca)}</p>

        <a
          class="consult-button"
          href="https://wa.me/?text=${encodeURIComponent(mensaje)}"
          target="_blank"
          rel="noopener noreferrer"
        >
          Consultar disponibilidad
        </a>
      </div>
    </article>
  `;
}

function renderizarProductos() {
  if (!contenedor) return;

  const texto = normalizar(buscador?.value || "");

  const filtrados = productos.filter(producto => {
    const coincideCategoria =
      categoriaActiva === "Todos" ||
      producto.categoria === categoriaActiva;

    const contenido = normalizar(
      `${producto.nombre} ${producto.marca} ${producto.categoria}`
    );

    return coincideCategoria && contenido.includes(texto);
  });

  contenedor.innerHTML = filtrados.length
    ? filtrados.map(crearTarjeta).join("")
    : `<p class="empty-message">No encontramos productos con esa búsqueda.</p>`;

  if (total) {
    total.textContent = `${filtrados.length} productos`;
  }
}

function crearCategorias() {
  if (!categorias || categoriasPreparadas) return;

  categoriasPreparadas = true;

  const nombres = [
    "Todos",
    ...new Set(productos.map(producto => producto.categoria))
  ];

  categorias.innerHTML = nombres.map(nombre => `
    <button
      class="category-button ${nombre === categoriaActiva ? "active" : ""}"
      type="button"
      data-category="${escapar(nombre)}"
    >
      ${escapar(nombre)}
    </button>
  `).join("");

  categorias.addEventListener("click", evento => {
    const boton = evento.target.closest("[data-category]");
    if (!boton) return;

    categoriaActiva = boton.dataset.category;

    categorias.querySelectorAll(".category-button").forEach(elemento => {
      elemento.classList.toggle("active", elemento === boton);
    });

    renderizarProductos();
  });
}

function iniciarBuscador() {
  if (buscador) {
    buscador.addEventListener("input", renderizarProductos);
  }
}

/* Búsqueda limitada para no enviar demasiadas consultas juntas. */
async function cargarFotografias() {
  let siguiente = 0;

  async function trabajador() {
    while (siguiente < productos.length) {
      const indice = siguiente++;
      await buscarFotografia(productos[indice]);
    }
  }

  await Promise.all([
    trabajador(),
    trabajador(),
    trabajador()
  ]);
}

crearCategorias();
iniciarBuscador();
renderizarProductos();
cargarFotografias();
