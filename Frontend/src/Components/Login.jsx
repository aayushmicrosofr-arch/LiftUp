
import './Login.css'

function Login() {
  return (
    <div className="login-container">

      <div className="login-box">

        <h1>Welcome Back</h1>
        <p>Continue your fitness journey with LiftUp.</p>

        <form>
          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
          />

          <button type="submit">Login</button>
        </form>

        <p className="register-text">
          Don't have an account? <a href="#register">Create Account</a>
        </p>

        <a href="/" className="back-home">Back to Home</a>

      </div>

    </div>
  )
}

export default Login
