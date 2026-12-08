const { Order, User, Product, Stock, sequelize } = require("../models")

const getOrders = async (req, res) => {

    try {
        const orders = await Order.findAll({
            include: [
                { model: User, attributes: ["firstName", "lastName", "email", "phone", "address", "postalCode"] }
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
                { model: User, attributes: ["firstName", "lastName", "email", "phone", "address", "postalCode"] }
            ],
        })

        if (!order) {
            return res.status(404).json({ error: "Order not found" })
        }
        res.json(order)
    } catch (error) {
        res.status(400).json({ error: error.message })
    }
}

const postOrders = async (req, res) => {
    try {
        const userId = req.session.userId
        if (!userId) 
            return res.status(401).json({ error: "Du skal være logget ind" })
        const { items } = req.body
        if (!Array.isArray(items) || items.length === 0) {
            return res.status(400).json({ error: "Items are required" })
        }
        const allValid =items.every((item) =>
            Number.isInteger(item?.productId) && item.productId > 0 &&
            Number.isInteger(item?.quantity) && item.quantity > 0)
        if (!allValid) {
            return res.status(400).json({ error: "Invalid items" })
        }
        await sequelize.transaction(async (t) => {
            for (const item of items) {
                const product = await Product.findByPk(item.productId, { transaction: t, include: [{ model: Stock }]})
                if (!product || !product.Stock || product.Stock.stock < item.quantity) {
                    return res.status(400).json({ error: `Product with ID ${item.productId} is not available in the requested quantity` })
                }
            }
        })
        res.json({ message: "Order created successfully" })
    } catch (error) {
        res.status(400).json({ error: error.message })
    }
}

const updateOrder = async (req, res) => {
    try{
        const { timeOfPurchase, invoiceNumber, userId } = req.body
        const updateOrder = await Order.update(
            { timeOfPurchase, invoiceNumber, userId },
            { where: { id: req.params.id } }
        )
        res.json(updateOrder)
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

module.exports = { getOrders, postOrders, getOrderById, updateOrder, destroyOrder }




