import React, { useState, useEffect } from 'react';
import { orderAPI } from '../api';
import { useCart } from '../context/CartContext';
import styles from '../styles/Checkout.module.css';

function Checkout({ isOpen, onClose, cartItems, onOrderPlaced }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { clearCart } = useCart();

  const total = cartItems.reduce((sum, item) => {
    if (item.menuItemId?.price) {
      return sum + item.menuItemId.price * item.quantity;
    }
    return sum;
  }, 0);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!name.trim()) {
      setError('Please enter your name');
      return;
    }

    if (!phone.trim() || phone.length < 10) {
      setError('Please enter a valid phone number');
      return;
    }

    setLoading(true);
    try {
      await orderAPI.placeOrder(name, phone, notes);
      await clearCart();
      setName('');
      setPhone('');
      setNotes('');
      onOrderPlaced();
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to place order');
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <>
      <div className={styles.overlay} onClick={onClose}></div>
      <div className={styles.checkoutModal}>
        <div className={styles.header}>
          <h2>Checkout</h2>
          <button className={styles.closeBtn} onClick={onClose}>✕</button>
        </div>

        <div className={styles.content}>
          <div className={styles.orderSummary}>
            <h3>Order Summary</h3>
            <div className={styles.summaryBox}>
              {cartItems.map((item) => {
                if (!item.menuItemId) return null;
                const menuItem = item.menuItemId;
                return (
                  <div key={item._id} className={styles.summaryItem}>
                    <span>{menuItem.name} x {item.quantity}</span>
                    <span>₹{(menuItem.price * item.quantity).toFixed(2)}</span>
                  </div>
                );
              })}
              <div className={styles.summaryTotal}>
                <span>Total</span>
                <span>₹{total.toFixed(2)}</span>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.formGroup}>
              <label>Your Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label>Phone Number</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Enter your phone number"
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label>Special Instructions (Optional)</label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Any special requests?"
                rows="3"
              ></textarea>
            </div>

            {error && <div className={styles.error}>{error}</div>}

            <button
              type="submit"
              disabled={loading}
              className={styles.submitBtn}
            >
              {loading ? 'Placing Order...' : 'Place Order'}
            </button>
          </form>
        </div>
      </div>
    </>
  );
}

export default Checkout;
