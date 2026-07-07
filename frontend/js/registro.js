const API_REGISTRO_URL = 'http://127.0.0.1:3000/api/auth/registro';

document.getElementById('formulario-registro').addEventListener('submit', async (e) => {
    e.preventDefault();

    const nombre = document.getElementById('nombre').value;
    const email = document.getElementById('email').value;
    const contrasena = document.getElementById('contrasena').value;

    const mensajeError = document.getElementById('mensaje-error');
    const mensajeExito = document.getElementById('mensaje-exito');

    if (mensajeError) mensajeError.style.display = 'none';
    if (mensajeExito) mensajeExito.style.display = 'none';

    try {
        const respuesta = await fetch(API_REGISTRO_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ nombre, email, contrasena })
        });

        const resultado = await respuesta.json();

        if (!respuesta.ok) {
            if (mensajeError) {
                mensajeError.innerText = resultado.error || 'Error al registrar';
                mensajeError.style.display = 'block';
            }
            return;
        }

        if (mensajeExito) {
            mensajeExito.innerText = '🎉 ¡Registro exitoso! Redirigiendo al login...';
            mensajeExito.style.display = 'block';
        }

        document.getElementById('formulario-registro').reset();

        setTimeout(() => {
            window.location.href = 'login.html';
        }, 2000);

    } catch (error) {
        console.error('❌ Error en registro:', error);
        if (mensajeError) {
            mensajeError.innerText = 'No se pudo establecer conexión con el servidor.';
            mensajeError.style.display = 'block';
        }
    }
});