
document.addEventListener("DOMContentLoaded", () => {

    const panel = document.getElementById("popup-accesibilidad");

    let botonesAbrir = document.querySelectorAll(".btn-accesibilidad");


    const acciones = [
        "aumentar",
        "disminuir",
        "contraste",
        "dislexia",
        "lector",
        "daltonismo"
    ];

    const nombres = [
        "Aumentar letra",
        "Disminuir letra",
        "Contraste",
        "Tipografía para dislexia",
       "Lectura en voz alta",
        "Apoyo para daltonismo"
    ];

    const configuracionInicial = {
    escala: 1,
    contraste: false,
    dislexia: false,
    daltonismo: false,
    lector: false
};


    let configuracion = { ...configuracionInicial };

    // Recuperar las preferencias guardadas
    try {
        const guardada = JSON.parse(
            localStorage.getItem("praeAccesibilidad")
        );

        if (guardada) {
            configuracion = {
                ...configuracionInicial,
                ...guardada
            };
        }
    } catch (error) {
        console.warn("No se pudieron recuperar las preferencias.");
    }

    // Crear el panel si una página todavía no lo tiene
    let popup = panel;

    if (!popup) {
        popup = document.createElement("div");
        popup.id = "popup-accesibilidad";
        popup.className = "popup";

        popup.innerHTML = `
            <div class="popup-contenido">
                <button class="cerrar" type="button"
                    aria-label="Cerrar accesibilidad">×</button>
                <div class="opciones">
                    <div class="opcion"><h2>A+</h2><p>Aumentar letra</p></div>
                    <div class="opcion"><h2>A-</h2><p>Disminuir letra</p></div>
                    <div class="opcion"><div class="icono contraste"></div><p>Contraste</p></div>
                    <div class="opcion"><img src="iconos/book_828370.png" alt=""><p>Dislexia</p></div>
                    <div class="opcion"><img src="iconos/ear_748202.png" alt=""><p>Lector</p></div>
                    <div class="opcion"><img src="iconos/eye_4126162.png" alt=""><p>Daltonismo</p></div>
                </div>
            </div>
        `;

        document.body.appendChild(popup);
    }
    // Crear el botón si alguna sección todavía no lo tiene
if (botonesAbrir.length === 0) {

    const header = document.querySelector(".header");

    if (header) {
        const boton = document.createElement("button");

        boton.type = "button";
        boton.className = "btn-accesibilidad";
        boton.setAttribute("aria-label", "Abrir accesibilidad");

        const imagen = document.createElement("img");
        imagen.src = "iconos/accessibility.png";
        imagen.alt = "";

        boton.appendChild(imagen);
        header.appendChild(boton);
    }

    botonesAbrir = document.querySelectorAll(".btn-accesibilidad");
}

    // Preparar el panel para lectores de pantalla
    popup.setAttribute("role", "dialog");
    popup.setAttribute("aria-modal", "true");
    popup.setAttribute("aria-label", "Opciones de accesibilidad");
    popup.setAttribute("aria-hidden", "true");

    // Convertir el botón de cerrar en un botón real
    const cerrarOriginal = popup.querySelector(".cerrar");

    if (cerrarOriginal) {
        const cerrar = document.createElement("button");

        cerrar.type = "button";
        cerrar.className = "cerrar";
        cerrar.textContent = "×";
        cerrar.setAttribute("aria-label", "Cerrar accesibilidad");

        cerrarOriginal.replaceWith(cerrar);

        cerrar.addEventListener("click", cerrarAccesibilidad);
    }

    // Convertir las seis opciones en botones funcionales
    const opciones = popup.querySelectorAll(".opcion");

    opciones.forEach((opcion, indice) => {

        if (!acciones[indice]) return;

        const boton = document.createElement("button");
        boton.type = "button";
        boton.className = "opcion";
        boton.dataset.accion = acciones[indice];
        boton.setAttribute("aria-label", nombres[indice]);

        const imagen = opcion.querySelector("img");
        const icono = opcion.querySelector(".icono");
        const encabezado = opcion.querySelector("h2");

        if (imagen) {
            const nuevaImagen = imagen.cloneNode(true);
            nuevaImagen.alt = "";
            nuevaImagen.setAttribute("aria-hidden", "true");
            boton.appendChild(nuevaImagen);
        }

        if (icono) {
            const nuevoIcono = document.createElement("span");
            nuevoIcono.className = icono.className;
            nuevoIcono.setAttribute("aria-hidden", "true");
            boton.appendChild(nuevoIcono);
        }

        if (encabezado) {
            const simbolo = document.createElement("span");
            simbolo.className = "accesibilidad-simbolo";
            simbolo.textContent = encabezado.textContent;
            boton.appendChild(simbolo);
        }

        const texto = document.createElement("span");
        texto.className = "accesibilidad-texto";
        texto.textContent = nombres[indice];

        boton.appendChild(texto);

        opcion.replaceWith(boton);

        boton.addEventListener("click", () => {
            ejecutarAccion(acciones[indice]);
        });
    });

    // Abrir panel
    function abrirAccesibilidad() {
        popup.classList.add("activo");
        popup.style.display = "flex";
        popup.setAttribute("aria-hidden", "false");

        const cerrar = popup.querySelector(".cerrar");

        if (cerrar) cerrar.focus();
    }

    // Cerrar panel
    function cerrarAccesibilidad() {
        popup.classList.remove("activo");
        popup.style.display = "none";
        popup.setAttribute("aria-hidden", "true");
    }

    // Hacer compatibles los botones existentes
    window.abrirAccesibilidad = abrirAccesibilidad;
    window.cerrarAccesibilidad = cerrarAccesibilidad;

    botonesAbrir.forEach(boton => {
        boton.setAttribute("aria-label", "Abrir opciones de accesibilidad");
        boton.setAttribute("aria-expanded", "false");
        boton.onclick = abrirAccesibilidad;
    });

    // Cerrar al pulsar fuera del panel
    popup.addEventListener("click", event => {
        if (event.target === popup) {
            cerrarAccesibilidad();
        }
    });

    // Cerrar con Escape
    document.addEventListener("keydown", event => {
        if (event.key === "Escape" && popup.classList.contains("activo")) {
            cerrarAccesibilidad();
        }
    });

    // Guardar las preferencias
    function guardarPreferencias() {
        try {
            localStorage.setItem(
                "praeAccesibilidad",
                JSON.stringify(configuracion)
            );
        } catch (error) {
            console.warn("No se pudieron guardar las preferencias.");
        }
    }

    // Preparar tamaños originales de los textos
    function prepararTextos() {
        document.querySelectorAll("body *").forEach(elemento => {

            if (elemento.dataset.praeFontOriginal) return;

            const tamano = getComputedStyle(elemento).fontSize;

            elemento.dataset.praeFontOriginal = tamano;

            elemento.style.setProperty(
                "--prae-font-original",
                tamano
            );
        });
    }

    // Aplicar tamaño de letra
    function aplicarTamano() {
        document.body.classList.toggle(
            "prae-texto-escalado",
            configuracion.escala !== 1
        );

        document.documentElement.style.setProperty(
            "--prae-font-scale",
            configuracion.escala
        );
    }

    // Aplicar todas las preferencias
    function aplicarConfiguracion() {

        document.body.classList.toggle(
            "prae-alto-contraste",
            configuracion.contraste
        );

        document.body.classList.toggle(
            "prae-dislexia",
            configuracion.dislexia
        );

        document.body.classList.toggle(
            "prae-daltonismo",
            configuracion.daltonismo
        );

        aplicarTamano();

        // Actualizar el estado de los botones
        popup.querySelectorAll("[data-accion]").forEach(boton => {

            const accion = boton.dataset.accion;

            const activa = (
    (accion === "contraste" && configuracion.contraste) ||
    (accion === "dislexia" && configuracion.dislexia) ||
    (accion === "daltonismo" && configuracion.daltonismo) ||
    (accion === "lector" && configuracion.lector)
);

            boton.setAttribute("aria-pressed", String(activa));
        });
    }

    // Lector de contenido
    // Lector de contenido
function leerContenido() {

    if (!("speechSynthesis" in window)) {
        alert("Tu navegador no permite la lectura de voz.");
        return;
    }

    // Detener cualquier lectura anterior
    window.speechSynthesis.cancel();

    const contenido = document.querySelector("main") ||
                     document.body;

    const copia = contenido.cloneNode(true);

    copia.querySelectorAll(
        "nav, footer, button, input, script, style, .popup, .popup-chat, .avatar-mariposa"
    ).forEach(elemento => elemento.remove());

    const texto = copia.innerText.trim();

    if (!texto) return;

    const mensaje = new SpeechSynthesisUtterance(texto);

    mensaje.lang = "es-CO";
    mensaje.rate = 0.9;

    window.speechSynthesis.speak(mensaje);
}

    // Ejecutar acciones
    function ejecutarAccion(accion) {

        switch (accion) {

            case "aumentar":
                configuracion.escala = Math.min(
                    1.4,
                    Math.round((configuracion.escala + 0.1) * 10) / 10
                );
                break;

            case "disminuir":
                configuracion.escala = Math.max(
                    0.8,
                    Math.round((configuracion.escala - 0.1) * 10) / 10
                );
                break;

            case "contraste":
                configuracion.contraste = !configuracion.contraste;
                break;

            case "dislexia":
                configuracion.dislexia = !configuracion.dislexia;
                break;

            case "lector":

    // Activar o desactivar la lectura
    configuracion.lector = !configuracion.lector;

    guardarPreferencias();

    if (configuracion.lector) {

        leerContenido();

    } else {

        // Detener la lectura
        window.speechSynthesis.cancel();

    }

    aplicarConfiguracion();

    return;


            case "daltonismo":
                configuracion.daltonismo = !configuracion.daltonismo;
                break;
        }

        aplicarConfiguracion();
        guardarPreferencias();
    }

    // Inicializar
prepararTextos();
aplicarConfiguracion();

// Recuperar la lectura al entrar a una nueva página
if (configuracion.lector) {

    setTimeout(() => {
        leerContenido();
    }, 700);

}
});

