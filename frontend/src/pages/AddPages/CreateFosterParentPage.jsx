import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { API_URL } from '../../config';

export default function CreateFosterParentPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: ''
  });

  const navigate = useNavigate();

  function onChange(e) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  }

  async function onSubmit(e) {
    e.preventDefault();
    try {
      const res = await fetch(`${API_URL}/foster_parents`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      if (res.status === 201) {
        alert('Foster Parent added successfully.');
        navigate('/foster_parents');
      } else {
        const body = await res.json().catch(() => ({}));
        alert('Add failed: ' + JSON.stringify(body));
      }
    } catch (err) {
      console.error(err);
      alert('Add failed.');
    }
  }

  return (
    <div>
      <h2>Add Foster Parent</h2>
      <form onSubmit={onSubmit}>
        <p>
          <label>Name<br />
            <input name="name" value={form.name} onChange={onChange} required />
          </label>
        </p>
        <p>
          <label>Email<br />
            <input type="email" name="email" value={form.email} onChange={onChange} required />
          </label>
        </p>
        <p>
          <label>Phone<br />
            <input name="phone" value={form.phone} onChange={onChange} />
          </label>
        </p>
        <button type="submit">Add Foster Parent</button>
      </form>
    </div>
  );
}