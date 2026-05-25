function Achievements() {
  const achievements = [
    'TCS ION NQT Score',
    'IIT Madras PALS Innova participation',
    'First Prize Project Expo',
  ];

  return (
    <section id="achievements" className="section glass-card">
      <div className="section-header">
        <span>Achievements</span>
        <h2>Highlights</h2>
      </div>
      <div className="achievement-grid">
        {achievements.map((item) => (
          <div key={item} className="achievement-card">
            <p>{item}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Achievements;
