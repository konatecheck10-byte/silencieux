
const express = require("express");
const path = require("path");
const { parsePhoneNumberFromString } = require("libphonenumber-js");

const app = express();

app.use(express.json());
app.use(express.static(__dirname));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.post("/check", async (req, res) => {
  try {
    const { phone } = req.body || {};

    if (typeof phone !== "string" || !phone.trim()) {
      return res.status(400).json({
        status: "INVALID",
        message: "Numéro invalide"
      });
    }

    const parsed = parsePhoneNumberFromString(phone.trim());

    if (!parsed || !parsed.isValid()) {
      return res.status(400).json({
        status: "INVALID",
        message: "Numéro invalide"
      });
    }

    // La vérification d'inscription WhatsApp nécessite
    // une session WhatsApp autorisée.
    // Elle ne confirme pas le bannissement.

    return res.json({
      status: "UNKNOWN",
      phone: parsed.number,
      country: parsed.country || "Inconnu",
      message: "Inscription WhatsApp et bannissement non vérifiés."
    });

  } catch (error) {
    console.error("Erreur :", error);

    return res.status(500).json({
      status: "ERROR",
      message: "Erreur du serveur."
    });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("SILENCIEUX CHECK démarré sur le port " + PORT);
});
