import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { login } from "../services/api";

export default function Login() {
  const navigate = useNavigate();
  const [msg, setMsg] = useState("");
  const [form, setForm] = useState({ email: "", password: "" });

  function handleChange(e: any) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleLogin(e: any) {
    e.preventDefault();
    setMsg("");

    try {
      const res = await login(form);

      // Save token
      localStorage.setItem("token", res.access_token);

      // ⭐ NEW: Save email too
      localStorage.setItem("email", form.email);

      navigate("/chat");
    } catch {
      setMsg("Invalid credentials");
    }
  }

  return (
    <div className="p-10 max-w-md mx-auto">
      <h2 className="text-2xl font-semibold mb-4">Login</h2>

      {msg && <p className="text-red-500 mb-3">{msg}</p>}

      <form onSubmit={handleLogin}>
        <input
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          className="border p-2 w-full mb-3 rounded"
        />

        <input
          name="password"
          placeholder="Password"
          type="password"
          value={form.password}
          onChange={handleChange}
          className="border p-2 w-full mb-3 rounded"
        />

        <button className="bg-indigo-600 text-white w-full py-2 rounded">
          Login
        </button>
      </form>

      <p className="mt-4 text-sm">
        No account? <Link to="/signup">Signup</Link>
      </p>
    </div>
  );
}
