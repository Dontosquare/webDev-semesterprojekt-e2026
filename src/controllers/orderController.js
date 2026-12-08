const { Order, User } = require("../models")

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
        const { timeOfPurchase, invoiceNumber, userId } = req.body
        const postOrder = await Order.create({ timeOfPurchase, invoiceNumber, userId })
        res.status(201).json(postOrder)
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




