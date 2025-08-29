// src/pages/About.jsx
import React from "react";
import "./About.css";

const About = () => {
  return (
    <div className="about-container">
      <div className="about-hero">
        <h1 className="fade-in">About Us</h1>
        <p className="fade-in delay-1">Discover the story behind our journey.</p>
      </div>

      <div className="about-content">
        <div className="about-section fade-in delay-2">
          <h2>Our Mission</h2>
          <p className="fade-in delay-3">
            We are passionate travelers who believe in the power of exploration. Our mission is to connect people with
            the soul of India — from spiritual mountains like Kedarnath and Kailash to the vibrant beaches of Goa.
          </p>
        </div>

        <div className="about-section fade-in delay-4">
          <h2>Why Choose Us?</h2>
          <ul className="fade-in delay-5">
            <li>✓ Carefully curated destinations</li>
            <li>✓ Easy and secure bookings</li>
            <li>✓ Friendly travel support team</li>
            <li>✓ Culturally immersive experiences</li>
          </ul>
        </div>

        <div className="about-section fade-in delay-6">
          <h2>Join the Journey</h2>
          <p className="fade-in delay-7">
            Whether you’re seeking peace in the Himalayas or fun under the Goan sun, we’ve got the perfect itinerary for you.
            Let’s make your next adventure unforgettable!
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
