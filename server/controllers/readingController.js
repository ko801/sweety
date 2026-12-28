
const db = require("../config/db");

const slots = [
    "Morning fasting",
    "After breakfast",
    "After lunch",
    "After dinner"
];

// Add Reading
const addReading = async (req, res) => {
    try {
        const { reading_date, slot, glucose_level } = req.body;

        if (!reading_date || !slot || glucose_level === undefined || glucose_level === "") {
            return res.status(400).json({ message: "Please fill all fields" });
        }

        if (!slots.includes(slot)) {
            return res.status(400).json({ message: "Invalid reading slot" });
        }

        const level = Number(glucose_level);

        if (!Number.isInteger(level) || level < 40 || level > 600) {
            return res.status(400).json({ message: "Glucose must be between 40 and 600" });
        }

        const date = new Date(reading_date);

        if (!/^\d{4}-\d{2}-\d{2}$/.test(reading_date) || isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== reading_date) {
            return res.status(400).json({ message: "Invalid date" });
        }

        const today = new Date().toISOString().slice(0, 10);

        if (reading_date > today) {
            return res.status(400).json({ message: "Future date is not allowed" });
        }

        await db.query(
            "INSERT INTO glucose_readings (user_id, reading_date, slot, glucose_level) VALUES ($1, $2, $3, $4)",
            [req.user.id, reading_date, slot, level]
        );

        res.status(201).json({ message: "Reading added successfully" });

    } catch (err) {
        if (err.code === "23505") {
            return res.status(400).json({ message: "Reading already exists for this slot" });
        }

        console.log(err);
        res.status(500).json({ message: "Something went wrong" });
    }
};


// Get Readings
const getReadings = async (req, res) => {
    try {
        const result = await db.query(
            "SELECT * FROM glucose_readings WHERE user_id = $1 ORDER BY reading_date DESC",
            [req.user.id]
        );

        res.json(result.rows);

    } catch (err) {
        console.log(err);
        res.status(500).json({ message: "Something went wrong" });
    }
};


// Update Reading
const updateReading = async (req, res) => {
    try {
        const { reading_date, slot, glucose_level } = req.body;
        const { id } = req.params;

        if (!reading_date || !slot || glucose_level === undefined || glucose_level === "") {
            return res.status(400).json({ message: "Please fill all fields" });
        }

        if (!slots.includes(slot)) {
            return res.status(400).json({ message: "Invalid reading slot" });
        }

        const level = Number(glucose_level);

        if (!Number.isInteger(level) || level < 40 || level > 600) {
            return res.status(400).json({ message: "Glucose must be between 40 and 600" });
        }

        const date = new Date(reading_date);

        if (!/^\d{4}-\d{2}-\d{2}$/.test(reading_date) || isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== reading_date) {
            return res.status(400).json({ message: "Invalid date" });
        }

        const today = new Date().toISOString().slice(0, 10);

        if (reading_date > today) {
            return res.status(400).json({ message: "Future date is not allowed" });
        }

        const result = await db.query(
            "UPDATE glucose_readings SET reading_date = $1, slot = $2, glucose_level = $3 WHERE id = $4 AND user_id = $5 RETURNING *",
            [reading_date, slot, level, id, req.user.id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ message: "Reading not found" });
        }

        res.json({ message: "Reading updated successfully" });

    } catch (err) {
        if (err.code === "23505") {
            return res.status(400).json({ message: "Reading already exists for this slot" });
        }

        console.log(err);
        res.status(500).json({ message: "Something went wrong" });
    }
};

const deleteReading = async (req, res) => {
    try {
        const { id } = req.params;

        const result = await db.query(
            "DELETE FROM glucose_readings WHERE id = $1 AND user_id = $2 RETURNING *",
            [id, req.user.id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ message: "Reading not found" });
        }

        res.json({ message: "Reading deleted successfully" });

    } catch (err) {
        console.log(err);
        res.status(500).json({ message: "Something went wrong" });
    }
};


module.exports = { addReading, getReadings, updateReading, deleteReading };
