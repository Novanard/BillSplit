import express from "express";
import healthRoutes from "./routes/health.js";
import apartments from "./routes/apartments.js";
import authRoutes from "./routes/auth.js";
import { notFound, errorHandler } from "./middleware/errors.js";

const app = express();
app.use(express.json());

app.use("/api/health", healthRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/apartments", apartments);

// These two must come after all the routes.
app.use(notFound);
app.use(errorHandler);

export default app;
