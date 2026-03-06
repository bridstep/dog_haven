import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaEdit, FaTrash } from 'react-icons/fa';

export default function DogRow({ dog, onDelete }) {
  const navigate = useNavigate();

  function handleEdit() {
    navigate('/dogs/create', { state: { dog } });
  }

  async function handleDelete() {
    const ok = window.confirm('Delete this dog?');
    if (!ok) return;
    await onDelete(dog.dogID);
  }

  return (
    <tr>
      <td>{dog.name}</td>
      <td>{new Date(dog.birthDate).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      })}</td>

      <td>{dog.adoptionStatus}</td>
      <td>{dog.fosterParentID}</td>
      <td>{dog.breeds}</td>
      <td>
        <button onClick={handleEdit}><FaEdit /></button>
        <button onClick={handleDelete}><FaTrash /></button>
      </td>
    </tr>
  );
}
