// src/pages/Goa.jsx

import React from "react";
import "./Goa.css";
import { Link } from "react-router-dom";

const Goa = () => {
  return (
    <div className="goa-container">
      <h1 className="goa-title fade-in">Welcome to Goa</h1>
      <p className="goa-subtitle slide-in">
        Goa, the land of beaches and bliss, is India's smallest state but packs a vibrant punch with its stunning
        coastline, Portuguese heritage, and buzzing nightlife.
      </p>

      <img
        src="/assets/goa.jpg"
        alt="Goa Beach"
        className="goa-image pulse"
      />

      <div className="goa-info slide-in-bottom">
        <h2 className="slide-in-left">Why Visit Goa?</h2>
        <ul className="stagger-list">
          <li>Golden sand beaches like Baga and Palolem</li>
          <li>Delicious seafood and beach shacks</li>
          <li>Parties, music festivals, and watersports</li>
        </ul>

        <h2 className="slide-in-right">Travel Tips</h2>
        <ul className="stagger-list">
          <li>Best time to visit: November to February</li>
          <li>Rent a scooter to explore the coast</li>
          <li>Stay in North Goa for parties, South Goa for peace</li>
        </ul>
        {/* adding Book Now Button Kalish page */}
        <Link to="/goa/booking">
        <button className="book-now-btn">Book Now</button>
        </Link>
      </div>
    </div>
  );
};

export default Goa;
