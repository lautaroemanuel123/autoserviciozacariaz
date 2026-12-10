

"use strict";

/* =====================================================
   AUTOSERVICIO ZACARIAS — CATÁLOGO DE PRODUCTOS
   ===================================================== */

const productos = [
  // ALMACÉN
  { nombre: "Arroz Gallo Oro", marca: "Gallo", categoria: "Almacén", imagen: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=500" },
  { nombre: "Arroz Lucchetti", marca: "Lucchetti", categoria: "Almacén", imagen: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=500" },
  { nombre: "Fideos Spaghetti", marca: "Matarazzo", categoria: "Almacén", imagen: "https://images.unsplash.com/photo-1551462147-ff29053bfc14?w=500" },
  { nombre: "Fideos Tirabuzón", marca: "Lucchetti", categoria: "Almacén", imagen: "https://images.unsplash.com/photo-1551462147-ff29053bfc14?w=500" },
  { nombre: "Aceite de girasol", marca: "Cocinero", categoria: "Almacén", imagen: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=500" },
  { nombre: "Harina 000", marca: "Pureza", categoria: "Almacén", imagen: "https://images.unsplash.com/photo-1627485937980-221c88ac04f9?w=500" },
  { nombre: "Azúcar", marca: "Ledesma", categoria: "Almacén", imagen: "https://images.unsplash.com/photo-1581441363689-1f3c3c414635?w=500" },
  { nombre: "Yerba Mate", marca: "Playadito", categoria: "Almacén", imagen: "https://images.unsplash.com/photo-1597318181409-cf64d0b5d8a2?w=500" },
  { nombre: "Yerba Mate", marca: "Taragüí", categoria: "Almacén", imagen: "https://images.unsplash.com/photo-1597318181409-cf64d0b5d8a2?w=500" },
  { nombre: "Yerba Mate", marca: "Amanda", categoria: "Almacén", imagen: "https://images.unsplash.com/photo-1597318181409-cf64d0b5d8a2?w=500" },
  { nombre: "Sal fina", marca: "Celusal", categoria: "Almacén", imagen: "https://images.unsplash.com/photo-1518110925495-5fe2fda0442a?w=500" },
  { nombre: "Mayonesa", marca: "Hellmann's", categoria: "Almacén", imagen: "https://images.unsplash.com/photo-1472476443507-c7a5948772fc?w=500" },
  { nombre: "Ketchup", marca: "Hellmann's", categoria: "Almacén", imagen: "https://images.unsplash.com/photo-1472476443507-c7a5948772fc?w=500" },
  { nombre: "Purê de tomate", marca: "Arcor", categoria: "Almacén", imagen: "https://images.unsplash.com/photo-1547592180-85f173990554?w=500" },
  { nombre: "Lentejas", marca: "Arcor", categoria: "Almacén", imagen: "https://images.unsplash.com/photo-1515543904379-3d757afe72e4?w=500" },

  // BEBIDAS
  { nombre: "Coca-Cola 2.25 L", marca: "Coca-Cola", categoria: "Bebidas", imagen: "https://images.unsplash.com/photo-1554866585-cd94860890b7?w=500" },
  { nombre: "Sprite 2.25 L", marca: "Sprite", categoria: "Bebidas", imagen: "https://images.unsplash.com/photo-1629203851122-3726ecdf080e?w=500" },
  { nombre: "Fanta Naranja", marca: "Fanta", categoria: "Bebidas", imagen: "https://images.unsplash.com/photo-1624517452488-04869289c4ca?w=500" },
  { nombre: "Pepsi", marca: "Pepsi", categoria: "Bebidas", imagen: "https://images.unsplash.com/photo-1629203851122-3726ecdf080e?w=500" },
  { nombre: "Agua mineral", marca: "Villavicencio", categoria: "Bebidas", imagen: "https://images.unsplash.com/photo-1560023907-5f339617ea30?w=500" },
  { nombre: "Agua saborizada", marca: "Levité", categoria: "Bebidas", imagen: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=500" },
  { nombre: "Jugo en polvo", marca: "Tang", categoria: "Bebidas", imagen: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=500" },
  { nombre: "Gaseosa", marca: "Manaos", categoria: "Bebidas", imagen: "https://images.unsplash.com/photo-1629203851122-3726ecdf080e?w=500" },
  { nombre: "Gatorade", marca: "Gatorade", categoria: "Bebidas", imagen: "https://images.unsplash.com/photo-1559839914-17aae19cec71?w=500" },

  // LÁCTEOS
  { nombre: "Leche entera", marca: "La Serenísima", categoria: "Lácteos", imagen: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=500" },
  { nombre: "Leche descremada", marca: "Ilolay", categoria: "Lácteos", imagen: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=500" },
  { nombre: "Yogur bebible", marca: "Yogurísimo", categoria: "Lácteos", imagen: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=500" },
  { nombre: "Yogur con cereales", marca: "Ser", categoria: "Lácteos", imagen: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=500" },
  { nombre: "Manteca", marca: "La Serenísima", categoria: "Lácteos", imagen: "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=500" },
  { nombre: "Queso cremoso", marca: "Cremón", categoria: "Lácteos", imagen: "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=500" },
  { nombre: "Queso rallado", marca: "La Paulina", categoria: "Lácteos", imagen: "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=500" },
  { nombre: "Crema de leche", marca: "La Serenísima", categoria: "Lácteos", imagen: "https://images.unsplash.com/photo-1628088062854-d1870b4553da?w=500" },

  // GALLETITAS Y GOLOSINAS
  { nombre: "Oreo", marca: "Oreo", categoria: "Golosinas", imagen: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=500" },
  { nombre: "Pepitos", marca: "Bagley", categoria: "Golosinas", imagen: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=500" },
  { nombre: "Sonrisas", marca: "Bagley", categoria: "Golosinas", imagen: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=500" },
  { nombre: "Chocolinas", marca: "Bagley", categoria: "Golosinas", imagen: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=500" },
  { nombre: "Alfajor triple", marca: "Jorgito", categoria: "Golosinas", imagen: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500" },
  { nombre: "Chocolate", marca: "Águila", categoria: "Golosinas", imagen: "https://images.unsplash.com/photo-1548907040-4d42c9e4a4c2?w=500" },
  { nombre: "Caramelos", marca: "Sugus", categoria: "Golosinas", imagen: "https://images.unsplash.com/photo-1582058091505-f87a2e55a40f?w=500" },
  { nombre: "Turrón", marca: "Misky", categoria: "Golosinas", imagen: "https://images.unsplash.com/photo-1582058091505-f87a2e55a40f?w=500" },

  // LIMPIEZA
  { nombre: "Detergente", marca: "Magistral", categoria: "Limpieza", imagen: "https://images.unsplash.com/photo-1563453392212-326f5e854473?w=500" },
  { nombre: "Lavandina", marca: "Ayudín", categoria: "Limpieza", imagen: "https://images.unsplash.com/photo-1585421514738-01798e348b17?w=500" },
  { nombre: "Jabón en polvo", marca: "Ala", categoria: "Limpieza", imagen: "https://images.unsplash.com/photo-1600857544200-b2f666a9a2ec?w=500" },
  { nombre: "Suavizante", marca: "Vivere", categoria: "Limpieza", imagen: "https://images.unsplash.com/photo-1600857544200-b2f666a9a2ec?w=500" },
  { nombre: "Limpiador de pisos", marca: "Poett", categoria: "Limpieza", imagen: "https://images.unsplash.com/photo-1563453392212-326f5e854473?w=500" },
  { nombre: "Esponja", marca: "Mortimer", categoria: "Limpieza", imagen: "https://images.unsplash.com/photo-1585421514738-01798e348b17?w=500" },

  // PERFUMERÍA
  { nombre: "Shampoo", marca: "Sedal", categoria: "Perfumería", imagen: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=500" },
  { nombre: "Acondicionador", marca: "Pantene", categoria: "Perfumería", imagen: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=500" },
  { nombre: "Jabón", marca: "Dove", categoria: "Perfumería", imagen: "https://images.unsplash.com/photo-1600857544200-b2f666a9a2ec?w=500" },
  { nombre: "Desodorante", marca: "Rexona", categoria: "Perfumería", imagen: "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=500" },
  { nombre: "Pasta dental", marca: "Colgate", categoria: "Perfumería", imagen: "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=500" },

  // CONGELADOS — GRIDO
  { nombre: "Helado de chocolate", marca: "Grido", categoria: "Congelados", imagen: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=500" },
  { nombre: "Helado de dulce de leche", marca: "Grido", categoria: "Congelados", imagen: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=500" },
  { nombre: "Helado de frutilla", marca: "Grido", categoria: "Congelados", imagen: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=500" },
  { nombre: "Bombón helado", marca: "Grido", categoria: "Congelados", imagen: "https://images.unsplash.com/photo-1488900128323-21503983a07e?w=500" },
  { nombre: "Palitos helados", marca: "Grido", categoria: "Congelados", imagen: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=500" },
  { nombre: "Torta helada", marca: "Grido", categoria: "Congelados", imagen: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500" }
];

const contenedor = document.getElementById("products");
const buscador = document.getElementById("search");
const categorias = document.getElementById("categories");
const total = document.getElementById("total");

let categoriaActiva = "Todos";

function crearTarjeta(producto) {
  return `
    <article class="product-card">
      <div class="product-image">
        <img
          src="${producto.imagen}"
          alt="${producto.nombre}"
          loading="lazy"
          onerror="this.onerror=null;this.src='https://placehold.co/500x400/f1f5f9/475569?text=Imagen+no+disponible';"
        >
      </div>
      <div class="product-info">
        <span class="product-category">${producto.categoria}</span>
        <h3>${producto.nombre}</h3>
        <p class="product-brand">${producto.marca}</p>
        <a
          class="consult-button"
          href="https://wa.me/?text=${encodeURIComponent("Hola, quisiera consultar por " + producto.nombre + " marca " + producto.marca + ".")}"
          target="_blank"
          rel="noopener"
        >Consultar disponibilidad</a>
      </div>
    </article>
  `;
}

function renderizarProductos() {
  if (!contenedor) return;

  const texto = buscador ? buscador.value.trim().toLowerCase() : "";

  const filtrados = productos.filter(producto => {
    const coincideCategoria =
      categoriaActiva === "Todos" ||
      producto.categoria === categoriaActiva;

    const coincideTexto =
      `${producto.nombre} ${producto.marca} ${producto.categoria}`
        .toLowerCase()
        .includes(texto);

    return coincideCategoria && coincideTexto;
  });

  contenedor.innerHTML = filtrados.length
    ? filtrados.map(crearTarjeta).join("")
    : `<p class="empty-message">No encontramos productos con esa búsqueda.</p>`;

  if (total) total.textContent = `${filtrados.length} productos`;
}

function crearCategorias() {
  if (!categorias) return;

  const nombres = ["Todos", ...new Set(productos.map(p => p.categoria))];

  categorias.innerHTML = nombres.map(nombre => `
    <button
      class="category-button ${nombre === categoriaActiva ? "active" : ""}"
      type="button"
      data-category="${nombre}"
    >${nombre}</button>
  `).join("");

  categorias.addEventListener("click", evento => {
    const boton = evento.target.closest("[data-category]");
    if (!boton) return;

    categoriaActiva = boton.dataset.category;

    categorias.querySelectorAll(".category-button").forEach(item => {
      item.classList.toggle("active", item === boton);
    });

    renderizarProductos();
  });
}

if (buscador) {
  buscador.addEventListener("input", renderizarProductos);
}

crearCategorias();
renderizarProductos();
