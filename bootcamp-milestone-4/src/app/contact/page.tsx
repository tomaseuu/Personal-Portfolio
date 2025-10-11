"use client";

import React, { useState } from "react";
import styles from "./contact.module.css";
import emailjs from "emailjs-com";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((p) => ({ ...p, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      setStatus("Please fill in all fields.");
      return;
    }

    emailjs
      .send(
        "service_d9bhlsa",        // ✅ new service ID
        "website_ip5xw39",        // your template ID
        {
          from_name: formData.name, // must match template variable names
          reply_to: formData.email,
          message: formData.message,
        },
        "fNhUcZtPS1NsJ3AYT"       // your EmailJS public key
      )
      .then(
        () => {
          setStatus("Email sent successfully!");
          setFormData({ name: "", email: "", message: "" });
        },
        (error) => {
          console.error("EmailJS error:", error);
          setStatus("Failed to send email. Please try again.");
        }
      );
  };

  return (
    <div>
      <div className={styles.contactPage}>
        <div className={styles.contactLeft}>
          <h1>Contact Me</h1>
          <p>Feel free to reach out to me via the form on the right!</p>
          <p>You can also follow me on social media or email me directly.</p>
        </div>

        <div className={styles.form}>
          <form id="contact-form" onSubmit={handleSubmit}>
            {/* inputs unchanged */}
            <label htmlFor="name"><b>Name:</b></label>
            <input className={styles.input} type="text" id="name" name="name"
              value={formData.name} onChange={handleChange} required />

            <label htmlFor="email"><b>Email:</b></label>
            <input className={styles.input} type="email" id="email" name="email"
              value={formData.email} onChange={handleChange} required />

            <label htmlFor="message"><b>Message:</b></label>
            <textarea className={styles.textarea} id="message" name="message" rows={4}
              value={formData.message} onChange={handleChange} required />

            <input className={styles.input} type="submit" value="Submit" />
          </form>
          {status && <p>{status}</p>}
        </div>
      </div>
    </div>
  );
}
