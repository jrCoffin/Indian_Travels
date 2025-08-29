// src/pages/KailashBooking.jsx
import React, { useState } from "react";
import "./KedarnathBooking.css"; // Reusing same styles

const KailashBooking = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    site: "Mount kailash",
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validate = () => {
    const newErrors = {};
      const nameRegex = /^[A-Za-z\s]{2,}$/;
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      const phoneRegex = /^[6-9]\d{9}$/;

    if (!formData.name.trim()) { 
      newErrors.name = "Name is required";
    } else if (!nameRegex.test(formData.name.trim())){
      newErrors.name = "Name should conatin only letter and spaces"
    }
    
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!emailRegex.test(formData.email.trim())) {
      newErrors.email = "Invalid email format"
    }

    if (!formData.phone.trim()) { 
      newErrors.phone = "Phone number is required";
    } else if (!phoneRegex.test(formData.phone.trim())){
      newErrors.phone = "Enter a vaild 10-digit Indian phone number"
    }

    if (!formData.date.trim()) {
      newErrors.date = "Travel date is required";
    } else {
      const selectedDate = new Date(formData.date);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selectedDate <= today) newErrors.date = "Select a future date";
    }
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/api/kailash/book", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (response.ok) {
        alert("🎉 Booking confirmed!");
        setSubmitted(true);
        setFormData({ name: "", email: "", phone: "", date: "" });
        setErrors({});
      } else {
        alert(result.error || "Submission failed");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Server error. Try again later.");
    }
  };

  const minDate = new Date().toISOString().split("T")[0];

  return (
    <div className="booking-page">
      <h1 className="fade-in-title">Book Your Trip to Mount Kailash</h1>
      <p className="fade-in-desc">
        Fill out the form below to confirm your pilgrimage to Mount Kailash.
      </p>

      <form className="booking-form" onSubmit={handleSubmit} noValidate>
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={formData.name}
          onChange={handleChange}
        />
        {errors.name && <span className="error-text">{errors.name}</span>}

        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={formData.email}
          onChange={handleChange}
        />
        {errors.email && <span className="error-text">{errors.email}</span>}

        <div className="phone-input-group">
          <span className="country-code">+91</span>
        <input
          type="tel"
          name="phone"
          placeholder="Phone Number"
          value={formData.phone}
          onChange={handleChange}
        />
        </div>
        {errors.phone && <span className="error-text">{errors.phone}</span>}
        <p className="info-text animated-fade-slide">📅 Upcoming dates to be filled for traveling.</p>
        <input
          type="date"
          name="date"
          min="2025-05-28"
          max="2025-06-15"
          value={formData.date}
          onChange={handleChange}
        />
        {errors.date && <span className="error-text">{errors.date}</span>}

        <button type="submit">Confirm Booking</button>
      </form>

      {submitted && (
        <div className="success-message">
          🎉 Booking confirmed! You’ll receive a confirmation email shortly.
        </div>
      )}
    </div>
  );
};

export default KailashBooking;
