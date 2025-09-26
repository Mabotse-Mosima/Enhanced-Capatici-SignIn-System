// Admin routes
const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const authMiddleware = require('../middleware/auth');
const adminMiddleware = require('../middleware/admin');

// All admin routes are protected and require admin role
router.use(authMiddleware);
router.use(adminMiddleware);

router.get('/users', adminController.getUsers);
router.get('/attendance', adminController.getAllAttendance);
router.get('/stats', adminController.getStats);
router.post('/generate-qr', adminController.generateQR);

module.exports = router;
