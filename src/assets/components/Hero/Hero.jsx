
import "./Hero.css";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

const heroImage = `${import.meta.env.BASE_URL}images/Dil_Bista.png`;

const Hero = () => {
  const navigate = useNavigate();

  // Typing animation states
  const firstText = "Hello, I'm Dil Bista";
  const secondText = "Full Stack Developer";

  const [firstIndex, setFirstIndex] = useState(0);
  const [secondIndex, setSecondIndex] = useState(0);
  const [showSecond, setShowSecond] = useState(false);

  useEffect(() => {
    let timeout;

    // Type first line
    if (firstIndex < firstText.length) {
      timeout = setTimeout(() => {
        setFirstIndex((prev) => prev + 1);
      }, 100);
    } 
    // Start second line after first line finishes
    else if (!showSecond) {
      timeout = setTimeout(() => {
        setShowSecond(true);
      }, 400);
    } 
    // Type second line
    else if (secondIndex < secondText.length) {
      timeout = setTimeout(() => {
        setSecondIndex((prev) => prev + 1);
      }, 100);
    }

    return () => clearTimeout(timeout);
  }, [firstIndex, secondIndex, showSecond]);

  const handleViewWork = () => {
    if (window.location.pathname === "/") {
      document.getElementById("projects")?.scrollIntoView({
        behavior: "smooth",
      });
    } else {
      navigate("/");

      setTimeout(() => {
        document.getElementById("projects")?.scrollIntoView({
          behavior: "smooth",
        });
      }, 100);
    }
  };

  return (
    <section className="hero" id="home">

      <div className="hero-text">

        {/* Typing Animation */}
        <h1 className="typing-text">
          {firstText.substring(0, firstIndex)}
          <span className="typing-cursor"></span>
        </h1>

        <h2 className="typing-subtitle">
          {showSecond && secondText.substring(0, secondIndex)}
          {showSecond && secondIndex < secondText.length && (
            <span className="typing-cursor">|</span>
          )}
        </h2>

        <p>
          <strong>
            I build modern, responsive, and user-friendly web applications
            with clean code and thoughtful user experiences.
          </strong>
        </p>

        <button type="button" onClick={handleViewWork}>
          View My Work
        </button>

      </div>

      <div className="hero-image">

        <div className="image-wrapper">

          <span className="tech-name tech-top">React.js</span>
          <span className="tech-name tech-right">Laravel</span>
          <span className="tech-name tech-bottom">Docker</span>
          <span className="tech-name tech-left">PHP</span>
          <span className="tech-name tech-top-right">AWS</span>
          <span className="tech-name tech-bottom-left">MySQL</span>

          <div className="glow"></div>

          <img
            src={heroImage}
            alt="Dil Bista"
          />

        </div>

      </div>

    </section>
  );
};

export default Hero;
