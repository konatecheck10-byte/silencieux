
const express = require("express");
const path = require("path");

const app = express();

app.use(express.json());
app.use(express.static(__dirname));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.post("/check", async (req, res) => {
  const { phone } = req.body;

  if (!phone || !/^\+[1-9]\d{7,14}$/.test(phone)) {
    return res.status(400).json({
      status: "INVALID",
      message: "Numéro invalide"
    });
  }

  // Aucune confirmation officielle disponible pour le moment.
  return res.json({
    status: "UNKNOWN",
    phone: phone,
    message: "Statut non confirmé par WhatsApp"
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("SILENCIEUX demarre sur " + PORT);
});
