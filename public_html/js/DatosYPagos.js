document.addEventListener("DOMContentLoaded", () => {

    /* ============================================================
       TOAST (MENSAJES FLOTANTES)
    ============================================================ */
    function mostrarToast(mensaje, tipo = "error") {
        const toast = document.getElementById("toast");
        toast.textContent = mensaje;
        toast.className = `toast ${tipo} show`;

        setTimeout(() => toast.classList.remove("show"), 2500);
    }


    /* ============================================================
       VALIDAR SESIÓN
    ============================================================ */
    let usuario = JSON.parse(localStorage.getItem("usuarioActivo"));
    if (!usuario) {
        window.location.href = "login-register.html";
        return;
    }

    const correoClave = usuario.correo;


    /* ============================================================
       UBIGEO (Departamentos, Provincias, Distritos)
    ============================================================ */
    const UBIGEO = {
        "Arequipa": {
            "Arequipa": ["Miraflores", "Jacobo Hunter"],
            "Islay": ["Mollendo", "Islay"]
        },
        "Lima": {
            "Lima": ["Miraflores", "SJL"],
            "Canta": ["Huaros", "San Buenaventura"]
        }
    };

    const dep = document.getElementById("depInput");
    const prov = document.getElementById("provInput");
    const dist = document.getElementById("distInput");

    function cargarDepartamentos() {
        dep.innerHTML = `<option value="">Seleccione</option>`;
        Object.keys(UBIGEO).forEach(d => {
            dep.innerHTML += `<option value="${d}">${d}</option>`;
        });
    }

    function cargarProvincias() {
        prov.innerHTML = `<option value="">Seleccione</option>`;
        if (!dep.value) return;

        Object.keys(UBIGEO[dep.value]).forEach(p => {
            prov.innerHTML += `<option value="${p}">${p}</option>`;
        });
    }

    function cargarDistritos() {
        dist.innerHTML = `<option value="">Seleccione</option>`;
        if (!prov.value) return;

        UBIGEO[dep.value][prov.value].forEach(d => {
            dist.innerHTML += `<option value="${d}">${d}</option>`;
        });
    }

    dep.addEventListener("change", cargarProvincias);
    prov.addEventListener("change", cargarDistritos);

    cargarDepartamentos();


    /* ============================================================
       AUTOCARGAR DATOS DEL USUARIO
    ============================================================ */
    document.getElementById("nombreInput").value = usuario.nombre || "";
    document.getElementById("apellidoPInput").value = usuario.apePat || "";
    document.getElementById("apellidoMInput").value = usuario.apeMat || "";
    document.getElementById("correoInput").value = usuario.correo || "";
    document.getElementById("telefonoInput").value = usuario.telefono || "";

    const tipoDocInput = document.getElementById("tipoDocInput");
    tipoDocInput.value = usuario.tipoDocumento;
    tipoDocInput.readOnly = true;

    const numDocInput = document.getElementById("numeroDocInput");
    numDocInput.value = usuario.numeroDocumento;
    numDocInput.readOnly = true;


    /* ============================================================
       CARGAR DIRECCIÓN PRINCIPAL
    ============================================================ */
    let direcciones = JSON.parse(localStorage.getItem(`direcciones_${correoClave}`)) || [];
    let principal = direcciones.find(d => d.principal === true);

    if (principal) {
        dep.value = principal.departamento;
        cargarProvincias();

        setTimeout(() => {
            prov.value = principal.provincia;
            cargarDistritos();

            setTimeout(() => {
                dist.value = principal.distrito;
            }, 40);
        }, 40);

        document.getElementById("direccionExactaInput").value = principal.direccion;
    }


    /* ============================================================
       RESUMEN DE COMPRA (CARRITO)
    ============================================================ */
    const resumenHTML = document.getElementById("resumenCompraHTML");

    function obtenerCarrito() {
        return JSON.parse(localStorage.getItem("carrito")) || [];
    }

    function agrupar() {
        const plano = obtenerCarrito();
        const mapa = {};

        plano.forEach(p => {
            if (!mapa[p.id]) mapa[p.id] = { ...p, cantidad: 0 };
            mapa[p.id].cantidad++;
        });

        return Object.values(mapa);
    }

    function renderResumen() {
        const items = agrupar();
        let subtotal = items.reduce((a, i) => a + i.precio * i.cantidad, 0);
        let envio = 5;
        let total = subtotal + envio;

        resumenHTML.innerHTML = `
            <h2 class="subtitulo" style="text-align:center;">Resumen de Compra</h2>

            <div class="lista-resumen">
                ${items.map(i => `
                    <div class="linea-item">
                        <span>${i.nombre}</span>
                        <span>x${i.cantidad}</span>
                        <span>S/ ${(i.precio * i.cantidad).toFixed(2)}</span>
                    </div>
                `).join("")}
            </div>

            <hr>

            <div class="resumen-totales">
                <p><strong>Subtotal:</strong><span>S/ ${subtotal.toFixed(2)}</span></p>
                <p><strong>Envío:</strong><span>S/ ${envio.toFixed(2)}</span></p>
                <p class="total-final"><strong>Total:</strong><span>S/ ${total.toFixed(2)}</span></p>
            </div>
        `;
    }

    renderResumen();


    /* ============================================================
       MÉTODO DE PAGO
    ============================================================ */
    const paymentContent = document.getElementById("paymentContent");

    function activar(boton) {
        document.querySelectorAll(".pay-btn").forEach(b => b.classList.remove("active"));
        boton.classList.add("active");
    }

    document.getElementById("payTarjeta").onclick = () => {
        activar(payTarjeta);
        paymentContent.innerHTML = `
            <h3>Pago con Tarjeta</h3>

            <div class="input-box">
                <label>Número de Tarjeta</label>
                <input type="number" id="cardNumber" placeholder="#### #### #### ####">
            </div>

            <div class="row-2">
                <div class="input-box">
                    <label>Mes (MM)</label>
                    <input type="number" id="cardMes" min="1" max="12">
                </div>

                <div class="input-box">
                    <label>Año (AA)</label>
                    <input type="number" id="cardAnio" min="25" max="99">
                </div>
            </div>

            <div class="input-box">
                <label>CVV</label>
                <input type="number" id="cardCVV" placeholder="***">
            </div>
        `;
    };

    document.getElementById("payYape").onclick = () => {
        activar(payYape);
        paymentContent.innerHTML = `
            <h3>Paga con Yape</h3>
            <img src="img/QR/PagarYAPE.png" class="qrImagen">
        `;
    };

    document.getElementById("payPlin").onclick = () => {
        activar(payPlin);
        paymentContent.innerHTML = `
            <h3>Paga con Plin</h3>
            <img src="img/QR/Plin_QR.png" class="qrImagen">
        `;
    };

    // Mostrar tarjeta por defecto
    payTarjeta.click();


    /* ============================================================
       FINALIZAR PAGO
    ============================================================ */
    document.getElementById("btnFinalizarPago").onclick = () => {

        /* VALIDAR DATOS PERSONALES */
        const nombre = nombreInput.value.trim();
        const apeP = apellidoPInput.value.trim();
        const apeM = apellidoMInput.value.trim();
        const telefono = telefonoInput.value.trim();
        const tipoDoc = tipoDocInput.value.trim();
        const numDoc = numeroDocInput.value.trim();

        if (!nombre || !apeP || !apeM || !telefono || !tipoDoc || !numDoc) {
            mostrarToast("Completa todos los datos personales.");
            return;
        }


        /* VALIDAR DIRECCIÓN */
        const depVal = dep.value.trim();
        const provVal = prov.value.trim();
        const distVal = dist.value.trim();
        const dirExacta = direccionExactaInput.value.trim();

        if (!depVal || !provVal || !distVal || !dirExacta) {
            mostrarToast("Completa toda la información de tu dirección.");
            return;
        }


        /* VALIDAR MÉTODO DE PAGO */
        let metodoReadable = "";

        if (payTarjeta.classList.contains("active")) {
            metodoReadable = "Tarjeta";

            const cardNumber = cardNumberInput.value || "";
            const mes = cardMes.value || "";
            const anio = cardAnio.value || "";
            const cvv = cardCVV.value || "";

            if (!cardNumber || !mes || !anio || !cvv) {
                mostrarToast("Completa todos los campos de la tarjeta.");
                return;
            }

            if (cardNumber.length !== 16) {
                mostrarToast("El número de tarjeta debe tener 16 dígitos.");
                return;
            }

            if (cvv.length !== 3) {
                mostrarToast("El CVV debe tener 3 dígitos.");
                return;
            }

        } else if (payYape.classList.contains("active")) {
            metodoReadable = "Yape";

        } else if (payPlin.classList.contains("active")) {
            metodoReadable = "Plin";

        } else {
            mostrarToast("Selecciona un método de pago.");
            return;
        }


        /* ARMAR PRODUCTOS DEL CARRITO */
        const carritoPlano = JSON.parse(localStorage.getItem("carrito")) || [];
        const agrupados = {};

        carritoPlano.forEach(p => {
            if (!agrupados[p.id]) agrupados[p.id] = { ...p, cantidad: 0 };
            agrupados[p.id].cantidad++;
        });

        const productos = Object.values(agrupados);

        const subtotal = productos.reduce((a, i) => a + (i.precio * i.cantidad), 0);
        const envio = 5;
        const total = subtotal + envio;


        /* OBJETO FINAL */
        const resumenCompra = {
            comprador: {
                nombre,
                apellidoP: apeP,
                apellidoM: apeM,
                correo: usuario.correo,
                telefono,
                tipoDoc,
                numDoc
            },
            direccion: {
                departamento: depVal,
                provincia: provVal,
                distrito: distVal,
                direccionExacta: dirExacta
            },
            metodoPago: metodoReadable,
            productos,
            envio,
            subtotal,
            total
        };

        localStorage.setItem("resumenCompra", JSON.stringify(resumenCompra));


        /* ============================================================
           GUARDAR EN HISTORIAL
        ============================================================ */
        let listaHistorial = JSON.parse(localStorage.getItem(`historial_${usuario.correo}`)) || [];

        const pedidoHistorial = {
            id: listaHistorial.length + 1,
            fecha: new Date().toLocaleDateString("es-PE"),
            metodoPago: metodoReadable,
            total,
            productos,
            comprador: resumenCompra.comprador,
            direccion: resumenCompra.direccion,
            envio
        };

        listaHistorial.unshift(pedidoHistorial);
        localStorage.setItem(`historial_${usuario.correo}`, JSON.stringify(listaHistorial));


        /* ============================================================
           MOSTRAR MODAL Y REDIRECCIÓN
        ============================================================ */
        document.getElementById("modalCompra").style.display = "flex";

        localStorage.removeItem("carrito");

        setTimeout(() => {
            window.location.href = "ResumenCompra.html";
        }, 3000);
    };

});
