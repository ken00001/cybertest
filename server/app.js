require('dotenv').config(); 

const express = require('express');

const bodyParser = require('body-parser');

const app = express();

 const cors = require('cors');

const { dbConnection } = require("./admin_api/db/config"); // Import the database connection

//const webServiceRoute = require('./webservice/router/router');

const adminRoute = require('./admin_api/routes/router');

const websiteRoute = require('./website_api/routes/router');



app.use(cors());

// Middleware

app.use(express.urlencoded({ extended: true }));

app.use(express.json());

// Serve static files from webservice/Images directory
app.use('/images', express.static('./webservice/Images'));

// Environment variables

const PORT = process.env.PORT;

const HOSTNAME_SERVER = process.env.HOSTNAME_SERVER;



// Routes

//app.use('/2024/ranking_eyerl/server', webServiceRoute);

app.use('/', adminRoute);

app.use('/', websiteRoute);



// Start server

app.listen(PORT, () => {

    console.log(`Server running at :${HOSTNAME_SERVER}${PORT}/`);

});





