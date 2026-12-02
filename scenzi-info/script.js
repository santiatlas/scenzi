
const WHATSAPP = "5491134947669";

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

const contenedor = document.getElementById("productos");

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

document.getElementById("contact-whatsapp").href =
    "https://wa.me/" + WHATSAPP;
console.log("Ruta de imagen:", document.querySelector(".producto img")?.src);