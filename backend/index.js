import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import cors from "cors";
import noteRoutes from "./routes/note.route.js";

dotenv.config();
const app = express();
const port = process.env.PORT || 4002;

// Database Connection Code
mongoose
  .connect(process.env.MONGO_URL, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch((error) => console.log("❌ Error connecting to MongoDB:", error));

// Middleware
app.use(express.json());
app.use(cors());

// Routes
app.use("/api/v1/noteapp", noteRoutes);

// Start Server
app.listen(port, () => {
  console.log(`🚀 Server is running on port ${port}`);
});
