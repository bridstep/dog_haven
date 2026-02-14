import React from 'react';
import BreedRow from './BreedRow.jsx';

export default function BreedTable({ breeds, onDelete }) {
  return (
    <div className="table-container">
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Description</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {breeds?.map((breed) => (
            <BreedRow key={breed.breedID} breed={breed} onDelete={onDelete} />
          ))}
        </tbody>
      </table>
    </div>
  );
}

