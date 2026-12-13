const fs = require("fs/promises")
const path = require("path")
const Handlebars = require("handlebars")
const transporter = require("../config/mailer")
const { Order, OrderLine, Product, User } = require("../models")

const formatPrice = (amount) => amount.toLocaleString("da-DK", { minimumFractionDigits: 2 })

const sendOrderConfirmation = async (orderId) => {
    const order = await Order.findByPk(orderId, {
        include: [User, { model: OrderLine, include: [Product] }]
    })

    const lines = order.OrderLines.map((line) => ({
        name: line.Product.name,
        quantity: line.quantity,
        price: formatPrice(Number(line.price))
    }))
    const total = formatPrice(order.OrderLines.reduce((sum, line) => sum + Number(line.price) * line.quantity, 0))

    const source = await fs.readFile(path.join(__dirname, "../views/email/orderConfirmation.hbs"), "utf8")
    const html = Handlebars.compile(source)({
        firstName: order.User.firstName,
        invoiceNumber: order.invoiceNumber,
        lines,
        total
    })

    await transporter.sendMail({
        from: process.env.MAIL_FROM,
        to: order.User.email,
        subject: `Ordrebekræftelse ${order.invoiceNumber}`,
        html
    })
}

module.exports = { sendOrderConfirmation }