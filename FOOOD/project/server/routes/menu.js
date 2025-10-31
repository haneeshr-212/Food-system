import express from 'express';
import Category from '../models/Category.js';
import MenuItem from '../models/MenuItem.js';

const router = express.Router();

router.get('/categories', async (req, res) => {
  try {
    const categories = await Category.find().sort({ displayOrder: 1 });
    res.json(categories);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/items', async (req, res) => {
  try {
    const { categoryId } = req.query;
    let query = {};
    if (categoryId) {
      query.categoryId = categoryId;
    }
    const items = await MenuItem.find(query).populate('categoryId');
    res.json(items);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/items/:id', async (req, res) => {
  try {
    const item = await MenuItem.findById(req.params.id).populate('categoryId');
    if (!item) {
      return res.status(404).json({ message: 'Item not found' });
    }
    res.json(item);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
