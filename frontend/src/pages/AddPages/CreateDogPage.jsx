import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { API_URL } from '../../config';
import './CreateDogPage.css';

export default function CreateDogPage() {
  const [form, setForm] = useState({
    name: '',
    fosterParentID: '',   // selected foster parent ID
    breeds: [],           // array of selected breed IDs
    adoptionStatus: 'Available',
    birthDate: ''
  });

  const [allBreeds, setAllBreeds] = useState([]);
  const [allFosterParents, setAllFosterParents] = useState([]);
  const navigate = useNavigate();

  // Fetch breeds
  useEffect(() => {
    async function fetchBreeds() {
      try {
        const res = await fetch(`${API_URL}/breeds`);
        if (!res.ok) throw new Error('Failed to fetch breeds');
        const data = await res.json();
        setAllBreeds(data);
      } catch (err) {
        console.error(err);
        setAllBreeds([]);
      }
    }
    fetchBreeds();
  }, []);

  // Fetch foster parents
  useEffect(() => {
    async function fetchFosterParents() {
      try {
        const res = await fetch(`${API_URL}/foster_parents`);
        if (!res.ok) throw new Error('Failed to fetch foster parents');
        const data = await res.json();
        setAllFosterParents(data);
      } catch (err) {
        console.error(err);
        setAllFosterParents([]);
      }
    }
    fetchFosterParents();
  }, []);

  function onChange(e) {
    const { name, value, selectedOptions } = e.target;

    if (name === 'breeds') {
      const values = Array.from(selectedOptions).map(opt => parseInt(opt.value));
      setForm(prev => ({ ...prev, breeds: values }));
    } else {
      setForm(prev => ({ ...prev, [name]: value }));
    }
  }

  async function onSubmit(e) {
    e.preventDefault();

    const payload = {
      name: form.name,
      fosterParentID: form.fosterParentID || null,
      breeds: form.breeds,
      adoptionStatus: form.adoptionStatus,
      birthDate: form.birthDate || undefined
    };

    try {
      const res = await fetch(`${API_URL}/dogs`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (res.status === 201) {
        alert('Dog added successfully.');
        navigate('/dogs');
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
    <div className="create-dog-container">
      <h2>Add Dog</h2>
      <form className="dog-form" onSubmit={onSubmit}>
        <div className="form-row">
          <label>
            Name
            <input name="name" required value={form.name} onChange={onChange} />
          </label>

          <label>
            Foster Parent
            <select name="fosterParentID" value={form.fosterParentID} onChange={onChange}>
              <option value="">-- Select Foster Parent --</option>
              {allFosterParents.map(fp => (
                <option key={fp.fosterParentID} value={fp.fosterParentID}>
                  {fp.name}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="form-row">
          <label>
            Breed
            <select name="breeds" value={form.breeds[0] || ''} onChange={onChange} required>
              <option value="">-- Select Breed --</option>
              {allBreeds.map(b => (
                <option key={b.breedID} value={b.breedID}>
                  {b.breedName}
                </option>
              ))}
            </select>
          </label>

          <label>
            Adoption Status
            <select name="adoptionStatus" value={form.adoptionStatus} onChange={onChange}>
              <option value="Available">Available</option>
              <option value="Adopted">Adopted</option>
              <option value="Returned">Returned</option>
            </select>
          </label>
        </div>

        <div className="form-row">
          <label>
            Birth Date
            <input name="birthDate" type="date" value={form.birthDate} onChange={onChange} />
          </label>
        </div>

        <div className="form-actions">
          <button type="submit">Add Dog</button>
        </div>
      </form>
    </div>
  );
}