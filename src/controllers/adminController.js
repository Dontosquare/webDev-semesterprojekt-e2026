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

const renderAdminDashboard = async (req, res, next) => {
    try {
        if (!req.session.userId) {
            return res.render('admin/admin-login');
        }

        const user = await User.findByPk(req.session.userId, {
            include: [{ model: Role }]
        });
        if (user?.Role?.name !== 'Admin') {
            return res.status(403).render('admin/admin-login', {
                loginError: 'Denne konto har ikke administratorrettigheder.'
            });
        }

        return res.render('admin/admin');
    } catch (error) {
        return next(error);
    }
};

const renderAdminProducts = async (req, res, next) => {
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

        return res.render('admin/admin-products', {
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
        return next(error);
    }
};

const getAdminProduct = async (req, res, next) => {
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
        return next(error);
    }
};

const renderAdminUsers = async (req, res, next) => {
    try {
        const users = await User.findAll({
            attributes: ['id', 'firstName', 'lastName', 'email'],
            order: [['id', 'ASC']],
            raw: true
        });
        return res.render('admin/admin-users', {
            users: users.map(user => ({
                ...user,
                fullName: `${user.firstName} ${user.lastName}`
            }))
        });
    } catch (error) {
        return next(error);
    }
};

const renderAdminOrders = async (req, res, next) => {
    try {
        const orders = await Order.findAll({
            attributes: ['id', 'statusId', 'invoiceNumber', 'timeOfPurchase'],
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
        const statuses = await Status.findAll({
            attributes: ['id', 'statusType'],
            order: [['id', 'ASC']],
            raw: true
        });
        return res.render('admin/admin-orders', {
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
                    statusOptions: statuses.map(status => ({
                        id: status.id,
                        statusType: status.statusType,
                        selected: status.id === plainOrder.statusId
                    }))
                };
            })
        });
    } catch (error) {
        return next(error);
    }
};

module.exports = {
    renderAdminDashboard,
    renderAdminProducts,
    getAdminProduct,
    renderAdminUsers,
    renderAdminOrders
};
