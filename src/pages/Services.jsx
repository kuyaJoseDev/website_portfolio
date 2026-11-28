
import { useState, useEffect, useRef } from "react";
import "./Services.css";

export default function Services() {
  const [selectedService, setSelectedService] = useState(null);
  const cardsRef = useRef([]);

  const servicesData = [
    {
      title: "Data entry",
      image: "/images/Data.jpg",
      desc: "Data entry is the process of inputting, updating, and converting raw information into structured digital systems.",
      details:
        "I accurately input and manage data, ensuring its integrity and accessibility for analysis and decision-making.",
    },
    {
      title: "Chat Support",
      image: "/images/livechat.jpg",
      desc: "Providing real-time chat support to customers.",
      details:
        "I assist customers through live chat, addressing inquiries and resolving issues promptly.",
    },
    {
      title: "Customer email support",
      image: "/images/emailsupport.jpg",
      desc: "Providing email support to customers.",
      details:
        "I respond to customer inquiries via email in a timely and professional manner.",
    },
    {
      title: "Google Workspace",
      image: "/images/GoogleWorkplace.jpg",
      desc: "Utilizing Google Workspace tools for efficient collaboration and productivity.",
      details:
        "I leverage Google Workspace applications like Gmail, Docs, Sheets, and Drive to streamline workflows and enhance team collaboration.",
    },
  ];

  // IntersectionObserver for scroll-triggered animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.2,
      }
    );

    cardsRef.current.forEach((card) => {
      if (card) observer.observe(card);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section className="page services">
      <h1>My Services</h1>

      <div className="services-grid">
        {servicesData.map((service, index) => (
          <div
            key={index}
            className="service-card"
            ref={(el) => (cardsRef.current[index] = el)}
            onClick={() => setSelectedService(service)}
          >
            <img src={service.image} alt={service.title} />
            <h2>{service.title}</h2>
            <p>{service.desc}</p>
          </div>
        ))}
      </div>

      {/* MODAL POPUP */}
      {selectedService && (
        <div
          className="service-modal-overlay"
          onClick={() => setSelectedService(null)}
        >
          <div
            className="service-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="close-btn"
              onClick={() => setSelectedService(null)}
            >
              ✕
            </button>

            <img
              src={selectedService.image}
              alt={selectedService.title}
            />

            <h2>{selectedService.title}</h2>
            <p>{selectedService.details}</p>
          </div>
        </div>
      )}
    </section>
  );
}
