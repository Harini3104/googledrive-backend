import dotenv from "dotenv";
dotenv.config();
import app from "./src/app.js";
import connectDB from "./src/config/db.js";
import fileRoutes from "./src/api/file.routes.js";
import authRoutes from "./src/api/auth.routes.js";

app.use("/api/files", fileRoutes);
app.use("/api/auth", authRoutes);

connectDB();

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
