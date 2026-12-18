const express = require("express")
const router = express.Router()
const { getOrders, postOrders, getOrderById, updateOrder, destroyOrder, getMyOrders } = require ("../controllers/orderController")
const { requireLogin, requireAdmin, requireLoginPage } = require("../middleware/authMiddleware")

router.get("/orders", requireAdmin, getOrders)
router.post("/orders", postOrders)
router.get("/orders/:id", requireLogin, getOrderById)
router.put("/orders/update/:id", requireAdmin, updateOrder)
router.delete("/orders/delete/:id", requireAdmin, destroyOrder)
router.get("/profile/orders", requireLoginPage, getMyOrders)

module.exports = router;