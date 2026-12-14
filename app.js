require('dotenv').config();

// Importerer Express Handlebars
const { create } = require('express-handlebars');
const express = require('express');
const session = require('express-session');
const { randomBytes } = require('node:crypto');
const pageRoutes = require('./src/routes/pages');
const productPages = require("./src/routes/productRoutes")
const authRoutes = require("./src/routes/auth")
const orderRoutes = require("./src/routes/orderRoutes")
const contactRoutes = require("./src/routes/contact")

const app = express();

// const sessionSecret = process.env.SESSION_SECRET ||
//   (process.env.NODE_ENV === 'production' ? null : randomBytes(32).toString('hex'));

// if (!sessionSecret) {
//   throw new Error('SESSION_SECRET must be set in production to enable login sessions.');
// }

// if (!process.env.SESSION_SECRET) {
//   console.warn('SESSION_SECRET is unset; using a temporary secret for local development.');
// }

//LOKAL SECRET SESSION TOKEN
const sessionSecret = process.env.SESSION_SECRET ||
  (process.env.NODE_ENV === 'production' ? null : randomBytes(32).toString('hex'));

if (!sessionSecret) {
  throw new Error('SESSION_SECRET must be set in production to enable login sessions.');
}

if (!process.env.SESSION_SECRET) {
  console.warn('SESSION_SECRET is unset; using a temporary secret for local development.');
}

const path = require('path');
app.use(express.static(path.join(__dirname, 'src/assets')));

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(session({
  // secret: process.env.SESSION_SECRET,
  secret: sessionSecret,
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
  },
}));

app.use((req, res, next) => {
  res.locals.isLoggedIn = Boolean(req.session.userId);
  next();
});

const hbs = create({ extname: '.hbs' });
// Registrerer Handlebars som Express' template engine
app.engine('.hbs', hbs.engine);
// Angiver .hbs som standardvisningsformat
app.set('view engine', '.hbs');
// Angiver mappen med Handlebars-visninger
app.set('views', 'src/views');

app.use('/', pageRoutes);

app.use("/", productPages)

app.use("/", authRoutes);

app.use("/", orderRoutes);

app.use("/", contactRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server kører på http://localhost:${PORT}`);
});