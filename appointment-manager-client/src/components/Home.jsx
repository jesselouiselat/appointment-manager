import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <section className="flex flex-col h-screen justify-center items-center bg-gray-50">
      <h1 className="text-4xl font-bold mb-10 text-gray-800">
        Appointment Manager
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-80">
        <button
          onClick={() => navigate("/appointment")}
          className="bg-gray-200  font-mono text-gray-800 px-6 py-3 rounded shadow hover:bg-gray-300"
        >
          Book Appointment
        </button>

        <button
          onClick={() => navigate("/admin")}
          className="bg-gray-200 font-mono text-gray-800 px-6 py-3 rounded shadow hover:bg-gray-300"
        >
          Admin Dashboard
        </button>

        <button
          onClick={() => navigate("/login")}
          className="bg-gray-200 font-mono text-gray-800 px-6 py-3 rounded shadow hover:bg-gray-300"
        >
          Login
        </button>

        <button
          onClick={() => navigate("/register")}
          className="bg-gray-200 font-mono text-gray-800 px-6 py-3 rounded shadow hover:bg-gray-300"
        >
          Register
        </button>
      </div>
    </section>
  );
}
