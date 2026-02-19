import React, { useEffect, useState } from 'react';
import DogTable from '../components/DogTable.jsx';
import { useNavigate } from 'react-router-dom';
import { API_URL } from '../config';

export default function RetrievePage() {
  const [dogs, setDogs] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchDogs();
  }, []);

  async function fetchDogs() {
    try {
      const res = await fetch(`${API_URL}/dogs`);
      if (!res.ok) {
        console.error('Failed to fetch dogs', res.status);
        setDogs([]);
        return;
      }
      const data = await res.json();
      console.log("DOG DATA:", data);
      setDogs(data);
    } catch (err) {
      console.error(err);
      setDogs([]);
    }
  }

  async function deleteDogById(id) {
    try {
      const res = await fetch(`${API_URL}/dogs/${id}`, { method: 'DELETE' });
      if (res.status === 204) {
        setDogs(prev => prev.filter(dog => dog.dogID !== id));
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
      <h2>Available Dogs</h2>
      <DogTable dogs={dogs} onDelete={deleteDogById} />
      <div>
        <button
          onClick={() => navigate('/dogs/create')}
          title="Add Dog"
          className="Addbutton"
        >
          +
        </button>
      </div>
    </div>

  );
}