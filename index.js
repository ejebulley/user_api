import express from "express";
import userRoutes from "./routes/user_routes.js";

const app = express();
app.use(express.json());
app.use(userRoutes);

app.use((err, req, res, next) => {
  res.status(500).json({ success: false, message: err.message });
});

app.listen(3001, () => console.log("Server running on port 3001"));