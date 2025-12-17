// src/components/Navbar.tsx
import { Link, NavLink, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <header className="sticky top-0 bg-white border-b shadow-sm z-10">
      <div className="max-w-6xl mx-auto h-14 flex items-center justify-between px-4">
        <Link to="/" className="text-lg font-semibold">
          MindMate
        </Link>

        <nav className="flex gap-4 text-sm">
          <NavLink to="/">Home</NavLink>

          {token && (
            <>
              <NavLink to="/chat">Chat</NavLink>
              <NavLink to="/analyze">Analyze</NavLink>
              <NavLink to="/profile">Profile</NavLink>
            </>
          )}

          {!token ? (
            <>
              <NavLink to="/login">Login</NavLink>
              <NavLink to="/signup">Signup</NavLink>
            </>
          ) : (
            <button onClick={logout} className="text-red-500">
              Logout
            </button>
          )}
        </nav>
      </div>
    </header>
  );
}
