const express = require("express")
const router = express.Router()
const { getOrders, postOrders } = require ("../controllers/orderController")

router.get("/orders", getOrders)
router.post("/orders", postOrders)

module.exports = router;