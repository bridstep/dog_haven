import React from 'react';
import { Routes, Route, Link } from "react-router-dom";
import AdoptersPage from "./pages/AdoptersPage";
import AdoptionsPage from "./pages/AdoptionsPage";
import BreedsPage from "./pages/BreedsPage";
import DogsPage from "./pages/DogsPage";
import FosterParentsPage from "./pages/FosterParentsPage";

import CreateDogPage from './pages/AddPages/CreateDogPage';
import CreateAdopterPage from './pages/AddPages/CreateAdopterPage';
import CreateAdoptionPage from './pages/AddPages/CreateAdoptionPage';
import CreateBreedPage from './pages/AddPages/CreateBreedPage';
import CreateFosterParentPage from './pages/AddPages/CreateFosterParentPage';

import './App.css';

export default function App() {
  const year = new Date().getFullYear();

  return (
    <div className="app-container">
      <header>

        <h1>Dog Haven</h1>

        <nav >
          <Link to="/adopters">Adopters</Link>
          <Link to="/adoptions">Adoptions</Link>
          <Link to="/breeds">Breed</Link>
          <Link to="/dogs">Dogs</Link>
          <Link to="/fosterParents">Foster Parents</Link>

          <button onClick={async () => {
            if (window.confirm('Reset the database? This cannot be undone.')) {
              await fetch('http://classwork.engr.oregonstate.edu:7349/api/reset', { method: 'POST' }); /* local: 'http://localhost:5269/api/reset'*/
              window.location.reload();
            }
          }}>Reset DB</button>
        </nav>

      </header>



      <main>
        <Routes>
          <Route path="/" element={<DogsPage />} />
          <Route path="/dogs" element={<DogsPage />} />
          <Route path="/dogs/create" element={<CreateDogPage />} />

          <Route path="/adopters" element={<AdoptersPage />} />
          <Route path="/adopters/create" element={<CreateAdopterPage />} />

          <Route path="/adoptions" element={<AdoptionsPage />} />
          <Route path="/adoptions/create" element={<CreateAdoptionPage />} />

          <Route path="/breeds" element={<BreedsPage />} />
          <Route path="/breeds/create" element={<CreateBreedPage />} />

          <Route path="/fosterParents" element={<FosterParentsPage />} />
          <Route path="/fosterParents/create" element={<CreateFosterParentPage />} />
        </Routes>
      </main>

      <footer>
        <p>© {year} Xander Deno and Stephen Bridges</p>
      </footer>
    </div>
  );
}
