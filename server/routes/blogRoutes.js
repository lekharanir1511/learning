const express = require("express");
const router = express.Router();
const Blog = require("../models/blog");     

// CREATE BLOG
router.post("/create", async (req, res) => {
  try {
    const blog = new Blog(req.body);
    const savedBlog = await blog.save();
    res.status(201).json(savedBlog);
  } catch (error) {
    res.status(500).json(error);
  }
});

// GET ALL BLOGS
router.get("/", async (req, res) => {   
  try {
    const blogs = await Blog.find();
    res.status(200).json(blogs);
  } catch (error) {
    res.status(500).json(error);
  }
});

module.exports = router;