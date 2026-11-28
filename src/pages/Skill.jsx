import { useState, useEffect } from "react";
import "./Skill.css";

export default function Skill() {
  const [activeSkill, setActiveSkill] = useState(null);
  const [isClosing, setIsClosing] = useState(false);
  const [progressWidth, setProgressWidth] = useState(0);

  const skills = [
    {
      name: "Canva",
      level: 90,
      description: "Graphic design platform for creating visual content.",
      image:
        "./images/canva.jpg",
    },
    {
      name: "Google Sheets",
      level: 85,
      description: "Cloud-based spreadsheet application for data analysis and visualization.",
      image:
        "./images/googlesheets.jpg",
    },
    {
      name: "Customer Service",
      level: 85,
      description: "Providing excellent support and assistance to customers.",
      image:
        "./images/customerservice.jpg",
    },
    {
      name: "Word Application",
      level: 95,
      description: "Word processing software for creating and editing documents.",
      image:
        "./images/wordapp.jpg",
    },
    {
      name: "Google Calendar",
      level: 80,
      description: "Online calendar application for scheduling and managing events.",
      image:
        "./images/googlecalendar.jpg",
    },

    // ✅ NEW DESIGN SKILLS
    {
      name: "Google Drive",
      level: 100,
      description:
        "Cloud storage and file management service for storing, sharing and collaborating on files.",
      image:
        "./images/googledrive.jpg",
    },
    {
      name: "ZOOM",
      level: 80,
      description:
        "Video conferencing and communication platform.",
      image:
        "./images/zoom.jpg",
    },
{
  name: "Google Meet",
  level: 80,
  description:
    "Video conferencing and communication platform.",
  image:
    "./images/googlemeet.jpg",
},
    {
      name: "Data Encoder",
      level: 86,
      description:
        "Responsible for accurately inputting and managing data in various systems and databases.",
      image:
        "./images/dataencoder.jpg",
    },
   
  ];

  // Animate progress bar
  useEffect(() => {
    if (activeSkill) {
      setProgressWidth(0);
      const timer = setTimeout(() => {
        setProgressWidth(activeSkill.level);
      }, 100);
      return () => clearTimeout(timer);
    } else {
      setProgressWidth(0);
    }
  }, [activeSkill]);

  const closePopup = () => {
    setIsClosing(true);
    setTimeout(() => {
      setActiveSkill(null);
      setIsClosing(false);
    }, 300);
  };

  return (
    <section className="page skills">
      <div className="skills-container">
        <h2>Skills</h2>

        {/* SKILL GRID */}
        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="logo-box"
              onClick={() => setActiveSkill(skill)}
            >
              <img src={skill.image} alt={skill.name} />
            </div>
          ))}
        </div>

        {/* POPUP */}
        {activeSkill && (
          <div
            className={`popup-overlay ${isClosing ? "fade-out" : ""}`}
            onClick={closePopup}
          >
            <div
              className={`popup-card ${isClosing ? "fade-out" : ""}`}
              onClick={(e) => e.stopPropagation()}
            >
              <img src={activeSkill.image} alt={activeSkill.name} />
              <h3>{activeSkill.name}</h3>
              <p>{activeSkill.description}</p>
              <p className="percentage">{activeSkill.level}%</p>

              <div className="skill-bar">
                <div
                  className="skill-progress"
                  style={{ width: `${progressWidth}%` }}
                ></div>
              </div>

              <button onClick={closePopup}>Close</button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}