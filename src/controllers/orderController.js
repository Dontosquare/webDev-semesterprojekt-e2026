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
module.exports = { getOrders, postOrders, getOrderById }





