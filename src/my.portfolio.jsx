import Navbar from "./Components/Navbar.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Contact from "./pages/Contact.jsx";
import Services from "./pages/Services.jsx";
import Skill from "./pages/Skill.jsx"; // ✅ Make sure this exists
import "./my.portfolio.css";

export default function App() {
  return (
    <>
      <Navbar />
      <div id="home" className="content-section"><Home /></div>
      <div id="about" className="content-section"><About /></div>
      <div id="skill" className="content-section"><Skill /></div>
      <div id="services" className="content-section"><Services /></div>
      <div id="contact" className="content-section"><Contact /></div>
    </> 
  );
}
