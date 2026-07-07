import pool from '../config/db.js';

// Obtener todos los productos
export const obtenerProductos = async (req, res) => {
    try {
        const [productos] = await pool.query('SELECT * FROM producto');
        return res.status(200).json(productos);
    } catch (error) {
        console.error('❌ Error en obtenerProductos:', error.message);
        return res.status(500).json({ error: 'Error al cargar el catálogo.' });
    }
};

// Crear un nuevo producto (Admin)
export const crearProducto = async (req, res) => {
    const { nombre, descripcion, precio, imagen, categoria, stock } = req.body;
    try {
        await pool.query(
            'INSERT INTO producto (nombre, descripcion, precio, imagen, categoria, stock) VALUES (?, ?, ?, ?, ?, ?)',
            [nombre, descripcion, precio, imagen, categoria, stock]
        );
        return res.status(201).json({ mensaje: '¡Producto tecnológico agregado con éxito!' });
    } catch (error) {
        return res.status(500).json({ error: 'Error al guardar el producto.' });
    }
};

// Eliminar un producto (Admin)
export const eliminarProducto = async (req, res) => {
    const { id } = req.params;
    try {
        await pool.query('DELETE FROM producto WHERE id = ?', [id]);
        return res.status(200).json({ mensaje: 'Producto eliminado correctamente.' });
    } catch (error) {
        return res.status(500).json({ error: 'Error al eliminar el producto.' });
    }
};