import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../api/AxiosInstance";

export default function Login() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const [logInDetails, setLogInDetails] = useState({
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
    setLogInDetails((prev) => ({
      ...prev,
      [name]: value,
    }));
    setError(null);
  }

  async function handleSubmit(event) {
    event.preventDefault();

    try {
      const res = await axiosInstance.post(
        "/appointment-manager/auth/login",
        logInDetails,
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
      <h1 className="text-4xl font-bold m-5">Login</h1>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        {/* Email */}
        <input
          name="email"
          type="email"
          placeholder="Email"
          value={logInDetails.email}
          onChange={handleChange}
          required
          className="border p-2 rounded"
        />

        {/* Password */}
        <input
          name="password"
          type="password"
          placeholder="Password"
          value={logInDetails.password}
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
          Login
        </button>
      </form>

      <p className="mt-4 text-sm">
        Don’t have an account?{" "}
        <button
          onClick={() => navigate("/register")}
          className="text-indigo-600 underline"
        >
          Register
        </button>
      </p>
    </section>
  );
}
