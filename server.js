
const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.json({
    name: "Puffin X",
    status: "online",
    message: "Cloud server is running"
  });
});

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log("Puffin X server started");
});
