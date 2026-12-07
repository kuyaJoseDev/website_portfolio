import "./Home.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";

export default function Home() {
  return (
    <section className="page home">
      
      {/* Hero Image */}
      <motion.img
        src="/images/Irene.jpg"
        alt="Irene Calvario Martinez"
        className="hero-image"
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
      />

      {/* Hero Text */}
      <motion.div
        className="hero-text"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.4 }}
      >
        <h1>
          Hi, I’m <span className="highlight">Irene </span>
        </h1>
<br></br>
        {/* ✅ TYPING ANIMATION */}
        <h2 className="typing-text">
          <TypeAnimation
            sequence={[
              "General Admin",
              2000,
              "",
              500,
              "Virtual Assistant",
              2000,
              "",
              500,
            ]}
            speed={50}
            repeat={Infinity}
            cursor={true}
          />
        </h2>
<br></br>
        <p>
          I am reliable and detail-oriented General Admin VA based in Quezon City. I help busy professionals and business owners stay organized, save time, and focus on what matters most, while I handle the daily admin tasks for you. Let's make your workload lighter!
        </p>

        {/* Social Links */}
        <div className="social-links">
         

          <a
            href="https://www.linkedin.com/in/irene-martinez-530a6b418/"
            target="_blank"
            rel="noreferrer"
          >
            <i className="fab fa-linkedin"></i>
          </a>

          <a
            href="https://www.facebook.com/reign.zenitram"
            target="_blank"
            rel="noreferrer"
          >
            <i className="fab fa-facebook"></i>
          </a>

          <a
            href="https://www.instagram.com/Iamreign93?fbclid=IwY2xjawWDCfJleHRuA2FlbQIxMABwZG9mAWJyaWQRMUdNajFZQkhaU2FvYzJLQ3NzcnRjBmFwcF9pZBAyMjIwMzkxNzg4MjAwODkyAAEfhaEauA8pnEtgFVYmWu3H6Z3kK2FE_DpUkNBMabbo_XIShUpJM3YeflRt-Ko_aem_SZEfNKgwj67ihbC_jd6niAx`"
            target="_blank"
            rel="noreferrer"
          >
            <i className="fab fa-instagram"></i>
          </a>
        </div>
      </motion.div>
    </section>
  );
}