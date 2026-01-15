import express from "express";
import encounterRoutes from "./routes/encounters.routes";
import auditRoutes from "./routes/audit.routes";
import { jwtAuth } from "./middleware/jwt.middleware";
import { secureLogger } from "./middleware/logger.middleware";
import authRoutes from "./routes/auth.routes.js";

const app = express();
app.use(express.json());
app.use(secureLogger);
app.use(jwtAuth);
app.use("/encounters", encounterRoutes);
app.use("/audit", auditRoutes);
app.use("/auth", authRoutes);

export default app;