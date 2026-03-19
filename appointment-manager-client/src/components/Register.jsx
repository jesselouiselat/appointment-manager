import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../api/AxiosInstance";

export default function Register() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const [registerDetails, setRegisterDetails] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState(null);

  // redirect if already logged in
  useEffect(() => {
    if (token) {
      navigate("/admin");
    }
  }, []);

  function handleChange(event) {
    const { name, value } = event.target;
    setRegisterDetails((prev) => ({
      ...prev,
      [name]: value,
    }));
    setError(null);
  }

  async function handleSubmit(event) {
    event.preventDefault();

    try {
      const res = await axiosInstance.post(
        "/appointment-manager/auth/register",
        registerDetails,
      );

      const token = res.data.token;
      localStorage.setItem("token", token);

      navigate("/admin");
    } catch (error) {
      if (error.response) {
        console.log(error.response.data.message);
        setError(error.response.data.message);
      }
      console.error(error);
    }
  }

  return (
    <section className="flex flex-col h-screen justify-center items-center">
      <h1 className="text-4xl font-bold m-5">Register</h1>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        {/* Email */}
        <input
          name="email"
          type="email"
          placeholder="Email"
          value={registerDetails.email}
          onChange={handleChange}
          required
          className="border p-2 rounded"
        />

        {/* Password */}
        <input
          name="password"
          type="password"
          placeholder="Password"
          value={registerDetails.password}
          onChange={handleChange}
          required
          className="border p-2 rounded"
        />

        {/* Error */}
        {error && <p className="text-red-500 text-sm text-center">{error}</p>}

        <button
          type="submit"
          className="bg-indigo-600 text-white px-4 py-2 rounded"
        >
          Sign Up
        </button>
      </form>

      <p className="mt-4 text-sm">
        Already have an account?{" "}
        <button
          onClick={() => navigate("/login")}
          className="text-indigo-600 underline"
        >
          Log in
        </button>
      </p>
    </section>
  );
}
