const API_LOGIN_URL = 'http://127.0.0.1:3000/api/auth/login';

// Corregido: Ahora busca 'loginForm' que es el ID real de tu formulario HTML
document.getElementById('loginForm').addEventListener('submit', async (e) => {
    e.preventDefault();

    // Corregido: Mapeados los IDs correctos ('email', 'password' y 'alerta')
    const email = document.getElementById('email').value;
    const contrasena = document.getElementById('password').value; 
    const mensajeError = document.getElementById('alerta');

    if (mensajeError) mensajeError.style.display = 'none';

    try {
        const respuesta = await fetch(API_LOGIN_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, contrasena })
        });

        const resultado = await respuesta.json();

        if (!respuesta.ok) {
            if (mensajeError) {
                mensajeError.innerText = resultado.error || 'Error al iniciar sesión';
                mensajeError.style.display = 'block';
            }
            return;
        }

        // Guardar sesión de forma segura localmente
        localStorage.setItem('token', resultado.token);
        localStorage.setItem('usuario_nombre', resultado.usuario.nombre);
        localStorage.setItem('usuario_rol', resultado.usuario.rol);

        alert(`¡Bienvenido de nuevo, ${resultado.usuario.nombre}!`);
        window.location.href = 'index.html';

    } catch (error) {
        console.error('❌ Error en login:', error);
        if (mensajeError) {
            mensajeError.innerText = 'No se pudo conectar con el servidor.';
            mensajeError.style.display = 'block';
        }
    }
});