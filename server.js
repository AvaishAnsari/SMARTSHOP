require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const methodOverride = require('method-override');
const path = require('path');
const session = require('express-session');
const productRoutes = require('./routes/productRoutes');
const authController = require('./controllers/authController');
const { requireAuth } = require('./middleware/auth');

const app = express();

// Database Connection
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('MongoDB connection error:', err));

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride('_method'));
app.use(express.static(path.join(__dirname, 'public')));
app.use(session({
  secret: process.env.SESSION_SECRET || 'supersecretkey',
  resave: false,
  saveUninitialized: false,
  cookie: { secure: false } // Set to true if using HTTPS
}));

// Make session available in views
app.use((req, res, next) => {
  res.locals.adminId = req.session.adminId;
  next();
});

// View Engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Auth Routes
app.get('/login', authController.getLogin);
app.post('/login', authController.postLogin);
app.post('/logout', authController.logout);

// Protected Routes
app.use('/products', requireAuth, productRoutes);
app.get('/', (req, res) => res.redirect('/products'));

// Server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
