
const WHATSAPP = "5491134947669";
const INSTAGRAM = "https://www.instagram.com/";

// =====================================
// CATÁLOGO SCENZI
// =====================================

const productos = [
    {nombre:"CASIO DAYDATE - MTP", precio:74900, categoria:"clasico", imagen:"https://d22fxaf9t8d39k.cloudfront.net/b093c2b7f04cc598547a4a58ec8fe4cdcc227c6bcef3751c2e7799a3662c9d38403882.png"},
    {nombre:"CASIO MTP-B145", precio:72100, categoria:"elegante", imagen:"https://d22fxaf9t8d39k.cloudfront.net/e6445672c0d6fd573ecad281262de9053516f95f8a3688c7bfdb7044ea198578403882.png"},
    {nombre:"CASIO AQ-230", precio:69999, categoria:"clasico", imagen:"https://d22fxaf9t8d39k.cloudfront.net/71444ea2d53c1d13bbc54b4cd66184d52c79e70ff0c010a2466a20f459dd91a9403882.jpg"},

    {nombre:"LÍNEA BASIC 0080 H", precio:32100, categoria:"clasico", imagen:"https://d22fxaf9t8d39k.cloudfront.net/172d309d122df36ce6d335b38456d65a215b6f032fafa3d46b7232fd32abd08e403882.png"},
    {nombre:"LÍNEA BASIC 0059 H", precio:38999, categoria:"clasico", imagen:"https://d22fxaf9t8d39k.cloudfront.net/e4d7b8a9cbed8ad2ba37d63c6457a68b925fcf5485a5cf3955098d125236cd91403882.jpg"},
    {nombre:"LÍNEA BASIC 0119", precio:35200, categoria:"clasico", imagen:"https://d22fxaf9t8d39k.cloudfront.net/604247a4971769db75f928e8a58310625f9bcf5f13b77fb24082f59e9d6cc14b403882.jpg"},
    {nombre:"LÍNEA BASIC 0116", precio:34999, categoria:"clasico", imagen:"https://d22fxaf9t8d39k.cloudfront.net/5eaa113453fd87b45d6d82e4991839bfe7550ae4ae2deee634417ba9b51bad9c403882.jpg"},
    {nombre:"LÍNEA BASIC 0115", precio:34100, categoria:"clasico", imagen:"https://d22fxaf9t8d39k.cloudfront.net/fc8b99be21b31b35145668397621af591fdba811c088b04f8fe54c12d892681d403882.png"},
    {nombre:"TOMI DAY-DATE", precio:42100, categoria:"clasico", imagen:"https://d22fxaf9t8d39k.cloudfront.net/703448097d65179ccfa02e9ef910bda440153dcf70ec192730b593b311b96ad1403882.jpg"},

    {nombre:"LÍNEA DEPORTIVA SUMERGIBLE 0009", precio:45200, categoria:"sumergible", imagen:"https://d22fxaf9t8d39k.cloudfront.net/ec7fb5684268e3f05aef42ac72ef6aa3eef6e5aba32e469390bf582e89ee36aa403882.png"},
    {nombre:"TOMI SUMERGIBLE 004", precio:42100, categoria:"sumergible", imagen:"https://d22fxaf9t8d39k.cloudfront.net/96a4f4cefb6ae00876d4363623f8d67753a70dfcae107c49047b94e969fed12b403882.jpg"},
    {nombre:"LÍNEA DEPORTIVA SUMERGIBLE 0010", precio:45200, categoria:"sumergible", imagen:"https://d22fxaf9t8d39k.cloudfront.net/4d1a178b8e907af100d820ac9517bfb504f322f953eccd11be6b565e0fb337af403882.png"},
    {nombre:"LÍNEA DEPORTIVA SUMERGIBLE 0008", precio:44999, categoria:"sumergible", imagen:"https://d22fxaf9t8d39k.cloudfront.net/1ff50b452bfb0fb40d8b3c4ef79295a8507ff55797b5eec57fa06bf06d3eea2e403882.jpg"},
    {nombre:"LÍNEA DEPORTIVA SUMERGIBLE 0006", precio:44200, categoria:"sumergible", imagen:"https://d22fxaf9t8d39k.cloudfront.net/8e7175066058e33303f5eed90ae287c1250a069e80087f109d68ef5f7995c373403882.png"},

    {nombre:"G-SHOCK MUD 007", precio:89999, categoria:"deportivo", imagen:"https://d22fxaf9t8d39k.cloudfront.net/83288226d673813600be60efcc15b355cf886da1b1eae97ec44b03d4e0fa6d6e403882.png"},
    {nombre:"G-SHOCK G-SQUAD", precio:84200, categoria:"deportivo", imagen:"https://d22fxaf9t8d39k.cloudfront.net/dcb9d4268202c44f0449d853559167c0fcf10b7936e18d4a5372091bbeb10b3f403882.jpg"},
    {nombre:"G-SHOCK GA-2100 BEIGE", precio:79999, categoria:"deportivo", imagen:"https://d22fxaf9t8d39k.cloudfront.net/751a3639a592822adc367d84b69885e3d765eb6895a66363700825f66ab9d539403882.jpg"},
    {nombre:"G-SHOCK GA-2100 BLUE", precio:79900, categoria:"deportivo", imagen:"https://d22fxaf9t8d39k.cloudfront.net/eaf7ae4fa8c297f9064d607dbe7d13cae3ea7ecf2e9b9e2b3a748ed685cdc1bf403882.jpg"},
    {nombre:"G-SHOCK MUDMASTER", precio:99999, categoria:"deportivo", imagen:"https://d22fxaf9t8d39k.cloudfront.net/c24d6bdd7bf235c7840e3547d782abb289450c057d7ad92db91ddfa0295ffeb7403882.jpg"},
    {nombre:"G-SHOCK MT-G IV", precio:112100, categoria:"deportivo", imagen:"https://d22fxaf9t8d39k.cloudfront.net/b25cbd951e0bedc5e4a466d189757efaa89b011f8dabb6d4c15d9c846e237566403882.png"},

    {nombre:"G-SHOCK WS-1400H", precio:49999, categoria:"digital", imagen:"https://d22fxaf9t8d39k.cloudfront.net/d8876b4146c8d66e425a4df4567d164ee03bb3242c202cbb8239cdbb7ef348db403882.jpg"},
    {nombre:"G-SHOCK GBX-100", precio:69999, categoria:"digital", imagen:"https://d22fxaf9t8d39k.cloudfront.net/08ed00d021c969c335e40355f47d604b33ebf335f0d75fe8895f288057f2f0f7403882.jpg"},

    {nombre:"TAG HEUER - FÓRMULA II", precio:89999, categoria:"marca", imagen:"https://d22fxaf9t8d39k.cloudfront.net/1a072abfc011d309952fbf319fb6a823eb739ec335a7fe37963d170c3282d401403882.jpg"},
    {nombre:"CARTIER CRONOS", precio:94999, categoria:"marca", imagen:"https://d22fxaf9t8d39k.cloudfront.net/72111187353d90c4d5e1c6ff70027861fb3ef5ded981e4a6680b640cb3041951403882.jpg"},
    {nombre:"ROLEX OYSTER A01", precio:109999, categoria:"marca", imagen:"https://d22fxaf9t8d39k.cloudfront.net/6eb483bfa8561c4d9d8bbfa2f2491207a5704810397c2bd9118f7fedad0592ac403882.jpg"},
    {nombre:"ROLEX I AA+", precio:99999, categoria:"marca", imagen:"https://d22fxaf9t8d39k.cloudfront.net/d1968e2f6c1a77cdc655dc052035c9584693ecc3a909bc96b4f0be05c1c84797403882.jpg"},

    // =====================================
    // 12 MODELOS NUEVOS DE CHS RELOJES
    // =====================================

    {nombre:"CASIO MTP-1302 H", precio:49999, categoria:"clasico", imagen:"https://d22fxaf9t8d39k.cloudfront.net/29aea2e0aba3cbcc65483b2387269fb4e293f85881fdd1cb44216640c4c54981403882.png"},
    {nombre:"CASIO MTP-1370 II H", precio:49999, categoria:"clasico", imagen:"https://d22fxaf9t8d39k.cloudfront.net/119ad93040c35230c2a84f856ba5339068e890e0f8cc0df18c161047eecc8068403882.png"},
    {nombre:"CASIO F91-W H", precio:39999, categoria:"digital", imagen:"https://d22fxaf9t8d39k.cloudfront.net/880932b62557231051abe4d51a4e10f00ceb81eec94715c13081bb4ed88adee1403882.jpg"},

    {nombre:"LÍNEA DEPORTIVA 0035 H", precio:29999, categoria:"digital", imagen:"https://d22fxaf9t8d39k.cloudfront.net/cebf5409261d252e4815cd1a80abf97e9015b8acdfc0341bdb04f85f27d2f0bf403882.png"},
    {nombre:"LÍNEA DEPORTIVA 0034 H", precio:29999, categoria:"digital", imagen:"https://d22fxaf9t8d39k.cloudfront.net/77f6afcf9afc61700c6860876ec79ac3aa4f00bc123969ba32c34f4b0654718b403882.png"},

    {nombre:"LÍNEA DEPORTIVA SUMERGIBLE 0012", precio:44999, categoria:"sumergible", imagen:"https://d22fxaf9t8d39k.cloudfront.net/cd9f68059fc0474d9f750b9af9b0604100790e26513a7527c6d2a97554989081403882.jpg"},
    {nombre:"TOMI SUMERGIBLE 003", precio:39999, categoria:"sumergible", imagen:"https://d22fxaf9t8d39k.cloudfront.net/a6c27b8798f35d3ea0da8ecbba866f5a37a792a151b7cbe8488a16409b3cc04c403882.jpg"},

    {nombre:"CASIO MTP-VC01 H", precio:39999, categoria:"clasico", imagen:"https://d22fxaf9t8d39k.cloudfront.net/6695cd1fef69d9e619484de38cedb462db1f788661a8c17d872b866acbd818e6403882.jpg"},
    {nombre:"LÍNEA VINTAGE 0023", precio:29999, categoria:"digital", imagen:"https://d22fxaf9t8d39k.cloudfront.net/880932b62557231051abe4d51a4e10f00ceb81eec94715c13081bb4ed88adee1403882.jpg"},

    {nombre:"LÍNEA BASIC 0114 H", precio:29999, categoria:"clasico", imagen:"https://d22fxaf9t8d39k.cloudfront.net/6695cd1fef69d9e619484de38cedb462db1f788661a8c17d872b866acbd818e6403882.jpg"},
    {nombre:"LÍNEA BASIC 0112 H", precio:29999, categoria:"clasico", imagen:"https://d22fxaf9t8d39k.cloudfront.net/75e3058089813d4df694f80ea882eac4ce6a6a1a54c7d762cec9af7b716b842e403882.jpg"},

    {nombre:"ROLEX DAYJUST AA+ CUERO", precio:49999, categoria:"marca", imagen:"https://d22fxaf9t8d39k.cloudfront.net/d1968e2f6c1a77cdc655dc052035c9584693ecc3a909bc96b4f0be05c1c84797403882.jpg"}
];

// =====================================
// OFERTAS NAVIDEÑAS
// =====================================

const descuentos = {
    "LÍNEA BASIC 0119": 10,
    "LÍNEA BASIC 0116": 10,
    "LÍNEA BASIC 0115": 10,
    "LÍNEA BASIC 0059 H": 10,

    "CASIO MTP-B145": 5,
    "CASIO AQ-230": 5,
    "TOMI DAY-DATE": 5,
    "LÍNEA DEPORTIVA SUMERGIBLE 0009": 5
};

const ofertasNavidenas = [
    "LÍNEA BASIC 0119",
    "LÍNEA BASIC 0116",
    "LÍNEA BASIC 0115",
    "LÍNEA BASIC 0059 H"
];

function descuentoProducto(producto) {
    return descuentos[producto.nombre] || 0;
}

function precio(valor) {
    return valor > 0
        ? "$" + valor.toLocaleString("es-AR")
        : "CONSULTAR PRECIO";
}

function precioOferta(producto) {
    const porcentaje = descuentoProducto(producto);
    return Math.round(producto.precio * (1 - porcentaje / 100));
}

function esOfertaNavidena(producto) {
    return ofertasNavidenas.includes(producto.nombre);
}

function consultar(reloj) {
    const porcentaje = descuentoProducto(reloj);
    const valorFinal = precioOferta(reloj);

    const mensaje = porcentaje > 0
        ? `Hola me interesaba el modelo ${reloj.nombre}, queria saber su valor con el ${porcentaje}% OFF: ${precio(valorFinal)} y si esta disponible`
        : `Hola me interesaba el modelo ${reloj.nombre}, queria saber su valor de ${precio(reloj.precio)} y si esta disponible`;

    return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensaje)}`;
}

// =====================================
// ELEMENTOS DEL CATÁLOGO
// =====================================

const contenedor = document.getElementById("productos");
const buscador = document.getElementById("buscadorProductos");
const filtro = document.getElementById("filtroCategoria");

// =====================================
// MOSTRAR PRODUCTOS
// =====================================

function renderProductos() {
    if (!contenedor || !buscador || !filtro) return;

    const busqueda = buscador.value.toLowerCase().trim();
    const categoria = filtro.value;

    const lista = productos.filter(p => {
        const coincideNombre = p.nombre.toLowerCase().includes(busqueda);
        const coincideCategoria = categoria === "todos" || p.categoria === categoria;
        return coincideNombre && coincideCategoria;
    });

    contenedor.innerHTML = "";

    lista.forEach(p => {
        const tarjeta = document.createElement("article");
        tarjeta.className = "producto";

        const foto = document.createElement("div");
        foto.className = "producto-foto";
        foto.style.position = "relative";

        const img = document.createElement("img");
        img.src = p.imagen;
        img.alt = p.nombre;
        img.loading = "lazy";

        img.onerror = () => {
            foto.classList.add("imagen-error");
            img.remove();

            const aviso = document.createElement("span");
            aviso.textContent = "IMAGEN NO DISPONIBLE";
            foto.append(aviso);
        };

        foto.append(img);

        const porcentaje = descuentoProducto(p);

        if (porcentaje > 0) {
            const sello = document.createElement("span");

            sello.textContent = esOfertaNavidena(p)
                ? `🎄 OFERTA NAVIDEÑA · ${porcentaje}% OFF`
                : `${porcentaje}% OFF`;

            sello.style.position = "absolute";
            sello.style.top = "12px";
            sello.style.left = "12px";
            sello.style.zIndex = "2";
            sello.style.padding = "8px 11px";
            sello.style.borderRadius = "4px";
            sello.style.background = esOfertaNavidena(p) ? "#9b2020" : "#c6a66b";
            sello.style.color = "#ffffff";
            sello.style.fontSize = "10px";
            sello.style.fontWeight = "800";
            sello.style.letterSpacing = "0.4px";
            sello.style.boxShadow = "0 3px 12px #0008";

            foto.append(sello);
        }

        const categoriaTexto = document.createElement("p");
        categoriaTexto.className = "categoria";
        categoriaTexto.textContent = p.categoria.toUpperCase();

        const nombre = document.createElement("h3");
        nombre.textContent = p.nombre;

        const valor = document.createElement("p");
        valor.className = "precio";

        if (porcentaje > 0) {
            const precioAnterior = document.createElement("p");
            precioAnterior.textContent = precio(p.precio);
            precioAnterior.style.textDecoration = "line-through";
            precioAnterior.style.opacity = "0.55";
            precioAnterior.style.fontSize = "14px";
            precioAnterior.style.marginBottom = "3px";

            valor.textContent = precio(precioOferta(p));
            valor.style.color = "#c6a66b";
            valor.style.fontWeight = "800";
            valor.style.fontSize = "21px";
            valor.style.marginTop = "0";

            tarjeta.append(foto, categoriaTexto, nombre, precioAnterior, valor);
        } else {
            valor.textContent = precio(p.precio);
            tarjeta.append(foto, categoriaTexto, nombre, valor);
        }

        const boton = document.createElement("a");
        boton.className = "boton";
        boton.href = consultar(p);
        boton.target = "_blank";
        boton.rel = "noopener";
        boton.textContent = "CONSULTAR POR WHATSAPP ↗";

        tarjeta.append(boton);
        contenedor.append(tarjeta);
    });

    if (lista.length === 0) {
        const mensaje = document.createElement("p");
        mensaje.className = "sin-resultados";
        mensaje.textContent = "No encontramos relojes con esa búsqueda.";
        contenedor.append(mensaje);
    }
}

if (buscador) buscador.addEventListener("input", renderProductos);
if (filtro) filtro.addEventListener("change", renderProductos);

// =====================================
// WHATSAPP GENERAL
// =====================================

const contacto = document.getElementById("contact-whatsapp");

if (contacto) {
    contacto.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent("Hola SCENZI, quisiera recibir información sobre los relojes disponibles y sus ofertas navideñas.")}`;
}

// =====================================
// INSTAGRAM
// =====================================

const instagram = document.querySelector(".scenzi-instagram");

if (instagram) {
    instagram.href = INSTAGRAM;
    instagram.target = "_blank";
    instagram.rel = "noopener";
}

// =====================================
// RELOJ DIGITAL
// =====================================

function actualizarHora() {
    const reloj = document.getElementById("relojDigital");

    if (reloj) {
        reloj.textContent = new Date().toLocaleTimeString("es-AR");
    }
}

actualizarHora();
setInterval(actualizarHora, 1000);

// =====================================
// LUZ DEL MOUSE
// =====================================

const luz = document.getElementById("scenzi-luz");

if (luz) {
    document.addEventListener("mousemove", e => {
        luz.style.left = e.clientX + "px";
        luz.style.top = e.clientY + "px";
    });
}

// =====================================
// VOLVER ARRIBA
// =====================================

const volver = document.getElementById("volverArriba");

if (volver) {
    window.addEventListener("scroll", () => {
        volver.classList.toggle("visible", window.scrollY > 400);
    });

    volver.addEventListener("click", () => {
        window.scrollTo({top: 0, behavior: "smooth"});
    });
}

// =====================================
// FRASES SUPERIORES
// =====================================

const frases = [
    "🎄 OFERTAS DE NAVIDAD · HASTA 10% OFF",
    "REGALÁ ELEGANCIA ESTA NAVIDAD",
    "EL TIEMPO PASA. TU ESTILO PERMANECE.",
    "SCENZI · TIME EXPERIENCE"
];

let indiceFrase = 0;

setInterval(() => {
    indiceFrase = (indiceFrase + 1) % frases.length;

    const frase = document.getElementById("fraseScenzi");

    if (frase) {
        frase.textContent = frases[indiceFrase];
    }
}, 4000);

// =====================================
// SCENZI AI - ASISTENTE
// =====================================

const launcher = document.getElementById("scenziAiLauncher");
const panel = document.getElementById("scenziAiPanel");
const cerrar = document.getElementById("scenziAiClose");
const formulario = document.getElementById("scenziAiForm");
const entrada = document.getElementById("scenziAiInput");
const mensajes = document.getElementById("scenziAiMessages");

function abrirChat() {
    if (!panel || !entrada) return;

    panel.classList.add("open");
    panel.setAttribute("aria-hidden", "false");
    entrada.focus();
}

function cerrarChat() {
    if (!panel) return;

    panel.classList.remove("open");
    panel.setAttribute("aria-hidden", "true");
}

if (launcher) launcher.addEventListener("click", abrirChat);
if (cerrar) cerrar.addEventListener("click", cerrarChat);

function mensajeChat(texto, tipo) {
    if (!mensajes) return;

    const burbuja = document.createElement("div");
    burbuja.className = `ai-message ${tipo}`;
    burbuja.textContent = texto;

    mensajes.append(burbuja);
    mensajes.scrollTop = mensajes.scrollHeight;
}

function responderAI(texto) {
    const consulta = texto.toLowerCase();

    let sugeridos = productos.filter(p => {
        if (
            consulta.includes("elegante") ||
            consulta.includes("clásico") ||
            consulta.includes("clasico")
        ) {
            return ["elegante", "clasico"].includes(p.categoria);
        }

        if (consulta.includes("deportivo") || consulta.includes("g-shock")) {
            return p.categoria === "deportivo";
        }

        if (consulta.includes("digital") || consulta.includes("led")) {
            return p.categoria === "digital";
        }

        if (consulta.includes("sumergible") || consulta.includes("agua")) {
            return p.categoria === "sumergible";
        }

        if (
            consulta.includes("marca") ||
            consulta.includes("rolex") ||
            consulta.includes("cartier") ||
            consulta.includes("tag")
        ) {
            return p.categoria === "marca";
        }

        if (consulta.includes("oferta") || consulta.includes("descuento") || consulta.includes("navidad")) {
            return descuentoProducto(p) > 0;
        }

        return true;
    }).slice(0, 3);

    if (!sugeridos.length) {
        mensajeChat(
            "No encontré modelos para esa búsqueda. Podés consultar directamente por WhatsApp.",
            "ai-bot"
        );
        return;
    }

    mensajeChat("¡Te recomiendo mirar estos modelos! 🎄", "ai-bot");

    sugeridos.forEach(p => {
        const tarjeta = document.createElement("div");
        tarjeta.className = "ai-product";

        const nombre = document.createElement("strong");
        nombre.textContent = p.nombre;

        const porcentaje = descuentoProducto(p);

        if (porcentaje > 0) {
            const anterior = document.createElement("span");
            anterior.textContent = precio(p.precio);
            anterior.style.textDecoration = "line-through";
            anterior.style.opacity = "0.6";

            const valor = document.createElement("strong");
            valor.textContent = `${precio(precioOferta(p))} · ${porcentaje}% OFF`;
            valor.style.color = "#c6a66b";

            tarjeta.append(nombre, anterior, valor);
        } else {
            const valor = document.createElement("span");
            valor.textContent = precio(p.precio);

            tarjeta.append(nombre, valor);
        }

        const link = document.createElement("a");
        link.href = consultar(p);
        link.target = "_blank";
        link.rel = "noopener";
        link.textContent = "CONSULTAR POR WHATSAPP ↗";

        tarjeta.append(link);
        mensajes.append(tarjeta);
    });

    mensajes.scrollTop = mensajes.scrollHeight;
}

if (formulario && entrada) {
    formulario.addEventListener("submit", e => {
        e.preventDefault();

        const texto = entrada.value.trim();
        if (!texto) return;

        mensajeChat(texto, "ai-user");
        entrada.value = "";

        responderAI(texto);
    });
}

document.querySelectorAll("[data-prompt]").forEach(boton => {
    boton.addEventListener("click", () => {
        const texto = boton.dataset.prompt;

        mensajeChat(texto, "ai-user");
        responderAI(texto);
    });
});

// =====================================
// INICIAR CATÁLOGO
// =====================================

renderProductos();

console.log("SCENZI cargado correctamente con 38 modelos.");
