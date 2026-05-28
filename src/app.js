const express = require("express");

const dotenv = require("dotenv");

const connectDB = require("./config/db");

const cors = require('cors');

const userRoutes = require('../routes/userRoutes');

dotenv.config();

connectDB();

const app = express();

app.use(express.json());

app.use(cors());

app.get("/", (req, res) => {

    res.send("API Running");

});

app.use('/api/user', userRoutes);

module.exports = app;