import React, { useState, useRef } from "react";
import ReCAPTCHA from "react-google-recaptcha";
import "./Contact.css";
import EmailBox from "../../asserts/images/imgi_23_msg-icon-ClKDHhj8.png";
import Email from "../../asserts/images/imgi_24_default.png";
import Phone from "../../asserts/images/imgi_25_default.png";
import Location from "../../asserts/images/imgi_26_default.png";
import { FaArrowRightLong } from "react-icons/fa6";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });

  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(false);
  const [responseMessage, setResponseMessage] = useState(null);

  const recaptchaRef = useRef(null);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.id]: e.target.value }));
  };

  const onRecaptchaChange = (token) => {
    setToken(token);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!token) {
      alert("Please verify the reCAPTCHA");
      return;
    }

    setLoading(true);
    setResponseMessage(null);

    try {
      const res = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ ...formData, token }),
      });

      const data = await res.json();

      if (res.ok) {
        setResponseMessage({ type: "success", text: data.message || "Message sent successfully!" });
        setFormData({ name: "", phone: "", email: "", message: "" });
        recaptchaRef.current.reset();
        setToken(null);
      } else {
        setResponseMessage({ type: "error", text: data.error || "Submission failed" });
      }
    } catch (err) {
      setResponseMessage({ type: "error", text: err.message || "Server error" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="contact-header" id="contact">
      <div className="title">
        <p>Contact Us</p>
        <h2>Get in Touch</h2>
      </div>

      <div className="contact-container">
        {/* Left Side - Contact Info */}
        <div className="contact-info">
          <h2 className="contact-brand">
            Send us a message <img src={EmailBox} alt="emailbox" />
          </h2>
          <p>
            Feel free to reach out through contact form or find our contact
            information below. Your feedback, questions, and suggestions are
            important to us as we strive to provide exceptional service to our
            university community.
          </p>
          <p>
            <img src={Email} alt="" />
            Contact@GreatStack.dev
          </p>
          <p>
            <img src={Phone} alt="phone" /> +1 123-456-7890
          </p>
          <p>
            <img className="loc" src={Location} alt="location" />
            <span>
              77 Massachusetts Ave, Cambridge <br /> MA 02139, United States
            </span>
          </p>
        </div>

        {/* Right Side - Contact Form */}
        <div className="contact-form">
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Your name</label>
              <input
                type="text"
                id="name"
                placeholder="Enter your name"
                className="form-input"
                required
                value={formData.name}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label htmlFor="phone">Phone Number</label>
              <input
                type="text"
                id="phone"
                placeholder="Enter your mobile number"
                className="form-input"
                value={formData.phone}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Your Email</label>
              <input
                type="email"
                id="email"
                placeholder="Enter your email id"
                className="form-input"
                required
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Write your messages here</label>
              <textarea
                id="message"
                placeholder="Enter your message"
                className="form-textarea"
                required
                value={formData.message}
                onChange={handleChange}
              ></textarea>
            </div>

            {/* reCAPTCHA checkbox here */}
            <div className="form-group" style={{ marginBottom: "1rem" }}>
              <ReCAPTCHA
                sitekey="6LcoBqErAAAAACQudgUMtO7hSVzqnTNPOGaeEAv5"
                onChange={onRecaptchaChange}
                ref={recaptchaRef}
              />
            </div>

            <button type="submit" className="submit-btn" disabled={loading}>
              {loading ? "Submitting..." : "Submit now"} <FaArrowRightLong />
            </button>

            {responseMessage && (
              <p
                style={{
                  marginTop: "10px",
                  color: responseMessage.type === "success" ? "green" : "red",
                }}
              >
                {responseMessage.text}
              </p>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
