function Tools() {
  const tools = ['Figma', 'VS Code', 'Git', 'Chrome', 'Node.js', 'Illustrator']

  return (
    <section className="section glass-panel">
      <div className="section-header">
        <h2>Tools</h2>
        <p>Software and workflows used to design, develop, and deploy polished web projects.</p>
      </div>
      <div className="tool-grid">
        {tools.map((tool) => (
          <div key={tool} className="tool-card">
            <span>{tool}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Tools
