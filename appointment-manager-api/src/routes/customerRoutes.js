import express from "express";
import {
  getCustomerAppointment,
  addCustomerAppointment,
  editCustomerAppointment,
  deleteCustomerAppointment,
} from "../controllers/customerController.js";

const router = express.Router();

router.get("/getCustomerAppointment", getCustomerAppointment);

router.post("/addCustomerAppointment", addCustomerAppointment);

router.put("/editCustomerAppointment/:id", editCustomerAppointment);
router.delete("/deleteCustomerAppointment/:id", deleteCustomerAppointment);

export default router;
