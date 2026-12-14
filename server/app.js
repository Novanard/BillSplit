import express from "express";
import healthRoutes from "./routes/health.js";

const app = express();
app.use(express.json());
app.use("/api/health", healthRoutes);

export default app;
