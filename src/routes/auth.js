const express = require("express")
const router = express.Router()
const { adminLogin, register, login, logout } = require("../controllers/loginController")

router.post("/register", register)
router.post("/login", login)
router.post("/logout", logout)
router.post("/admin/login", adminLogin)

module.exports = router