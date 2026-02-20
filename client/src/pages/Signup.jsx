import { useState } from "react";
import axios from "../services/axiosInstance";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

export default function Signup() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("/auth/signup", form);
      toast.success("Account Created");
      navigate("/dashboard");
    } catch {
      toast.error("Signup Failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-10 rounded shadow w-96"
      >
        <h2 className="text-xl font-semibold mb-6 text-center">
          Create Account
        </h2>

        <input
          placeholder="Name"
          className="w-full border p-2 mb-4 rounded"
          onChange={(e) =>
            setForm({ ...form, name: e.target.value })
          }
        />

        <input
          placeholder="Email"
          className="w-full border p-2 mb-4 rounded"
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full border p-2 mb-4 rounded"
          onChange={(e) =>
            setForm({ ...form, password: e.target.value })
          }
        />

        <button className="w-full bg-indigo-600 text-white py-2 rounded">
          Signup
        </button>
      </form>
    </div>
  );
}