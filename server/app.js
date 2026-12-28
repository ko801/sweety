
const dotenv = require("dotenv");
const path = require("path");
dotenv.config({ path: path.join(__dirname, ".env") });
const reportRoutes = require("./routes/reportRoutes");

const express = require("express");
const app = express();

const cors = require("cors");
const db = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const readingRoutes = require("./routes/readingRoutes");


app.use(cors());
app.use(express.json());
app.use("/api/reports", reportRoutes);

app.get("/test-db", async (req, res) => {
    try {
        await db.query("SELECT NOW()");
        res.send("Database connected successfully!");
    } catch (err) {
        console.log(err);
        res.status(500).send("Database connection failed");
    }
});


// Routes
app.use("/api/auth", authRoutes);
app.use("/api/readings", readingRoutes);


// Home Route
app.get("/", (req, res) => {
    res.send("Sweety API is running");
});


module.exports = app;
