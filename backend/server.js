import express from 'express';
import cors from 'cors';
import pool from './config/db.js'; 
import authRoutes from './routes/authRoutes.js';
import productoRoutes from './routes/productoRoutes.js';

const app = express();
const PORT = 3000;

// Configuración de Middlewares Críticos
app.use(cors());
app.use(express.json());

// Enlace de las Rutas de la API (¡Corregido el punto de productos!)
app.use('/api/auth', authRoutes);
app.use('/api/productos', productoRoutes); 



// --- ENDPOINT PARA PROCESAR E INSERTAR COMPRAS ---
app.post('/api/ventas', async (req, res) => {
    const { correo, total, items } = req.body;

    if (!correo || !items || items.length === 0) {
        return res.status(400).json({ error: 'Datos de compra incompletos o carrito vacío.' });
    }

    
    const connection = await pool.getConnection();
    try {
        await connection.beginTransaction();

        // 1. Insertar en la tabla 'venta'
        const [resultVenta] = await connection.query(
            'INSERT INTO venta (correo_cliente, total) VALUES (?, ?)',
            [correo, total]
        );
        const ventaId = resultVenta.insertId;

        // 2. Insertar cada artículo del carrito en 'detalle_venta'
        for (const item of items) {
            await connection.query(
                'INSERT INTO detalle_venta (venta_id, producto_id, cantidad, precio_unitario) VALUES (?, ?, ?, ?)',
                [ventaId, item.id, item.cantidad, item.precio]
            );
        }

        await connection.commit();
        res.status(201).json({ mensaje: 'Venta registrada con éxito en MySQL.', ventaId });
    } catch (err) {
        await connection.rollback();
        console.error('❌ Error en la transacción de venta:', err.message);
        res.status(500).json({ error: 'Error interno al procesar la compra en la base de datos.' });
    } finally {
        connection.release();
    }
});

// Forzamos la escucha en todas las interfaces de red locales
app.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 Servidor de ElectroWave corriendo en http://127.0.0.1:${PORT}`);
});