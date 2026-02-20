import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaEdit, FaTrash } from 'react-icons/fa';

export default function AdoptionRow({ adoption, onDelete }) {
  const navigate = useNavigate();

  function handleEdit() {
    navigate('/adoptions/create', { state: { adoption } });
  }

  async function handleDelete() {
    const ok = window.confirm('Delete this adoption?');
    if (!ok) return;
    await onDelete(adoption.adoptionID);
  }

  return (
    <tr>
      <td>{adoption.adoptionID}</td>
      <td>{adoption.adopterID}</td>
      <td>{adoption.dogID}</td>
      <td>{new Date(adoption.adoptionDate).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      })}</td>
      <td>
        {adoption.returnDate
          ? new Date(adoption.returnDate).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
          })
          : 'Not returned'}
      </td>



      <td>
        <button onClick={handleEdit}><FaEdit /></button>
        <button onClick={handleDelete}><FaTrash /></button>
      </td>
    </tr>
  );
}
