const { User, Role } = require("../models")

const requireLogin = (req, res, next) => {
    if (!req.session.userId) {
        return res.status(401).json({ error: "Du skal være logget ind" })
    }
    else {
        next()
    }
}

const requireAdmin = async (req, res, next) => {
    try {
        if (!req.session.userId) {
            return res.status(401).json({ error: "Du skal være logget ind" })
        }

        const user = await User.findByPk(req.session.userId, { include: [{ model: Role }] })
        if (!user || user.Role.name !== "Admin") {
            return res.status(403).json({ error: "Du skal være administrator" })
        }
        next()
    } catch (error) {
        next(error)
    }
}

const requireAdminPage = async (req, res, next) => {
    try {
        if (!req.session.userId) {
            return res.redirect('/admin')
        }

        const user = await User.findByPk(req.session.userId, {
            include: [{ model: Role }]
        })
        if (!user || user.Role?.name !== "Admin") {
            return res.redirect('/admin')
        }

        next()
    } catch (error) {
        next(error)
    }
}

const requireLoginPage = (req, res, next) => {
    if (!req.session.userId) {
        return res.redirect('/')
    }
    else {
        next()
    }
}

module.exports = { requireLogin, requireAdmin, requireAdminPage, requireLoginPage }