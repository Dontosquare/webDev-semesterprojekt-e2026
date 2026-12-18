const { User, Role, Product, Order } = require("../models");

router.get('/profile', requireLogin, getProfile)

const getProfile = async (req, res, next) => {
    try {
        const user = await User.findByPk(req.session.userId, {
            attributes: ["firstName", "lastName", "email", "phone", "address", "postalCode"]
        })
        res.render("profile", { user: user.get({ plain: true }) })
    } catch (error) {
        next(error)
    }
}