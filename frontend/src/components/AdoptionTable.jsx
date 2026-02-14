import React from 'react';
import AdoptionRow from './AdoptionRow.jsx';

export default function DogTable({ adoptions, onDelete }) {
  return (
    <div className="table-container">
      <table>
        <thead>
          <tr>
            <th>Adoption ID</th>
            <th>Adopter ID</th>
            <th>Dog ID</th>
            <th>Adoption Date</th>
            <th>Return Date</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {adoptions?.map((adoption) => (
            <AdoptionRow key={adoption.adoptionID} adoption={adoption} onDelete={onDelete} />
          ))}
        </tbody>
      </table>
    </div>
  );
}

