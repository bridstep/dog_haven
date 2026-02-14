import React, { useEffect, useState } from 'react';
import AdoptersTable from '../components/AdopterTable.jsx';
import { API_URL } from '../config';

export default function AdoptersPage() {
  const [adopters, setAdopters] = useState([]);

  useEffect(() => {
    fetchAdopters();
  }, []);

  async function fetchAdopters() {
    try {
      const res = await fetch(`${API_URL}/adopters`);
      if (!res.ok) {
        console.error('Failed to fetch adopters', res.status);
        setAdopters([]);
        return;
      }
      const data = await res.json();
      console.log("ADOPTER DATA:", data); 
      setAdopters(data);
    } catch (err) {
      console.error(err);
      setAdopters([]);
    }
  }

  async function deleteAdopterById(id) {
    try {
      const res = await fetch(`${API_URL}/adopters/${id}`, { method: 'DELETE' });
      if (res.status === 204) {
        setAdopters(prev => prev.filter(adopter => adopter.adopterID !== id));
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
      <h2>Current Adopters</h2>
      <AdoptersTable adopters={adopters} onDelete={deleteAdopterById} />
    </div>
  );
}