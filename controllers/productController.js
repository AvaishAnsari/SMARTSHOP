const Product = require('../models/Product');

exports.getProducts = async (req, res) => {
  try {
    const { search, category, sort, page = 1 } = req.query;
    const limit = 6;
    const skip = (page - 1) * limit;

    let query = {};
    if (search) {
      query.name = { $regex: search, $options: 'i' };
    }
    if (category && category !== 'All') {
      query.category = category;
    }

    let sortOption = {};
    if (sort === 'price_asc') sortOption.price = 1;
    else if (sort === 'price_desc') sortOption.price = -1;
    else if (sort === 'name_asc') sortOption.name = 1;
    else if (sort === 'stock_asc') sortOption.stock = 1;
    else sortOption.createdAt = -1; // default

    const totalProducts = await Product.countDocuments(query);
    const products = await Product.find(query).sort(sortOption).skip(skip).limit(limit);
    
    // Analytics
    const allProducts = await Product.find();
    const lowStockCount = allProducts.filter(p => p.stock > 0 && p.stock < 10).length;
    const outOfStockCount = allProducts.filter(p => p.stock === 0).length;
    const totalCount = allProducts.length;

    res.render('dashboard', {
      products,
      currentPage: parseInt(page),
      totalPages: Math.ceil(totalProducts / limit),
      search: search || '',
      category: category || 'All',
      sort: sort || 'newest',
      stats: { totalCount, lowStockCount, outOfStockCount }
    });
  } catch (err) {
    res.status(500).send('Server Error');
  }
};

exports.getAddForm = (req, res) => {
  res.render('add');
};

exports.createProduct = async (req, res) => {
  try {
    const { name, price, category, stock, image } = req.body;
    await Product.create({ name, price, category, stock, image: image || undefined });
    res.redirect('/products');
  } catch (err) {
    res.status(400).send(err.message);
  }
};

exports.getProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).send('Product not found');
    res.render('details', { product });
  } catch (err) {
    res.status(500).send('Server Error');
  }
};

exports.getEditForm = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).send('Product not found');
    res.render('edit', { product });
  } catch (err) {
    res.status(500).send('Server Error');
  }
};

exports.updateProduct = async (req, res) => {
  try {
    const { name, price, category, stock, image } = req.body;
    await Product.findByIdAndUpdate(req.params.id, { name, price, category, stock, image });
    res.redirect(`/products/${req.params.id}`);
  } catch (err) {
    res.status(400).send(err.message);
  }
};

exports.deleteProduct = async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.redirect('/products');
  } catch (err) {
    res.status(500).send('Server Error');
  }
};
