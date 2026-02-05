import { Link } from "react-router-dom";

export default function Register() {
  return (
    <div className="auth-container">
      <h2>Register</h2>

      <form className="auth-form">
        <input type="text" placeholder="Full Name" required />
        <input type="email" placeholder="Email" required />
        <input type="password" placeholder="Password" required />
        <input type="password" placeholder="Confirm Password" required />

        <button type="submit" className="btn-primary">
          Create Account
        </button>
      </form>
        <br></br>
      <p>
        Already have an account?{" "}
        <Link to="/login">Login</Link>
      </p>
    </div>
  );
}
