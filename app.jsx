import React, { useState } from 'react';
import CheckoutForm from './components/CheckoutForm';
import PrivacyReceipt from './components/PrivacyReceipt';
import TrustOverlay from './components/TrustOverlay';
import './styles.css';

export default function App() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({});

  return (
    <div className="app">
      <h2>🛒 SafeCart Checkout</h2>
      {!submitted ? (
        <CheckoutForm setSubmitted={setSubmitted} setFormData={setFormData} />
      ) : (
        <PrivacyReceipt data={formData} />
      )}
      <TrustOverlay />
    </div>
  );
}
