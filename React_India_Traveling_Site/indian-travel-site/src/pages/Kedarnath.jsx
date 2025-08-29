// src/pages/Kedarnath.jsx

import React from "react";
import "./Kedarnath.css";
import { Link, NavLink } from "react-router-dom"

const Kedarnath = () => {
  return (
    <div className="kedarnath-container">
      <h1 className="fade-in-title">Welcome to Kedarnath</h1>
      <p className="fade-in-desc">
        Kedarnath is one of the most sacred Hindu temples dedicated to Lord Shiva, located in the Garhwal Himalayan range
        near the Mandakini river. It's a major pilgrimage site for devotees and trekkers alike.
      </p>

      <img
        src="/assets/kedarnath.jpg"
        alt="Kedarnath Temple"
        className="kedarnath-image fade-in-image"
      />

      <div className="kedarnath-info fade-in-content">
        <h2>Spiritual Significance</h2>
        <p>
          Kedarnath is one of the Char Dham pilgrimage sites and holds immense spiritual significance in Hinduism.
          Thousands of devotees trek to the temple every year to seek blessings from Lord Shiva.
        </p>

        <h2>Best Time to Visit</h2>
        <ul>
          <li>May to June & September to October</li>
          <li>Monsoon season (July-August) should be avoided</li>
        </ul>

        <h2>Things to Know</h2>
        <ul>
          <li>Prepare for high altitude and cold weather</li>
          <li>Ponies and helicopter rides are available for travel assistance</li>
          <li>Respect the spiritual and eco-sensitive environment</li>
        </ul>
        <Link to="/kedarnath/booking">
        {/* Adding book Now button to Kedarnath page */}
        <button className="book-now-btn">Book Now</button>
        </Link>
      </div>
    </div>
  );
};

export default Kedarnath;
