require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const Product = require('./models/Product');
const Admin = require('./models/Admin');

const seedProducts = [
  {
    name: "Wireless Noise-Cancelling Headphones",
    price: 299.99,
    category: "Electronics",
    stock: 45,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=800"
  },
  {
    name: "Mechanical Gaming Keyboard",
    price: 149.50,
    category: "Electronics",
    stock: 8,
    image: "https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&q=80&w=800"
  },
  {
    name: "Minimalist Cotton T-Shirt",
    price: 24.99,
    category: "Clothing",
    stock: 120,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=800"
  },
  {
    name: "Smart Home Security Camera",
    price: 199.00,
    category: "Electronics",
    stock: 0,
    image: "https://images.unsplash.com/photo-1557324232-b8917d3c3dcb?auto=format&fit=crop&q=80&w=800"
  },
  {
    name: "Ceramic Coffee Mug",
    price: 14.50,
    category: "Home",
    stock: 35,
    image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&q=80&w=800"
  },
  {
    name: "Ergonomic Office Chair",
    price: 249.99,
    category: "Home",
    stock: 5,
    image: "https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?auto=format&fit=crop&q=80&w=800"
  },
  {
    name: "Classic Denim Jacket",
    price: 89.99,
    category: "Clothing",
    stock: 22,
    image: "https://images.unsplash.com/photo-1576871337622-98d48d1cf531?auto=format&fit=crop&q=80&w=800"
  },
  {
    name: "Building Block Set",
    price: 59.99,
    category: "Toys",
    stock: 15,
    image: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&q=80&w=800"
  },
  {
    name: "4K Action Camera",
    price: 349.00,
    category: "Electronics",
    stock: 3,
    image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&q=80&w=800"
  },
  {
    name: "Scented Soy Candle",
    price: 18.00,
    category: "Home",
    stock: 50,
    image: "https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&q=80&w=800"
  }
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');
    
    await Product.deleteMany({});
    await Admin.deleteMany({});
    console.log('Cleared existing products and admins');
    
    // Seed admin
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('password123', salt);
    await Admin.create({
      username: 'admin',
      password: hashedPassword
    });
    console.log('Created default admin (admin / password123)');

    await Product.insertMany(seedProducts);
    console.log('Successfully seeded products!');
    
    mongoose.connection.close();
  } catch (err) {
    console.error('Error seeding data:', err);
    process.exit(1);
  }
};

seedDB();
