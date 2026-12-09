const express = require("express")
const router = express.Router()
const { getOrders, postOrders, getOrderById, updateOrder, destroyOrder } = require ("../controllers/orderController")
const { requireLogin, requireAdmin } = require("../middleware/authMiddleware")

router.get("/orders", requireAdmin, getOrders)
router.post("/orders", requireLogin, postOrders)
router.get("/orders/:id", requireLogin, getOrderById)
router.put("/orders/update/:id", requireAdmin, updateOrder)
router.delete("/orders/delete/:id", requireAdmin, destroyOrder)

module.exports = router;