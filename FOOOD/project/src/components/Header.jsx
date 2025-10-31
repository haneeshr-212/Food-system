import React from 'react';
import { useAuth } from '../context/AuthContext';
import styles from '../styles/Header.module.css';

function Header({ cartCount, onCartClick, onOrdersClick }) {
  const { user, logout } = useAuth();

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.brand}>
          <h1 className={styles.title}>🍽️ MHP Cafeteria</h1>
          <p className={styles.subtitle}>Vignan University</p>
        </div>

        <div className={styles.actions}>
          <button className={styles.ordersBtn} onClick={onOrdersClick}>
            📦 My Orders
          </button>

          <button className={styles.cartBtn} onClick={onCartClick}>
            🛒 Cart
            {cartCount > 0 && <span className={styles.cartBadge}>{cartCount}</span>}
          </button>

          <div className={styles.user}>
            <span>{user?.name}</span>
          </div>

          <button
            className={styles.logoutBtn}
            onClick={() => {
              logout();
              window.location.reload();
            }}
            title="Logout"
          >
            ↪️
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
