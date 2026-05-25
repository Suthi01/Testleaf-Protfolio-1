function Certifications() {
  const certifications = [
    'Principles of Generative AI',
    'Artificial Intelligence Primer',
    'Industry 4.0',
    'Privacy and Security in Online Social Media',
  ];

  return (
    <section id="certifications" className="section glass-card">
      <div className="section-header">
        <span>Certifications</span>
        <h2>Professional Credentials</h2>
      </div>
      <ul className="cert-list">
        {certifications.map((cert) => (
          <li key={cert}>{cert}</li>
        ))}
      </ul>
    </section>
  );
}

export default Certifications;
