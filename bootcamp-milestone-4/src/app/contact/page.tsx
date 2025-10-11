"use client";

import React, { useState } from "react";
import styles from "./contact.module.css";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

 const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setStatus("");

  if (!formData.name || !formData.email || !formData.message) {
    setStatus("Please fill in all fields.");
    return;
  }

  try {
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });

    if (!res.ok) throw new Error(await res.text());

    setStatus("Email sent successfully!");
    setFormData({ name: "", email: "", message: "" });
  } catch (err) {
    console.error(err);
    setStatus("Failed to send email. Please try again.");
  }
};


  return (
    <div>
      <div className={styles.contactPage}>
        {/* Left Section */}
        <div className={styles.contactLeft}>
          <h1>Contact Me</h1>
          <p>Feel free to reach out to me via the form on the right!</p>
          <p>You can also follow me on social media or email me directly.</p>
        </div>

        {/* Right Section */}
        <div className={styles.form}>
          <form id="contact-form" onSubmit={handleSubmit}>
            <label htmlFor="name">
              <b>Name:</b>
            </label>
            <input
              className={styles.input}
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <label htmlFor="email">
              <b>Email:</b>
            </label>
            <input
              className={styles.input}
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <label htmlFor="message">
              <b>Message:</b>
            </label>
            <textarea
              className={styles.textarea}
              id="message"
              name="message"
              rows={4}
              value={formData.message}
              onChange={handleChange}
              required
            ></textarea>

            <input className={styles.input} type="submit" value="Submit" />
          </form>
          {status && <p>{status}</p>}
        </div>
      </div>
    </div>
  );
}
