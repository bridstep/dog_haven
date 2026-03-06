import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaEdit, FaTrash } from 'react-icons/fa';

export default function BreedRow({ breed, onDelete }) {
  const navigate = useNavigate();

  function handleEdit() {
    navigate('/breeds/create', { state: { breed } });
  }

  async function handleDelete() {
    const ok = window.confirm('Delete this breed?');
    if (!ok) return;
    await onDelete(breed.breedID);
  }

  return (
    <tr>
      <td>{breed.breedID}</td>
      <td>{breed.breedName}</td>
      <td>{breed.description}</td>
      
      <td>
        <button onClick={handleEdit}><FaEdit /></button>
        <button onClick={handleDelete}><FaTrash /></button>
      </td>
    </tr>
  );
}
