
const db = require("./config/db");
const bcrypt = require("bcryptjs");

async function seedData() {

    try {

        const email = "demo@sweety.com";
        const password = "demo123";

        const hashedPassword = await bcrypt.hash(password, 10);

        const result = await db.query(
            "SELECT * FROM users WHERE email = $1",
            [email]
        );

        let userId;

        if (result.rows.length === 0) {

            const user = await db.query(
                "INSERT INTO users (name, email, password) VALUES ($1, $2, $3) RETURNING id",
                ["Demo User", email, hashedPassword]
            );

            userId = user.rows[0].id;

        } else {

            userId = result.rows[0].id;

            await db.query(
                "UPDATE users SET password = $1 WHERE id = $2",
                [hashedPassword, userId]
            );
        }

        await db.query(
            "INSERT INTO glucose_readings (user_id, reading_date, slot, glucose_level) VALUES ($1, CURRENT_DATE, $2, $3) ON CONFLICT DO NOTHING",
            [userId, "Morning fasting", 110]
        );

        await db.query(
            "INSERT INTO glucose_readings (user_id, reading_date, slot, glucose_level) VALUES ($1, CURRENT_DATE, $2, $3) ON CONFLICT DO NOTHING",
            [userId, "After breakfast", 145]
        );

        await db.query(
            "INSERT INTO glucose_readings (user_id, reading_date, slot, glucose_level) VALUES ($1, CURRENT_DATE, $2, $3) ON CONFLICT DO NOTHING",
            [userId, "After lunch", 130]
        );

        console.log("Demo data added");

    } catch (error) {
        console.log(error);
    }

    db.end();
}

seedData();
