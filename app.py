from flask import Flask, render_template, jsonify

app = Flask(__name__)

TIENDA = {
    "nombre": "Autoservicio Zacarías",
    "subtitulo": "EL AUTOSERVICIO QUE TIENE TODO · SURTIDO PARA EL MES",
    "whatsapp": "",  # Ej: "5493794000000"
}

PRODUCTOS = [
    {"n": "Arroz largo fino 1 kg", "b": "Gallo", "c": "Almacén", "d": "Básico rendidor para la compra del mes · 1 kg", "mes": True},
    {"n": "Arroz doble Carolina 1 kg", "b": "Gallo", "c": "Almacén", "d": "Ideal guisos y comidas del mes · 1 kg", "mes": True},
    {"n": "Fideos spaghetti 500 g", "b": "Matarazzo", "c": "Almacén", "d": "Pasta seca clásica para la alacena", "mes": True},
    {"n": "Fideos tirabuzón 500 g", "b": "Lucchetti", "c": "Almacén", "d": "Pasta seca práctica para todo el mes", "mes": True},
    {"n": "Harina 000 1 kg", "b": "Pureza", "c": "Almacén", "d": "Harina de trigo para uso diario", "mes": True},
    {"n": "Azúcar común 1 kg", "b": "Ledesma", "c": "Almacén", "d": "Infaltable en la despensa mensual", "mes": True},
    {"n": "Aceite de girasol", "b": "Cocinero", "c": "Almacén", "d": "Aceite para cocina diaria y compra mensual", "mes": True},
    {"n": "Yerba mate 1 kg", "b": "Playadito", "c": "Almacén", "d": "Yerba mate suave · Stock mensual", "mes": True},
    {"n": "Yerba mate 1 kg", "b": "Taragüí", "c": "Almacén", "d": "Yerba mate tradicional para el mes", "mes": True},
    {"n": "Gaseosa", "b": "Coca-Cola", "c": "Bebidas", "d": "Bebida sin alcohol para compartir", "mes": True},
    {"n": "Gaseosa", "b": "Manaos", "c": "Bebidas", "d": "Opción rendidora para el mes", "mes": True},
    {"n": "Agua mineral", "b": "Villavicencio", "c": "Bebidas", "d": "Agua mineral natural", "mes": True},
    {"n": "Jugo en polvo", "b": "Tang", "c": "Bebidas", "d": "Rinde litros para toda la familia", "mes": True},
    {"n": "Leche", "b": "La Serenísima", "c": "Lácteos", "d": "Leche envasada para consumo diario", "mes": True},
    {"n": "Dulce de leche", "b": "La Serenísima", "c": "Lácteos", "d": "Clásico de la mesa de todos los días", "mes": True},
    {"n": "Galletitas Chocolinas", "b": "Bagley", "c": "Golosinas", "d": "Galletitas de chocolate para merienda o postres", "mes": True},
    {"n": "Detergente", "b": "Magistral", "c": "Limpieza", "d": "Alto rendimiento para vajilla · Mes", "mes": True},
    {"n": "Lavandina", "b": "Ayudín", "c": "Limpieza", "d": "Limpieza y desinfección del hogar · Mes", "mes": True},
    {"n": "Jabón para ropa", "b": "Ala", "c": "Limpieza", "d": "Jabón rendidor para el lavado mensual", "mes": True},
    {"n": "Shampoo", "b": "Sedal", "c": "Perfumería", "d": "Cuidado e higiene del cabello", "mes": True},
    {"n": "Papel higiénico", "b": "Elite", "c": "Perfumería", "d": "Básico infaltable para el mes", "mes": True},
    {"n": "Helado en pote", "b": "Grido", "c": "Congelados", "d": "Helado familiar para compartir", "mes": False},
]


@app.route("/")
def inicio():
    return render_template("index.html", tienda=TIENDA, productos=PRODUCTOS)


@app.route("/api/productos")
def api_productos():
    return jsonify(PRODUCTOS)


if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=True)