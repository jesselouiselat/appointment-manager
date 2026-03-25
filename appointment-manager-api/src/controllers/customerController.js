import CustomerAppointment from "../models/CustomerAppointment.js";
import { validateDate, validateContactNumber } from "../utils/validators.js";

export const getCustomerAppointment = async (req, res) => {
  try {
    const allCustomers = await CustomerAppointment.findAll();
    res.json(allCustomers);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

export const addCustomerAppointment = async (req, res) => {
  try {
    const { firstName, lastName, contactNumber, date, time } = req.body;

    const dateError = validateDate(date);
    if (dateError) return res.status(400).json({ message: dateError });

    const contactNumberError = validateContactNumber(contactNumber);
    if (contactNumberError)
      return res.status(400).json({ message: contactNumberError });

    const newCustomer = await CustomerAppointment.create({
      firstName,
      lastName,
      contactNumber,
      date,
      time,
    });

    res.status(201).json({
      message: `Appointment for ${newCustomer.firstName} is added successfully.`,
      customer: newCustomer,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
    console.log(error);
  }
};

export const editCustomerAppointment = async (req, res) => {
  try {
    const { id } = req.params;
    const { firstName, lastName, contactNumber, date, time, status } = req.body;

    const customer = await CustomerAppointment.findOne({ where: { id } });
    if (!customer) {
      return res.status(404).json({ message: "Customer not found." });
    }

    const dateError = validateDate(date);
    if (dateError) return res.status(400).json({ message: dateError });

    const contactNumberError = validateContactNumber(contactNumber);
    if (contactNumberError)
      return res.status(400).json({ message: contactNumberError });

    await customer.update({
      firstName,
      lastName,
      contactNumber,
      date,
      time,
      status,
    });

    res
      .status(200)
      .json({ message: "Customer updated successfully.", customer });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

export const deleteCustomerAppointment = async (req, res) => {
  try {
    const { id } = req.params;

    const customer = await CustomerAppointment.findOne({ where: { id } });

    if (!customer) {
      return res.status(404).json({ message: "No Customer found" });
    }

    await customer.destroy();

    res.status(200).json({ message: "Customer removed successfully." });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
