import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import RetrievePage from './pages/RetrievePage.jsx';
import CreatePage from './pages/CreatePage.jsx';
import ExamplePage from './pages/ExamplePage.jsx';
{/*import UpdatePage from './pages/UpdatePage.jsx'; ready for later*/}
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
          <Link to="/example">Go to Example Page</Link>

        </nav>

      </header>



      <main>
        <Routes>
          <Route path="/" element={<RetrievePage />} />
          <Route path="/create" element={<CreatePage />} />
          <Route path="/example" element={<ExamplePage />} />
          {/*<Route path="/edit" element={<UpdatePage />} />*/}
        </Routes>
      </main>

      <footer>
        <p>© {year} Xander Deno and Stephen Bridges</p>
      </footer>
    </div>
  );
}
