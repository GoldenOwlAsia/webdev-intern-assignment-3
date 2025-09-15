import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import ScoreLookup from './pages/ScoreLookup';
import Reports from './pages/Reports';
import TopStudents from './pages/TopStudents';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/lookup" element={<ScoreLookup />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/top-students" element={<TopStudents />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;