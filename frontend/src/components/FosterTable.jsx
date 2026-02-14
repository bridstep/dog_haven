import React from 'react';
import FosterRow from './FosterRow.jsx';

export default function FosterTable({ fosterParents, onDelete }) {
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
          {fosterParents?.map((fosterParent) => (
            <FosterRow key={fosterParent.fosterParentID} fosterParent={fosterParent} onDelete={onDelete} />
          ))}
        </tbody>
      </table>
    </div>
  );
}

