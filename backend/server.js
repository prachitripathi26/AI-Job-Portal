import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import jobRoutes from "./routes/jobRoutes.js";
import aiRoutes from "./routes/aiRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import applyRoutes from "./routes/applyRoutes.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/jobs", jobRoutes);
app.use("/api/ai", aiRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/apply", applyRoutes);

app.get("/", (req, res) => {
  res.send("AI Job Portal Running");
});

mongoose.connect("mongodb+srv://jobportal:job123@cluster0.44vxpaq.mongodb.net/aijobportal")
.then(() => console.log("MongoDB Atlas Connected"))
.catch((err) => console.log(err));

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
