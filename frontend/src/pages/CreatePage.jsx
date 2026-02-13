import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function CreatePage() {
  const [form, setForm] = useState({
    name: '',
    fosterParentID: '',
    breeds: '', // comma-separated string for now
    adoptionStatus: 'Available',
    birthDate: ''
  });

  const navigate = useNavigate();

  // Update form state when changed
  function onChange(e) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  }

  // Submit handler
  async function onSubmit(e) {
    e.preventDefault();

    // Prepare payload
    const payload = {
      name: form.name,
      fosterParentID: form.fosterParentID || null,
      breeds: form.breeds.split(',').map(b => b.trim()), // convert to array
      adoptionStatus: form.adoptionStatus,
      birthDate: form.birthDate || undefined
    };

    try {
      // Instead of '/dogs' (default port 5173), point to backend port 3001
      const res = await fetch('http://localhost:3001/dogs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (res.status === 201) {
        alert('Dog added successfully.');
        navigate('/');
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
      <h2>Add Dog</h2>
      <form onSubmit={onSubmit}>
        <p>
          <label>Name<br />
            <input
              name="name"
              required
              value={form.name}
              onChange={onChange}
            />
          </label>
        </p>

        <p>
          <label>Foster Parent ID<br />
            <input
              name="fosterParentID"
              value={form.fosterParentID}
              onChange={onChange}
            />
          </label>
        </p>

        <p>
          <label>Breed(s) (comma separated)<br />
            <input
              name="breeds"
              value={form.breeds}
              onChange={onChange}
            />
          </label>
        </p>

        <p>
          <label>Adoption Status<br />
            <select
              name="adoptionStatus"
              value={form.adoptionStatus}
              onChange={onChange}
            >
              <option value="Available">Available</option>
              <option value="Adopted">Adopted</option>
              <option value="Returned">Returned</option>
            </select>
          </label>
        </p>

        <p>
          <label>Birth Date<br />
            <input
              name="birthDate"
              type="date"
              value={form.birthDate}
              onChange={onChange}
            />
          </label>
        </p>

        <button type="submit">Add Dog</button>
      </form>
    </div>
  );
}
