const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');

router.get('/', productController.getProducts);
router.get('/add', productController.getAddForm);
router.post('/', productController.createProduct);
router.get('/:id', productController.getProduct);
router.get('/:id/edit', productController.getEditForm);
router.put('/:id', productController.updateProduct);
router.delete('/:id', productController.deleteProduct);

module.exports = router;
