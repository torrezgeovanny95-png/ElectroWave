import pool from '../config/db.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

// 1. REGISTRO DE USUARIO
export const registrarUsuario = async (req, res) => {
    const { nombre, email, contrasena } = req.body;

    if (!nombre || !email || !contrasena) {
        return res.status(400).json({ error: 'Todos los campos son obligatorios.' });
    }

    try {
        // Verificar si el correo ya existe
        const [existe] = await pool.query('SELECT id FROM usuario WHERE email = ?', [email]);
        if (existe.length > 0) {
            return res.status(400).json({ error: 'El correo electrónico ya está registrado.' });
        }

        // Hashear la contraseña (10 rondas de salado biónico)
        const salt = await bcrypt.genSalt(10);
        const contrasenaEncriptada = await bcrypt.hash(contrasena, salt);

        // Insertar en la base de datos 
        await pool.query(
            'INSERT INTO usuario (nombre, email, contraseña, rol) VALUES (?, ?, ?, ?)',
            [nombre, email, contrasenaEncriptada, 'cliente']
        );

        return res.status(201).json({ mensaje: '¡Usuario registrado con éxito!' });

    } catch (error) {
        console.error('❌ Error en registrarUsuario:', error.message);
        return res.status(500).json({ error: 'Error interno en el servidor al registrar.' });
    }
};

// 2. INICIO DE SESIÓN (LOGIN)
export const loginUsuario = async (req, res) => {
    const { email, contrasena } = req.body;

    if (!email || !contrasena) {
        return res.status(400).json({ error: 'Por favor, ingresa el correo y la contraseña.' });
    }

    try {
        // Buscar usuario en la DB
        const [usuarios] = await pool.query('SELECT * FROM usuario WHERE email = ?', [email]);
        if (usuarios.length === 0) {
            return res.status(400).json({ error: 'El correo electrónico no está registrado.' });
        }

        const usuario = usuarios[0];

        // Comparar contraseñas
        const coinciden = await bcrypt.compare(contrasena, usuario.contraseña);
        if (!coinciden) {
            return res.status(400).json({ error: 'Contraseña incorrecta.' });
        }

        // Generar Token JWT
        const token = jwt.sign(
            { id: usuario.id, rol: usuario.rol },
            'secreto_electrowave_2026',
            { expiresIn: '2h' }
        );

        return res.status(200).json({
            token,
            usuario: {
                id: usuario.id,
                nombre: usuario.nombre,
                email: usuario.email,
                rol: usuario.rol
            }
        });

    } catch (error) {
        console.error('❌ Error en loginUsuario:', error.message);
        return res.status(500).json({ error: 'Error interno en el servidor al iniciar sesión.' });
    }
};