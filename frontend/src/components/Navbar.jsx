import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <header>
      <div className="logo">
        <span>DentalScreen</span>
      </div>

      <div className="header-right">
        <Link to="/login" className="btn-login">
          Log In
        </Link>
      </div>
    </header>
  );
}
