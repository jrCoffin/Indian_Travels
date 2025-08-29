// src/pages/ContactUs.jsx
import React, { useState } from 'react';
import './ContactUs.css';

const ContactUs = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000); // Hide after 3s
    e.target.reset(); // Optional: reset form fields
  };

  return (
    <div className="contact-us-wrapper">
      <div className="contact-us-container">
        <h1>Contact Us</h1>
        <p>We'd love to hear from you! Whether you have a question, a suggestion, or just want to say hello, feel free to reach out to us using the form below or through our contact details.</p>

        <div className="contact-info">
          <h2>Contact Information</h2>
          <p><strong>Email:</strong> support@travelindia.com</p>
          <p><strong>Phone:</strong> +91 234 567 8901</p>
          <p><strong>Address:</strong> 123 Travel Street, Prayagraj, Uttar Pradesh, India</p>
        </div>

        <div className="contact-form-container">
          <h2>Send Us a Message</h2>
          <form className="contact-form" onSubmit={handleSubmit}>
            <input type="text" placeholder="Your Name" required />
            <input type="email" placeholder="Your Email" required />
            <textarea placeholder="Your Message" required></textarea>
            <button type="submit">Send Message</button>
          </form>

          {submitted && (
            <div className="confirmation-toast">
              ✅ Message sent successfully!
            </div>
          )}
        </div>

        <div className="social-media">
          <h3>Follow Us</h3>
          <div className="social-links">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">Facebook</a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">Instagram</a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">Twitter</a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
