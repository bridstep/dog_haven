// Citation for this file:
// Date: 03/16/2026
// Adapted from: CS 340 Starter Code (Oregon State University) and React Table Row patterns.
// Some code generated with GitHub Copilot and ChatGPT.
// Prompt: "How do I make a React table row with edit and delete buttons that use react-router navigation?"
// Author(s): Xander Deno & Stephen Bridges
// Source URLs:
//   https://github.com/osu-cs340-ecampus/nodejs-starter-app
//   https://reactrouter.com/en/main/hooks/use-navigate
//   https://copilot.microsoft.com/
//   https://chat.openai.com/
// This file contains original work except where otherwise cited.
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
