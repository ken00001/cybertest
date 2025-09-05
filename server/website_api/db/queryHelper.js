const connection = require('./config');

/**
 * Execute a database query with proper error handling and connection management
 * @param {string} sql - SQL query string
 * @param {Array} params - Query parameters
 * @param {Function} callback - Callback function (err, results)
 */
function executeQuery(sql, params = [], callback) {
    // Check if connection is available
    if (!connection) {
        const error = new Error('Database connection not available');
        return callback(error, null);
    }

    // Execute the query
    connection.query(sql, params, (err, results) => {
        if (err) {
            console.error('Database query error:', err);
            
            // Handle specific connection errors
            if (err.code === 'PROTOCOL_CONNECTION_LOST' || 
                err.code === 'ECONNRESET' || 
                err.message.includes('connection is in closed state')) {
                console.log('Connection lost, attempting to reconnect...');
                // The connection pool will automatically handle reconnection
            }
            
            return callback(err, null);
        }
        
        callback(null, results);
    });
}

/**
 * Execute a database query with Promise support
 * @param {string} sql - SQL query string
 * @param {Array} params - Query parameters
 * @returns {Promise} Promise that resolves with results or rejects with error
 */
function executeQueryPromise(sql, params = []) {
    return new Promise((resolve, reject) => {
        executeQuery(sql, params, (err, results) => {
            if (err) {
                reject(err);
            } else {
                resolve(results);
            }
        });
    });
}

module.exports = {
    executeQuery,
    executeQueryPromise
};
