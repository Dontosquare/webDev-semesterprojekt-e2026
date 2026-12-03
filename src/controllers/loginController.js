const bcrypt = require("bcrypt");
const { User } = require("../models");

const login = async (req, res, next) => {
  const { email, password } = req.body;

  if (
    typeof email !== "string" ||
    typeof password !== "string" ||
    !email.trim() ||
    !password
  ) {
    return res.status(400).render("home", {
      loginError: "Indtast både e-mail og adgangskode.",
      showLoginPopup: true,
    });
  }

  try {
    const user = await User.findOne({ where: { email: email.trim() } });
    const passwordMatches =
      typeof user?.hashedPassword === "string" &&
      await bcrypt.compare(password, user.hashedPassword);

    if (!passwordMatches) {
      return res.status(401).render("home", {
        loginError: "Forkert e-mail eller adgangskode.",
        showLoginPopup: true,
      });
    }

    await new Promise((resolve, reject) => {
      req.session.regenerate((error) => error ? reject(error) : resolve());
    });
    req.session.userId = user.id;
    await new Promise((resolve, reject) => {
      req.session.save((error) => error ? reject(error) : resolve());
    });

    return res.redirect("/");
  } catch (error) {
    return next(error);
  }
};

module.exports = { login };