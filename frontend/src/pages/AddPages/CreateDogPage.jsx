// Citation for use of AI Tools in form logic and useEffect:
// Date: 03/16/2026
// Prompt: "How do I prefill a React form for editing, and handle both create and update in the same component?"
// AI Source URL: https://copilot.microsoft.com/
import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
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
  const location = useLocation();
  const editingDog = location.state?.dog;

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

  // Prefill form when editing an existing dog
  useEffect(() => {
    if (editingDog) {
      setForm(prev => ({
        ...prev,
        name: editingDog.name || '',
        fosterParentID: editingDog.fosterParentID || '',
        breeds: [],
        adoptionStatus: editingDog.adoptionStatus || 'Available',
        birthDate: editingDog.birthDate ? editingDog.birthDate.split('T')[0] : ''
      }));
    }
  }, [editingDog]);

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
      adoptionStatus: form.adoptionStatus,
      birthDate: form.birthDate || undefined
    };

    if (!editingDog) {
      payload.breeds = form.breeds;
    }

    try {
      const res = await fetch(
        editingDog ? `${API_URL}/dogs/${editingDog.dogID}` : `${API_URL}/dogs`,
        {
          method: editingDog ? 'PUT' : 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        }
      );

      if (editingDog ? res.status === 200 : res.status === 201) {
        alert(editingDog ? 'Dog updated successfully.' : 'Dog added successfully.');
        navigate('/dogs');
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
    <div className="create-dog-container">
      <h2>{editingDog ? 'Edit Dog' : 'Add Dog'}</h2>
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
            <select name="breeds" value={form.breeds[0] || ''} onChange={onChange} required={!editingDog}>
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