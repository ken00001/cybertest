var mysql = require('mysql2');

  const dbConfig = mysql.createConnection({
     host: process.env.DB_HOST,
    user: process.env.DB_USERNAME,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD  
});
  
  dbConfig.connect((err) => {
    if (err) {
        console.error('Error connecting to database:', err);
        return;
    }
    console.log('Connected to database');
});
  
  module.exports = dbConfig;
