const express = require("express")
const router = express.Router()
const { getOrders, postOrders, getOrderById, updateOrder } = require ("../controllers/orderController")

router.get("/orders", getOrders)
router.post("/orders", postOrders)
router.get("/orders/:id", getOrderById)
router.put("/orders/update/:id", updateOrder)

module.exports = router;