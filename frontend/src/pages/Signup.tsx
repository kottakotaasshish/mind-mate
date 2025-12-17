import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../services/api";

export default function Signup() {
  const navigate = useNavigate();
  const [msg, setMsg] = useState("");
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
  });

  function handleChange(e: any) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSignup(e: any) {
    e.preventDefault();
    setMsg("");

    try {
      const res = await api.post("/auth/signup", form);
      localStorage.setItem("token", res.data.access_token);
      navigate("/chat");
    } catch (err) {
      setMsg("Signup failed. Email may already exist.");
      console.error(err);
    }
  }

  return (
    <div className="p-10 max-w-md mx-auto">
      <h2 className="text-2xl font-semibold mb-4">Sign Up</h2>

      {msg && <p className="mb-3 text-red-500">{msg}</p>}

      <form onSubmit={handleSignup}>
        <input
          type="text"
          name="username"
          placeholder="Username"
          value={form.username}
          onChange={handleChange}
          className="border p-2 w-full mb-3 rounded"
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          className="border p-2 w-full mb-3 rounded"
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          className="border p-2 w-full mb-3 rounded"
        />

        <button className="bg-indigo-600 text-white w-full py-2 rounded">
          Sign Up
        </button>
      </form>
    </div>
  );
}
