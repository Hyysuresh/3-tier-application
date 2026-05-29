import express from 'express';
import db from './db.js';

const router = express.Router();

// 1. GET all categories
router.get('/categories', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM categories ORDER BY name ASC');
    res.json(rows);
  } catch (error) {
    console.error('Error fetching categories:', error);
    res.status(500).json({ error: 'Failed to fetch categories' });
  }
});

// 2. GET all products (with optional filtering by category & search query)
router.get('/products', async (req, res) => {
  try {
    const { category, search } = req.query;
    let query = 'SELECT p.*, c.name as category_name FROM products p LEFT JOIN categories c ON p.category_id = c.id WHERE 1=1';
    const params = [];

    if (category) {
      query += ' AND c.slug = ?';
      params.push(category);
    }

    if (search) {
      query += ' AND (p.name LIKE ? OR p.description LIKE ?)';
      const searchPattern = `%${search}%`;
      params.push(searchPattern, searchPattern);
    }

    query += ' ORDER BY p.id DESC';

    const [rows] = await db.query(query, params);
    res.json(rows);
  } catch (error) {
    console.error('Error fetching products:', error);
    res.status(500).json({ error: 'Failed to fetch products' });
  }
});

// 3. GET a single product
router.get('/products/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const [rows] = await db.query(
      'SELECT p.*, c.name as category_name FROM products p LEFT JOIN categories c ON p.category_id = c.id WHERE p.id = ?',
      [id]
    );

    if (rows.length === 0) {
      return res.status(404).json({ error: 'Product not found' });
    }

    res.json(rows[0]);
  } catch (error) {
    console.error('Error fetching product:', error);
    res.status(500).json({ error: 'Failed to fetch product' });
  }
});

// 4. POST create a product
router.post('/products', async (req, res) => {
  try {
    const { name, description, price, image_url, category_id, stock } = req.body;

    if (!name || !price || !category_id) {
      return res.status(400).json({ error: 'Name, price, and category_id are required' });
    }

    const defaultImg = image_url || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=60';
    const productStock = stock !== undefined ? parseInt(stock) : 10;

    const [result] = await db.query(
      'INSERT INTO products (name, description, price, image_url, category_id, stock, rating) VALUES (?, ?, ?, ?, ?, ?, 0.00)',
      [name, description, parseFloat(price), defaultImg, parseInt(category_id), productStock]
    );

    // Fetch the inserted product
    const [rows] = await db.query('SELECT * FROM products WHERE id = ?', [result.insertId]);
    res.status(201).json(rows[0]);
  } catch (error) {
    console.error('Error creating product:', error);
    res.status(500).json({ error: 'Failed to create product' });
  }
});

// 5. DELETE a product
router.delete('/products/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const [result] = await db.query('DELETE FROM products WHERE id = ?', [id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Product not found' });
    }

    res.json({ message: 'Product deleted successfully' });
  } catch (error) {
    console.error('Error deleting product:', error);
    res.status(500).json({ error: 'Failed to delete product' });
  }
});

// 6. GET reviews for a product
router.get('/products/:id/reviews', async (req, res) => {
  try {
    const { id } = req.params;
    const [rows] = await db.query('SELECT * FROM reviews WHERE product_id = ? ORDER BY created_at DESC', [id]);
    res.json(rows);
  } catch (error) {
    console.error('Error fetching reviews:', error);
    res.status(500).json({ error: 'Failed to fetch reviews' });
  }
});

// 7. POST review for a product and update aggregate rating
router.post('/products/:id/reviews', async (req, res) => {
  try {
    const { id } = req.params;
    const { reviewer_name, rating, comment } = req.body;

    if (!reviewer_name || !rating) {
      return res.status(400).json({ error: 'Reviewer name and rating are required' });
    }

    const ratingVal = parseInt(rating);
    if (ratingVal < 1 || ratingVal > 5) {
      return res.status(400).json({ error: 'Rating must be between 1 and 5' });
    }

    // Verify product exists
    const [products] = await db.query('SELECT id FROM products WHERE id = ?', [id]);
    if (products.length === 0) {
      return res.status(404).json({ error: 'Product not found' });
    }

    // Insert new review
    await db.query(
      'INSERT INTO reviews (product_id, reviewer_name, rating, comment) VALUES (?, ?, ?, ?)',
      [parseInt(id), reviewer_name, ratingVal, comment || '']
    );

    // Recalculate average rating of product
    const [ratingStats] = await db.query(
      'SELECT AVG(rating) as avg_rating FROM reviews WHERE product_id = ?',
      [id]
    );

    const avgRating = parseFloat(ratingStats[0].avg_rating || 0).toFixed(2);

    // Update product rating
    await db.query('UPDATE products SET rating = ? WHERE id = ?', [avgRating, id]);

    res.status(201).json({ message: 'Review added successfully', avg_rating: avgRating });
  } catch (error) {
    console.error('Error adding review:', error);
    res.status(500).json({ error: 'Failed to add review' });
  }
});

export default router;
