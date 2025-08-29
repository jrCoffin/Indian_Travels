// src/pages/Kailash.jsx

import React from "react";
import "./Kailash.css";
import { useNavigate } from "react-router-dom";

const Kailash = () => { 
  const navigate = useNavigate();
  const handleBookNow = () => {
    navigate("/mountkailash/booking");
  }
  return (
    <div className="kailash-container">
      <h1>Welcome to Mount Kailash</h1>
      <p>
        Mount Kailash, located in the Tibet Autonomous Region of China, is one of the most sacred mountains in the world.
        It holds immense spiritual significance in Hinduism, Buddhism, Jainism, and Bon. Towering at 6,638 meters, it remains unclimbed and revered as the abode of Lord Shiva.
      </p>

      <img
        src="/assets/kailash.jpg"
        alt="Mount Kailash"
        className="kailash-image"
      />

      <div className="kailash-info">
        <h2>Spiritual Significance</h2>
        <p>
          Hindus believe Mount Kailash to be the eternal home of Lord Shiva, while Buddhists see it as the representation of Mount Meru.
          Every year, thousands of pilgrims undertake the challenging Kailash Parikrama — a 52-kilometer circumambulation around the mountain — as an act of devotion and purification.
        </p>

        <h2>Travel Tips</h2>
        <ul>
          <li>Best time to visit: May to September</li>
          <li>Reach via Kathmandu or Lhasa, followed by road travel</li>
          <li>High-altitude preparation is essential</li>
          <li>Permit required to enter Tibet and visit Mount Kailash</li>
        </ul>
        {/* Adding book Now Button to Kailash page */}
        <button className="book-now-btn" onClick={handleBookNow}>Book Now</button>
      </div>
    </div>
  );
};

export default Kailash;
