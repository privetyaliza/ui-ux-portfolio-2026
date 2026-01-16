import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="container-wide">
      <h1>My Work</h1>
      <div className="project-grid">
        <Link to="/HarvestProject">
          <div className="project-card">
             <h3>Harvest App</h3>
             <p>View Case Study</p>
          </div>
        </Link>
      </div>
    </div>
  );
};

export default Home;