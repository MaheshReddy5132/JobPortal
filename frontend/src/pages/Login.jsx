import { Link } from 'react-router-dom'

function Login() {
  return (
    <main className="auth-page">
      <section className="auth-panel">
        <div className="auth-copy">
          <p className="eyebrow">Welcome back</p>
          <h2>Login to Your Account</h2>
          <p>Sign in to view open positions, save jobs, and manage your profile.</p>
        </div>

        <form className="auth-form">
          <label>
            Email address
            <input type="email" placeholder="you@example.com" />
          </label>
          <label>
            Password
            <input type="password" placeholder="Enter your password" />
          </label>
          <div className="form-row">
            <label className="inline-checkbox">
              <input type="checkbox" /> Remember me
            </label>
            <button type="button" className="link-button">
              Forgot password?
            </button>
          </div>
          <button type="button" className="button-primary">
            Login
          </button>
          <p className="auth-footer">
            New to JobPortal?{' '}
            <Link to="/register" className="link-button">
              Register
            </Link>
          </p>
        </form>
      </section>
    </main>
  )
}

export default Login
