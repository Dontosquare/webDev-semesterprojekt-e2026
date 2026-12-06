const express = require("express")
const router = express.Router()
const { getOrders, postOrders, getOrderById, updateOrder, destroyOrder } = require ("../controllers/orderController")

router.get("/orders", getOrders)
router.post("/orders", postOrders)
router.get("/orders/:id", getOrderById)
router.put("/orders/update/:id", updateOrder)
router.delete("/orders/delete/:id", destroyOrder)

module.exports = router;