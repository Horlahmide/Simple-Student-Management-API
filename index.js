import express from "express";
import studentRoutes from "./routes/route.js";

const app = express();
const PORT = 4000;

// Middleware to parse JSON request bodies
app.use(express.json());

// Student API routes
app.use("/api/students", studentRoutes);

// Root route health check
app.get("/", (req, res) => {
  res.status(200).send("Hello from Node.js server");
});

// Start server on TCP PORT
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
