import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { API_URL } from '../../config';

export default function CreateBreedPage() {
  const [form, setForm] = useState({
    breedName: '',
    description: ''
  });

  const navigate = useNavigate();
  const location = useLocation();
  const editingBreed = location.state?.breed;

  useEffect(() => {
    if (editingBreed) {
      setForm({
        breedName: editingBreed.breedName || '',
        description: editingBreed.description || ''
      });
    }
  }, [editingBreed]);

  function onChange(e) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  }

  async function onSubmit(e) {
    e.preventDefault();

    try {
      const res = await fetch(
        editingBreed
          ? `${API_URL}/breeds/${editingBreed.breedID}`
          : `${API_URL}/breeds`,
        {
          method: editingBreed ? 'PUT' : 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(form)
        }
      );

      if (editingBreed ? res.status === 200 : res.status === 201) {
        alert(editingBreed ? 'Breed updated successfully.' : 'Breed added successfully.');
        navigate('/breeds');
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
      <h2>{editingBreed ? 'Edit Breed' : 'Add Breed'}</h2>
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
        <button type="submit">
          {editingBreed ? 'Update Breed' : 'Add Breed'}
        </button>
      </form>
    </div>
  );
}