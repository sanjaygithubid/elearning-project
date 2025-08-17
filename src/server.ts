
import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import { env } from "./config/env.js";
import { logger } from "./utils/logger.js";
import { syncDb } from "./models/index.js";
import authRoutes from "./route/authRoutes.js";
import courseRoutes from "./route/courseRoutes.js";
import { errorHandler } from "./middleware/errorMiddleware.js";

const app = express();

// Middlewares
app.use(helmet());
app.use(cors());
app.use(express.json());
if (process.env.NODE_ENV !== "test") app.use(morgan("dev"));

// Trust proxy if behind a reverse proxy
app.set("trust proxy", 1);

// Routes
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/courses", courseRoutes);

// Error handler
app.use(errorHandler);

const PORT = Number(env.PORT);

const start = async () => {
  try {
    await syncDb(false); // force=true to reset DB
    app.listen(PORT, () => {
      logger.info(`Server running on http://localhost:${PORT}`);
      console.log(`✅ Server running on http://localhost:${PORT}`);
    });
  } catch (err) {
    logger.error("Failed to start server", err);
    process.exit(1);
  }
};

start();
