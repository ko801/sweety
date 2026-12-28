 const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
    try {
          const token = req.headers.authorization;

        if (!token) {
            return res.status(401).json({
                message: "Please login first"
            });
        }

        const decoded = jwt.verify(
            token.split(" ")[1],
            process.env.JWT_SECRET
        );

        req.user = decoded;

        next();

    } catch (error) {
         return res.status(401).json({
              message: "Invalid token"
         });
    }
};

module.exports = authMiddleware;
