import React, { useState, useEffect } from 'react';
import { menuAPI } from '../api';
import MenuCard from './MenuCard';
import styles from '../styles/Menu.module.css';

function Menu({ cartItemsMap, onAddToCart }) {
  const [categories, setCategories] = useState([]);
  const [menuItems, setMenuItems] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadMenuData();
  }, []);

  const loadMenuData = async () => {
    try {
      setLoading(true);
      const [catRes, itemsRes] = await Promise.all([
        menuAPI.getCategories(),
        menuAPI.getMenuItems(),
      ]);
      setCategories(catRes.data);
      setMenuItems(itemsRes.data);
    } catch (error) {
      console.error('Error loading menu:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredItems =
    selectedCategory === 'all'
      ? menuItems
      : menuItems.filter((item) => item.categoryId === selectedCategory);

  if (loading) {
    return (
      <div className={styles.loadingContainer}>
        <div className={styles.spinner}></div>
      </div>
    );
  }

  return (
    <div className={styles.menuContainer}>
      <div className={styles.menuHeader}>
        <h2 className={styles.menuTitle}>Our Menu</h2>
        <p className={styles.menuSubtitle}>Fresh food, made with love</p>
      </div>

      <div className={styles.categoriesScroll}>
        <button
          className={`${styles.categoryBtn} ${selectedCategory === 'all' ? styles.active : ''}`}
          onClick={() => setSelectedCategory('all')}
        >
          All Items
        </button>
        {categories.map((category) => (
          <button
            key={category._id}
            className={`${styles.categoryBtn} ${selectedCategory === category._id ? styles.active : ''}`}
            onClick={() => setSelectedCategory(category._id)}
          >
            {category.name}
          </button>
        ))}
      </div>

      {filteredItems.length === 0 ? (
        <div className={styles.emptyState}>
          <p>No items available in this category</p>
        </div>
      ) : (
        <div className={styles.menuGrid}>
          {filteredItems.map((item) => (
            <MenuCard
              key={item._id}
              item={item}
              onAddToCart={onAddToCart}
              cartQuantity={cartItemsMap.get(item._id) || 0}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default Menu;
