const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const enrolledRoutes = require("./routes/enrolled");

const app = express();
app.use(cors());
app.use(express.json());
app.use("/api/enrolled", enrolledRoutes);

mongoose.connect("mongodb://127.0.0.1:27017/vaclms")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

const blogRoutes = require('./server/routes/blogRoutes');
app.use("/api/blogs", blogRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});