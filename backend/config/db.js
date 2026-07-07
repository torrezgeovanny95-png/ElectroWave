import mysql from 'mysql2';

const pool = mysql.createPool({
    host: '127.0.0.1',
    user: 'root',      
    password: 'root123', 
    database: 'electrowave_db',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// Probamos la conexión inmediatamente al arrancar
pool.getConnection((err, connection) => {
    if (err) {
        console.error('❌ Error crítico al conectar a MySQL:', err.message);
    } else {
        console.log('🟩 Conexión exitosa a la base de datos MySQL (electrowave_db)');
        connection.release();
    }
});

export default pool.promise();