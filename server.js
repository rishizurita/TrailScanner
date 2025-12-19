import cors from "cors";
import express from "express";
import authRoutes from "./src/auth.js";
import eventRoutes from "./src/eventRoutes.js";
import connectDB from "./src/index.js";

const app = express();
const port = 3000;

connectDB();

app.use(cors());
app.use(express.json());

app.use("/auth", authRoutes);
app.use("/events", eventRoutes);
app.listen(port, () => console.log(`Server running on port ${port}`));
