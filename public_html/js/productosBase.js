
// JS/productosBase.js

const categoriasBase = [
    { id: 1, nombre: "Bebidas", slug: "bebidas", img: "img/Categorias/bebidas.jpg" },
    { id: 2, nombre: "Snacks", slug: "snacks", img: "img/Categorias/abarrotes.jpg" },
    { id: 3, nombre: "Frutas y Verduras", slug: "frutas-verduras", img: "img/Categorias/frutas_verduras.jpg" },
    { id: 4, nombre: "Lácteos", slug: "lacteos", img: "img/Categorias/lacteos.jpg" },
    { id: 5, nombre: "Aceites", slug: "aceites", img: "img/Categorias/abarrotes_2.jpg" },
    { id: 6, nombre: "Granos y Harinas", slug: "granos-harina", img: "img/Categorias/granos.jpg" },
    { id: 7, nombre: "Embutidos", slug: "embutidos", img: "img/Categorias/Embutidos.jpg" },
    { id: 8, nombre: "Ofertas", slug: "ofertas", img: "img/Categorias/promociones.jpg" }
];

// Productos iniciales (ejemplos, puedes ir agregando más)
const productosBase = [
    {
        id: 1,
        nombre: "Leche Sbelt 0% grasa",
        categoria: "lacteos",
        precio: 9.90,
        stock: 20,
        imagenPrincipal: "img/Productos/lacteos/LecheSbelt.svg",  // png/jpg/svg
        miniaturas: [
            "img/Productos/lacteos/LecheSbelt2.svg",
            "img/Productos/lacteos/LecheSbelt2.svg",
            "img/Productos/lacteos/LecheSbelt3.svg"
        ],
        descripcionBreve: "Combo ideal para tu despensa: fresco, saludable y nutritivo.",
        descripcionDetalles: "Leche descremada UHT. 946 ml. Rica en calcio, sin grasa, ideal para dietas bajas en calorías."
    },
    {
        id: 2,
        nombre: "Agua Loa 1L",
        categoria: "bebidas",
        precio: 2.50,
        stock: 40,
        imagenPrincipal: "img/Productos/bebidas/AguaLoa.png",
        miniaturas: [
            "img/Productos/bebidas/AguaLoa.png"
        ],
        descripcionBreve: "Agua de mesa ideal para tu día a día.",
        descripcionDetalles: "Botella de 1 litro. Agua de mesa tratada, perfecta para consumo diario y preparación de bebidas."
    },
    {
        id: 3,
        nombre: "Aceite Vegetal",
        categoria: "aceites",
        precio: 12.90,
        stock: 25,
        imagenPrincipal: "img/Productos/aceites/aceiteVegetal.png",
        miniaturas: [
            "img/Productos/aceites/aceiteVegetal.png"
        ],
        descripcionBreve: "Aceite vegetal ideal para freír y cocinar.",
        descripcionDetalles: "Aceite vegetal comestible. Ideal para frituras y preparaciones de cocina diaria."
    },
    {
        id: 4,
        nombre: "Arroz Costeño 5 kg",
        categoria: "granos-harina",
        precio: 19.90,
        stock: 15,
        imagenPrincipal: "img/Productos/granos_y_harina/ArrozCosteño.svg",
        miniaturas: [
            "img/Productos/granos_y_harina/ArrozCosteño.png"
        ],
        descripcionBreve: "Arroz blanco de grano largo para toda la familia.",
        descripcionDetalles: "Saco de 5 kg de arroz blanco de grano largo. Ideal para el consumo diario."
    },
    {
        id: 5,
        nombre: "Galletas Artesanales",
        categoria: "snacks",
        precio: 8.50,
        stock: 30,
        imagenPrincipal: "img/Productos/granos_y_harina/GalletasArtesanales.png",
        miniaturas: [
            "img/Productos/granos_y_harina/GalletasArtesanales.png"
        ],
        descripcionBreve: "Galletas crocantes, ideales para compartir.",
        descripcionDetalles: "Galletas artesanales con ingredientes seleccionados. Perfectas para loncheras y snacks."
    },
    {
        id: 6,
        nombre: "Mermeladas Naturales",
        categoria: "frutas-verduras",
        precio: 7.90,
        stock: 18,
        imagenPrincipal: "img/Productos/frutas_y_verduras/MermeladasNaturales.png",
        miniaturas: [
            "img/Productos/frutas_y_verduras/MermeladasNaturales.png"
        ],
        descripcionBreve: "Mermelada natural para tus desayunos.",
        descripcionDetalles: "Mermelada de frutas naturales, ideal para panes, tostadas y postres."
    },
    {
        id: 7,
        nombre: "Jamón Inglés",
        categoria: "embutidos",
        precio: 14.50,
        stock: 10,
        imagenPrincipal: "img/Productos/embutidos/jamonIngles.png",
        miniaturas: [
            "img/Productos/embutidos/jamonIngles.png"
        ],
        descripcionBreve: "Jamón inglés listo para tus sánguches.",
        descripcionDetalles: "Jamón tipo inglés, listo para consumir. Ideal para sánguches y tablas."
    },
    {
        id: 8,
        nombre: "Leche Gloria Entera 1L",
        categoria: "lacteos",
        precio: 5.20,
        stock: 30,
        imagenPrincipal: "img/Productos/lacteos/leche-entera.png",
        miniaturas: [
            "img/Productos/lacteos/leche-entera.png"
        ],
        descripcionBreve: "Leche entera de alta calidad.",
        descripcionDetalles: "1 litro. Rica en nutrientes para toda la familia."
    },
    {
        id: 9,
        nombre: "Leche Light Gloria",
        categoria: "lacteos",
        precio: 4.90,
        stock: 20,
        imagenPrincipal: "img/Productos/lacteos/lechelight.png",
        miniaturas: [
            "img/Productos/lacteos/lechelight.png"
        ],
        descripcionBreve: "Leche baja en grasa.",
        descripcionDetalles: "1 litro. Ideal para una dieta equilibrada."
    },
    {
        id: 10,
        nombre: "Yogurt Natural",
        categoria: "lacteos",
        precio: 8.40,
        stock: 18,
        imagenPrincipal: "img/Productos/lacteos/YougurtNatural.png",
        miniaturas: [
            "img/Productos/lacteos/yogurt.png"
        ],
        descripcionBreve: "Yogurt natural saludable.",
        descripcionDetalles: "1 litro. Excelente fuente de probióticos."
    }
    // Aquí podemos seguir agregando el resto de productos que tengas en tus carpetas
];