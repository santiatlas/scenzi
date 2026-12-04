// =====================================
// SCENZI - CONFIGURACIÓN
// =====================================

const WHATSAPP = "5491134947669";


// =====================================
// PRODUCTOS
// =====================================

const productos = [
    {
        nombre: "RELOJ ELEGANTE",
        precio: 0,
        imagen: "imagenes/reloj1.jpg"
    },
    {
        nombre: "RELOJ CLÁSICO",
        precio: 0,
        imagen: "imagenes/reloj2.jpg"
    }
];


// =====================================
// MOSTRAR PRODUCTOS
// =====================================

const contenedor = document.getElementById("productos");

if (contenedor) {

    productos.forEach(producto => {

        const tarjeta = document.createElement("article");
        tarjeta.className = "producto";

        const imagen = document.createElement("img");
        imagen.src = producto.imagen;
        imagen.alt = producto.nombre;

        const nombre = document.createElement("h3");
        nombre.textContent = producto.nombre;

        const precio = document.createElement("p");
        precio.className = "precio";

        precio.textContent = producto.precio > 0
            ? "$" + producto.precio.toLocaleString("es-AR")
            : "CONSULTAR PRECIO";

        const boton = document.createElement("a");
        boton.className = "boton";
        boton.textContent = "CONSULTAR ↗";
        boton.target = "_blank";
        boton.rel = "noopener";

        boton.href = "https://wa.me/" + WHATSAPP +
            "?text=" + encodeURIComponent(
                "Hola! Me interesa el " + producto.nombre + " de SCENZI."
            );

        tarjeta.append(imagen, nombre, precio, boton);
        contenedor.appendChild(tarjeta);

    });

}


// =====================================
// WHATSAPP DE CONTACTO
// =====================================

const contactoWhatsapp = document.getElementById("contact-whatsapp");

if (contactoWhatsapp) {
    contactoWhatsapp.href = "https://wa.me/" + WHATSAPP;
}


// =====================================
// SCENZI - FRASES AUTOMÁTICAS
// =====================================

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

    let indiceFrase = 0;

    setInterval(() => {

        fraseSuperior.style.opacity = "0";

        setTimeout(() => {

            indiceFrase = (indiceFrase + 1) % frases.length;

            fraseSuperior.textContent = frases[indiceFrase];

            fraseSuperior.style.opacity = "1";

        }, 400);

    }, 3500);

}


// =====================================
// SCENZI - RELOJ DIGITAL
// =====================================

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


// =====================================
// SCENZI - LUZ DORADA DEL MOUSE
// =====================================

const luzScenzi = document.getElementById("scenzi-luz");

if (luzScenzi) {

    document.addEventListener("mousemove", (evento) => {

        luzScenzi.style.left = evento.clientX + "px";
        luzScenzi.style.top = evento.clientY + "px";

    });

}


// =====================================
// SCENZI - BOTÓN VOLVER ARRIBA
// =====================================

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


// =====================================
// SCENZI - APARICIÓN SUAVE
// =====================================

function activarAnimaciones() {

    const elementos = document.querySelectorAll(
        ".producto, h2, .scenzi-frase, .scenzi-sello"
    );

    if (!("IntersectionObserver" in window)) {

        elementos.forEach(elemento => {
            elemento.classList.add("visible");
        });

        return;
    }

    elementos.forEach(elemento => {
        elemento.classList.add("scenzi-reveal");
    });

    const observador = new IntersectionObserver((entradas) => {

        entradas.forEach(entrada => {

            if (entrada.isIntersecting) {

                entrada.target.classList.add("visible");

                observador.unobserve(entrada.target);

            }

        });

    }, {
        threshold: 0.12
    });

    elementos.forEach(elemento => {
        observador.observe(elemento);
    });

}


// =====================================
// INICIAR ANIMACIONES
// =====================================

if (document.readyState === "loading") {

    document.addEventListener("DOMContentLoaded", activarAnimaciones);

} else {

    activarAnimaciones();

}


console.log("SCENZI cargado correctamente");