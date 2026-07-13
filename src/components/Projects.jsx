function Projects() {
  const projects = [
    {
      title: 'TravelX - Tour & Travel Web App',
      link: 'TravelX',
      description: [
        'Designed a travel booking platform enabling users to explore, book, and manage tours.',
        'Integrated secure Razorpay payments with a smooth checkout process.',
        'Built role-based login using JWT and responsive UI for all devices.',
        'Implemented dashboards, validation, and routing for an enhanced user experience.',
        'Developed with the MERN stack (React, Node.js, Express, MongoDB Atlas).'
      ]
    },
    {
      title: 'YUM BITES - A Recipe App',
      link: 'Yum Bites',
      description: [
        'Created a recipe management app with CRUD features to explore and save meal ideas.',
        'Built a dynamic UI using React and external APIs for real-time data.',
        'Focused on seamless UX and mobile-friendly design.'
      ]
    },
    {
      title: '3D Portfolio - Personal Showcase',
      link: '3D Portfolio',
      description: [
        'Developed an interactive 3D portfolio using Three.js and React for immersive web experience.',
        'Implemented advanced 3D animations, camera controls, and model interactions.',
        'Created responsive design that works seamlessly across all devices and screen sizes.',
        'Integrated smooth scrolling, parallax effects, and dynamic lighting for visual appeal.',
        'Showcased projects, skills, and experience with engaging 3D visual storytelling.'
      ]
    },
    {
      title: 'Doctor Online - Telemedicine Platform',
      link: 'Doctor Online',
      description: [
        'Built a comprehensive telemedicine platform connecting patients with healthcare professionals.',
        'Implemented real-time video consultation using WebRTC and Socket.io for seamless communication.',
        'Created appointment scheduling system with automatic notifications and reminders.',
        'Integrated secure prescription management and medical history tracking features.',
        'Developed with MERN stack ensuring HIPAA compliance and data security standards.'
      ]
    },
    {
      title: 'Vegetable Inventory Shop - Python',
      link: 'Inventory Shop',
      description: [
        'Developed a comprehensive inventory management system for vegetable retail shops using Python.',
        'Implemented real-time stock tracking, automated reordering alerts, and supplier management.',
        'Created user-friendly interface for product catalog, pricing, and sales transactions.',
        'Integrated database management for inventory records, sales history, and customer information.',
        'Features include reporting, analytics dashboard, and barcode scanning capabilities.'
      ]
    },
    {
      title: 'License Plate Detection - OpenCV',
      link: 'Plate Detection',
      description: [
        'Built an advanced license plate detection system using OpenCV and Python for vehicle identification.',
        'Implemented image processing techniques including edge detection and contour analysis.',
        'Trained and integrated machine learning models for accurate character recognition and OCR.',
        'Created real-time detection pipeline from camera feed or image input with high accuracy.',
        'Applicable for traffic monitoring, parking systems, and vehicle security applications.'
      ]
    }
  ]

  return (
    <section id="projects" className="section">
      <div className="section-header">
        <h2>Projects</h2>
        <p>Projects built with MERN stack focusing on user experience, scalability, and modern design.</p>
      </div>
      <div className="project-grid">
        {projects.map((project) => (
          <div key={project.title} className="project-card">
            <div className="project-header">
              <h3>{project.title}</h3>
              {project.link && <a href="#" className="project-link">{project.link}</a>}
            </div>
            <ul className="project-list">
              {project.description.map((desc, idx) => (
                <li key={idx}>{desc}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Projects
