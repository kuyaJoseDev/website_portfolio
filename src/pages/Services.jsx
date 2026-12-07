
import { useState, useEffect, useRef } from "react";
import "./Services.css";

export default function Services() {
  const [selectedService, setSelectedService] = useState(null);
  const [currentSlide, setCurrentSlide] = useState(0);

  const cardsRef = useRef([]);

  const servicesData = [
    {
      title: "Data entry",
      images: [
        "/images/Data.jpg",
        "/images/Picture7.jpg",
        "/images/Picture5.jpg",
        "/images/Picture6.jpg",
      ],
      desc: "creating neat, easy-to-find digital files",
      details:
        "I accurately input and manage data, ensuring its integrity and accessibility for analysis and decision-making.",
    },
    {
      title: "Calendar & Schedule Management",
      images: [
           "/images/calendar1.jpg",
        "/images/Picture2.jpg",
     
      ],
      desc: "organizing appointments and meetings",
      details:
        "I help you organize your calendar, set reminders, and manage appointments to ensure you never miss an important event.",
    },
    {
      title: "Email & Inbox Management",
      images: [
        "/images/emailsupport.jpg",
         "/images/Picture1.jpg",
      ],
      desc: "Sorting, labeling, and drafting responses.",
      details:
        "I help you manage your email inbox, prioritize messages, and draft professional responses to ensure effective communication.",
    },
    {
      title: "General Admin Support",
      images: [
        "/images/Picture4.jpg",
       
      ],
      desc: "other tasks you need help with, just ask!",
      details:
        "I assist with various administrative tasks, including document management, data organization, and communication using Google Workspace tools.",
    },
  ];

  // Scroll animations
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
      { threshold: 0.2 }
    );

    cardsRef.current.forEach((card) => {
      if (card) observer.observe(card);
    });

    return () => observer.disconnect();
  }, []);

  // Automatic slideshow for selected service
  useEffect(() => {
    if (!selectedService) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) =>
        (prev + 1) % selectedService.images.length
      );
    }, 10000);

    return () => clearInterval(interval);
  }, [selectedService]);

  // Open service modal
  const openService = (service) => {
    setCurrentSlide(0);
    setSelectedService(service);
  };

  // Next slide
  const nextSlide = () => {
    setCurrentSlide(
      (prev) => (prev + 1) % selectedService.images.length
    );
  };

  // Previous slide
  const prevSlide = () => {
    setCurrentSlide(
      (prev) =>
        (prev - 1 + selectedService.images.length) %
        selectedService.images.length
    );
  };

  return (
    <section className="page services">
      <h1>My Services</h1>

      <div className="services-grid">
        {servicesData.map((service, index) => (
          <div
            key={index}
            className="service-card"
            ref={(el) => (cardsRef.current[index] = el)}
            onClick={() => openService(service)}
          >
            <img
              src={service.images[0]}
              alt={service.title}
            />

            <h2>{service.title}</h2>
            <p>{service.desc}</p>
          </div>
        ))}
      </div>

      {/* SERVICE MODAL WITH CAROUSEL */}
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

            {/* IMAGE CAROUSEL */}
            <div className="service-carousel">
              <img
                key={currentSlide}
                src={selectedService.images[currentSlide]}
                alt={`${selectedService.title} ${currentSlide + 1}`}
                className="carousel-image"
              />

              {/* PREVIOUS BUTTON */}
              <button
                className="carousel-btn prev"
                onClick={prevSlide}
                aria-label="Previous image"
              >
                ❮
              </button>

              {/* NEXT BUTTON */}
              <button
                className="carousel-btn next"
                onClick={nextSlide}
                aria-label="Next image"
              >
                ❯
              </button>

              {/* IMAGE INDICATORS */}
              <div className="carousel-dots">
                {selectedService.images.map((_, index) => (
                  <button
                    key={index}
                    className={
                      currentSlide === index
                        ? "carousel-dot active"
                        : "carousel-dot"
                    }
                    onClick={() => setCurrentSlide(index)}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>
            </div>

            <h2>{selectedService.title}</h2>
            <p>{selectedService.details}</p>
          </div>
        </div>
      )}
    </section>
  );
}
