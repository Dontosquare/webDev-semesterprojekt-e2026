//Siger at filen bruger express routing modul, som gør det muligt at lave routing til vores forskellige sider.
const express = require('express');

// Importerer express routing modul
const router = express.Router();
const { User } = require('../models');


// Laver routing til alle vores sider, så vi kan bruge dem i app.js
router.get('/', (req, res) => res.render('home'));
router.get('/product', (req, res) => res.render('product'));
router.get('/about', (req, res) => res.render('about'));
router.get('/contact', (req, res) => res.render('contact'));
router.get('/admin', (req, res) => res.render('admin'));
router.get('/basket', (req, res) => res.render('basket'));
router.get('/checkout', (req, res) => res.render('checkout'));
router.get('/profile', (req, res) => res.render('user/profile'));
router.get('/order-confirmation', (req, res) => res.render('order-confirmation', { orderNumber: req.query.number }));
router.get('/admin/products', (req, res) => res.render('admin-products'));
router.get('/admin/users', async (req, res, next) => {
    try {
        const users = await User.findAll({
            attributes: ['id', 'firstName', 'lastName', 'email'],
            order: [['id', 'ASC']],
            raw: true
        });

        res.render('admin-users', {
            users: users.map(user => ({
                ...user,
                fullName: `${user.firstName} ${user.lastName}`
            }))
        });
    } catch (error) {
        next(error);
    }
});

// Eksporterer routes, så vi kan bruge den i app.js
module.exports = router;