const fs = require("fs/promises")
const path = require("path")
const Handlebars = require("handlebars")
const transporter = require("../config/mailer")

const sendContactMessage = async (req, res) => {
    const { name = "", email = "", message = "", website } = req.body

    // Hidden field that only spambots fill in
    if (website) {
        return res.render("contact", { success: "Tak for din besked!" })
    }

    const data = {
        name: String(name).trim(),
        email: String(email).trim(),
        message: String(message).trim()
    }

    const valid =
        data.name.length >= 2 && data.name.length <= 100 &&
        data.email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email) &&
        data.message.length >= 10 && data.message.length <= 5000

    if (!valid) {
        return res.status(400).render("contact", {
            error: "Udfyld venligst alle felter korrekt.",
            form: data
        })
    }

    try {
        const source = await fs.readFile(path.join(__dirname, "../views/email/contact.hbs"), "utf8")
        const html = Handlebars.compile(source)(data)

        await transporter.sendMail({
            from: process.env.MAIL_FROM,
            to: process.env.SMTP_USER,
            replyTo: data.email,
            subject: "Ny besked fra kontaktformularen",
            html
        })

        res.render("contact", { success: "Din besked er blevet sendt!" })
    } catch (error) {
        console.error("Mailfejl:", error.message)
        res.status(500).render("contact", {
            error: "Der opstod en fejl ved afsendelsen. Prøv igen senere.",
            form: data
        })
    }
}

module.exports = { sendContactMessage }