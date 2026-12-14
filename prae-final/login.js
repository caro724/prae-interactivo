
const URL_SUPABASE_LOGIN = "https://kappmxqbfquzcaupikhm.supabase.co";
const CLAVE_SUPABASE_LOGIN = "sb_publishable_LmYtK5h4eNJOoPd4G6mHTQ_rgwQxx7n";
const { createClient } = supabase;

const supabaseClient = createClient(
    URL_SUPABASE_LOGIN,
    CLAVE_SUPABASE_LOGIN
);

async function login() {
    console.log("La función login se está ejecutando");
    const correo = document.getElementById("usuario").value.trim();
    const password = document.getElementById("password").value;
    const mensaje = document.getElementById("mensaje-error");

    mensaje.textContent = "";

    if (!correo || !password) {
        mensaje.textContent = "Ingresa tu correo y contraseña.";
        return;
    }

    const { data, error } = await supabaseClient.auth.signInWithPassword({
        email: correo,
        password: password
    });

    if (error) {
        mensaje.textContent = "Correo o contraseña incorrectos.";
        return;
    }

    if (data.session) {
        window.location.href = "perfil.html";
    }
}
