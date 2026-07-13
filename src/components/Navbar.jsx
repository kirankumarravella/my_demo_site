function Navbar() {
  return (
    <header className="navbar">
      <div className="brand">
        <span className="dot"></span>
        <span>3D Portfolio</span>
      </div>
      <nav>
        <a href="#hero">Home</a>
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#resume">Resume</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>
  )
}

export default Navbar
