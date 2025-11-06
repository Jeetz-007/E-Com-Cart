import React, { useState } from 'react';

export default function CheckoutModal({ open, onClose, onCheckout, receipt }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  if (!open && !receipt?.openCheckout) return null;

  // checkout form
  if (receipt?.openCheckout) {
    return (
      <div className="modal">
        <div className="modal-content checkout-form">
          <h3>Checkout</h3>

          <div className="form-group">
            <label>Name</label>
            <input
              type="text"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="modal-actions">
            <button className="btn btn-primary" onClick={() => onCheckout(name, email)}>
              Submit
            </button>
            <button className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
          </div>
        </div>
      </div>
    );
  }

  // receipt popup
  if (receipt && !receipt.openCheckout) {
    return (
      <div className="modal">
        <div className="modal-content receipt-view">
          <h3>Receipt</h3>
          <p><strong>Name:</strong> {receipt.name}</p>
          <p><strong>Email:</strong> {receipt.email}</p>
          <p><strong>Total:</strong> ₹{receipt.total.toFixed(0)}</p>
          <p><strong>Time:</strong> {new Date(receipt.timestamp).toLocaleString()}</p>
          <button className="btn btn-primary" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    );
  }

  return null;
}
