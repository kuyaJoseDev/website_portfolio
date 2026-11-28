
import { useState, useEffect, useRef } from "react";
import "./About.css";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import { Autoplay, Navigation, Pagination } from "swiper/modules";

export default function About() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalImages, setModalImages] = useState([]);
  const [modalIndex, setModalIndex] = useState(0);

  const animatedRefs = useRef([]);

  // OPEN IMAGE MODAL
  const openModal = (images, index = 0) => {
    setModalImages(images);
    setModalIndex(index);
    setModalOpen(true);
  };

  const closeModal = () => setModalOpen(false);

  // DISABLE BODY SCROLL WHEN MODAL IS OPEN
  useEffect(() => {
    document.body.style.overflow = modalOpen ? "hidden" : "";

    const handleEscape = (e) => {
      if (e.key === "Escape") closeModal();
    };

    if (modalOpen) {
      window.addEventListener("keydown", handleEscape);
    }

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleEscape);
    };
  }, [modalOpen]);

  // SCROLL ANIMATIONS
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle(
            "visible",
            entry.isIntersecting
          );
        });
      },
      { threshold: 0.15 }
    );

    animatedRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // EDUCATION DATA
  const educationData = [
        {
      title: "Primary School",
      school: "Venancio Deseda Memorial Primary School ",
      address:
        "Brgy. Janipaan Olo (Plus Code: WGH5+X8X), Cabatuan, Iloilo, Philippines",
      years: "2005 – 2010",
      img: "/images/toga.jpg",
    },
    {
      title: "Primary School",
      school: "Don Jose A. Locsin Memorial School",
      address:
        "WFXX+XXG, Damoong, Janiuay, Iloilo, Philippines",
      years: "2010 – 2012",
      img: "/images/DonJose.jpg",
    },
    {
      title: "Secondary School",
      school: "Judge Feliciano Belmonte Sr. High School",
      address:
        "M3HC+9G7, AFP Rd, Quezon City, Metro Manila",
      years: "2012 – 2016 and 2019 – 2021",
      img: "/images/Judge.jpg",
    },
    {
      title: "College School",
      school: "PUP Open University System",
      address:
        "4/F Ninoy Aquino Library and Learning Resources Center (NALLRC), PUP Main - A. Mabini Campus, Anonas Street, Sta. Mesa, Manila, 1016 Metro Manila.",
      years: "2023 to 2027 - Ongoing",
      img: "/images/PUP.jpg",
    },
  ];

  // CONTACT DATA
  const infoData = [
    {
      icon: "/images/L1.jpg",
      label: "Location",
      text: "Quezon City, Philippines",
    },
    {
      icon: "/images/E1.jpg",
      label: "Email Address",
      text: "irenemartinez5627@gmail.com",
      link: "mailto:irenemartinez5627@gmail.com",
    },
    {
      icon: "/images/P1.jpg",
      label: "Phone Number",
      text: "+63 930 3631 067",
      link: "tel:+639303631067",
    },
  ];

  return (
    <section className="page about">

      <div className="about-container">

        {/* HERO SECTION */}
        <div className="about-hero">

          <div className="hero-content">

            <span className="section-tag">
              GET TO KNOW ME
            </span>

            <h1>
              About <span className="highlight">Me.</span>
            </h1>

            <p className="hero-description">
              Welcome to my personal space! Here you can learn
              more about my educational journey, background,
              and the experiences that continue to shape who I am.
            </p>

            <div className="hero-line"></div>

            <span className="hero-caption">
              MY JOURNEY • MY STORY • MY GROWTH
            </span>

          </div>

      

        </div>

        {/* EDUCATIONAL BACKGROUND */}
        <div className="education-section">

          <div className="section-heading">

            <div>
              <span className="section-tag">
                MY BACKGROUND
              </span>

              <h2>Educational Journey</h2>

              <p>
                Every step of my education has helped me grow,
                learn, and move closer to my goals.
              </p>
            </div>

            <span className="section-number">
              01 / 02
            </span>

          </div>

          <div className="timeline">

            {educationData.map((edu, idx) => (
              <div
                className="timeline-item"
                key={idx}
                ref={(el) => {
                  animatedRefs.current[idx] = el;
                }}
              >

                <div className="timeline-marker">
                  0{idx + 1}
                </div>

                <div className="education-card">

                  <div
                    className="education-image"
                    onClick={() =>
                      openModal(
                        educationData.map((item) =>
                          item.img.replace("/images/", "")
                        ),
                        idx
                      )
                    }
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        openModal(
                          educationData.map((item) =>
                            item.img.replace("/images/", "")
                          ),
                          idx
                        );
                      }
                    }}
                  >

                    <img
                      src={edu.img}
                      alt={edu.school}
                    />

                    <div className="image-overlay">
                      <span>View Image ↗</span>
                    </div>

                  </div>

                  <div className="education-content">

                    <span className="education-level">
                      {edu.title}
                    </span>

                    <h3>{edu.school}</h3>

                    <p className="education-address">
                      📍 {edu.address}
                    </p>

                    <div className="education-footer">

                      <span className="education-date">
                        {edu.years}
                      </span>

                    </div>

                  </div>

                </div>

              </div>
            ))}

          </div>

        </div>

        {/* PERSONAL INFORMATION */}
        <div className="info-section">

          <div className="section-heading">

            <div>
              <span className="section-tag">
                LET'S CONNECT
              </span>

              <h2>Personal Information</h2>

              <p>
                A little more about where I am and how you
                can get in touch with me.
              </p>
            </div>

            <span className="section-number">
              02 / 02
            </span>

          </div>

          <div className="info-grid">

            {infoData.map((info, i) => (
              <div
                className="info-card"
                key={i}
                ref={(el) => {
                  animatedRefs.current[
                    educationData.length + i
                  ] = el;
                }}
              >

                <div className="info-icon-wrapper">

                  <img
                    src={info.icon}
                    alt=""
                  />

                </div>

                <div className="info-details">

                  <span>{info.label}</span>

                  {info.link ? (
                    <a href={info.link}>
                      {info.text}
                    </a>
                  ) : (
                    <strong>{info.text}</strong>
                  )}

                </div>

              </div>
            ))}

          </div>

        </div>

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

      </div>

      {/* IMAGE MODAL */}
      {modalOpen && (

        <div
          className="about-overlay"
          onClick={closeModal}
        >

          <button
            className="modal-close"
            onClick={closeModal}
            aria-label="Close image viewer"
          >
            ×
          </button>

          <div
            className="expanded-card"
            onClick={(e) => e.stopPropagation()}
          >

            <Swiper
              modules={[
                Autoplay,
                Navigation,
                Pagination,
              ]}
              spaceBetween={10}
              slidesPerView={1}
              loop={modalImages.length > 1}
              autoplay={
                modalImages.length > 1
                  ? { delay: 2500 }
                  : false
              }
              navigation
              pagination={{ clickable: true }}
              initialSlide={modalIndex}
            >

              {modalImages.map((img, i) => (
                <SwiperSlide key={i}>

                  <img
                    src={`/images/${img}`}
                    alt={`Education Image ${i + 1}`}
                    className="modal-image"
                  />

                </SwiperSlide>
              ))}

            </Swiper>

          </div>

        </div>

      )}

    </section>
  );
}
