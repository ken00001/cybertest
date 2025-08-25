const mysql = require('mysql2');
 
const dbConfig = {

   host: process.env.DB_HOST,
    user: process.env.DB_USERNAME,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD    
    
  };

const connection = mysql.createConnection(dbConfig);


connection.connect((err) => {

  if (err) {

    console.error('Database connection error:', err);

    return;

  }

  console.log('Database connection Success!');

});


module.exports = connection;

  
  