import React, { useEffect, useState } from 'react';
import AdoptionTable from '../components/AdoptionTable.jsx';
import { useNavigate } from 'react-router-dom';
import { API_URL } from '../config';

export default function AdoptionsPage() {
  const [adoptions, setAdoptions] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchAdoptions();
  }, []);

  async function fetchAdoptions() {
    try {
      const res = await fetch(`${API_URL}/adoptions`);
      if (!res.ok) {
        console.error('Failed to fetch adoptions', res.status);
        setAdoptions([]);
        return;
      }
      const data = await res.json();
      console.log("ADOPTION DATA:", data); 
      setAdoptions(data);
    } catch (err) {
      console.error(err);
      setAdoptions([]);
    }
  }

  async function deleteAdoptionById(id) {
    try {
      const res = await fetch(`${API_URL}/adoptions/${id}`, { method: 'DELETE' });
      if (res.status === 204) {
        setAdoptions(prev => prev.filter(adoption => adoption.adoptionID !== id));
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
      <h2>Adoptions</h2>
      <AdoptionTable adoptions={adoptions} onDelete={deleteAdoptionById} />
      <div>
        <button
          onClick={() => navigate('/adoptions/create')}
          title="Add Adoption"
          className="Addbutton"
        >
          +
        </button>
      </div>
    </div>
  );
}