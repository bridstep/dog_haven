import React from 'react';
import { Routes, Route, Link } from "react-router-dom";
import RetrievePage from "./pages/RetrievePage";
import CreatePage from "./pages/CreatePage";
import ExamplePage from "./pages/ExamplePage";
import AdoptersPage from "./pages/AdoptersPage";
import AdoptionsPage from "./pages/AdoptionsPage";
import BreedsPage from "./pages/BreedsPage";
import DogsPage from "./pages/DogsPage";
import FosterParentsPage from "./pages/FosterParentsPage";
import './App.css';

export default function App() {
  const year = new Date().getFullYear();

  return (
    <div className="app-container">
      <header>
        <p>Dog Lover Paradise</p>

        <h1>Dog Haven</h1>

        <nav >
          <Link to="/create">Add</Link>
          <Link to="/example">Example</Link>
          <Link to="/adopters">Adopters</Link>
          <Link to="/adoptions">Adoptions</Link>
          <Link to="/breeds">Breed</Link>
          <Link to="/dogs">Dogs</Link>
          <Link to="/fosterParents">Foster Parents</Link>
        </nav>

      </header>



      <main>
        <Routes>
          <Route path="/" element={<RetrievePage />} />
          <Route path="/create" element={<CreatePage />} />
          <Route path="/example" element={<ExamplePage />} />
          <Route path="/adopters" element={<AdoptersPage />} />
          <Route path="/adoptions" element={<AdoptionsPage />} />
          <Route path="/breeds" element={<BreedsPage />} />
          <Route path="/dogs" element={<DogsPage />} />
          <Route path="/fosterParents" element={<FosterParentsPage />} />
        </Routes>
      </main>

      <footer>
        <p>© {year} Xander Deno and Stephen Bridges</p>
      </footer>
    </div>
  );
}
