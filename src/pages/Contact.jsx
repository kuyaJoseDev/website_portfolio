
import { useRef, useState, useEffect } from "react";
import emailjs from "@emailjs/browser";
import "./Contact.css";

export default function Contact() {
  const form = useRef(null);
  const timeoutRef = useRef(null);

  const [status, setStatus] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  // Clear timeout when component unmounts
  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const sendEmail = async (e) => {
    e.preventDefault();

    if (status === "sending") return;

    setStatus("sending");
    setErrorMessage("");

    try {
      // Validate form fields
      const formData = new FormData(form.current);

      const userName = formData.get("user_name")?.trim();
      const userEmail = formData.get("user_email")?.trim();
      const message = formData.get("message")?.trim();

      if (!userName || !userEmail || !message) {
        throw new Error("Please complete all fields.");
      }

      // Send email using EmailJS
      const result = await emailjs.sendForm(
        "service_l6bwk7b",
        "template_kgcr5xg",
        form.current,
        "nGQ7RVMpK0E_h5rzk"
      );

      console.log("EmailJS Success:", result);

      setStatus("success");

      // Reset form after successful submission
      form.current.reset();

    } catch (error) {
      console.error("EmailJS Error:", error);
      console.error("Status:", error.status);
      console.error("Error Details:", error.text || error.message);

      setStatus("error");

      setErrorMessage(
        error.text ||
        error.message ||
        "Failed to send your message. Please try again."
      );
    }

    // Automatically hide status after 7 seconds
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    timeoutRef.current = setTimeout(() => {
      setStatus("");
      setErrorMessage("");
    }, 7000);
  };

  return (
    <>
      {/* CONTACT SECTION */}
      <section className="page contact" id="contact">
        <div className="contact-container">

          <div className="contact-text">
            <h1>Contact Me</h1>
            <p>
              Got a project idea or just want to say hello?
              Reach out — I’ll get back to you quickly.
            </p>
          </div>

          <form
            className="contact-form"
            ref={form}
            onSubmit={sendEmail}
          >
            <input
              type="text"
              name="user_name"
              placeholder="Your Name"
              autoComplete="name"
              required
            />

            <input
              type="email"
              name="user_email"
              placeholder="Your Email"
              autoComplete="email"
              required
            />

            <textarea
              name="message"
              placeholder="Your Message"
              rows="5"
              required
            />

            <button
              type="submit"
              disabled={status === "sending"}
            >
              {status === "sending"
                ? "Sending..."
                : "Send Message"}
            </button>
          </form>

          {/* STATUS MESSAGE */}
          <div
            className={`status-msg-container ${
              status ? "show" : ""
            }`}
            role="status"
            aria-live="polite"
          >
            {status === "success" && (
              <p className="status-msg success">
                ✅ Message sent successfully!
              </p>
            )}

            {status === "error" && (
              <p className="status-msg error">
                ❌ Failed to send message.
                <br />
                {errorMessage}
              </p>
            )}

            {status === "sending" && (
              <p className="status-msg sending">
                ✉️ Sending your message...
              </p>
            )}
          </div>

        </div>
      </section>
       {/* CLOSING SECTION */}
        <div className="about-footer">

          <h2>
            Every journey starts somewhere.
          </h2>

          <p>
            This is only one part of my story. I'm continuously
            learning, growing, and creating new opportunities
            for myself.
          </p>

          <span>
            THANK YOU FOR VISITING MY PORTFOLIO
          </span>

        </div>

      {/* MODERN FOOTER */}
      <footer className="footer">
        <div className="footer-content">

          {/* Brand */}
          <div className="footer-brand">
            <h3>IRENE MARTINEZ</h3>
            <p>General Admin & Virtual Assistant</p>
          </div>

          {/* Links */}
          <div className="footer-links">
            <h4>Quick Links</h4>
            <a href="#home">Home</a>
            <a href="#skill">Skills</a>
            <a href="#about">About Me</a>
            <a href="#contact">Contact</a>
          </div>

          {/* Socials */}
          <div className="footer-socials">
            <h4>Connect</h4>

            <a
              href="https://www.facebook.com/reign.zenitram"
              target="_blank"
              rel="noopener noreferrer"
            >
              Facebook
            </a>

            <a
              href="https://www.instagram.com/Iamreign93?fbclid=IwY2xjawWDCfJleHRuA2FlbQIxMABwZG9mAWJyaWQRMUdNajFZQkhaU2FvYzJLQ3NzcnRjBmFwcF9pZBAyMjIwMzkxNzg4MjAwODkyAAEfhaEauA8pnEtgFVYmWu3H6Z3kK2FE_DpUkNBMabbo_XIShUpJM3YeflRt-Ko_aem_SZEfNKgwj67ihbC_jd6niAx`"
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram
            </a>

            <a
              href="https://www.linkedin.com/in/irene-martinez-530a6b418/"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
          </div>

        </div>

        {/* COPYRIGHT */}
        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} Irene Martinez. All rights reserved.
          </p>
        </div>
      </footer>
    </>
  );
}
