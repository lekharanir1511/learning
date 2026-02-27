const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

// ✅ Middleware
app.use(cors());
app.use(express.json());

// ✅ Import Routes
const enrolledRoutes = require("./server/routes/enrolledRoutes");
const blogRoutes = require("./server/routes/blogRoutes");
const noteRoutes = require("./server/routes/noteRoutes");
const scheduleRoutes = require("./server/routes/scheduleRoutes");
const authRoutes = require("./server/routes/authRoutes");

// ✅ Use Routes (DO NOT REMOVE ANY)
app.use("/api/enrolled", enrolledRoutes);
app.use("/api/blogs", blogRoutes);
app.use("/api/notes", noteRoutes);
app.use("/api/schedule", scheduleRoutes);
app.use("/api/auth", authRoutes);   // ✅ Added properly

// ✅ MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/vaclms", {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log("✅ MongoDB Connected"))
.catch(err => console.log("❌ MongoDB Error:", err));

// ✅ Check DB Name
mongoose.connection.once("open", () => {
  console.log("📦 Connected to DB:", mongoose.connection.name);
});

// ✅ Start Server
app.listen(5000, () => {
  console.log("🚀 Server running on port 5000");
});