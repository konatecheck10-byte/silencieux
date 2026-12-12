const express = require("express");
const path = require("path");
const app = express();
app.use(express.json());
app.use(express.static(__dirname));
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});
app.post("/check", (req, res) => {
  const { phone } = req.body;
  if (!phone || !/^\+[1-9]\d{7,14}$/.test(phone)) {
    return res.status(400).json({ status: "INVALID" });
  }
  res.json({ status: "UNKNOWN" });
});
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("SILENCIEUX demarre sur " + PORT);
});