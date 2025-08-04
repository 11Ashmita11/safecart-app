import React, { useState } from 'react';

export default function CheckoutForm({ setSubmitted, setFormData }) {
  const [data, setData] = useState({ name: '', email: '', card: '' });

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormData(data);
    setSubmitted(true);
  };

  return (
    <form className="checkout-form" onSubmit={handleSubmit}>
      <input name="name" placeholder="Name" onChange={handleChange} required />
      <input name="email" placeholder="Email" onChange={handleChange} required />
      <input name="card" placeholder="Card Number" onChange={handleChange} required />
      <button type="submit">Pay Securely 🔒</button>
    </form>
  );
}
