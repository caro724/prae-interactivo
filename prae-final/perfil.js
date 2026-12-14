
const URL_SUPABASE_PERFIL = "https://kappmxqbfquzcaupikhm.supabase.co";
const CLAVE_SUPABASE_PERFIL ="sb_publishable_LmYtK5h4eNJOoPd4G6mHTQ_rgwQxx7n";

const { createClient } = supabase;

const supabasePerfil = createClient(
    URL_SUPABASE_PERFIL,
    CLAVE_SUPABASE_PERFIL
);

async function cargarPerfil() {

    const nombreElemento = document.getElementById("nombreUsuario");
    const correoElemento = document.getElementById("correoUsuario");

    const { data: { user }, error: errorUsuario } =
        await supabasePerfil.auth.getUser();

    if (errorUsuario || !user) {
        window.location.href = "index.html";
        return;
    }

    const { data: perfil, error } = await supabasePerfil
        .from("perfiles")
        .select("nombre_completo")
        .eq("id", user.id)
        .single();

    if (error) {
    nombreElemento.textContent = "No se pudo cargar el perfil";
    correoElemento.textContent = user.email;

    console.log("Mensaje:", error.message);
    console.log("Código:", error.code);
    console.log("Detalles:", error.details);
    console.log("Sugerencia:", error.hint);

    return;
}

    nombreElemento.textContent = perfil.nombre_completo;
    correoElemento.textContent = user.email;
}

cargarPerfil();

