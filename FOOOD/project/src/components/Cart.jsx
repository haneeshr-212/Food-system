import React, { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import styles from '../styles/Cart.module.css';

function Cart({ isOpen, onClose, items, onCheckout }) {
  const [loading, setLoading] = useState(false);
  const { updateCartItem, removeFromCart } = useCart();
  const [itemsWithDetails, setItemsWithDetails] = useState([]);

  useEffect(() => {
    setItemsWithDetails(items);
  }, [items]);

  const total = itemsWithDetails.reduce((sum, item) => {
    if (item.menuItemId?.price) {
      return sum + item.menuItemId.price * item.quantity;
    }
    return sum;
  }, 0);

  const handleUpdateQuantity = async (menuItemId, newQuantity) => {
    if (newQuantity < 1) return;
    setLoading(true);
    try {
      await updateCartItem(menuItemId, newQuantity);
    } catch (error) {
      console.error('Error updating quantity:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRemove = async (menuItemId) => {
    setLoading(true);
    try {
      await removeFromCart(menuItemId);
    } catch (error) {
      console.error('Error removing item:', error);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <>
      <div className={styles.overlay} onClick={onClose}></div>
      <div className={styles.cartDrawer}>
        <div className={styles.cartHeader}>
          <h2>Your Cart</h2>
          <button className={styles.closeBtn} onClick={onClose}>✕</button>
        </div>

        <div className={styles.cartContent}>
          {itemsWithDetails.length === 0 ? (
            <div className={styles.emptyCart}>
              <div className={styles.emptyIcon}>🛒</div>
              <p>Your cart is empty</p>
              <small>Add some delicious items to get started!</small>
            </div>
          ) : (
            <div className={styles.itemsList}>
              {itemsWithDetails.map((item) => {
                if (!item.menuItemId) return null;
                const menuItem = item.menuItemId;

                return (
                  <div key={item._id} className={styles.cartItem}>
                    <img src={menuItem.imageUrl} alt={menuItem.name} />
                    <div className={styles.itemInfo}>
                      <h4>{menuItem.name}</h4>
                      <p className={styles.price}>₹{menuItem.price}</p>

                      <div className={styles.itemControls}>
                        <div className={styles.quantityControl}>
                          <button
                            onClick={() => handleUpdateQuantity(item.menuItemId._id, item.quantity - 1)}
                            disabled={loading || item.quantity <= 1}
                          >
                            −
                          </button>
                          <span>{item.quantity}</span>
                          <button
                            onClick={() => handleUpdateQuantity(item.menuItemId._id, item.quantity + 1)}
                            disabled={loading}
                          >
                            +
                          </button>
                        </div>

                        <button
                          className={styles.removeBtn}
                          onClick={() => handleRemove(item.menuItemId._id)}
                          disabled={loading}
                        >
                          🗑️
                        </button>
                      </div>
                    </div>

                    <div className={styles.itemTotal}>
                      ₹{(menuItem.price * item.quantity).toFixed(2)}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {itemsWithDetails.length > 0 && (
          <div className={styles.cartFooter}>
            <div className={styles.totalRow}>
              <span>Total</span>
              <span className={styles.totalAmount}>₹{total.toFixed(2)}</span>
            </div>
            <button
              className={styles.checkoutBtn}
              onClick={onCheckout}
              disabled={loading}
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>
    </>
  );
}

export default Cart;
