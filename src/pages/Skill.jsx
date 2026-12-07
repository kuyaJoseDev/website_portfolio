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
      name: "Google Workspace",
      level: 85,
      description: "Suite of cloud-based productivity and collaboration tools.",
      image:
        "./images/googleworkspace.jpg",
    },
    {
      name: "Customer Service",
      level: 85,
      description: "Providing excellent support and assistance to customers.",
      image:
        "./images/customerservice.jpg",
    },
   
   
   
    {
      name: "ZOOM",
      level: 80,
      description:
        "Video conferencing and communication platform.",
      image:
        "./images/zoom.jpg",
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