
import dotenv from "dotenv";
dotenv.config();

import express from "express";
<<<<<<< HEAD
import cookieParser from "cookie-parser";
import cors from "cors";

import connectToDB from "./config/db/connectToDB.js";
import errorMiddleware from "./middlewares/errorMiddleware.js";
import authRoutes from "./routes/authRoutes.js";
import freelancerRoutes from "./routes/freelancerRoutes.js";
import projectRoutes from "./routes/projectRoutes.js";
=======
import connectToDB from "./config/db/connectToDB.js";
import errorMiddleware from "./middlewares/errorMiddleware.js";
import authRoutes from "./routes/authRoutes.js";
import freelancerRoutes from "./routes/freelancerRoutes.js"
import cookieParser from "cookie-parser"
>>>>>>> 388278c41405842bda592dfa327c6c1388a679d1

const app = express();

connectToDB(); // Connecting to database

// Adding global middlewares
<<<<<<< HEAD
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use(express.json());
app.use(cookieParser());

app.get("/health", (req, res) => {
  res.send({ success: true, message: "Server is Running Perfectly!" });
});

// Adding routes
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/freelancer", freelancerRoutes);
app.use("/api/v1/projects", projectRoutes);

// Error Middleware
=======
app.use(express.json());
app.use(cookieParser())
app.use(errorMiddleware);

app.get("/health", (req, res) => {
    res.send({ success: true, message: "Server is Running Perfectly!" });
});

app.use("/api/v1/auth", authRoutes);

>>>>>>> 388278c41405842bda592dfa327c6c1388a679d1
app.use(errorMiddleware);

const PORT = process.env.PORT || 4400;

app.listen(PORT, () => {
<<<<<<< HEAD
  console.log(`Server Started
=======
    console.log(`Server Started
>>>>>>> 388278c41405842bda592dfa327c6c1388a679d1
Access at: http://localhost:${PORT}/health`);
});
