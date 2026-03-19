import { Sequelize } from "sequelize";
import { ENV } from "./env.js";

let sequelize;

if (ENV.NODE_ENV === "development") {
  sequelize = new Sequelize(ENV.DB_NAME, ENV.DB_USER, ENV.DB_PASS, {
    host: ENV.DB_HOST,
    port: ENV.DB_PORT,
    dialect: "postgres",
  });
} else {
  // Add production db config here
}

export default sequelize;
