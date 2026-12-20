
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const db = require("./config/db");
const tokenRoutes = require("./routes/tokenRoutes");
const adminRoutes = require("./routes/adminRoutes");

const app = express();

app.use(cors());
app.use(express.json());

// Token Routes
app.use("/api/tokens", tokenRoutes);

// Admin Routes
app.use("/api/admin", adminRoutes);

// Backend test
app.get("/", (req, res) => {
    res.send("CareQueue Backend is Running!");
});

// Database test
app.get("/test-db", async (req, res) => {
    try {
        await db.query("SELECT 1");
        res.send("MySQL Database Connected Successfully!");
    } catch (error) {
        console.error(error);
        res.status(500).send("Database Connection Failed!");
    }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
