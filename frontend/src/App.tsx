// src/App.tsx
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";

export default function App() {
  const { pathname } = useLocation();

  const hideNavbar = pathname === "/login" || pathname === "/signup";

  return (
    <div className="min-h-screen bg-slate-50">
      {!hideNavbar && <Navbar />}
      <main className="container mx-auto px-4 py-6">
        <Outlet />
      </main>
    </div>
  );
}
