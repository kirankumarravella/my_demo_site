function Skills() {
  const skills = ['CSS', 'HTML5', 'JavaScript', 'Django', 'APIs', 'ReactJS', 'NodeJS', 'Python', 'MongoDB', 'SQL']

  return (
    <section id="skills" className="section">
      <div className="section-header">
        <h2>Skills</h2>
        <p>Technical skills combined with motion and layered 3D visuals for captivating experiences.</p>
      </div>
      <div className="skills-container">
        <div className="skills-content">
          <div className="skill-list">
            {skills.map((skill) => (
              <span key={skill} className="skill-pill">{skill}</span>
            ))}
          </div>
        </div>
        <div className="skills-visual">
          <div className="skills-cube">
            {skills.map((skill, index) => (
              <div key={skill} className={`cube-face face-${index + 1}`}>
                {skill}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Skills
