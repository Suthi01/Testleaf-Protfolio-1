function About() {
  return (
    <section id="about" className="section glass-card">
      <div className="section-header">
        <span>About Me</span>
        <h2>Personal Introduction</h2>
      </div>
      <div className="about-grid">
        <div className="about-copy">
          <p>
            I am an aspiring AI and Machine Learning professional from Namakkal, Tamil Nadu. My focus is on
            designing intelligent systems using modern AI, LLMs, Deep Learning and Prompt Engineering.
          </p>
          <p>
            I enjoy building real-world AI applications that solve practical problems, with a strong passion
            for generative AI, computer vision, and language-driven automation.
          </p>
          <p>
            My career objective is to grow as a solution-focused engineer and create AI products that are
            accessible, reliable and ethically designed.
          </p>
        </div>
        <div className="about-card">
          <h3>AI & ML Passion</h3>
          <p>
            Developing tools that help people interact with data, automate workflows and generate intelligent
            insights.
          </p>
          <ul>
            <li>LLM research and prototype development</li>
            <li>Generative AI for content and automation</li>
            <li>Prompt design for reliable model outputs</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export default About;
