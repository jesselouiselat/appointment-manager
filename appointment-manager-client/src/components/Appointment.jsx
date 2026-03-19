import { useState } from "react";
import axiosInstance from "../api/AxiosInstance.js";

export default function Appointment() {
  const [appointmentDetails, setAppointmentDetails] = useState({
    firstName: "",
    lastName: "",
    contactNumber: "",
    date: "",
    time: "",
  });

  const [message, setMessage] = useState(null);

  function handleChange(event) {
    const { name, value } = event.target;

    setAppointmentDetails((prev) => ({
      ...prev,
      [name]: value,
    }));

    setMessage(null); // clear message when typing
  }

  async function handleSubmit(event) {
    event.preventDefault();

    //  Basic validation
    if (
      !appointmentDetails.firstName ||
      !appointmentDetails.lastName ||
      !appointmentDetails.contactNumber ||
      !appointmentDetails.date ||
      !appointmentDetails.time
    ) {
      setMessage("All fields are required");
      return;
    }

    try {
      await axiosInstance.post(
        "/appointment-manager/appointment/addCustomerAppointment",
        appointmentDetails,
      );

      setMessage("Appointment successful!");

      //  Reset form
      setAppointmentDetails({
        firstName: "",
        lastName: "",
        contactNumber: "",
        date: "",
        time: "",
      });
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
          "Appointment booking failed. Please try again.",
      );
    }
  }

  return (
    <section
      id="appointment"
      className="flex flex-col h-screen justify-center items-center"
    >
      <h1 className="text-4xl font-bold m-5">Customer Appointment Page</h1>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        {/* First Name */}
        <input
          name="firstName"
          type="text"
          placeholder="First Name"
          value={appointmentDetails.firstName}
          onChange={handleChange}
          required
          className="border p-2 rounded"
        />

        {/* Last Name */}
        <input
          name="lastName"
          type="text"
          placeholder="Last Name"
          value={appointmentDetails.lastName}
          onChange={handleChange}
          required
          className="border p-2 rounded"
        />

        {/* Contact */}
        <input
          name="contactNumber"
          type="text"
          placeholder="Contact Number"
          value={appointmentDetails.contactNumber}
          onChange={handleChange}
          required
          className="border p-2 rounded"
        />

        {/* Date */}
        <input
          name="date"
          type="date"
          value={appointmentDetails.date}
          onChange={handleChange}
          required
          className="border p-2 rounded"
        />

        {/* Time */}
        <input
          name="time"
          type="time"
          min="08:00"
          max="16:00"
          value={appointmentDetails.time}
          onChange={handleChange}
          required
          className="border p-2 rounded"
        />

        {/* Message */}
        {message && (
          <p className="text-center text-sm font-medium text-blue-600">
            {message}
          </p>
        )}

        <button
          type="submit"
          className="bg-indigo-600 text-white px-4 py-2 rounded"
        >
          Submit Appointment
        </button>
      </form>
    </section>
  );
}
