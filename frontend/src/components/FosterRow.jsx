import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaEdit, FaTrash } from 'react-icons/fa';

export default function FosterRow({ fosterParent, onDelete }) {  // ✅ matches usage below
  const navigate = useNavigate();

  function handleEdit() {
    navigate('/fosterParents/create', { state: { fosterParent } });
  }

  async function handleDelete() {
    const ok = window.confirm('Delete this foster parent?');
    if (!ok) return;
    await onDelete(fosterParent.fosterParentID);
  }

  return (
    <tr>
      <td>{fosterParent.fosterParentID}</td>
      <td>{fosterParent.name}</td>
      <td>{fosterParent.email}</td>
      <td>{fosterParent.phone}</td>
      <td>
        <button onClick={handleEdit}><FaEdit /></button>
        <button onClick={handleDelete}><FaTrash /></button>
      </td>
    </tr>
  );
}
