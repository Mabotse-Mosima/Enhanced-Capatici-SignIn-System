// Attendance routes
const express = require('express');
const router = express.Router();
const attendanceController = require('../controllers/attendanceController');
const authMiddleware = require('../middleware/auth');

// All attendance routes are protected
router.use(authMiddleware);

router.post('/sign-in', attendanceController.signIn);
router.post('/submit-reason', attendanceController.submitReason);
router.get('/history', attendanceController.getHistory);
router.get('/download', attendanceController.downloadHistory);

module.exports = router;
