const express = require("express");
const cors = require("cors");
const db = require("./config/db");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Sweety API is running");
});

app.get("/test-db", async (req, res) => {
    try {

        await db.query("SELECT NOW()");
        res.send("Database connected successfully!");
        
    } catch (error) {
        console.log(error);
        res.status(500).send("Database connection failed");

    }
});

const authRoutes = require("./routes/authRoutes");
app.use("/api/auth", authRoutes);


module.exports = app;
