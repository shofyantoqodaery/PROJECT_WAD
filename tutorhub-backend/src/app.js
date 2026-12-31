import express from "express";
import cors from "cors";
import { config } from "./config.js";
import { requireAuth } from "./middleware/requireAuth.js";
import { errorHandler, notFound } from "./middleware/errorHandler.js";
import authRoutes from "./routes/auth.js";
import mentorRoutes from "./routes/mentors.js";
import articleRoutes from "./routes/articles.js";
import bookingRoutes from "./routes/bookings.js";
import savedRoutes from "./routes/saved.js";
import todoRoutes from "./routes/todos.js";

export const app = express();

app.disable("x-powered-by");
app.use(cors({ origin: config.corsOrigin }));
app.use(express.json());

// Publik
app.get("/api/health", (req, res) => res.json({ status: "ok" }));
app.use("/api/auth", authRoutes);
app.use("/api/mentors", mentorRoutes);
app.use("/api/articles", articleRoutes);

// Wajib login
app.get("/api/profile", requireAuth, (req, res) => res.json(req.user));
app.use("/api/saved", requireAuth, savedRoutes);
app.use("/api/bookings", requireAuth, bookingRoutes);
app.use("/api/todos", requireAuth, todoRoutes);

app.use(notFound);
app.use(errorHandler);
