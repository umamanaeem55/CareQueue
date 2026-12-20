
const express = require("express");
const router = express.Router();
const db = require("../config/db");

// 1. Generate Token
router.post("/generate", async (req, res) => {
    try {
        const { name, phone, service_id } = req.body;

        if (!name || !phone || !service_id) {
            return res.status(400).json({ message: "All fields are required" });
        }

        const [services] = await db.query(
            "SELECT id FROM services WHERE id = ?",
            [service_id]
        );

        if (services.length === 0) {
            return res.status(404).json({ message: "Service not found" });
        }

        const [patient] = await db.query(
            "INSERT INTO patients (name, phone) VALUES (?, ?)",
            [name, phone]
        );

        const tokenNumber = "H" + Date.now().toString().slice(-8);

        await db.query(
            "INSERT INTO tokens (token_number, patient_id, service_id) VALUES (?, ?, ?)",
            [tokenNumber, patient.insertId, service_id]
        );

        res.status(201).json({
            message: "Token generated successfully",
            token_number: tokenNumber
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Token generation failed" });
    }
});

// 2. Track Token
router.get("/track/:tokenNumber", async (req, res) => {
    try {
        const [rows] = await db.query(
            `SELECT t.token_number, t.status, t.created_at,
                    p.name, s.service_name
             FROM tokens t
             JOIN patients p ON t.patient_id = p.id
             JOIN services s ON t.service_id = s.id
             WHERE t.token_number = ?`,
            [req.params.tokenNumber]
        );

        if (rows.length === 0) {
            return res.status(404).json({ message: "Token not found" });
        }

        res.json(rows[0]);

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Tracking failed" });
    }
});

// 3. Get All Tokens
router.get("/all", async (req, res) => {
    try {
        const [rows] = await db.query(
            `SELECT t.id, t.token_number, t.status, t.created_at,
                    p.name, p.phone, s.service_name
             FROM tokens t
             JOIN patients p ON t.patient_id = p.id
             JOIN services s ON t.service_id = s.id
             ORDER BY t.id DESC`
        );

        res.json(rows);

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Could not fetch tokens" });
    }
});

// 4. Call Next Token
router.patch("/call-next", async (req, res) => {
    const connection = await db.getConnection();

    try {
        await connection.beginTransaction();

        const [current] = await connection.query(
            "SELECT id FROM tokens WHERE status = 'Serving' LIMIT 1 FOR UPDATE"
        );

        if (current.length > 0) {
            await connection.rollback();
            return res.status(400).json({
                message: "Complete the current token first"
            });
        }

        const [waiting] = await connection.query(
            `SELECT id, token_number FROM tokens
             WHERE status = 'Waiting'
             ORDER BY created_at ASC, id ASC
             LIMIT 1 FOR UPDATE`
        );

        if (waiting.length === 0) {
            await connection.rollback();
            return res.status(404).json({ message: "No waiting tokens" });
        }

        await connection.query(
            "UPDATE tokens SET status = 'Serving' WHERE id = ?",
            [waiting[0].id]
        );

        await connection.commit();

        res.json({
            message: "Next token called",
            token_number: waiting[0].token_number
        });

    } catch (error) {
        await connection.rollback();
        console.error(error);
        res.status(500).json({ message: "Could not call next token" });
    } finally {
        connection.release();
    }
});

// 5. Complete Token
router.patch("/complete/:id", async (req, res) => {
    try {
        const [result] = await db.query(
            "UPDATE tokens SET status = 'Completed' WHERE id = ? AND status = 'Serving'",
            [req.params.id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Serving token not found"
            });
        }

        res.json({ message: "Token completed successfully" });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Could not complete token" });
    }
});

module.exports = router;
