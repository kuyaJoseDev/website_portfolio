import { useState, useEffect } from "react";
import "./Navbar.css";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

    // ⭐ THEME STATE
    const [darkMode, setDarkMode] = useState(
      localStorage.getItem("theme") !== "light"
    );
const toggleTheme = async (e) => {
  // Center of the theme switch
  const rect = e.currentTarget.getBoundingClientRect();
  const x = rect.left + rect.width / 2;
  const y = rect.top + rect.height / 2;

  if (!document.startViewTransition) {
    setDarkMode((prev) => !prev);
    return;
  }

  const transition = document.startViewTransition(() => {
    setDarkMode((prev) => !prev);
  });

  await transition.ready;

  const endRadius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y)
  );

  document.documentElement.animate(
    {
      clipPath: [
        `circle(0px at ${x}px ${y}px)`,
        `circle(${endRadius}px at ${x}px ${y}px)`,
      ],
    },
    {
      duration: 700,
      easing: "ease-in-out",
      pseudoElement: "::view-transition-new(root)",
    }
  );
};
  /* =========================
     NAVIGATION SCROLL
  ========================== */
  const handleNavClick = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
    setIsOpen(false);
  };

  /* =========================
     TRACK ACTIVE SECTION
  ========================== */
  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "about", "skill", "services", "contact"];
      let current = "home";

      sections.forEach((id) => {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 100) {
          current = id;
        }
      });

      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  /* =========================
     APPLY THEME TO BODY
  ========================== */
  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark");
      document.body.classList.remove("light");
      localStorage.setItem("theme", "dark");
    } else {
      document.body.classList.add("light");
      document.body.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  return (
    <>
      <nav className="navbar">
        {/* Logo */}
        <div className="logo">
          <img src="/images/J1.jpg" alt="Logo" />
          <span>IRENE PORTFOLIO</span>
        </div>

        {/* Nav Links */}
        <ul className={`nav-links ${isOpen ? "open" : ""}`}>
          <li>
            <a
              className={activeSection === "home" ? "active" : ""}
              onClick={() => handleNavClick("home")}
            >
              Introduction
            </a>
          </li>

          <li>
            <a
              className={activeSection === "about" ? "active" : ""}
              onClick={() => handleNavClick("about")}
            >
              About Me
            </a>
          </li>

          <li>
            <a
              className={activeSection === "skill" ? "active" : ""}
              onClick={() => handleNavClick("skill")}
            >
              Skills
            </a>
          </li>

          <li>
            <a
              className={activeSection === "services" ? "active" : ""}
              onClick={() => handleNavClick("services")}
            >
              Services
            </a>
          </li>

          <li>
            <a
              className={activeSection === "contact" ? "active" : ""}
              onClick={() => handleNavClick("contact")}
            >
              Contact
            </a>
          </li>
        </ul>

     {/* ⭐ THEME SWITCH */}
<div className="theme-switch">
  <input
    type="checkbox"
    id="theme-toggle"
    checked={darkMode}
    readOnly
  />

  <label
    htmlFor="theme-toggle"
    className="switch"
    onClick={toggleTheme}
  >
    <span className="icon sun">☀️</span>
    <span className="icon moon">🌙</span>
  </label>
</div>


        {/* Hamburger */}
        <div
          className={`hamburger ${isOpen ? "open" : ""}`}
          onClick={() => setIsOpen(!isOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>
      </nav>

      {isOpen && (
        <div className="overlay" onClick={() => setIsOpen(false)}></div>
      )}
    </>
  );
}
