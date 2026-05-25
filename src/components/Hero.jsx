import { FaDownload, FaEnvelope, FaProjectDiagram } from 'react-icons/fa';

function Hero() {
  return (
    <section id="home" className="hero section hero-glow">
      <div className="hero-copy">
        <p className="eyebrow">Futuristic AI Portfolio</p>
        <h2>Hi, I'm <span>Sutheshna A</span></h2>
        <p className="hero-text">
          Aspiring AI & Machine Learning Engineer building intelligent applications with LLMs,
          Deep Learning and Prompt Engineering.
        </p>
        <div className="hero-buttons">
          <a href="/Sutheshna A_Resume.pdf" className="button primary" target="_blank" rel="noreferrer">
            <FaDownload /> Download Resume
          </a>
          <a href="#contact" className="button secondary">
            <FaEnvelope /> Contact Me
          </a>
          <a href="#projects" className="button ghost">
            <FaProjectDiagram /> View Projects
          </a>
        </div>
      </div>
      <div className="hero-card">
        <div className="ai-glow">
          <div className="floating-chip"></div>
          <div className="floating-ring"></div>
          <div className="hero-info">
            <p>AI Architect</p>
            <h3>Prompt Engineering · Generative AI · LLM Systems</h3>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
