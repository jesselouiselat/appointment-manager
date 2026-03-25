import express from "express";
import customerRoutes from "./src/routes/customerRoutes.js";
import authRoutes from "./src/routes/authRoutes.js";
import cors from "cors";

const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);

app.use(express.json());

app.use("/appointment-manager/appointment", customerRoutes);
app.use("/appointment-manager/auth", authRoutes);

app.get("/test", (req, res) => {
  console.log("Working!");
  res.send("Route is working!");
});

export default app;
