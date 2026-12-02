const express = require("express")
const router = express.Router()
const { getOrders, postOrders, getOrderById } = require ("../controllers/orderController")

router.get("/orders", getOrders)
router.post("/orders", postOrders)
router.get("/orders/:id", getOrderById)

module.exports = router;