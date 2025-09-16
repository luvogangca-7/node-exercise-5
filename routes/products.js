import express from 'express';
import pool from '../config/database.js';

const router = express.Router();

// 2a. Get all products
router.get('/', (req, res) => {
  const sql = 'SELECT * FROM products';
  pool.query(sql, (err, results) => {
    if (err) {
      console.error('Error fetching products:', err);
      return res.status(500).json({ error: 'Failed to fetch products' });
    }
    res.json(results);
  });
});

// 2b. Get single product by product_code
router.get('/:product_code', (req, res) => {
  const productCode = req.params.product_code;
  const sql = 'SELECT * FROM products WHERE product_code = ?';
  pool.query(sql, [productCode], (err, results) => {
    if (err) {
      console.error('Error fetching product:', err);
      return res.status(500).json({ error: 'Failed to fetch product' });
    }
    if (results.length === 0) {
      return res.status(404).json({ error: 'Product not found' });
    }
    res.json(results[0]);
  });
});

// 2c. Insert a new product
router.post('/', (req, res) => {
  const { product_code, product_name, product_price, product_quantity } = req.body;
  
  if (!product_code || !product_name || !product_price) {
    return res.status(400).json({ error: 'Product code, name and price are required' });
  }
  
  const sql = 'INSERT INTO products (product_code, product_name, product_price, product_quantity) VALUES (?, ?, ?, ?)';
  pool.query(sql, [product_code, product_name, product_price, product_quantity || 0], (err, results) => {
    if (err) {
      console.error('Error inserting product:', err);
      return res.status(500).json({ error: 'Failed to insert product' });
    }
    res.status(201).json({ 
      message: 'Product created successfully', 
      product_code: product_code 
    });
  });
});

// 2d. Delete a product by product_code
router.delete('/:product_code', (req, res) => {
  const productCode = req.params.product_code;
  const sql = 'DELETE FROM products WHERE product_code = ?';
  
  pool.query(sql, [productCode], (err, results) => {
    if (err) {
      console.error('Error deleting product:', err);
      return res.status(500).json({ error: 'Failed to delete product' });
    }
    if (results.affectedRows === 0) {
      return res.status(404).json({ error: 'Product not found' });
    }
    res.json({ message: 'Product deleted successfully' });
  });
});

// 2e. Update a product by product_code
router.put('/:product_code', (req, res) => {
  const productCode = req.params.product_code;
  const { product_name, product_price, product_quantity } = req.body;
  
  const sql = 'UPDATE products SET product_name = ?, product_price = ?, product_quantity = ? WHERE product_code = ?';
  pool.query(sql, [product_name, product_price, product_quantity, productCode], (err, results) => {
    if (err) {
      console.error('Error updating product:', err);
      return res.status(500).json({ error: 'Failed to update product' });
    }
    if (results.affectedRows === 0) {
      return res.status(404).json({ error: 'Product not found' });
    }
    res.json({ message: 'Product updated successfully' });
  });
});

export default router;