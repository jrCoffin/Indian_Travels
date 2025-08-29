import React, { useState, useRef } from "react";
import { Link } from "react-router-dom";
import "./Home.css";

const destinations = [
  {
    name: "Kedarnath",
    image: "/assets/kedarnath.jpg",
    desc: "A sacred Hindu temple nestled in the Himalayas.",
    bookingPath: "/kedarnath/",
  },
  {
    name: "Mount Kailash",
    image: "/assets/kailash.jpg",
    desc: "A holy mountain known for its spiritual significance and stunning views.",
    bookingPath: "/mountkailash/",
  },
  {
    name: "Goa",
    image: "/assets/goa.jpg",
    desc: "Famous for its beautiful beaches, parties, and Portuguese heritage.",
    bookingPath: "/goa/",
  },
];

const Home = () => {
  const [currentBg, setCurrentBg] = useState("");
  const [prevBg, setPrevBg] = useState("");
  const hoverTimeout = useRef(null);

  const handleMouseEnter = (newImage) => {
    clearTimeout(hoverTimeout.current);
    if (newImage !== currentBg) {
      setPrevBg(currentBg);
      setCurrentBg(newImage);
    }
  };

  const handleMouseLeave = () => {
    hoverTimeout.current = setTimeout(() => {
      setPrevBg(currentBg);
      setCurrentBg("");
    }, 200);
  };

  return (
    <>
      <div
        className="background-overlay bg-prev"
        style={{
          backgroundImage: prevBg ? `url(${prevBg})` : "none",
          opacity: currentBg ? 0 : 1,
        }}
      />
      <div
        className="background-overlay bg-current"
        style={{
          backgroundImage: currentBg ? `url(${currentBg})` : "none",
          opacity: currentBg ? 1 : 0,
        }}
      />

      <div className="home-container">
        <div className="hero">
          <h1>Explore India</h1>
          <p>
            Uncover the beauty, culture, and colors of India — from the Himalayas to the beaches of Goa.
          </p>
        </div>

        <div className="section">
          <h2>Popular Destinations</h2>
          <div className="destinations-grid">
            {destinations.map((place) => (
              <div
                key={place.name}
                className="destination-card"
                onMouseEnter={() => handleMouseEnter(place.image)}
                onMouseLeave={handleMouseLeave}
              >
                {/* 🔗 Image redirects to booking page */}
                <Link to={place.bookingPath}>
                  <img
                    src={place.image}
                    alt={place.name}
                    style={{ cursor: "pointer" }}
                  />
                </Link>

                {/* Text links to the destination info page */}
                <Link
                  to={`/${place.name.toLowerCase().replace(/\s+/g, "")}`}
                  style={{ textDecoration: "none", color: "inherit" }}
                >
                  <h3>{place.name}</h3>
                  <p>{place.desc}</p>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;
