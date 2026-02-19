import React, { useEffect, useState } from 'react';
import BreedTable from '../components/BreedTable.jsx';
import { useNavigate } from 'react-router-dom';
import { API_URL } from '../config';

export default function BreedsPage() {
  const [breeds, setBreeds] = useState([]);
    const navigate = useNavigate();

  useEffect(() => {
    fetchBreeds();
  }, []);

  async function fetchBreeds() {
    try {
      const res = await fetch(`${API_URL}/breeds`);
      if (!res.ok) {
        console.error('Failed to fetch breeds', res.status);
        setBreeds([]);
        return;
      }
      const data = await res.json();
      console.log("BREED DATA:", data);
      setBreeds(data);
    } catch (err) {
      console.error(err);
      setBreeds([]);
    }
  }

  async function deleteBreedById(id) {
    try {
      const res = await fetch(`${API_URL}/breeds/${id}`, { method: 'DELETE' });
      if (res.status === 204) {
        setBreeds(prev => prev.filter(breed => breed.breedID !== id));
      } else {
        const body = await res.json().catch(() => ({}));
        alert('Delete failed: ' + JSON.stringify(body));
      }
    } catch (err) {
      console.error(err);
      alert('Delete failed');
    }
  }

  return (
    <div>
      <h2>Breeds</h2>
      <BreedTable breeds={breeds} onDelete={deleteBreedById} />
      <div>
        <button
          onClick={() => navigate('/breeds/create')}
          title="Add Breed"
          className="Addbutton"
        >
          +
        </button>
      </div>
    </div>
  );
}