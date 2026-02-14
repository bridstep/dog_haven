import React from 'react';
import AdopterRow from './AdopterRow.jsx';

export default function AdoptersTable({ adopters, onDelete }) {
  return (
    <div className="table-container">
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {adopters?.map((adopter) => (
            <AdopterRow key={adopter.adopterID} adopter={adopter} onDelete={onDelete} />
          ))}
        </tbody>
      </table>
    </div>
  );
}

