const mysql = require('mysql2');

// Create a connection pool instead of a single connection
const connection = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USERNAME,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// Test the connection
connection.getConnection((err, conn) => {
    if (err) {
        console.error('Database connection error:', err);
        return;
    }
    console.log('Database connection Success!');
    conn.release(); // Release the connection back to the pool
});

// Handle connection errors
connection.on('connection', function (conn) {
    console.log('New connection established as id ' + conn.threadId);
});

connection.on('error', function(err) {
    console.error('Database connection error:', err);
    if(err.code === 'PROTOCOL_CONNECTION_LOST') {
        console.log('Database connection was closed.');
    }
    if(err.code === 'ER_CON_COUNT_ERROR') {
        console.log('Database has too many connections.');
    }
    if(err.code === 'ECONNREFUSED') {
        console.log('Database connection was refused.');
    }
});

module.exports = connection;

  
  