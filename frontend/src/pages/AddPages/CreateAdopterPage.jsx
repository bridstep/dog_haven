import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { API_URL } from '../../config';

export default function CreateAdopterPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: ''
  });

  const navigate = useNavigate();
  const location = useLocation();
  const editingAdopter = location.state?.adopter;

  useEffect(() => {
    if (editingAdopter) {
      setForm({
        name: editingAdopter.name || '',
        email: editingAdopter.email || '',
        phone: editingAdopter.phone || ''
      });
    }
  }, [editingAdopter]);

  function onChange(e) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  }

  async function onSubmit(e) {
    e.preventDefault();
    try {
      const res = await fetch(
        editingAdopter
          ? `${API_URL}/adopters/${editingAdopter.adopterID}`
          : `${API_URL}/adopters`,
          {
          method: editingAdopter ? 'PUT' : 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(form)
        });
      if (editingAdopter ? res.status === 200 : res.status === 201) {
        alert(editingAdopter  ? 'Adopter updated successfully.' : 'Adopter added successfully.');
        navigate('/adopters');
      } else {
        const body = await res.json().catch(() => ({}));
        alert('Operation failed: ' + JSON.stringify(body));
      }
    } catch (err) {
      console.error(err);
      alert('Operation failed.');
    }
  }

  return (
    <div>
      <h2>{editingAdopter ? 'Edit Adopter' : 'Add Breed'}</h2>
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
        <button type="submit">
          {editingAdopter ? 'Update Adopter' : 'Add Adopter'}
        </button>
      </form>
    </div>
  );
}