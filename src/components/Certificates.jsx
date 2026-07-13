const certificates = [
  {
    title: 'MongoDB Certified Associate Developer',
    description: 'Professional certification demonstrating expertise in MongoDB database design and development.',
    link: '#'
  },
  {
    title: 'The Joy of Computing Using Python - NPTEL',
    description: 'Comprehensive Python programming course from NPTEL covering fundamentals and advanced concepts.',
    link: '#'
  },
  {
    title: 'The Complete HTML5 & CSS3 Course - Udemy',
    description: 'Master HTML5 and CSS3 from scratch with practical projects and responsive design principles.',
    link: '#'
  },
  {
    title: 'Modern React with Redux - Udemy',
    description: 'Learn React.js fundamentals, hooks, state management, and build production-ready applications.',
    link: '#'
  },
  {
    title: 'Complete JavaScript Course - Udemy',
    description: 'In-depth JavaScript course covering ES6+, async programming, and advanced JavaScript concepts.',
    link: '#'
  }
]

function Certificates() {
  return (
    <section id="certificates" className="section">
      <div className="section-header">
        <h2>Certifications</h2>
        <p>Professional certifications and training achievements.</p>
      </div>
      <div className="certificate-grid">
        {certificates.map((certificate) => (
          <div key={certificate.title} className="certificate-card">
            <h3>{certificate.title}</h3>
            <p>{certificate.description}</p>
            <a
              className="certificate-button"
              href={certificate.link}
              target="_blank"
              rel="noreferrer"
            >
              View Certificate
            </a>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Certificates
