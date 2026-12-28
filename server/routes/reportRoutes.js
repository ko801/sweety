
const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
    dailyReport,
    monthReport,
    previousMonthReport,
    dashboardReport
} = require("../controllers/reportController");

router.get("/daily", authMiddleware, dailyReport);
router.get("/month", authMiddleware, monthReport);
router.get("/previous-month", authMiddleware, previousMonthReport);
router.get("/dashboard", authMiddleware, dashboardReport);

module.exports = router;
