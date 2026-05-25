function Internships() {
  const internships = [
    {
      company: 'Lennox India Technology Centre Pvt Ltd',
      role: 'ML Intern',
      points: [
        'Built offline LLM-based FEA report summarization system',
        'Improved retrieval efficiency for engineering records',
        'Collaborated on AI-driven solutions for industrial workflows',
      ],
    },
    {
      company: 'Infosys Springboard',
      role: 'AI Intern',
      points: [
        'Developed NLP-based storytelling application',
        'Created dynamic content generation experiences',
        'Built interactive AI systems with user-centric design',
      ],
    },
  ];

  return (
    <section id="internships" className="section glass-card">
      <div className="section-header">
        <span>Experience</span>
        <h2>Internships</h2>
      </div>
      <div className="timeline-grid">
        {internships.map((item) => (
          <article key={item.company} className="timeline-card">
            <h3>{item.role}</h3>
            <p className="company-name">{item.company}</p>
            <ul>
              {item.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Internships;
