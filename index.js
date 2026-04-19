const express = require("express");
const app = express();

app.get("/health", (req, res) => {
  res.json({ status: "ok", version: "1.0.0" });
});

app.listen(3000, () => console.log("Running on :3000"));
