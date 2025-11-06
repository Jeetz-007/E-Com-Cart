import React, { useState } from 'react';

export default function Cart({ cart, remove, updateQty , checkoutOpen }) {
  const [localQty, setLocalQty] = useState({});

  const onChange = (cartId, v) => {
    setLocalQty(prev => ({ ...prev, [cartId]: v }));
  };

  return (
    <aside className="cart">
      <h2>Cart</h2>
      {cart.items?.length ? (
        <>
          <ul className="cart-list">
            {cart.items.map(it => (
              <li key={it.cartId} className="cart-item">
                <div>
                  <strong>{it.name}</strong>
                  <div>₹{(it.price * it.qty).toFixed(0)} ({it.qty} x ₹{it.price})</div>
                </div>

                <div className="cart-actions">
                  <input
                    type="number"
                    min="1"
                    value={(localQty[it.cartId] ?? it.qty)}
                    onChange={(e) => onChange(it.cartId, Number(e.target.value))}
                    onBlur={() => updateQty(it.cartId, Number(localQty[it.cartId] ?? it.qty))}
                    style={{ width: 60 }}
                  />
                  <button className="btn btn-danger remove-btn" onClick={() => remove(it.cartId)}>Remove</button>
                </div>
              </li>
            ))}
          </ul>

          {/* <div className="cart-total">
            <strong>Total: ₹{cart.total?.toFixed(0)}</strong>
          </div> */}
          <div className="cart-total">
              <strong>Total: ₹{cart.total?.toFixed(0)}</strong>
              {cart.items?.length > 0 && (
                <button className="btn btn-primary checkout-btn"
                onClick={() => checkoutOpen()} style={{ marginLeft: '10px' }}>
                  Checkout
                </button>
              )}
          </div>
        </>
      ) : (
        <p>Cart is empty</p>
      )}
    </aside>
  );
}