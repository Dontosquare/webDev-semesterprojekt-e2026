//Siger at filen bruger express routing modul, som gør det muligt at lave routing til vores forskellige sider.
const express = require('express');

// Importerer express routing modul
const router = express.Router();
const {
    Brand,
    Category,
    Color,
    Condition,
    Image,
    Order,
    Product,
    Role,
    Status,
    Stock,
    User
} = require('../models');
const { requireAdminPage } = require('../middleware/authMiddleware');


// Laver routing til alle vores sider, så vi kan bruge dem i app.js
router.get('/', (req, res) => res.render('home'));
router.get('/product', (req, res) => res.render('product'));
router.get('/about', (req, res) => res.render('about'));
router.get('/contact', (req, res) => res.render('contact'));
router.get('/admin', async (req, res, next) => {
    try {
        if (!req.session.userId) {
            return res.render('admin-login');
        }

        const user = await User.findByPk(req.session.userId, {
            include: [{ model: Role }]
        });
        if (user?.Role?.name !== 'Admin') {
            return res.status(403).render('admin-login', {
                loginError: 'Denne konto har ikke administratorrettigheder.'
            });
        }

        return res.render('admin');
    } catch (error) {
        return next(error);
    }
});
router.get('/basket', (req, res) => res.render('basket'));
router.get('/checkout', (req, res) => res.render('checkout'));
router.get('/profile', (req, res) => res.render('user/profile'));
router.get('/order-confirmation', (req, res) => res.render('order-confirmation', { orderNumber: req.query.number }));
router.get('/admin/products', requireAdminPage, async (req, res, next) => {
    try {
        const [products, brands, categories, conditions] = await Promise.all([
            Product.findAll({
                attributes: ['id', 'name', 'sku', 'price', 'description'],
                include: [
                    { model: Stock, attributes: ['quantity'] },
                    { model: Image, attributes: ['id', 'imagePath'] }
                ],
                order: [['id', 'ASC']]
            }),
            Brand.findAll({ attributes: ['id', 'name'], order: [['id', 'ASC']], raw: true }),
            Category.findAll({ attributes: ['id', 'name'], order: [['id', 'ASC']], raw: true }),
            Condition.findAll({ attributes: ['id', 'name'], order: [['id', 'ASC']], raw: true })
        ]);

        res.render('admin-products', {
            products: products.map(product => {
                const plainProduct = product.get({ plain: true });
                return {
                    ...plainProduct,
                    quantity: plainProduct.Stock?.quantity ?? 0,
                    imageCount: plainProduct.Images?.length ?? 0,
                    price: Number(plainProduct.price).toLocaleString('da-DK', {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2
                    })
                };
            }),
            brands,
            categories,
            conditions
        });
    } catch (error) {
        next(error);
    }
});
router.get('/admin/products/:id', requireAdminPage, async (req, res, next) => {
    try {
        const product = await Product.findByPk(req.params.id, {
            attributes: [
                'id',
                'name',
                'sku',
                'price',
                'description',
                'brandId',
                'categoryId',
                'colorId',
                'conditionId'
            ],
            include: [
                { model: Stock, attributes: ['quantity'] },
                { model: Image, attributes: ['id', 'imagePath'] },
                { model: Color, attributes: ['id', 'name'] }
            ]
        });

        if (!product) {
            return res.status(404).json({ error: 'Produktet blev ikke fundet.' });
        }

        const plainProduct = product.get({ plain: true });
        return res.json({
            ...plainProduct,
            quantity: plainProduct.Stock?.quantity ?? 0,
            images: plainProduct.Images ?? [],
            colorName: plainProduct.Color?.name ?? ''
        });
    } catch (error) {
        next(error);
    }
});
router.get('/admin/users', requireAdminPage, async (req, res, next) => {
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
router.get('/admin/orders', requireAdminPage, async (req, res, next) => {
    try {
        const orders = await Order.findAll({
            attributes: ['id', 'invoiceNumber', 'timeOfPurchase'],
            include: [
                {
                    model: User,
                    attributes: ['firstName', 'lastName', 'email'],
                    required: false
                },
                {
                    model: Status,
                    attributes: ['statusType'],
                    required: false
                }
            ],
            order: [['createdAt', 'DESC']]
        });

        res.render('admin-orders', {
            orders: orders.map(order => {
                const plainOrder = order.get({ plain: true });
                const purchaseDate = plainOrder.timeOfPurchase
                    ? new Date(plainOrder.timeOfPurchase).toLocaleDateString('da-DK')
                    : '';
                const customerName = [plainOrder.User?.firstName, plainOrder.User?.lastName]
                    .filter(Boolean)
                    .join(' ');

                return {
                    id: plainOrder.id,
                    invoiceNumber: plainOrder.invoiceNumber,
                    purchaseDate,
                    customerName: customerName || 'Ukendt kunde',
                    customerEmail: plainOrder.User?.email || '—',
                    status: plainOrder.Status?.statusType || 'Ukendt'
                };
            })
        });
    } catch (error) {
        next(error);
    }
});

// Eksporterer routes, så vi kan bruge den i app.js
module.exports = router;