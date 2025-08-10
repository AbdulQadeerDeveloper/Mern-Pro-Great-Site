const fetch = require("node-fetch");
const Contact = require("../models/contact");

exports.submitContactForm = async (req, res) => {
  const { name, phone, email, message, token } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: "Name, Email, and Message are required" });
  }

  if (!token) {
    return res.status(400).json({ error: "reCAPTCHA token is missing" });
  }

  try {
    const verifyURL = `https://www.google.com/recaptcha/api/siteverify?secret=${process.env.RECAPTCHA_SECRET_KEY}&response=${token}`;
    const response = await fetch(verifyURL, { method: "POST" });
    const data = await response.json();

    if (!data.success || (data.score && data.score < 0.5)) {
      return res.status(400).json({ error: "Failed reCAPTCHA verification" });
    }

    const newContact = new Contact({
      name,
      phone,
      email,
      message,
      recaptchaToken: token,
    });

    const savedContact = await newContact.save();

    console.log("New Contact Saved:", savedContact); // Check console for Varifly frontend to backend

    res.json({ message: "Contact form submitted successfully", contact: savedContact });
  } catch (err) {
    console.error("Error in contactController:", err);
    res.status(500).json({ error: "Server error", details: err.message });
  }
};
