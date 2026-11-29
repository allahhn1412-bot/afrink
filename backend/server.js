
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

let projects = [];

app.get("/", (req, res) => {
  res.send("Afrink Backend is running!");
});

app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    message: "Afrink server is healthy"
  });
});

app.get("/api/projects", (req, res) => {
  res.json({
    success: true,
    projects: projects
  });
});

app.post("/api/projects", (req, res) => {
  const { prompt, style, duration, ratio } = req.body;

  if (!prompt || !style || !duration || !ratio) {
    return res.status(400).json({
      success: false,
      message: "اطلاعات پروژه کامل نیست."
    });
  }

  const project = {
    id: Date.now().toString(),
    prompt,
    style,
    duration,
    ratio,
    status: "ثبت‌شده",
    createdAt: new Date().toISOString()
  };

  projects.unshift(project);

  res.status(201).json({
    success: true,
    message: "پروژه با موفقیت ثبت شد.",
    project
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Afrink server running on port ${PORT}`);
});
