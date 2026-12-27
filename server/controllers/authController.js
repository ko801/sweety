const db = require("../config/db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

 const signup = async (req, res) => {
     try {
        const { name, email, password } = req.body;

         if (!name || !email || !password) {
            return res.status(400).json({
                message: "Please fill all fields"
            });
        }

         const user = await db.query(
            "SELECT * FROM users WHERE email = $1",
            [email]
        );

        if (user.rows.length > 0) {
            return res.status(400).json({
                message: "Email already registered"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        await db.query(
            "INSERT INTO users (name, email, password) VALUES ($1, $2, $3)",
            [name, email, hashedPassword]
        );

        res.status(201).json({
            message: "Account created successfully"
        });

    } catch (error) {
        console.log("Signup Error:", error.message);
        res.status(500).json({
            message: "Something went wrong"
        });
    }
};

const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Please enter email and password"
            });
        }

        const result = await db.query(
            "SELECT * FROM users WHERE email = $1",
            [email]
        );

        if (result.rows.length === 0) {
               return res.status(400).json({
                message: "Invalid email or password"
              });
        }

        const user = result.rows[0];

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(400).json({
                 message: "Invalid email or password"
            });
        }

        const token = jwt.sign(
             { id: user.id },
               process.env.JWT_SECRET,
             { expiresIn: "1d" }
        );

        res.json({
             message: "Login successful",
            token,
            user: {
                id: user.id,
                name: user.name,
                email: user.email
            }
        });

    } catch (error) {
         console.log("Login Error:", error.message);
        res.status(500).json({
            message: "Something went wrong"
        });
    }
};

module.exports = { signup, login };
