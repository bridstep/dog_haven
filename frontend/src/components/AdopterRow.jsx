import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaEdit, FaTrash } from 'react-icons/fa';

export default function AdopterRow({ adopter, onDelete }) {
  const navigate = useNavigate();

  function handleEdit() {
    navigate('/adopters/create', { state: { adopter } });
  }

  async function handleDelete() {
    const ok = window.confirm('Delete this adopter?');
    if (!ok) return;
    await onDelete(adopter.adopterID);
  }

  return (
    <tr>
      <td>{adopter.adopterID}</td>
      <td>{adopter.name}</td>
      <td>{adopter.email}</td>
      <td>{adopter.phone}</td>
      

      <td>
        <button onClick={handleEdit}><FaEdit /></button>
        <button onClick={handleDelete}><FaTrash /></button>
      </td>
    </tr>
  );
}
