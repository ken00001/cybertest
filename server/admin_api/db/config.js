var mysql = require('mysql2');

// Create a connection pool instead of a single connection
const dbConfig = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USERNAME,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// Test the connection
dbConfig.getConnection((err, connection) => {
    if (err) {
        console.error('Error connecting to database:', err);
        return;
    }
    console.log('Connected to database');
    connection.release(); // Release the connection back to the pool
});

// Handle connection errors
dbConfig.on('connection', function (connection) {
    console.log('New connection established as id ' + connection.threadId);
});

dbConfig.on('error', function(err) {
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

module.exports = dbConfig;
