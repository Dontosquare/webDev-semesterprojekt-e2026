const express = require('express');
const adminController = require('../controllers/adminController');
const { requireAdmin } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/users', requireAdmin, adminController.createAdminUser);
router.get('/users/:id', requireAdmin, adminController.getAdminUser);
router.put('/users/:id', requireAdmin, adminController.updateAdminUser);
router.delete('/users/:id', requireAdmin, adminController.deleteAdminUser);

router.post('/orders', requireAdmin, adminController.createAdminOrder);
router.get('/orders/:id', requireAdmin, adminController.getAdminOrder);
router.put('/orders/:id', requireAdmin, adminController.updateAdminOrder);
router.delete('/orders/:id', requireAdmin, adminController.deleteAdminOrder);

module.exports = router;
