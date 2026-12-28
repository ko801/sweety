
const db = require("../config/db");


// Daily Report
const dailyReport = async (req, res) => {
    try {
        const { date } = req.query;

        if (!date) {
            return res.status(400).json({
                message: "Please select a date"
            });
        }

        const result = await db.query(
            `SELECT
                COUNT(*) AS total_readings,
                MAX(glucose_level) AS highest,
                MIN(glucose_level) AS lowest,
                ROUND(AVG(glucose_level), 1) AS average
            FROM glucose_readings
            WHERE user_id = $1 AND reading_date = $2`,
            [req.user.id, date]
        );

        const readings = await db.query(
            `SELECT * FROM glucose_readings
            WHERE user_id = $1 AND reading_date = $2
            ORDER BY slot`,
            [req.user.id, date]
        );

        res.json({
            report: result.rows[0],
            readings: readings.rows
        });

    } catch (err) {
        console.log(err);
        res.status(500).json({
            message: "Something went wrong"
        });
    }
};


// Month To Date Report
const monthReport = async (req, res) => {
    try {
        const { date } = req.query;

        if (!date) {
            return res.status(400).json({
                message: "Please select a date"
            });
        }

        const startDate = date.slice(0, 7) + "-01";

        const result = await db.query(
            `SELECT
                COUNT(*) AS total_readings,
                MAX(glucose_level) AS highest,
                MIN(glucose_level) AS lowest,
                ROUND(AVG(glucose_level), 1) AS average
            FROM glucose_readings
            WHERE user_id = $1
            AND reading_date >= $2
            AND reading_date <= $3`,
            [req.user.id, startDate, date]
        );

        res.json(result.rows[0]);

    } catch (err) {
        console.log(err);
        res.status(500).json({
            message: "Something went wrong"
        });
    }
};


// Previous Month Report
const previousMonthReport = async (req, res) => {
    try {
        const { date } = req.query;

        if (!date) {
            return res.status(400).json({
                message: "Please select a date"
            });
        }

        const year = Number(date.slice(0, 4));
        const month = Number(date.slice(5, 7));

        if (date.length !== 10 || month < 1 || month > 12) {
            return res.status(400).json({
                message: "Invalid date"
            });
        }

        let previousYear = year;
        let previousMonth = month - 1;

        if (previousMonth === 0) {
            previousMonth = 12;
            previousYear = year - 1;
        }

        const startDate = `${previousYear}-${String(previousMonth).padStart(2, "0")}-01`;

        const lastDay = new Date(previousYear, previousMonth, 0).getDate();

        const endDate = `${previousYear}-${String(previousMonth).padStart(2, "0")}-${lastDay}`;

        const result = await db.query(
            `SELECT
                COUNT(*) AS total_readings,
                MAX(glucose_level) AS highest,
                MIN(glucose_level) AS lowest,
                ROUND(AVG(glucose_level), 1) AS average
            FROM glucose_readings
            WHERE user_id = $1
            AND reading_date >= $2
            AND reading_date <= $3`,
            [req.user.id, startDate, endDate]
        );

        res.json({
            start_date: startDate,
            end_date: endDate,
            report: result.rows[0]
        });

    } catch (err) {
        console.log(err);
        res.status(500).json({
            message: "Something went wrong"
        });
    }
};


// Dashboard Report
const dashboardReport = async (req, res) => {
    try {
        const result = await db.query(
            `SELECT
                COUNT(*) AS total_readings,
                COUNT(*) FILTER (
                    WHERE reading_date = CURRENT_DATE
                ) AS today_readings,
                MAX(glucose_level) AS highest,
                ROUND(AVG(glucose_level), 1) AS average
            FROM glucose_readings
            WHERE user_id = $1`,
            [req.user.id]
        );

        res.json(result.rows[0]);

    } catch (err) {
        console.log(err);
        res.status(500).json({
            message: "Something went wrong"
        });
    }
};


module.exports = {
    dailyReport,
    monthReport,
    previousMonthReport,
    dashboardReport
};
