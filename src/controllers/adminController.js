const bcrypt = require('bcrypt');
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
    User,
    sequelize
} = require('../models');

const parsePositiveInteger = value => {
    const parsed = Number(value);
    return Number.isInteger(parsed) && parsed > 0 ? parsed : null;
};

const getUserFields = body => {
    const firstName = typeof body.firstName === 'string' ? body.firstName.trim() : '';
    const lastName = typeof body.lastName === 'string' ? body.lastName.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
    const address = typeof body.address === 'string' ? body.address.trim() : '';
    const postalCodeInput = typeof body.postalCode === 'string'
        ? body.postalCode.trim()
        : String(body.postalCode ?? '').trim();
    const postalCode = Number(postalCodeInput);

    if (!firstName || !lastName || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
        !phone || !address || !postalCodeInput || !Number.isInteger(postalCode) || postalCode < 0) {
        return { error: 'Udfyld alle brugerfelter med gyldige oplysninger.' };
    }

    return {
        values: { firstName, lastName, email, phone, address, postalCode }
    };
};

const getOrderFields = body => {
    const userId = parsePositiveInteger(body.userId);
    const statusId = parsePositiveInteger(body.statusId);
    const purchaseDate = typeof body.timeOfPurchase === 'string'
        ? new Date(body.timeOfPurchase)
        : null;
    const invoiceNumber = body.invoiceNumber === '' || body.invoiceNumber == null
        ? null
        : parsePositiveInteger(body.invoiceNumber);

    if (!userId || !statusId || !purchaseDate || Number.isNaN(purchaseDate.getTime()) ||
        (body.invoiceNumber !== '' && body.invoiceNumber != null && !invoiceNumber)) {
        return { error: 'Vælg en kunde, dato og status samt et gyldigt fakturanummer.' };
    }

    return { values: { userId, statusId, timeOfPurchase: purchaseDate, invoiceNumber } };
};

const formatLocalDateTime = date => {
    const pad = value => String(value).padStart(2, '0');
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}` +
        `T${pad(date.getHours())}:${pad(date.getMinutes())}`;
};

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

const getAdminUser = async (req, res, next) => {
    try {
        const user = await User.findByPk(req.params.id, {
            attributes: ['id', 'firstName', 'lastName', 'email', 'phone', 'address', 'postalCode']
        });
        if (!user) {
            return res.status(404).json({ error: 'Brugeren blev ikke fundet.' });
        }
        return res.json(user);
    } catch (error) {
        return next(error);
    }
};

const createAdminUser = async (req, res, next) => {
    const userFields = getUserFields(req.body || {});
    const password = typeof req.body?.password === 'string' ? req.body.password : '';
    if (userFields.error || password.length < 8) {
        return res.status(400).json({
            error: userFields.error || 'Adgangskoden skal være mindst 8 tegn.'
        });
    }

    try {
        const existingUser = await User.findOne({ where: { email: userFields.values.email } });
        if (existingUser) {
            return res.status(409).json({ error: 'Email er allerede i brug.' });
        }

        const regularRole = await Role.findOne({ where: { name: 'User' } });
        if (!regularRole) {
            return next(new Error('Rollen "User" mangler i databasen.'));
        }

        const saltRounds = Number.parseInt(process.env.SALT_ROUNDS, 10) || 10;
        const hashedPassword = await bcrypt.hash(password, saltRounds);
        const user = await User.create({
            ...userFields.values,
            hashedPassword,
            roleId: regularRole.id
        });
        return res.status(201).json({ id: user.id });
    } catch (error) {
        if (error.name === 'SequelizeUniqueConstraintError') {
            return res.status(409).json({ error: 'Email er allerede i brug.' });
        }
        return next(error);
    }
};

const updateAdminUser = async (req, res, next) => {
    const userFields = getUserFields(req.body || {});
    const password = typeof req.body?.password === 'string' ? req.body.password : '';
    if (userFields.error || (password && password.length < 8)) {
        return res.status(400).json({
            error: userFields.error || 'En ny adgangskode skal være mindst 8 tegn.'
        });
    }

    try {
        const user = await User.findByPk(req.params.id);
        if (!user) {
            return res.status(404).json({ error: 'Brugeren blev ikke fundet.' });
        }

        const existingUser = await User.findOne({ where: { email: userFields.values.email } });
        if (existingUser && existingUser.id !== user.id) {
            return res.status(409).json({ error: 'Email er allerede i brug.' });
        }

        const updateValues = { ...userFields.values };
        if (password) {
            const saltRounds = Number.parseInt(process.env.SALT_ROUNDS, 10) || 10;
            updateValues.hashedPassword = await bcrypt.hash(password, saltRounds);
        }
        await user.update(updateValues);
        return res.json({ message: 'Brugeren blev opdateret.' });
    } catch (error) {
        if (error.name === 'SequelizeUniqueConstraintError') {
            return res.status(409).json({ error: 'Email er allerede i brug.' });
        }
        return next(error);
    }
};

const deleteAdminUser = async (req, res, next) => {
    try {
        const userId = parsePositiveInteger(req.params.id);
        if (!userId) {
            return res.status(400).json({ error: 'Ugyldigt bruger-ID.' });
        }
        if (userId === Number(req.session.userId)) {
            return res.status(409).json({ error: 'Du kan ikke slette din egen konto her.' });
        }

        const user = await User.findByPk(userId);
        if (!user) {
            return res.status(404).json({ error: 'Brugeren blev ikke fundet.' });
        }

        if (await Order.count({ where: { userId } })) {
            return res.status(409).json({
                error: 'Brugeren har ordrer og kan ikke slettes, før ordrerne er fjernet.'
            });
        }

        await user.destroy();
        return res.json({ message: 'Brugeren blev slettet.' });
    } catch (error) {
        return next(error);
    }
};

const renderAdminOrders = async (req, res, next) => {
    try {
        const [orders, statuses, users] = await Promise.all([
            Order.findAll({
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
            }),
            Status.findAll({
                attributes: ['id', 'statusType'],
                order: [['id', 'ASC']],
                raw: true
            }),
            User.findAll({
                attributes: ['id', 'firstName', 'lastName', 'email'],
                order: [['id', 'ASC']],
                raw: true
            })
        ]);
        return res.render('admin/admin-orders', {
            users,
            statuses,
            orders: orders.map(order => {
                const plainOrder = order.get({ plain: true });
                const timeOfPurchase = plainOrder.timeOfPurchase
                    ? new Date(plainOrder.timeOfPurchase)
                    : '';
                const customerName = [plainOrder.User?.firstName, plainOrder.User?.lastName]
                    .filter(Boolean)
                    .join(' ');

                return {
                    id: plainOrder.id,
                    invoiceNumber: plainOrder.invoiceNumber,
                    purchaseDate: timeOfPurchase ? timeOfPurchase.toLocaleDateString('da-DK') : '',
                    timeOfPurchaseValue: timeOfPurchase ? formatLocalDateTime(timeOfPurchase) : '',
                    userId: plainOrder.User?.id,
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

const getAdminOrder = async (req, res, next) => {
    try {
        const order = await Order.findByPk(req.params.id, {
            attributes: ['id', 'userId', 'statusId', 'invoiceNumber', 'timeOfPurchase']
        });
        if (!order) {
            return res.status(404).json({ error: 'Ordren blev ikke fundet.' });
        }
        const plainOrder = order.get({ plain: true });
        return res.json({
            ...plainOrder,
            timeOfPurchase: plainOrder.timeOfPurchase
                ? formatLocalDateTime(new Date(plainOrder.timeOfPurchase))
                : ''
        });
    } catch (error) {
        return next(error);
    }
};

const createAdminOrder = async (req, res, next) => {
    const orderFields = getOrderFields(req.body || {});
    if (orderFields.error) {
        return res.status(400).json({ error: orderFields.error });
    }

    try {
        const [user, status] = await Promise.all([
            User.findByPk(orderFields.values.userId),
            Status.findByPk(orderFields.values.statusId)
        ]);
        if (!user || !status) {
            return res.status(400).json({ error: 'Den valgte kunde eller status findes ikke.' });
        }

        const order = await sequelize.transaction(async transaction => {
            const createdOrder = await Order.create({
                ...orderFields.values,
                invoiceNumber: orderFields.values.invoiceNumber
            }, { transaction });
            if (createdOrder.invoiceNumber == null) {
                await createdOrder.update(
                    { invoiceNumber: 1000 + createdOrder.id },
                    { transaction }
                );
            }
            return createdOrder;
        });
        return res.status(201).json({ id: order.id });
    } catch (error) {
        return next(error);
    }
};

const updateAdminOrder = async (req, res, next) => {
    const orderFields = getOrderFields(req.body || {});
    if (orderFields.error) {
        return res.status(400).json({ error: orderFields.error });
    }

    try {
        const order = await Order.findByPk(req.params.id);
        if (!order) {
            return res.status(404).json({ error: 'Ordren blev ikke fundet.' });
        }

        const [user, status] = await Promise.all([
            User.findByPk(orderFields.values.userId),
            Status.findByPk(orderFields.values.statusId)
        ]);
        if (!user || !status) {
            return res.status(400).json({ error: 'Den valgte kunde eller status findes ikke.' });
        }

        const updateValues = { ...orderFields.values };
        if (updateValues.invoiceNumber == null) {
            delete updateValues.invoiceNumber;
        }
        await order.update(updateValues);
        return res.json({ message: 'Ordren blev opdateret.' });
    } catch (error) {
        return next(error);
    }
};

const deleteAdminOrder = async (req, res, next) => {
    try {
        const order = await Order.findByPk(req.params.id);
        if (!order) {
            return res.status(404).json({ error: 'Ordren blev ikke fundet.' });
        }

        await order.destroy();
        return res.json({ message: 'Ordren blev slettet. Lagerbeholdningen er ikke ændret.' });
    } catch (error) {
        return next(error);
    }
};

module.exports = {
    renderAdminDashboard,
    renderAdminProducts,
    getAdminProduct,
    renderAdminUsers,
    getAdminUser,
    createAdminUser,
    updateAdminUser,
    deleteAdminUser,
    renderAdminOrders,
    getAdminOrder,
    createAdminOrder,
    updateAdminOrder,
    deleteAdminOrder
};
