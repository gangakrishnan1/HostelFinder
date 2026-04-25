import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useWishlist } from "../../context/WishlistContext";

export default function Navbar() {
  const { isAuthenticated, role, logout, user } = useAuth();
  const { wishlist } = useWishlist();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary sticky-top shadow-sm">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">
          HostelHub
        </Link>

        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarContent">
          <span className="navbar-toggler-icon" />
        </button>

        <div className="collapse navbar-collapse" id="navbarContent">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0 gap-lg-2 align-items-lg-center">
            <li className="nav-item"><NavLink className="nav-link" to="/">Home</NavLink></li>
            <li className="nav-item"><NavLink className="nav-link" to="/about">About</NavLink></li>
            <li className="nav-item"><NavLink className="nav-link" to="/contact">Contact</NavLink></li>
            <li className="nav-item"><NavLink className="nav-link" to="/hostels">Hostels</NavLink></li>
            {isAuthenticated && <li className="nav-item"><NavLink className="nav-link" to="/bookings">Bookings</NavLink></li>}
            {isAuthenticated && <li className="nav-item"><NavLink className="nav-link" to="/wishlist">Wishlist ({wishlist.length})</NavLink></li>}
            {role === "admin" && <li className="nav-item"><NavLink className="nav-link" to="/admin/dashboard">Admin</NavLink></li>}

            {!isAuthenticated ? (
              <>
                <li className="nav-item"><NavLink className="btn btn-light btn-sm mt-1 px-3" to="/login">Login</NavLink></li>
                <li className="nav-item"><NavLink className="btn btn-outline-light btn-sm mt-1 px-3" to="/register">Register</NavLink></li>
              </>
            ) : (
              <li className="nav-item d-flex align-items-center gap-2 text-white ms-lg-2">
                <small>{user?.firstName || "User"}</small>
                <span className="badge bg-light text-primary text-uppercase">{role || "user"}</span>
                <button className="btn btn-outline-light btn-sm" onClick={handleLogout}>Logout</button>
              </li>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}
