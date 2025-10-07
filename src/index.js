require('dotenv').config();

const express = require('express');
const app = express();

const API = require('./api');

app.use(API);

app.listen(process.env.PORT, function() {
    console.log("Monitor Started.");
});