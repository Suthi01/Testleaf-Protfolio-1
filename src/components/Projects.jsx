function Projects() {
  const projects = [
    {
      name: 'Plant Disease Detector',
      tech: 'CNN, Deep Learning',
      description:
        'AI-based plant disease detection system with mobile usability for farmers and agriculture monitoring.',
      github: 'https://github.com/yourusername/plant-disease-detector',
      demo: '#contact',
    },
    {
      name: 'COPS in Cars',
      tech: 'YOLOv5, Raspberry Pi 4, Arduino IDE',
      description:
        'Real-time AI accident detection with emergency response automation and two-way communication.',
      github: 'https://github.com/yourusername/cops-in-cars',
      demo: '#contact',
    },
  ];

  return (
    <section id="projects" className="section glass-card">
      <div className="section-header">
        <span>Projects</span>
        <h2>AI Portfolio</h2>
      </div>
      <div className="projects-grid">
        {projects.map((project) => (
          <article key={project.name} className="project-card">
            <div className="project-content">
              <h3>{project.name}</h3>
              <p className="project-tech">{project.tech}</p>
              <p>{project.description}</p>
            </div>
            <div className="project-actions">
              <a href={project.github} target="_blank" rel="noreferrer" className="button small outline">
                GitHub
              </a>
              <a href={project.demo} className="button small">
                Live Demo
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Projects;
