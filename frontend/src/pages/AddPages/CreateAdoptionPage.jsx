import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { API_URL } from '../../config';

export default function CreateAdoptionPage() {
  const [form, setForm] = useState({
    dogID: '',
    adopterID: '',
    adoptionDate: ''
  });

  const [dogs, setDogs] = useState([]);
  const [adopters, setAdopters] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`${API_URL}/dogs`).then(r => r.json()).then(setDogs);
    fetch(`${API_URL}/adopters`).then(r => r.json()).then(setAdopters);
  }, []);

  function onChange(e) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  }

  async function onSubmit(e) {
    e.preventDefault();
    try {
      const res = await fetch(`${API_URL}/adoptions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      if (res.status === 201) {
        alert('Adoption added successfully.');
        navigate('/adoptions');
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
      <h2>Add Adoption</h2>
      <form onSubmit={onSubmit}>
        <p>
          <label>Dog<br />
            <select name="dogID" value={form.dogID} onChange={onChange} required>
              <option value="">Select Dog</option>
              {dogs.map(d => <option key={d.dogID} value={d.dogID}>{d.name}</option>)}
            </select>
          </label>
        </p>
        <p>
          <label>Adopter<br />
            <select name="adopterID" value={form.adopterID} onChange={onChange} required>
              <option value="">Select Adopter</option>
              {adopters.map(a => <option key={a.adopterID} value={a.adopterID}>{a.firstName} {a.lastName}</option>)}
            </select>
          </label>
        </p>
        <p>
          <label>Adoption Date<br />
            <input type="date" name="adoptionDate" value={form.adoptionDate} onChange={onChange} required />
          </label>
        </p>
        <button type="submit">Add Adoption</button>
      </form>
    </div>
  );
}