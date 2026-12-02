const { Order, User } = require("../models")

const getOrders = async (req, res) => {

    try {
        const orders = await Order.findAll({
            include: [
                { model: User }
            ],
            order: [["createdAt", "DESC"]]
        });
        res.json(orders)
        console.log(orders)
    } catch (error) {
        res.status(400).json({ error: error.message })
    }
}


const postOrders = async (req, res) => {
    try {
        const { timeOfPurchase, invoiceNumber } = req.body
        const postOrder = await Order.create({ timeOfPurchase, invoiceNumber })
        res.status(201).json(order)
    } catch (error) {
        res.status(400).json({ error: error.message })
    }
}
module.exports = { getOrders, postOrders }





