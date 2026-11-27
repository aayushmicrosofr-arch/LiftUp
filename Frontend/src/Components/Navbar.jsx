import './Navbar.css'
function Navbar() {
  return (
    <nav className="navbar">

      <a href="/" className="logo">
        LIFTUP<span>.</span>
      </a>

      <div className="nav-links">
        <a href="#home">Home</a>
        <a href="#features">Features</a>
        <a href="#about">About</a>
      </div>

      <div className="nav-actions">
        <a href="#login" className="login-btn">
          Login
        </a>

        <a href="#register" className="register-btn">
          Get Started
        </a>
      </div>

    </nav>
  )
}

export default Navbar
