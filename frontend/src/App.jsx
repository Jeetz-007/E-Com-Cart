import React, { useEffect, useState } from 'react';
import Products from './components/Products';
import Cart from './components/Cart';
import CheckoutModal from './components/CheckoutModal';

const API_BASE = 'http://localhost:4000/api';

export default function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState({ items: [], total: 0 });
  const [modalReceipt, setModalReceipt] = useState(null);

  const fetchProducts = async () => {
    const res = await fetch(`${API_BASE}/products`);
    const data = await res.json();
    setProducts(data);
  };

  const fetchCart = async () => {
    const res = await fetch(`${API_BASE}/cart`);
    const data = await res.json();
    setCart(data);
  };

  useEffect(() => {
    fetchProducts();
    fetchCart();
  }, []);

  const addToCart = async (productId, qty=1) => {
    await fetch(`${API_BASE}/cart`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ productId, qty })
    });
    await fetchCart();
  };

  const removeFromCart = async (cartId) => {
    await fetch(`${API_BASE}/cart/${cartId}`, { method: 'DELETE' });
    await fetchCart();
  };

  const updateQty = async (cartId, qty) => {
    await fetch(`${API_BASE}/cart/${cartId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ qty })
    });
    await fetchCart();
  };

  const checkout = async (name, email) => {
    const res = await fetch(`${API_BASE}/checkout`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email })
    });
    if (!res.ok) {
      const err = await res.json();
      alert(err.error || 'Checkout failed');
      return;
    }
    const { receipt } = await res.json();
    setModalReceipt(receipt);
    await fetchCart();
  };

  return (
    <div className="app">
      <header className="header">
        <h1>Vibe Commerce — Mock Cart</h1>
      </header>

      <main className="container">
        <Products products={products} addToCart={addToCart} />
        {/* <Cart cart={cart} remove={removeFromCart} updateQty={updateQty} checkoutOpen={() => {}} /> */}
        <Cart
            cart={cart}
            remove={removeFromCart}
            updateQty={updateQty}
            checkoutOpen={() => setModalReceipt({ openCheckout: true })}
        />

      </main>

      <footer className="footer">
        <small>E-Com Cart</small>
      </footer>

      <CheckoutModal
        open={!!modalReceipt}
        onClose={() => setModalReceipt(null)}
        onCheckout={checkout}
        receipt={modalReceipt}
      />
    </div>
  );
}