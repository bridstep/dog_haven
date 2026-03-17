import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { API_URL } from '../../config';

export default function CreateFosterParentPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: ''
  });

  const navigate = useNavigate();
  const location = useLocation();
  const editingFosterParent = location.state?.fosterParent;

  useEffect(() => {
    if (editingFosterParent) {
      setForm({
        name: editingFosterParent.name || '',
        email: editingFosterParent.email || '',
        phone: editingFosterParent.phone || ''
      });
    }
  }, [editingFosterParent]);

  function onChange(e) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  }

  async function onSubmit(e) {
    e.preventDefault();
    try {
      const res = await fetch(
        editingFosterParent
          ? `${API_URL}/foster_parents/${editingFosterParent.fosterParentID}`
          : `${API_URL}/foster_parents`,
        {
          method: editingFosterParent ? 'PUT' : 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(form)
        }
      );
      if (editingFosterParent ? res.status === 200 : res.status === 201) {
        alert(editingFosterParent ? 'Foster Parent updated successfully.' : 'Foster Parent added successfully.');
        navigate('/foster_parents');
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
      <h2>{editingFosterParent ? 'Edit Foster Parent' : 'Add Foster Parent'}</h2>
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
          {editingFosterParent ? 'Update Foster Parent' : 'Add Foster Parent'}
        </button>
      </form>
    </div>
  );
}