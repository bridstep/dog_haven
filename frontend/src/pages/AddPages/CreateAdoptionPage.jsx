import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { API_URL } from '../../config';

export default function CreateAdoptionPage() {
  const [form, setForm] = useState({
    dogID: '',
    adopterID: '',
    adoptionDate: '',
    returnDate: ''
  });

  const [dogs, setDogs] = useState([]);
  const [adopters, setAdopters] = useState([]);

  const navigate = useNavigate();
  const location = useLocation();

  // Correct edit reference
  const editingAdoption = location.state?.adoption;

  // Fetch dropdown data
  useEffect(() => {
    fetch(`${API_URL}/dogs`)
      .then(r => r.json())
      .then(setDogs);

    fetch(`${API_URL}/adopters`)
      .then(r => r.json())
      .then(setAdopters);
  }, []);

  // Populate form if editing
  useEffect(() => {
    if (editingAdoption) {
      setForm({
        dogID: editingAdoption.dogID || '',
        adopterID: editingAdoption.adopterID || '',
        adoptionDate: editingAdoption.adoptionDate
          ? editingAdoption.adoptionDate.split('T')[0]
          : '',
        returnDate: editingAdoption.returnDate
          ? editingAdoption.returnDate.split('T')[0]
          : ''
      });
    }
  }, [editingAdoption]);

  function onChange(e) {
    const { name, value } = e.target;
    setForm(prev => ({
      ...prev,
      [name]: value
    }));
  }

  async function onSubmit(e) {
    e.preventDefault();

    try {
      const res = await fetch(
        editingAdoption
          ? `${API_URL}/adoptions/${editingAdoption.adoptionID}`
          : `${API_URL}/adoptions`,
        {
          method: editingAdoption ? 'PUT' : 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            ...form,
            returnDate: form.returnDate || null // ensure empty becomes NULL
          })
        }
      );

      if (editingAdoption ? res.status === 200 : res.status === 201) {
        alert(
          editingAdoption
            ? 'Adoption updated successfully.'
            : 'Adoption added successfully.'
        );
        navigate('/adoptions');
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
      <h2>{editingAdoption ? 'Edit Adoption' : 'Add Adoption'}</h2>

      <form onSubmit={onSubmit}>

        <p>
          <label>Dog<br />
            <select
              name="dogID"
              value={form.dogID}
              onChange={onChange}
              required
            >
              <option value="">Select Dog</option>
              {dogs.map(d => (
                <option key={d.dogID} value={d.dogID}>
                  {d.name}
                </option>
              ))}
            </select>
          </label>
        </p>

        <p>
          <label>Adopter<br />
            <select
              name="adopterID"
              value={form.adopterID}
              onChange={onChange}
              required
            >
              <option value="">Select Adopter</option>
              {adopters.map(a => (
                <option key={a.adopterID} value={a.adopterID}>
                  {a.name}
                </option>
              ))}
            </select>
          </label>
        </p>

        <p>
          <label>Adoption Date<br />
            <input
              type="date"
              name="adoptionDate"
              value={form.adoptionDate}
              onChange={onChange}
              required
            />
          </label>
        </p>

        <p>
          <label>Return Date<br />
            <input
              type="date"
              name="returnDate"
              value={form.returnDate}
              onChange={onChange}
            />
          </label>
        </p>

        <button type="submit">
          {editingAdoption ? 'Update Adoption' : 'Add Adoption'}
        </button>

      </form>
    </div>
  );
}