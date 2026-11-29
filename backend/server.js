const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Afrink Backend is running!");
});

app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    message: "Afrink server is healthy"
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Afrink server running on port ${PORT}`);
});
