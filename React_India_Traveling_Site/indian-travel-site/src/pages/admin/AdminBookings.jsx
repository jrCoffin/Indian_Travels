import React, { useEffect, useState } from "react";
import "./AdminBookings.css";

const AdminBookings = () => {
  const [data, setData] = useState({});

  useEffect(() => {
    const kedarnath = JSON.parse(localStorage.getItem("kedarnathBookings")) || [];
    const goa = JSON.parse(localStorage.getItem("goaBookings")) || [];
    const kailash = JSON.parse(localStorage.getItem("kailashBookings")) || [];

    setData({ kedarnath, goa, kailash });
  }, []);

  return (
    <div className="admin-bookings">
      <h2>All Bookings</h2>
      {["kedarnath", "goa", "kailash"].map((place) => (
        <div key={place}>
          <h3>{place.toUpperCase()}</h3>
          {data[place]?.length ? (
            <ul>
              {data[place].map((b, i) => (
                <li key={i}>
                  {b.name} | {b.email} | {b.phone} | {b.date}
                </li>
              ))}
            </ul>
          ) : (
            <p>No bookings yet.</p>
          )}
        </div>
      ))}
    </div>
  );
};

export default AdminBookings;
