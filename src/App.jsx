import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import HarvestProject from './pages/HarvestProject';

function App() {
  return (
    <Router>
      <header style={{ backgroundColor: '#051626ff', padding: '1rem', textAlign: 'center' }}>
        <nav>
          <Link to="/" style={{ margin: '0 1rem', textDecoration: 'none', color: '#ffffffff' }}>Home</Link>
          <Link to="/HarvestProject" style={{ margin: '0 1rem', textDecoration: 'none', color: '#ffffffff' }}>Harvest Project</Link>
        </nav>
      </header>
      
      <Routes>
        {/* URL: yoursite.com/ -> Shows Home */}
        <Route path="/" element={<Home />} />
        
        {/* URL: yoursite.com/harvest -> Shows Harvest */}
        <Route path="/HarvestProject" element={<HarvestProject />} />
      </Routes>

      <footer style={{ backgroundColor: '#f8f9fa', padding: '1rem', textAlign: 'center', marginTop: 'auto' }}>
        <p>&copy; 2025 Portfolio. All rights reserved.</p>
      </footer>
    </Router>
  );
}

export default App;
