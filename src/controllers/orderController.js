const { Order, OrderLine, StockMovement, User, Role, Product, Stock, Status, sequelize } = require("../models")
const { sendOrderConfirmation } = require("../services/orderMail")

const getOrders = async (req, res) => {

    try {
        const orders = await Order.findAll({
            include: [
                { model: User, attributes: ["firstName", "lastName", "email", "phone", "address", "postalCode"] },
                { model: Status },
                { model: OrderLine, include: [{ model: Product, attributes: ["name", "description", "price"]}] }
            ],
            order: [["createdAt", "DESC"]]
        });
        res.json(orders)
    } catch (error) {
        res.status(400).json({ error: error.message })
    }
}

const getOrderById = async (req, res) => {
    try {
        const order = await Order.findByPk(req.params.id, {
            include: [
                { model: User, attributes: ["firstName", "lastName", "email", "phone", "address", "postalCode"] },
                { model: Status },
                { model: OrderLine, include: [{ model: Product, attributes: ["name", "sku"] }] }
            ],
        })

        if (!order) {
            return res.status(404).json({ error: "Order not found" })
        }
        const user = await User.findByPk(req.session.userId, { include: [{ model: Role }] })
        const isAdmin = user?.Role?.name === "Admin"
        if (!isAdmin && order.userId !== req.session.userId) {
            return res.status(403).json({ error: "Du har ikke tilladelse til at se denne ordre" })
        }
        res.json(order)
    } catch (error) {
        res.status(400).json({ error: error.message })
    }
}

const postOrders = async (req, res) => {
    try {
        let userId = req.session.userId
        const { items, guest } = req.body

        if (!Array.isArray(items) || items.length === 0) {
            return res.status(400).json({ error: "Items are required" })
        }
        const allValid = items.every((item) =>
            Number.isInteger(item?.productId) && item.productId > 0 &&
            Number.isInteger(item?.quantity) && item.quantity > 0)
        if (!allValid) {
            return res.status(400).json({ error: "Invalid items" })
        }

        
        if (!userId) {
            const fields = [guest?.email, guest?.firstName, guest?.lastName, guest?.phone, guest?.address]
            const guestValid = fields.every((value) => typeof value === "string" && value.trim() !== "")
            const postalCodeValid = String(guest?.postalCode ?? "").trim() !== "" && Number.isInteger(Number(guest?.postalCode))
            if (!guestValid || !postalCodeValid) {
                return res.status(400).json({ error: "Udfyld dine oplysninger" })
            }
        }

        const order = await sequelize.transaction(async (t) => {
            const lines = []

           
            if (!userId) {
                const guestRole = await Role.findOne({ where: { name: "Guest" }, transaction: t })
                if (!guestRole) {
                    throw new Error("Guest role is missing")
                }
                const guestUser = await User.create({
                    email: guest.email.trim(),
                    firstName: guest.firstName.trim(),
                    lastName: guest.lastName.trim(),
                    phone: guest.phone.trim(),
                    address: guest.address.trim(),
                    postalCode: Number(guest.postalCode),
                    roleId: guestRole.id
                }, { transaction: t })
                userId = guestUser.id
            }

            for (const item of items) {
                const product = await Product.findByPk(item.productId, { transaction: t, include: [{ model: Stock }] })
                if (!product || !product.Stock || product.Stock.quantity < item.quantity) {
                    throw new Error(`Product with ID ${item.productId} is not available in the requested quantity`)
                }
                lines.push({
                    productId: item.productId,
                    quantity: item.quantity,
                    price: product.price
                })
                await product.Stock.update(
                    { quantity: product.Stock.quantity - item.quantity },
                    { transaction: t }
                )
                await StockMovement.create(
                    { stockId: product.Stock.id, change: -item.quantity },
                    { transaction: t }
                )
            }

            const newOrder = await Order.create({
                userId: userId,
                statusId: 1,
                timeOfPurchase: new Date()
            }, { transaction: t })
            await newOrder.update(
                { invoiceNumber: 1000 + newOrder.id },
                { transaction: t }
            )
            await OrderLine.bulkCreate(
                lines.map(line => ({ ...line, orderId: newOrder.id })),
                { transaction: t }
            )
            return newOrder
        })
        sendOrderConfirmation(order.id).catch((error) => console.error("Mailfejl:", error.message))
        res.status(201).json(order)
    } catch (error) {
        res.status(400).json({ error: error.message })
    }
}

const updateOrder = async (req, res) => {
    try {
        const { statusId } = req.body
        if (!Number.isInteger(statusId) || statusId <= 0) {
            return res.status(400).json({ error: "Invalid statusId" })
        }
        const order = await Order.findByPk(req.params.id)
        if (!order) {
            return res.status(404).json({ error: "Order not found" })
        }
        const status = await Status.findByPk(statusId)
        if (!status) {
            return res.status(400).json({ error: "Invalid statusId" })
        }
        await order.update({ statusId })

        res.json(order)
    } catch (error) {
        res.status(400).json({ error: error.message })
    }
}

const destroyOrder = async (req, res) => {
    try {
        const deleted = await Order.destroy({
            where: { id: req.params.id }
        })

        if (deleted === 0) {
            return res.status(404).json({ error: "Order not found" })
        }

        res.json({ message: "Order deleted" })
    } catch (error) {
        res.status(400).json({ error: error.message })
    }
}

const getMyOrders = async (req, res, next) => {
    try {
        const orders = await Order.findAll({
            where: { userId: req.session.userId },
            include: [
                { model: Status, attributes: ["statusType"] },
                { model: OrderLine, include: [{ model: Product, attributes: ["name"] }] }
            ],
            order: [["createdAt", "DESC"]]
        })
        const myOrders = orders.map((order) => {
            const plain = order.get({ plain: true })
            const total = plain.OrderLines.reduce((sum, line) => sum + (Number(line.price) * line.quantity), 0)

            return {
                invoiceNumber: plain.invoiceNumber,
                date: new Date(plain.timeOfPurchase).toLocaleDateString("da-DK"),
                status: plain.Status.statusType,
                total: total.toLocaleString("da-DK", { minimumFractionDigits: 2 }),
                lines: plain.OrderLines.map((line) => ({
                    name: line.Product.name,
                    quantity: line.quantity
                }))
            }
        })

        res.render("user/orders", { orders: myOrders })
    } catch (error) {
        next(error)
    }
}


module.exports = { getOrders, postOrders, getOrderById, updateOrder, destroyOrder, getMyOrders }




