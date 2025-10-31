import React, { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { CartProvider, useCart } from './context/CartContext';
import Auth from './components/Auth';
import Header from './components/Header';
import Menu from './components/Menu';
import Cart from './components/Cart';
import Checkout from './components/Checkout';
import Orders from './components/Orders';

function AppContent() {
  const { user, loading } = useAuth();
  const { cartItems, loadCart, addToCart } = useCart();
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [ordersOpen, setOrdersOpen] = useState(false);
  const [cartItemsMap, setCartItemsMap] = useState(new Map());

  useEffect(() => {
    if (user) {
      loadCart();
    }
  }, [user, loadCart]);

  useEffect(() => {
    const map = new Map();
    cartItems.forEach((item) => {
      map.set(item.menuItemId?._id, item.quantity);
    });
    setCartItemsMap(map);
  }, [cartItems]);

  const handleAddToCart = async (menuItemId, quantity) => {
    try {
      await addToCart(menuItemId, quantity);
    } catch (error) {
      console.error('Error adding to cart:', error);
    }
  };

  if (loading) {
    return (
      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #fef3c7 0%, #fed7aa 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{
            width: '40px',
            height: '40px',
            border: '4px solid #f3f4f6',
            borderTop: '4px solid #f97316',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite',
            margin: '0 auto 16px',
          }}></div>
          <p style={{ color: '#6b7280' }}>Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Auth onLoginSuccess={() => {}} />;
  }

  return (
    <div style={{ minHeight: '100vh', background: '#f9fafb' }}>
      <Header
        cartCount={cartItems.length}
        onCartClick={() => setCartOpen(true)}
        onOrdersClick={() => setOrdersOpen(true)}
      />
      <Menu onAddToCart={handleAddToCart} cartItemsMap={cartItemsMap} />
      <Cart
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems}
        onCheckout={() => {
          setCartOpen(false);
          setCheckoutOpen(true);
        }}
      />
      <Checkout
        isOpen={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        cartItems={cartItems}
        onOrderPlaced={() => {
          setOrdersOpen(true);
        }}
      />
      <Orders isOpen={ordersOpen} onClose={() => setOrdersOpen(false)} />
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <AppContent />
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
