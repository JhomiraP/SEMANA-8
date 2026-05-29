// 1. Importar la biblioteca express
const express = require('express');
const app = express();
const path = require('path');

// 2. Configurar la carpeta "public" para que sea accesible
// Aquí es donde los alumnos deben poner su index.html y style.css
app.use(express.static('public'));

// 3. Definir el puerto de escucha
const PORT = 3000;

// 4. Iniciar el servidor
app.listen(PORT, () => {
    console.log(`Servidor corriendo en: http://localhost:${PORT}`);
    console.log("Presiona Ctrl+C para detener el servidor.");
});

// 5. Ruta para servir el archivo index.html
//Este código es un middleware esencial en Express.js que permite a tu servidor analizar (parsear) automáticamente los datos enviados a través de formularios HTML.
app.use(express.urlencoded({ extended: true }));

// 6. Ruta para manejar el envío del formulario
app.post('/enviar', (req, res) => {
    const { nombre, apellido, email, comentario } = req.body;
    console.log(`Datos recibidos: ${nombre} ${apellido} - ${email}`);
    res.send(`<h1>¡Gracias ${nombre}!</h1><p>Tu comentario ha sido recibido en el servidor.</p>`);
});

// 7. Deben importar y activar la herramienta para que el servidor pueda "leer" las cookies que enviará el navegador:
const cookieParser = require('cookie-parser'); // Nueva herramienta

app.use(cookieParser()); // Activa el lector de cookies

//8. Implementen una ruta de tipo POST que verifique las credenciales. Si los datos son correctos, el servidor enviará una cookie al navegador:
app.post('/login', (req, res) => {
    const { usuario, clave } = req.body;

    // Simulación de validación (Capa de Negocio)
    if (usuario === 'admin' && clave === '1234') {
        // Si es correcto, creamos una cookie llamada 'sesion' que dura 5 minutos
        res.cookie('usuarioLogueado', 'admin', { maxAge: 300000, httpOnly: true });
        res.send('<h1>¡Login Exitoso!</h1><p>Se ha guardado una cookie de seguridad.</p><a href="/perfil">Ir a mi perfil</a>');
    } else {
        res.status(401).send('<h1>Error</h1><p>Usuario o contraseña incorrectos.</p>');
    }
});

//9.Creen una ruta protegida que solo muestre un mensaje si la cookie existe en el navegador del usuario:
app.get('/perfil', (req, res) => {
    const usuario = req.cookies.usuarioLogueado; // Intentamos leer la cookie

    if (usuario) {
        res.send(`<h1>Bienvenido a tu panel de control, ${usuario}</h1>`);
    } else {
        res.status(403).send('<h1>Acceso Denegado</h1><p>Debes iniciar sesión primero.</p>');
    }
});


// PASO 3: RUTA DE PRÁCTICA: Registro de Ideas
app.post('/registrar-idea', (req, res) => {
    // 1. Captura de datos (Capa de Presentación)
    const { nombre, departamento, idea } = req.body;

    // 2. Lógica de Negocio (Capa de Negocio)
    // Regla: Si el depto es "Informática", la idea debe tener más de 20 caracteres.
    if (departamento === 'Informática' && idea.length < 20) {
        return res.status(400).send("<h1>Error</h1><p>Las propuestas técnicas requieren más detalle.</p>");
    }

    // 3. Seguridad: Cookie de Seguimiento (Semana 7)
    res.cookie('tokenSesion', 'ST-777', { maxAge: 600000, httpOnly: true });

    // 4. Respuesta
    res.send(`<h1>¡Excelente trabajo, ${nombre}!</h1><p>Tu idea para ${departamento} ha sido capturada.</p>`);
});

// PASO 4: Mensaje de servidor corriendo
app.listen(PORT, () => console.log(`Servidor laboral corriendo en http://localhost:${PORT}`));
