const bcrypt = require('bcryptjs');
const Admin = require('../models/Admin');

exports.getLogin = (req, res) => {
  if (req.session.adminId) {
    return res.redirect('/products');
  }
  res.render('login', { error: null });
};

exports.postLogin = async (req, res) => {
  try {
    const { username, password } = req.body;
    
    // Find admin
    const admin = await Admin.findOne({ username });
    if (!admin) {
      return res.render('login', { error: 'Invalid username or password' });
    }
    
    // Check password
    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) {
      return res.render('login', { error: 'Invalid username or password' });
    }
    
    // Set session
    req.session.adminId = admin._id;
    res.redirect('/products');
  } catch (err) {
    console.error(err);
    res.render('login', { error: 'An error occurred during login' });
  }
};

exports.logout = (req, res) => {
  req.session.destroy((err) => {
    if (err) console.error('Error destroying session:', err);
    res.redirect('/login');
  });
};
