function Skills() {
  const skillGroups = [
    {
      title: 'Technical Skills',
      items: [
        { name: 'Python', value: 95 },
        { name: 'Core Java', value: 82 },
        { name: 'MySQL', value: 80 },
        { name: 'TensorFlow', value: 85 },
        { name: 'PyTorch', value: 80 },
        { name: 'OpenCV', value: 78 },
        { name: 'Hugging Face', value: 88 },
        { name: 'Prompt Engineering', value: 92 },
        { name: 'OLLAMA', value: 75 },
        { name: 'Machine Learning', value: 90 },
        { name: 'React', value: 82 },
        { name: 'GitHub', value: 90 },
        { name: 'Blender', value: 70 },
        { name: 'Canva', value: 85 },
      ],
    },
    {
      title: 'Soft Skills',
      items: [
        { name: 'Leadership', value: 88 },
        { name: 'Adaptability', value: 92 },
        { name: 'Team Collaboration', value: 90 },
        { name: 'Quick Learning', value: 93 },
        { name: 'Time Management', value: 89 },
      ],
    },
  ];

  return (
    <section id="skills" className="section glass-card">
      <div className="section-header">
        <span>Skills</span>
        <h2>My Expertise</h2>
      </div>
      <div className="skills-grid">
        {skillGroups.map((group) => (
          <div key={group.title} className="skill-group">
            <h3>{group.title}</h3>
            {group.items.map((skill) => (
              <div key={skill.name} className="skill-card">
                <div className="skill-label">
                  <span>{skill.name}</span>
                  <span>{skill.value}%</span>
                </div>
                <div className="skill-bar">
                  <div className="skill-bar-fill" style={{ width: `${skill.value}%` }} />
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
