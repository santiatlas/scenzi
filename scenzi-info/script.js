
/
// ======================================
// SCENZI - CONFIGURACIÓN
// ======================================

const WHATSAPP = "5491134947669";

const productos = [
    {
        nombre: "CASIO AQ-230",
        precio: 0,
        imagen: "https://d22fxaf9t8d39k.cloudfront.net/71444ea2d53c1d13bbc54b4cd66184d52c79e70ff0c010a2466a20f459dd91a9403882.jpg"
    },
    {
        nombre: "CASIO DAYDATE MTP",
        precio: 0,
        imagen: "https://d22fxaf9t8d39k.cloudfront.net/b093c2b7f04cc598547a4a58ec8fe4cdcc227c6bcef3751c2e7799a3662c9d38403882.png"
    },
    {
        nombre: "G-SHOCK MUD 007",
        precio: 0,
        imagen: "https://d22fxaf9t8d39k.cloudfront.net/94ca65bec640109c07a00e4452b146458381710d58316bf1607c988d3ed191c3403882.jpg"
    },
    {
        nombre: "G-SHOCK GA-2100 BEIGE",
        precio: 0,
        imagen: "https://d22fxaf9t8d39k.cloudfront.net/dcb9d4268202c44f0449d853559167c0fcf10b7936e18d4a5372091bbeb10b3f403882.jpg"
    },
    {
        nombre: "TAG HEUER FÓRMULA II",
        precio: 0,
        imagen: "https://d22fxaf9t8d39k.cloudfront.net/1a072abfc011d309952fbf319fb6a823eb739ec335a7fe37963d170c3282d401403882.jpg"
    },
    {
        nombre: "CARTIER CRONOS",
        precio: 0,
        imagen: "https://d22fxaf9t8d39k.cloudfront.net/72111187353d90c4d5e1c6ff70027861fb3ef5ded981e4a6680b640cb3041951403882.jpg"
    },
    {
        nombre: "CASIO MTP-B145",
        precio: 0,
        imagen: "https://d22fxaf9t8d39k.cloudfront.net/e6445672c0d6fd573ecad281262de9053516f95f8a3688c7bfdb7044ea198578403882.png"
    },
    {
        nombre: "CASIO 8919",
        precio: 0,
        imagen: "https://d22fxaf9t8d39k.cloudfront.net/5a0376077898ab80c1e93ece44dad9db2934ca64418adb7882fe180c97c0ee4e403882.png"
    },
    {
        nombre: "DIGITAL WR 003",
        precio: 0,
        imagen: "https://d22fxaf9t8d39k.cloudfront.net/887ecc622d3c4ead7cb281fe72b43f4b4525220cce1ad27eb380ccdc21299fcc403882.jpg"
    },

    // ======================================
    // LINEA BASIC
    // ======================================

    {
        nombre: "LINEA BASIC 0119",
        precio: 0,
        imagen: "https://d22fxaf9t8d39k.cloudfront.net/703448097d65179ccfa02e9ef910bda440153dcf70ec192730b593b311b96ad1403882.jpg"
    },
    {
        nombre: "LINEA BASIC 0116",
        precio: 0,
        imagen: "https://d22fxaf9t8d39k.cloudfront.net/604247a4971769db75f928e8a58310625f9bcf5f13b77fb24082f59e9d6cc14b403882.jpg"
    },
    {
        nombre: "LINEA BASIC 0115",
        precio: 0,
        imagen: "https://d22fxaf9t8d39k.cloudfront.net/5eaa113453fd87b45d6d82e4991839bfe7550ae4ae2deee634417ba9b51bad9c403882.jpg"
    },

    // ======================================
    // ROLEX
    // ======================================

    {
        nombre: "ROLEX DORADO MALLA DORADA",
        precio: 0,
        oferta: true,
        cuotas: true,
        imagen: "https://d22fxaf9t8d39k.cloudfront.net/e4d7b8a9cbed8ad2ba37d63c6457a68b925fcf5485a5cf3955098d125236cd91403882.jpg"
    },
    {
        nombre: "ROLEX GRIS MALLA DE ACERO",
        precio: 0,
        oferta: false,
        imagen: "https://d22fxaf9t8d39k.cloudfront.net/8e7175066058e33303f5eed90ae287c1250a069e80087f109d68ef5f7995c373403882.png"
    }
];


// ======================================
// SCENZI - COLECCIÓN INTERACTIVA
// ======================================

const contenedor = document.getElementById("productos");

if (contenedor) {

    let relojVisible = 0;

    productos.forEach(producto => {

        const tarjeta = document.createElement("article");
        tarjeta.className = "producto";

        const imagen = document.createElement("img");
        imagen.src = producto.imagen;
        imagen.alt = producto.nombre;
        imagen.loading = "lazy";

        const nombre = document.createElement("h3");
        nombre.textContent = producto.nombre;

        const precio = document.createElement("p");
        precio.className = "precio";

        precio.textContent = producto.precio > 0
            ? "$" + producto.precio.toLocaleString("es-AR")
            : "CONSULTAR PRECIO";

        // ETIQUETA ROJA DE OFERTA
        if (producto.oferta) {

            tarjeta.style.position = "relative";

            const etiqueta = document.createElement("span");
            etiqueta.textContent = "OFERTA";

            etiqueta.style.position = "absolute";
            etiqueta.style.top = "12px";
            etiqueta.style.left = "12px";
            etiqueta.style.background = "#c41225";
            etiqueta.style.color = "#ffffff";
            etiqueta.style.padding = "7px 13px";
            etiqueta.style.fontSize = "11px";
            etiqueta.style.fontWeight = "700";
            etiqueta.style.letterSpacing = "2px";
            etiqueta.style.borderRadius = "2px";
            etiqueta.style.zIndex = "5";
            etiqueta.style.boxShadow = "0 3px 12px rgba(0,0,0,.3)";

            tarjeta.appendChild(etiqueta);
        }

        // BOTÓN DE CONSULTA POR WHATSAPP
        const boton = document.createElement("a");
        boton.className = "boton";
        boton.textContent = "CONSULTAR ↗";
        boton.target = "_blank";
        boton.rel = "noopener";

        boton.href = "https://wa.me/" + WHATSAPP +
            "?text=" + encodeURIComponent(
                "Hola! Me interesaba el modelo " + producto.nombre +
                ". Quería saber su valor y si está disponible."
            );

        // AGREGAR ELEMENTOS A LA TARJETA
        tarjeta.append(imagen, nombre, precio);

        // DETALLE ELEGANTE DE CUOTAS
        if (producto.cuotas) {

            const cuotas = document.createElement("p");
            cuotas.textContent = "✦ HASTA 2 CUOTAS";

            cuotas.style.color = "#b99a55";
            cuotas.style.fontSize = "12px";
            cuotas.style.fontWeight = "700";
            cuotas.style.letterSpacing = "2px";
            cuotas.style.margin = "8px 0 14px";
            cuotas.style.textTransform = "uppercase";

            tarjeta.appendChild(cuotas);
        }

        tarjeta.appendChild(boton);
        contenedor.appendChild(tarjeta);

    });

    // ELEMENTOS DEL CARRUSEL
    const anterior = document.getElementById("anteriorReloj");
    const siguiente = document.getElementById("siguienteReloj");
    const indicadores = document.getElementById("indicadoresRelojes");

    const tarjetas = contenedor.querySelectorAll(".producto");

    // CREAR INDICADORES
    if (indicadores) {

        indicadores.innerHTML = "";

        tarjetas.forEach((tarjeta, indice) => {

            const punto = document.createElement("button");
            punto.className = "indicador-reloj";
            punto.setAttribute("aria-label", "Ver reloj " + (indice + 1));

            punto.addEventListener("click", () => {
                mostrarReloj(indice);
            });

            indicadores.appendChild(punto);

        });

    }

    // MOSTRAR RELOJ SELECCIONADO
    function mostrarReloj(indice) {

        if (!tarjetas.length) return;

        relojVisible = (indice + tarjetas.length) % tarjetas.length;

        contenedor.style.transform =
            `translateX(-${relojVisible * 100}%)`;

        if (indicadores) {
            indicadores.querySelectorAll(".indicador-reloj").forEach((punto, i) => {
                punto.classList.toggle("activo", i === relojVisible);
            });
        }
    }

    // FLECHA ANTERIOR
    if (anterior) {
        anterior.addEventListener("click", () => {
            mostrarReloj(relojVisible - 1);
        });
    }

    // FLECHA SIGUIENTE
    if (siguiente) {
        siguiente.addEventListener("click", () => {
            mostrarReloj(relojVisible + 1);
        });
    }

    // DESLIZAR EN CELULARES
    let inicioToque = 0;

    contenedor.addEventListener("touchstart", evento => {
        inicioToque = evento.changedTouches[0].screenX;
    }, { passive: true });

    contenedor.addEventListener("touchend", evento => {

        const finalToque = evento.changedTouches[0].screenX;
        const diferencia = finalToque - inicioToque;

        if (Math.abs(diferencia) > 50) {
            if (diferencia < 0) {
                mostrarReloj(relojVisible + 1);
            } else {
                mostrarReloj(relojVisible - 1);
            }
        }

    }, { passive: true });

    mostrarReloj(0);
}


// ======================================
// SCENZI - WHATSAPP DE CONTACTO
// ======================================

const contactoWhatsapp = document.getElementById("contact-whatsapp");

if (contactoWhatsapp) {
    contactoWhatsapp.href = "https://wa.me/" + WHATSAPP;
    contactoWhatsapp.target = "_blank";
    contactoWhatsapp.rel = "noopener";
}


// ======================================
// SCENZI - ANIMACIONES Y FRASES
// ======================================

document.addEventListener("DOMContentLoaded", () => {

    const elementos = document.querySelectorAll(
        ".producto, h2, .scenzi-frase, .scenzi-sello"
    );

    elementos.forEach(elemento => {
        elemento.classList.add("scenzi-reveal");
    });

    if ("IntersectionObserver" in window) {

        const observador = new IntersectionObserver(entradas => {

            entradas.forEach(entrada => {

                if (entrada.isIntersecting) {
                    entrada.target.classList.add("visible");
                    observador.unobserve(entrada.target);
                }

            });

        }, { threshold: 0.12 });

        elementos.forEach(elemento => {
            observador.observe(elemento);
        });

    } else {

        elementos.forEach(elemento => {
            elemento.classList.add("visible");
        });

    }

    // FRASES CAMBIANTES
    const frases = [
        "ELEGANCIA EN CADA SEGUNDO",
        "EL TIEMPO ES TUYO",
        "TU ESTILO, TU TIEMPO",
        "PRECISIÓN Y DISTINCIÓN",
        "SCENZI • MÁS QUE UN RELOJ",
        "CADA SEGUNDO CUENTA",
        "EL DETALLE MARCA LA DIFERENCIA",
        "FORJÁ TU PROPIO ESTILO",
        "TU TIEMPO, TU IDENTIDAD"
    ];

    const fraseSuperior = document.getElementById("fraseScenzi");

    if (fraseSuperior) {

        let indice = 0;

        setInterval(() => {

            fraseSuperior.style.opacity = "0";

            setTimeout(() => {

                indice = (indice + 1) % frases.length;
                fraseSuperior.textContent = frases[indice];
                fraseSuperior.style.opacity = "1";

            }, 400);

        }, 3500);

    }

});


// ======================================
// SCENZI - RELOJ DIGITAL
// ======================================

function actualizarReloj() {

    const reloj = document.getElementById("relojDigital");

    if (!reloj) return;

    const ahora = new Date();

    reloj.textContent = ahora.toLocaleTimeString("es-AR", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false
    });

}

actualizarReloj();
setInterval(actualizarReloj, 1000);


// ======================================
// SCENZI - LUZ DEL MOUSE
// ======================================

const luzScenzi = document.getElementById("scenzi-luz");

if (luzScenzi) {

    document.addEventListener("mousemove", evento => {

        luzScenzi.style.left = evento.clientX + "px";
        luzScenzi.style.top = evento.clientY + "px";

    });

}


// ======================================
// SCENZI - VOLVER ARRIBA
// ======================================

const botonArriba = document.getElementById("volverArriba");

if (botonArriba) {

    window.addEventListener("scroll", () => {

        if (window.scrollY > 300) {
            botonArriba.classList.add("visible");
        } else {
            botonArriba.classList.remove("visible");
        }

    });

    botonArriba.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}


// ======================================
// SCENZI - FINAL
// ======================================

console.log("SCENZI cargado correctamente");
