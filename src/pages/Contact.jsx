import React from "react";

export default function Contact() {
  return (
    <div className="contact-page">
      <h1>Contact Us</h1>
      <p className="intro">
        We’d love to hear from you! Whether you have questions, need support, or want to
        explore how DozzynetEnterprise can help your business, feel free to reach out.
      </p>

      {/* Contact Info */}
      <div className="contact-info">
        <div className="info-card">
          <h3>Email</h3>
          <p>dozzynet24.7@gmail.com</p>
        </div>
        <div className="info-card">
          <h3>Phone</h3>
          <p>+2347035843556</p>
        </div>
        <div className="info-card">
          <h3>Address</h3>
          <p>No 14 Enger Adebayo Street, Onosa, Ibeju Lekki</p>
        </div>
      </div>

      {/* Contact Form */}
      <div className="contact-form">
        <h2>Send Us a Message</h2>
        <form>
          <div className="form-group">
            <label htmlFor="name">Your Name</label>
            <input type="text" id="name" placeholder="Enter your name" required />
          </div>
          <div className="form-group">
            <label htmlFor="email">Your Email</label>
            <input type="email" id="email" placeholder="Enter your email" required />
          </div>
          <div className="form-group">
            <label htmlFor="subject">Subject</label>
            <input type="text" id="subject" placeholder="Enter subject" />
          </div>
          <div className="form-group">
            <label htmlFor="message">Message</label>
            <textarea id="message" rows="5" placeholder="Write your message..." required></textarea>
          </div>
          <button type="submit" className="btn-submit">Send Message</button>
        </form>
      </div>

      {/* Google Maps (Optional) */}
      <div className="map-section">
        <h2>Find Us</h2>
        <iframe
          title="DozzynetEnterprise Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.708327238543!2d7.49508!3d9.05785!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x104e0b9b3e3e7cfd%3A0xa91a7e3d5c2a4f!2sAbuja!5e0!3m2!1sen!2sng!4v1691234567890!5m2!1sen!2sng"
          width="100%"
          height="300"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
        ></iframe>
      </div>
    </div>
  );
}
