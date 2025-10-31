import React, { useState } from 'react';
import styles from '../styles/MenuCard.module.css';

function MenuCard({ item, onAddToCart, cartQuantity }) {
  const [quantity, setQuantity] = useState(1);
  const [adding, setAdding] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleAdd = async () => {
    setAdding(true);
    try {
      await onAddToCart(item._id, quantity);
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 2000);
      setQuantity(1);
    } catch (error) {
      console.error('Error adding to cart:', error);
    } finally {
      setAdding(false);
    }
  };

  return (
    <div className={styles.card}>
      <div className={styles.imageContainer}>
        <img src={item.imageUrl} alt={item.name} className={styles.image} />
        {!item.isAvailable && (
          <div className={styles.outOfStock}>Out of Stock</div>
        )}
        {cartQuantity > 0 && (
          <div className={styles.cartBadge}>{cartQuantity} in cart</div>
        )}
      </div>

      <div className={styles.content}>
        <h3 className={styles.name}>{item.name}</h3>
        <p className={styles.description}>{item.description}</p>

        <div className={styles.footer}>
          <span className={styles.price}>₹{item.price}</span>

          {item.isAvailable && (
            <div className={styles.controls}>
              <div className={styles.quantityControl}>
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>−</button>
                <span>{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)}>+</button>
              </div>

              <button
                onClick={handleAdd}
                disabled={adding || showSuccess}
                className={`${styles.addBtn} ${showSuccess ? styles.success : ''}`}
              >
                {showSuccess ? '✓ Added' : adding ? '...' : '+ Add'}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default MenuCard;
