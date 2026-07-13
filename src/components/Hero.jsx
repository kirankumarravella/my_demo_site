import { useEffect, useState } from 'react'

function Hero() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const [showIntro, setShowIntro] = useState(false)

  useEffect(() => {
    const handleMove = (event) => {
      const x = ((event.clientX / window.innerWidth) - 0.5) * 24
      const y = ((event.clientY / window.innerHeight) - 0.5) * 24
      setTilt({ x, y })
    }

    window.addEventListener('pointermove', handleMove)
    return () => window.removeEventListener('pointermove', handleMove)
  }, [])

  return (
    <section id="hero" className="section hero-section">
      <div className="hero-grid">
        <div className="hero-copy">
          <span className="eyebrow">Hi, I'm Kiran Kumar</span>
          <h1>Full-Stack Web Creator & AI Enthusiast</h1>
          <p>Crafting immersive web experiences with MERN stack, AI integration, and captivating 3D animations. Specializing in responsive design, real-time applications, and scalable solutions.</p>
          <div className="cta-row">
            <a className="button" href="#projects">View My Work</a>
            <a className="button button-secondary" href="#contact">Get In Touch</a>
          </div>
        </div>

        <div className="hero-card-container">
          {/* Main card profile image pointing to your public asset */}
          <img 
            src="/portfolioimage.png" 
            alt="Kiran Kumar - Profile Image" 
            className="profile-image"
            onClick={() => setShowIntro(true)}
            title="Click to introduce yourself!"
          />

          <div
            className="hero-card"
            style={{ transform: `rotateY(${tilt.x}deg) rotateX(${-tilt.y}deg)` }}
          >
            <div className="card-layer layer-back" />
            <div className="card-layer layer-mid" />
            <div className="card-layer layer-front">
              <div className="card-content">
                <span>Web Creator</span>
                <h2>Full-Stack<br />Developer</h2>
                <p>Building beautiful, functional, and interactive web applications with modern technologies and creative design.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {showIntro && (
        <div className="intro-modal-overlay" onClick={() => setShowIntro(false)}>
          <div className="intro-modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setShowIntro(false)}>×</button>
            <div className="modal-content">
              {/* Profile image inside the modal updated to match */}
              <img src="/portfolioimage.png" alt="Kiran Kumar" className="modal-profile-image" />
              <h2>Hi, I'm Kiran Kumar! 👋</h2>
              <p>I'm a passionate Full-Stack Web Developer and AI enthusiast currently pursuing my Bachelor's degree in Computer Science at SRM University AP with specializations in Artificial Intelligence and MERN Stack Development.</p>
              <p><strong>My Journey:</strong></p>
              <ul className="intro-list">
                <li>💻 Building web applications with React, Node.js, Express, and MongoDB</li>
                <li>🤖 Exploring AI and machine learning with Python</li>
                <li>🎨 Creating immersive 3D experiences with Three.js</li>
                <li>📱 Designing responsive and user-friendly interfaces</li>
                <li>🏥 Developing real-world solutions like telemedicine platforms</li>
              </ul>
              <p><strong>Skills:</strong> JavaScript, Python, Django, React, Node.js, MongoDB, SQL, WebRTC, OpenCV, and more.</p>
              <p>I'm always eager to learn new technologies and collaborate on exciting projects. Feel free to reach out!</p>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default Hero