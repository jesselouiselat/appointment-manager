import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../api/AxiosInstance";

export default function Admin() {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [appointmentSchedule, setAppointmentSchedule] = useState([]);
  const token = localStorage.getItem("token");

  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    contactNumber: "",
    date: "",
    time: "",
    status: "",
  });

  const [search, setSearch] = useState("");
  const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });

  // Auth and redirection
  useEffect(() => {
    if (!token) {
      navigate("/login");
    }
  }, [token, navigate]);

  function logout() {
    localStorage.removeItem("token");

    navigate("/");
  }
  // Get customer appointment data

  useEffect(() => {
    (async () => {
      try {
        const res = await axiosInstance.get(
          "/appointment-manager/appointment/getCustomerAppointment",
        );
        setAppointmentSchedule(res.data);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  // Delete customer appointment data

  async function handleDelete(id) {
    if (!window.confirm("Delete this appointment?")) return;

    try {
      await axiosInstance.delete(
        `/appointment-manager/appointment/deleteCustomerAppointment/${id}`,
      );

      setAppointmentSchedule((prev) => prev.filter((item) => item.id !== id));
    } catch (error) {
      console.log(error);
    }
  }
  // Edit customer appointment data
  function handleChange(e) {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function handleEdit(item) {
    setEditingItem(item);

    setFormData({
      firstName: item.firstName,
      lastName: item.lastName,
      contactNumber: item.contactNumber,
      date: item.date,
      time: item.time,
      status: item.status,
    });
  }

  async function handleUpdate(e) {
    e.preventDefault();

    try {
      const res = await axiosInstance.put(
        `/appointment-manager/appointment/editCustomerAppointment/${editingItem.id}`,
        formData,
      );

      setAppointmentSchedule((prev) =>
        prev.map((item) =>
          item.id === editingItem.id ? res.data.customer : item,
        ),
      );

      setEditingItem(null);

      setFormData({
        firstName: "",
        lastName: "",
        contactNumber: "",
        date: "",
        time: "",
        status: "",
      });
    } catch (err) {
      console.log(err);
    }
  }

  // Data filter

  const filteredData = appointmentSchedule.filter((item) => {
    const query = search.toLowerCase();
    return (
      item.firstName.toLowerCase().includes(query) ||
      item.lastName.toLowerCase().includes(query) ||
      item.contactNumber.toLowerCase().includes(query) ||
      item.date.toLowerCase().includes(query) ||
      item.time.toLowerCase().includes(query) ||
      item.status.toLowerCase().includes(query)
    );
  });

  // Sort data
  function handleSort(key) {
    let direction = "asc";
    if (sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    }
    setSortConfig({ key, direction });
  }

  const sortedData = [...filteredData].sort((a, b) => {
    if (!sortConfig.key) return 0;

    const valA = a[sortConfig.key];
    const valB = b[sortConfig.key];

    if (sortConfig.key.includes("date") || sortConfig.key.includes("At")) {
      return sortConfig.direction === "asc"
        ? new Date(valA) - new Date(valB)
        : new Date(valB) - new Date(valA);
    }

    const strA = valA?.toString().toLowerCase();
    const strB = valB?.toString().toLowerCase();

    if (strA < strB) return sortConfig.direction === "asc" ? -1 : 1;
    if (strA > strB) return sortConfig.direction === "asc" ? 1 : -1;
    return 0;
  });

  return (
    <section className="h-screen w-screen">
      <div className="flex justify-between items-center px-5">
        <h2 className="text-center m-5 font-bold">Admin Page</h2>

        <div className="flex justify-between items-center ">
          <input
            type="text"
            placeholder="Search..."
            onChange={(e) => setSearch(e.target.value)}
            className="h-9 w-75  bg-white py-1.5 pr-3 pl-1  text-gray-900 placeholder:text-gray-400 outline-1 rounded-xl  "
          />
          <button
            onClick={logout}
            className="rounded-md bg-red-600 px-3 m-5 py-2 text-sm font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
          >
            Log out
          </button>
        </div>
      </div>

      {/* Editing form for data input */}

      {editingItem && (
        <form
          onSubmit={handleUpdate}
          className="p-5 bg-gray-100 flex justify-around gap-4"
        >
          <input
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
          />
          <input
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
          />
          <input
            name="contactNumber"
            value={formData.contactNumber}
            onChange={handleChange}
          />
          <input
            name="date"
            type="date"
            value={formData.date}
            onChange={handleChange}
          />
          <input
            name="time"
            type="time"
            value={formData.time}
            onChange={handleChange}
          />

          <select value={formData.status} name="status" onChange={handleChange}>
            <option value="pending">pending</option>
            <option value="cancelled">cancelled</option>
            <option value="completed">completed</option>
          </select>

          <button type="submit" className="bg-green-600 text-white px-3 py-2">
            Update
          </button>

          <button
            type="button"
            onClick={() => setEditingItem(null)}
            className="bg-red-600 text-white px-3 py-2"
          >
            Cancel
          </button>
        </form>
      )}

      {/* Table  */}

      <div className="mx-5">
        {loading ? (
          <p>Loading...</p>
        ) : sortedData.length === 0 ? (
          <p>No appointments found</p>
        ) : (
          <table className="w-full border">
            {/* Row headers */}

            <thead>
              <tr className="bg-blue-300">
                {[
                  "firstName",
                  "lastName",
                  "contactNumber",
                  "date",
                  "time",
                  "status",
                  "createdAt",
                  "updatedAt",
                ].map((key) => (
                  <th
                    key={key}
                    onClick={() => handleSort(key)}
                    className="cursor-pointer px-4 py-2"
                  >
                    {key}
                    {sortConfig.key === key
                      ? sortConfig.direction === "asc"
                        ? " ▲"
                        : " ▼"
                      : ""}
                  </th>
                ))}
                <th>Action</th>
              </tr>
            </thead>

            {/* Table data */}

            <tbody>
              {sortedData.map((item) => (
                <tr key={item.id}>
                  <td className="border-y p-2">{item.firstName}</td>
                  <td className="border-y p-2">{item.lastName}</td>
                  <td className="border-y p-2">{item.contactNumber}</td>
                  <td className="border-y p-2">{item.date}</td>
                  <td className="border-y p-2">{item.time}</td>
                  <td className="border-y p-2">{item.status}</td>
                  <td className="border-y p-2">
                    {new Date(item.createdAt).toLocaleString()}
                  </td>
                  <td className="border-y p-2">
                    {new Date(item.updatedAt).toLocaleString()}
                  </td>
                  <td className="border-y p-2">
                    <button
                      onClick={() => handleDelete(item.id)}
                      className="text-red-500"
                    >
                      Delete
                    </button>
                    <button
                      onClick={() => handleEdit(item)}
                      className="text-blue-500 ml-2"
                    >
                      Edit
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </section>
  );
}
