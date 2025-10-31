import express from 'express';
import { authenticateToken } from '../middleware/auth.js';
import Order from '../models/Order.js';
import Cart from '../models/Cart.js';
import MenuItem from '../models/MenuItem.js';

const router = express.Router();

router.get('/', authenticateToken, async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.user.userId })
      .sort({ createdAt: -1 })
      .populate('items.menuItemId');
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post('/place', authenticateToken, async (req, res) => {
  try {
    const { customerName, customerPhone, notes } = req.body;

    if (!customerName || !customerPhone) {
      return res.status(400).json({ message: 'Customer name and phone are required' });
    }

    const cart = await Cart.findOne({ userId: req.user.userId }).populate('items.menuItemId');
    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ message: 'Cart is empty' });
    }

    let totalAmount = 0;
    const orderItems = [];

    for (const cartItem of cart.items) {
      if (!cartItem.menuItemId) continue;
      const itemTotal = cartItem.menuItemId.price * cartItem.quantity;
      totalAmount += itemTotal;
      orderItems.push({
        menuItemId: cartItem.menuItemId._id,
        itemName: cartItem.menuItemId.name,
        quantity: cartItem.quantity,
        price: cartItem.menuItemId.price,
      });
    }

    const order = await Order.create({
      userId: req.user.userId,
      items: orderItems,
      totalAmount,
      customerName,
      customerPhone,
      notes: notes || '',
      status: 'pending',
    });

    await Cart.findOneAndUpdate({ userId: req.user.userId }, { items: [] });

    res.status(201).json({
      message: 'Order placed successfully',
      order,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/:orderId', authenticateToken, async (req, res) => {
  try {
    const order = await Order.findById(req.params.orderId).populate('items.menuItemId');

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    if (order.userId.toString() !== req.user.userId) {
      return res.status(403).json({ message: 'Not authorized to view this order' });
    }

    res.json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
