import React, { useEffect, useState } from 'react';
import FosterTable from '../components/FosterTable.jsx';
import { API_URL } from '../config';
import { useNavigate } from 'react-router-dom';

export default function FosterParentsPage() {
  const [fosterParents, setFosterParents] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchFosterParents();
  }, []);

  async function fetchFosterParents() {
    try {
      const res = await fetch(`${API_URL}/foster_parents`);
      if (!res.ok) {
        console.error('Failed to fetch foster parents', res.status);
        setFosterParents([]);
        return;
      }
      const data = await res.json();
      console.log("FOSTER PARENT DATA:", data); 
      setFosterParents(data);
    } catch (err) {
      console.error(err);
      setFosterParents([]);
    }
  }

  async function deleteFosterParentById(id) {
    try {
      const res = await fetch(`${API_URL}/foster_parents/${id}`, { method: 'DELETE' });
      if (res.status === 204) {
        setFosterParents(prev => prev.filter(fosterParent => fosterParent.fosterParentID !== id));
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
      <h2>Foster Parents</h2>
      <FosterTable fosterParents={fosterParents} onDelete={deleteFosterParentById} />
      <div>
        <button
          onClick={() => navigate('/foster_parents/create')}
          title="Add Foster Parent"
          className="Addbutton"
        >
          +
        </button>
      </div>
    </div>
  );
}