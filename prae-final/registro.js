
const SUPABASE_URL = "https://kappmxqbfquzcaupikhm.supabase.co";
const SUPABASE_KEY = "sb_publishable_LmYtK5h4eNJOoPd4G6mHTQ_rgwQxx7n";
const URL_REDIRECCION = new URL("index.html", window.location.href).href;

const { createClient } = supabase;

const supabaseClient = createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

async function registrarUsuario() {
    const nombre = document.getElementById("nombre").value.trim();
    const correo = document.getElementById("correo").value.trim();
    const password = document.getElementById("password").value;
    const confirmarPassword = document.getElementById("confirmar-password").value;
    const mensaje = document.getElementById("mensaje-registro");

    mensaje.textContent = "";

    if (!nombre || !correo || !password || !confirmarPassword) {
        mensaje.textContent = "Completa todos los campos.";
        return;
    }

    if (password !== confirmarPassword) {
        mensaje.textContent = "Las contraseñas no coinciden.";
        return;
    }

    if (password.length < 6) {
        mensaje.textContent = "La contraseña debe tener mínimo 6 caracteres.";
        return;
    }

    const { data, error } = await supabaseClient.auth.signUp({
        email: correo,
        password: password,
        options: {
    emailRedirectTo: URL_REDIRECCION,
    data: {
        nombre_completo: nombre
    }
}
    });

    if (error) {
    mensaje.textContent = error.message;
    console.error("Error de inicio de sesión:", error);
    return;
}

    if (data.session) {
        mensaje.textContent = "¡Registro exitoso!";
        window.location.href = "perfil.html";
    } else {
        mensaje.textContent = "Registro exitoso. Revisa tu correo para confirmar tu cuenta.";
    }
}
