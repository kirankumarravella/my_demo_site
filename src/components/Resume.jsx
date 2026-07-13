function Resume() {
  return (
    <section id="resume" className="section glass-panel">
      <div className="section-header">
        <h2>Resume</h2>
        <p>A professional snapshot of my experience, impact, and technical strengths for building modern web applications.</p>
      </div>
      <div className="resume-grid">
        <div className="resume-card">
          <h3>Professional Summary</h3>
          <p>Results-driven Full Stack Developer with hands-on experience in MERN stack applications, AI research, and responsive UI design. Skilled at building scalable products, optimizing web performance, and collaborating across teams to deliver meaningful digital experiences.</p>
          <ul className="resume-list">
            <li>5+ full stack projects with React, Node.js, Express, and MongoDB</li>
            <li>Strong foundation in AI, computer vision, and model deployment</li>
            <li>Passionate about UI/UX, animations, and modern web standards</li>
          </ul>
        </div>
        <div className="resume-card">
          <h3>Experience</h3>
          <ul className="resume-list">
            <li>Built a tour booking platform with secure payment integration and role-based authentication.</li>
            <li>Developed a telemedicine platform with video consultation, appointment scheduling, and user dashboards.</li>
            <li>Delivered multiple responsive apps using React, REST APIs, and MongoDB Atlas.</li>
          </ul>
        </div>
        <div className="resume-card">
          <h3>Highlights</h3>
          <ul className="resume-list">
            <li>AI project experience with brain tumour detection and image processing.</li>
            <li>Strong problem-solving with Git version control, testing, and deployment workflows.</li>
            <li>Excellent communication skills for translating ideas into user-focused products.</li>
          </ul>
          {/* This expects kirankumar_resume.pdf to be inside the public folder */}
          <a className="button resume-button" href="/kirankumar_resume.pdf" download="kirankumar_resume.pdf">
            Download Resume
          </a>
        </div>
      </div>
    </section>
  )
}

export default Resume
