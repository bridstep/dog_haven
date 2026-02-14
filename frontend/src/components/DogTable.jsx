import React from 'react';
import { useNavigate } from 'react-router-dom';
import DogRow from './DogRow.jsx';

export default function DogTable({ dogs, onDelete }) {
  const navigate = useNavigate();

  return (
    <div className="table-container" style={{ position: 'relative' }}>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Birthday</th>
            <th>Adoption Status</th>
            <th>Foster Parent</th>
            <th>Breed(s)</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {dogs?.map((dog) => (
            <DogRow key={dog.dogID} dog={dog} onDelete={onDelete} />
          ))}
        </tbody>
      </table>

      <button
        onClick={() => navigate('/create')}
        title="Add Dog"
        className="Addbutton"
      >
        +
      </button>
    </div>
  );
}
