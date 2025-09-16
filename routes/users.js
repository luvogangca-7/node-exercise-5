import express from 'express';
import pool from '../config/database.js';

const router = express.Router();

// 3f. Get all users
router.get('/', (req, res) => {
  const sql = 'SELECT id, email, first_name, last_name FROM users';
  pool.query(sql, (err, results) => {
    if (err) {
      console.error('Error fetching users:', err);
      return res.status(500).json({ error: 'Failed to fetch users' });
    }
    res.json(results);
  });
});

// 3g. Get single user by ID
router.get('/:id', (req, res) => {
  const userId = req.params.id;
  const sql = 'SELECT id, email, first_name, last_name FROM users WHERE id = ?';
  pool.query(sql, [userId], (err, results) => {
    if (err) {
      console.error('Error fetching user:', err);
      return res.status(500).json({ error: 'Failed to fetch user' });
    }
    if (results.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json(results[0]);
  });
});

// 3h. Insert a new user
router.post('/', (req, res) => {
  const { email, first_name, last_name, password } = req.body;
  
  if (!email || !first_name || !last_name || !password) {
    return res.status(400).json({ error: 'Email, first name, last name and password are required' });
  }
  
  const sql = 'INSERT INTO users (email, first_name, last_name, password) VALUES (?, ?, ?, ?)';
  pool.query(sql, [email, first_name, last_name, password], (err, results) => {
    if (err) {
      console.error('Error inserting user:', err);
      return res.status(500).json({ error: 'Failed to insert user' });
    }
    res.status(201).json({ 
      message: 'User created successfully', 
      userId: results.insertId 
    });
  });
});

// 3i. Delete a user by ID
router.delete('/:id', (req, res) => {
  const userId = req.params.id;
  const sql = 'DELETE FROM users WHERE id = ?';
  
  pool.query(sql, [userId], (err, results) => {
    if (err) {
      console.error('Error deleting user:', err);
      return res.status(500).json({ error: 'Failed to delete user' });
    }
    if (results.affectedRows === 0) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json({ message: 'User deleted successfully' });
  });
});

export default router;