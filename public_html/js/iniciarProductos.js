// JS/iniciarProductos.js



(function inicializarCatalogoVitta() {

    if (!localStorage.getItem("categorias")) {
        localStorage.setItem("categorias", JSON.stringify(categoriasBase));
        console.log("Categorías base cargadas.");
    }

    if (!localStorage.getItem("productos")) {
        localStorage.setItem("productos", JSON.stringify(productosBase));
        console.log("Productos base cargados.");
    }

})();
