const express = require("express")
const router = express.Router()
const upload = require("../middleware/upload")
const { getAllProducts, search, getProductById, createProduct, updateProduct, deleteProduct } = require ("../controllers/productController")
const { requireLogin, requireAdmin } = require("../middleware/authMiddleware")

router.get("/products", getAllProducts)
router.get("/search", search)
router.get("/products/:id", getProductById)
router.post("/products", requireAdmin, upload.array("images", 5), createProduct)
router.put("/products/:id", requireAdmin, upload.array("images", 5), updateProduct)
router.delete("/products/:id", requireAdmin, deleteProduct)

module.exports = router