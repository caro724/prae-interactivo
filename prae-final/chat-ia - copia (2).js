console.log("Chat IA cargado correctamente");
const SUPABASE_URL = "https://kappmxqbfquzcaupikhm.supabase.co";
const SUPABASE_KEY = "sb_publishable_LmYtK5h4eNJOoPd4G6mHTQ_rgwQxx7n";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImthcHBteHFiZnF1emNhdXBpa2htIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTcxODY0MDksImV4cCI6MjExMjc2MjQwOX0.nLMWgfzp_efmisJOjeLH22UvbVzHpNHvT7b-HMhnGco";

const chatArea = document.getElementById("chat-area-texto");
const inputPregunta = document.getElementById("pregunta-chat");
const botonEnviar = document.getElementById("enviar-chat");

function agregarMensaje(remitente, mensaje) {
    const parrafo = document.createElement("p");
    const negrita = document.createElement("strong");

    negrita.textContent = remitente + ": ";
    parrafo.appendChild(negrita);
    parrafo.appendChild(document.createTextNode(mensaje));

    chatArea.appendChild(parrafo);
    chatArea.scrollTop = chatArea.scrollHeight;
}

async function enviarPregunta() {
    const pregunta = inputPregunta.value.trim();

    if (!pregunta) return;

    agregarMensaje("Tú", pregunta);
    inputPregunta.value = "";
    botonEnviar.disabled = true;

    const cargando = document.createElement("p");
    cargando.textContent = "La mariposa está pensando...";
    chatArea.appendChild(cargando);

    try {
        const respuesta = await fetch(
            `${SUPABASE_URL}/functions/v1/chat-ambiental`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                   "apikey": SUPABASE_KEY,
"Authorization": `Bearer ${SUPABASE_ANON_KEY}`

                },
                body: JSON.stringify({ pregunta })
            }
        );

        const datos = await respuesta.json();
        cargando.remove();

        if (!respuesta.ok) {
            throw new Error(datos.error || "No pude responder.");
        }

        agregarMensaje("Mariposa", datos.respuesta);

    } catch (error) {
        cargando.remove();
        agregarMensaje("Aviso", "No pude conectarme. Inténtalo nuevamente.");
        console.error(error);
    } finally {
        botonEnviar.disabled = false;
        inputPregunta.focus();
    }
}

botonEnviar.addEventListener("click", enviarPregunta);

inputPregunta.addEventListener("keydown", (evento) => {
    if (evento.key === "Enter") {
        enviarPregunta();
    }
});
