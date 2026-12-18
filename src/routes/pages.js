//Siger at filen bruger express routing modul, som gør det muligt at lave routing til vores forskellige sider.
const express = require('express');

// Importerer express routing modul
const router = express.Router();
const { requireAdminPage, requireLoginPage } = require('../middleware/authMiddleware');
const adminController = require('../controllers/adminController');


// Laver routing til alle vores sider, så vi kan bruge dem i app.js
router.get('/', (req, res) => res.render('home'));
router.get('/product', (req, res) => res.render('product'));
router.get('/about', (req, res) => res.render('about'));
router.get('/contact', (req, res) => res.render('contact'));
router.get('/admin', adminController.renderAdminDashboard);
router.get('/basket', (req, res) => res.render('basket'));
router.get('/checkout', (req, res) => res.render('checkout'));
router.get('/profile', requireLoginPage, (req, res) => res.render('user/profile'));
router.get('/order-confirmation', (req, res) => res.render('order-confirmation', { orderNumber: req.query.number }));
router.get('/admin/products', requireAdminPage, adminController.renderAdminProducts);
router.get('/admin/products/:id', requireAdminPage, adminController.getAdminProduct);
router.get('/admin/users', requireAdminPage, adminController.renderAdminUsers);
router.get('/admin/orders', requireAdminPage, adminController.renderAdminOrders);

// Eksporterer routes, så vi kan bruge den i app.js
module.exports = router;