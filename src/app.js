import express from "express";
import cors from "cors";
import cookieparter from "cookie-parser";
const app = express();

app.use(
  cors({
    origin: process.env.CORS_ORIGIN,
    credentials: true,
  })
);

//common middleware

app.use(express.json({ limit: "16kb" }));
app.use(express.urlencoded({ extended: true, limit: "16kb" }));
app.use(express.static("public"));
app.use(cookieparter());

//import routes
import healthcheckRouter from "./routes/healthCheckRoutes.js";
import userRegister from "./routes/user.routes.js";
import { errorHandler } from "./middlewares/error.middleware.js";

//routes

app.use("/api/v1/healthcheck", healthcheckRouter);
app.use("/api/v1/users", userRegister);
app.use(errorHandler);

export { app };
