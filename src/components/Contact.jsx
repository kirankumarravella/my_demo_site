const contacts = [
  {
    label: 'Mobile',
    value: '7093189957',
    href: 'tel:+917093189957',
    icon: (
      <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.11-.27 11.36 11.36 0 003.55.56 1 1 0 011 1v3.5a1 1 0 01-1 1A17 17 0 013 5a1 1 0 011-1h3.5a1 1 0 011 1 11.36 11.36 0 00.56 3.55 1 1 0 01-.27 1.11l-2.2 2.2z" fill="currentColor" />
      </svg>
    )
  },
  {
    label: 'Gmail',
    value: 'ravellakirankumar6@gmail.com',
    href: 'https://mail.google.com/mail/?view=cm&fs=1&to=ravellakirankumar6@gmail.com',
    icon: (
      <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M20 4H4a2 2 0 00-2 2v12a2 2 0 002 2h16a2 2 0 002-2V6a2 2 0 00-2-2zm0 2l-8 5-8-5h16zm0 12H4V8l8 5 8-5v10z" fill="currentColor" />
      </svg>
    )
  },
  {
    label: 'LinkedIn',
    value: 'https://www.linkedin.com/in/kirankumarravella',
    href: 'https://www.linkedin.com/in/kirankumarravella',
    icon: (
      <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M4.98 3.5a2.5 2.5 0 11-.01 5 2.5 2.5 0 01.01-5zM2 21h5V8H2v13zM9 8h4.5v1.75H14a2.45 2.45 0 012.5-2.25C19.75 7.5 21 8.83 21 11.4V21h-5v-8.75c0-1.5-.5-2.25-1.75-2.25-1 0-1.6.67-1.85 1.32-.1.25-.12.6-.12.95V21H9V8z" fill="currentColor" />
      </svg>
    )
  },
  {
    label: 'GitHub',
    value: 'https://github.com/kirankumarravella',
    href: 'https://github.com/kirankumarravella',
    icon: (
      <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M12 2a10 10 0 00-3.16 19.5c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.1-1.47-1.1-1.47-.9-.62.07-.61.07-.61 1 .08 1.53 1.03 1.53 1.03.9 1.54 2.37 1.1 2.95.84.09-.65.35-1.1.64-1.35-2.22-.25-4.56-1.12-4.56-4.96 0-1.1.39-2 1.03-2.7-.1-.26-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.03A9.56 9.56 0 0112 6.8c.85 0 1.71.12 2.5.35 1.9-1.3 2.74-1.03 2.74-1.03.55 1.38.2 2.39.1 2.65.64.72 1.03 1.62 1.03 2.7 0 3.85-2.34 4.7-4.57 4.95.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0012 2z" fill="currentColor" />
      </svg>
    )
  }
]

function Contact() {
  return (
    <section id="contact" className="section glass-panel">
      <div className="section-header">
        <h2>Contact</h2>
        <p>Ready to collaborate on a new project or explore how your ideas can take shape in 3D.</p>
      </div>
      <div className="contact-grid">
        {contacts.map((contact) => (
          <div key={contact.label} className="contact-card">
            <div className="contact-item">
              <span className="contact-icon">{contact.icon}</span>
              <div>
                <h3>{contact.label}</h3>
                <p>{contact.value}</p>
              </div>
            </div>
            <a
              className="contact-button"
              href={contact.href}
              target="_blank"
              rel="noreferrer"
            >
              {contact.label === 'Mobile' ? 'Call' : contact.label === 'Gmail' ? 'Write' : 'Open'}
            </a>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Contact
