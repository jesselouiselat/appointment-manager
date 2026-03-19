import { DataTypes } from "sequelize";
import sequelize from "../configs/db.js";

const CustomerAppointment = sequelize.define(
  "Customer Appointment",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },

    firstName: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    lastName: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    contactNumber: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    date: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },

    time: {
      type: DataTypes.TIME,
      allowNull: false,
    },
    status: {
      type: DataTypes.ENUM("completed", "cancelled", "pending"),
      defaultValue: "pending",
      allowNull: false,
    },
  },
  { tableName: "customer_appointment", timestamps: true },
);

export default CustomerAppointment;
