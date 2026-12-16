const bcrypt = require("bcrypt");
const { User, Role } = require("../models");

const register = async (req, res, next) => {
  const {
    email,
    password,
    firstName,
    lastName,
    phone,
    address,
    postalCode,
  } = req.body || {};

  const normalizedEmail = typeof email === "string" ? email.trim() : "";
  const requiredProfileFields = [firstName, lastName, phone, address];
  
  const registrationValues = {
    email: normalizedEmail,
    firstName: typeof firstName === "string" ? firstName : "",
    lastName: typeof lastName === "string" ? lastName : "",
    phone: typeof phone === "string" ? phone : "",
    address: typeof address === "string" ? address : "",
    postalCode: typeof postalCode === "string" ? postalCode : "",
  };
  
  const parsedPostalCode =
    postalCode === undefined ||
    postalCode === null ||
    (typeof postalCode === "string" && !postalCode.trim())
      ? null
      : Number(postalCode);

  if (
    !normalizedEmail ||
    typeof password !== "string" ||
    !password ||
    requiredProfileFields.some((value) => typeof value !== "string" || !value.trim()) ||
    parsedPostalCode === null ||
    !Number.isInteger(parsedPostalCode) ||
    parsedPostalCode < 0
  ) {
    return res.status(400).render("home", {
      error: "Udfyld alle felter med gyldige oplysninger.",
      showRegisterPopup: true,
      ...registrationValues,
    });
  }

  try {
    const existingUser = await User.findOne({ where: { email: normalizedEmail } });
    if (existingUser) {
      return res.status(409).render("home", {
        error: "Email er allerede i brug.",
        showRegisterPopup: true,
        ...registrationValues,
      });
    }

    const role = await Role.findOne({ where: { name: "User" } });
    if (!role) {
      return next(new Error('The "User" role is missing from the database.'));
    }

    const saltRounds = parseInt(process.env.SALT_ROUNDS);
    const hashedPassword = await bcrypt.hash(password, saltRounds);
    await User.create({
      email: normalizedEmail,
      hashedPassword,
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      phone: phone.trim(),
      address: address.trim(),
      postalCode: parsedPostalCode,
      roleId: role.id,
    });

    return res.redirect("/");
  } catch (error) {
    return next(error);
  }
};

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

const adminLogin = async (req, res, next) => {
  const { email, password } = req.body || {};

  if (
    typeof email !== "string" ||
    typeof password !== "string" ||
    !email.trim() ||
    !password
  ) {
    return res.status(400).render("admin/admin-login", {
      loginError: "Indtast både e-mail og adgangskode.",
    });
  }

  try {
    const user = await User.findOne({
      where: { email: email.trim() },
      include: [{ model: Role }],
    });
    const passwordMatches =
      typeof user?.hashedPassword === "string" &&
      await bcrypt.compare(password, user.hashedPassword);

    if (!passwordMatches || user?.Role?.name !== "Admin") {
      return res.status(401).render("admin/admin-login", {
        loginError: "Forkert e-mail, adgangskode eller administratorrettigheder.",
      });
    }

    await new Promise((resolve, reject) => {
      req.session.regenerate((error) => error ? reject(error) : resolve());
    });
    req.session.userId = user.id;
    await new Promise((resolve, reject) => {
      req.session.save((error) => error ? reject(error) : resolve());
    });

    return res.redirect("/admin");
  } catch (error) {
    return next(error);
  }
};

const logout = (req, res, next) => {
  req.session.destroy((error) => {
    if (error) {
      return next(error);
    }

    res.clearCookie("connect.sid");
    return res.redirect("/");
  });
};

module.exports = { adminLogin, login, logout, register };