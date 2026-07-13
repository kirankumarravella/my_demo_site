function Internship() {
  return (
    <section id="internship" className="section glass-panel">
      <div className="section-header">
        <h2>Internship</h2>
        <p>Research experience in AI and deep learning with computer vision applications.</p>
      </div>
      <div className="timeline-card">
        <div className="timeline-item">
          <span className="timeline-year">Jan 2026 - May 2026</span>
          <div>
            <h3>Research Intern - Brain Tumour Detection</h3>
            <ul className="internship-list">
              <li>Worked on a project to identify brain tumors using MRI images from 14 different classes</li>
              <li>Developed a VGG16 + CNN hybrid model that achieved 98% accuracy</li>
              <li>Trained ANN and MobileNet models, where ANN achieved 92% accuracy</li>
              <li>Performed image preprocessing such as resizing and normalization</li>
              <li>Evaluated model performance using accuracy and other basic metrics</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Internship
