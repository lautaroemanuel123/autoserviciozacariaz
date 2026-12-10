
"use strict";

/* ==========================================
   AUTOSERVICIO ZACARIAS
   Catálogo compatible con GitHub Pages
========================================== */

const productos = [
    // ALMACÉN
    { nombre: "Arroz Gallo", marca: "Gallo", categoria: "Almacén", icono: "🍚" },
    { nombre: "Fideos Spaghetti", marca: "Matarazzo", categoria: "Almacén", icono: "🍝" },
    { nombre: "Fideos Tirabuzón", marca: "Lucchetti", categoria: "Almacén", icono: "🍝" },
    { nombre: "Harina 000", marca: "Pureza", categoria: "Almacén", icono: "🌾" },
    { nombre: "Harina leudante", marca: "Blancaflor", categoria: "Almacén", icono: "🌾" },
    { nombre: "Azúcar", marca: "Ledesma", categoria: "Almacén", icono: "🧂" },
    { nombre: "Aceite de girasol", marca: "Cocinero", categoria: "Almacén", icono: "🫒" },
    { nombre: "Mayonesa", marca: "Hellmann's", categoria: "Almacén", icono: "🥫" },
    { nombre: "Sal fina", marca: "Celusal", categoria: "Almacén", icono: "🧂" },
    { nombre: "Yerba mate", marca: "Playadito", categoria: "Almacén", icono: "🧉" },
    { nombre: "Yerba mate", marca: "Taragüí", categoria: "Almacén", icono: "🧉" },
    { nombre: "Yerba mate", marca: "Rosamonte", categoria: "Almacén", icono: "🧉" },
    { nombre: "Yerba mate", marca: "Unión", categoria: "Almacén", icono: "🧉" },
    { nombre: "Yerba mate", marca: "La Virginia", categoria: "Almacén", icono: "🧉" },

    // BEBIDAS
    { nombre: "Coca-Cola", marca: "Coca-Cola", categoria: "Bebidas", icono: "🥤" },
    { nombre: "Pepsi", marca: "Pepsi", categoria: "Bebidas", icono: "🥤" },
    { nombre: "Manaos Cola", marca: "Manaos", categoria: "Bebidas", icono: "🥤" },
    { nombre: "Agua mineral", marca: "Villavicencio", categoria: "Bebidas", icono: "💧" },
    { nombre: "Agua mineral", marca: "Eco de los Andes", categoria: "Bebidas", icono: "💧" },
    { nombre: "Jugo en polvo", marca: "Tang", categoria: "Bebidas", icono: "🧃" },
    { nombre: "Jugo", marca: "Baggio", categoria: "Bebidas", icono: "🧃" },
    { nombre: "Levité", marca: "Levité", categoria: "Bebidas", icono: "💧" },

    // LÁCTEOS
    { nombre: "Leche entera", marca: "La Serenísima", categoria: "Lácteos", icono: "🥛" },
    { nombre: "Leche", marca: "Ilolay", categoria: "Lácteos", icono: "🥛" },
    { nombre: "Yogur", marca: "Ser", categoria: "Lácteos", icono: "🥛" },
    { nombre: "Leche", marca: "Sancor", categoria: "Lácteos", icono: "🥛" },
    { nombre: "Queso crema", marca: "Milkaut", categoria: "Lácteos", icono: "🧀" },
    { nombre: "Queso untable", marca: "Finlandia", categoria: "Lácteos", icono: "🧀" },

    // GOLOSINAS
    { nombre: "Alfajor", marca: "Guaymallén", categoria: "Golosinas", icono: "🍫" },
    { nombre: "Alfajor", marca: "Jorgito", categoria: "Golosinas", icono: "🍫" },
    { nombre: "Chocolate", marca: "Águila", categoria: "Golosinas", icono: "🍫" },
    { nombre: "Caramelos", marca: "Sugus", categoria: "Golosinas", icono: "🍬" },
    { nombre: "Chocolate", marca: "Arcor", categoria: "Golosinas", icono: "🍫" },

    // GALLETITAS
    { nombre: "Criollitas", marca: "Bagley", categoria: "Galletitas", icono: "🍪" },
    { nombre: "Oreo", marca: "Mondelēz", categoria: "Galletitas", icono: "🍪" },
    { nombre: "Pepitos", marca: "Bagley", categoria: "Galletitas", icono: "🍪" },

    // LIMPIEZA
    { nombre: "Detergente", marca: "Magistral", categoria: "Limpieza", icono: "🧽" },
    { nombre: "Lavandina", marca: "Ayudín", categoria: "Limpieza", icono: "🧴" },
    { nombre: "Jabón para ropa", marca: "Ala", categoria: "Limpieza", icono: "🧼" },
    { nombre: "Suavizante", marca: "Vivère", categoria: "Limpieza", icono: "🧺" },
    { nombre: "Limpiador", marca: "Cif", categoria: "Limpieza", icono: "🧽" },
    { nombre: "Desinfectante", marca: "Lysoform", categoria: "Limpieza", icono: "🧴" },

    // PERFUMERÍA
    { nombre: "Shampoo", marca: "Sedal", categoria: "Perfumería", icono: "🧴" },
    { nombre: "Shampoo", marca: "Pantene", categoria: "Perfumería", icono: "🧴" },
    { nombre: "Jabón", marca: "Dove", categoria: "Perfumería", icono: "🧼" },
    { nombre: "Pasta dental", marca: "Colgate", categoria: "Perfumería", icono: "🪥" },
    { nombre: "Desodorante", marca: "Rexona", categoria: "Perfumería", icono: "🧴" },
    { nombre: "Papel higiénico", marca: "Elite", categoria: "Perfumería", icono: "🧻" },

    // CONGELADOS - GRIDO
    { nombre: "Helado en pote", marca: "Grido", categoria: "Congelados", icono: "🍦" },
    { nombre: "Bombones helados", marca: "Grido", categoria: "Congelados", icono: "🍫" },
    { nombre: "Palitos helados", marca: "Grido", categoria: "Congelados", icono: "🍡" },
    { nombre: "Torta helada", marca: "Grido", categoria: "Congelados", icono: "🎂" },
    { nombre: "Postre helado", marca: "Grido", categoria: "Congelados", icono: "🍨" }
];

/* ELEMENTOS */

const contenedor = document.getElementById("products");
const buscador = document.getElementById("search");
const filtro = document.getElementById("categoryFilter");

const normalizar = texto =>
    texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

/* MOSTRAR PRODUCTOS */

function mostrarProductos(lista) {
    if (!contenedor) return;

    if (lista.length === 0) {
        contenedor.innerHTML = `
            <div class="empty-message">
                <p>No encontramos productos con esa búsqueda.</p>
            </div>
        `;
        return;
    }

    contenedor.innerHTML = lista.map(producto => `
        <article class="product-card">
            <div class="product-image">${producto.icono}</div>
            <div class="product-info">
                <span class="product-category">${producto.categoria}</span>
                <h3>${producto.nombre}</h3>
                <p>${producto.marca}</p>
                <span class="product-price">Consultar precio</span>
            </div>
        </article>
    `).join("");
}

/* FILTRAR */

function filtrarProductos() {
    const busqueda = normalizar(buscador?.value || "");
    const categoria = filtro?.value || "Todos";

    const resultado = productos.filter(producto => {
        const coincideTexto = normalizar(
            `${producto.nombre} ${producto.marca} ${producto.categoria}`
        ).includes(busqueda);

        const coincideCategoria =
            categoria === "Todos" || producto.categoria === categoria;

        return coincideTexto && coincideCategoria;
    });

    mostrarProductos(resultado);
}

/* EVENTOS */

buscador?.addEventListener("input", filtrarProductos);
filtro?.addEventListener("change", filtrarProductos);

document.querySelectorAll(".category-card").forEach(boton => {
    boton.addEventListener("click", () => {
        filtro.value = boton.dataset.category;
        filtrarProductos();

        document.getElementById("catalogo")?.scrollIntoView({
            behavior: "smooth"
        });
    });
});

/* INICIO */

mostrarProductos(productos);
