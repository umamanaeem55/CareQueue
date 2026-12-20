
const express = require("express");
const router = express.Router();
const db = require("../config/db");

router.post("/login", async (req, res) => {
    try {
        const { username, password } = req.body;

        if (!username || !password) {
            return res.status(400).json({
                message: "Username and password are required"
            });
        }

        const [admins] = await db.query(
            "SELECT id, username FROM admins WHERE username = ? AND password = ?",
            [username, password]
        );

        if (admins.length === 0) {
            return res.status(401).json({
                message: "Invalid username or password"
            });
        }

        res.json({
            message: "Login successful",
            admin: admins[0]
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Login failed"
        });
    }
});

module.exports = router;
