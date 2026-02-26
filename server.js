const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

// ✅ Middleware
app.use(cors());
app.use(express.json());

// ✅ Routes
const enrolledRoutes = require("./routes/enrolledRoutes");
const blogRoutes = require("./routes/blogRoutes");

// ✅ Use Routes
app.use("/api/enrolled", enrolledRoutes);
app.use("/api/blogs", blogRoutes);

// ✅ MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/vaclms")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

// ✅ Start Server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});