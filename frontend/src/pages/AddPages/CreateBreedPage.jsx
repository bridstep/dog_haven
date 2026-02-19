import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { API_URL } from '../../config';

export default function CreateBreedPage() {
  const [form, setForm] = useState({
    breedName: '',
    description: ''
  });

  const navigate = useNavigate();

  function onChange(e) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  }

  async function onSubmit(e) {
    e.preventDefault();
    try {
      const res = await fetch(`${API_URL}/breeds`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });

      if (res.status === 201) {
        alert('Breed added successfully.');
        navigate('/breeds');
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
      <h2>Add Breed</h2>
      <form onSubmit={onSubmit}>
        <p>
          <label>Breed Name<br />
            <input name="breedName" value={form.breedName} onChange={onChange} required />
          </label>
        </p>
        <p>
          <label>Description<br />
            <input name="description" value={form.description} onChange={onChange} required />
          </label>
        </p>
        <button type="submit">Add Breed</button>
      </form>
    </div>
  );
}