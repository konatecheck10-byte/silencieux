
const express = require("express");
const path = require("path");
const { parsePhoneNumberFromString } = require("libphonenumber-js");

const {
  connectwhatsApp,
  checkNumber,
  checkIntegrity
} = require("./whatsapp");

const app = express();

app.use(express.json());
app.use(express.static(__dirname));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.get("/connection", (req, res) => {
  res.json({
    status: "CHECKING",
    message: "État de la connexion whatsApp à vérifier."
  });
});

app.post("/check", async (req, res) => {
  try {
    const phone = req.body?.phone;

    if (typeof phone !== "string") {
      return res.status(400).json({
        status: "INVALID",
        message: "Numéro invalide."
      });
    }

    const parsed = parsePhoneNumberFromString(phone.trim());

    if (!parsed || !parsed.isValid()) {
      return res.status(400).json({
        status: "INVALID",
        message: "Numéro invalide."
      });
    }

    const result = await checkNumber(
      parsed.number.replace("+", "")
    );

    return res.json({
      ...result,
      phone: parsed.number,
      country: parsed.country || "Inconnu"
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      status: "ERROR",
      message: "Erreur du serveur."
    });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, async () => {
  console.log("SILENCIEUX CHECK démarré sur " + PORT);

  try {
    await connectW
whatsApp();
  } catch (error) {
    console.error("Connexion whatsApp impossible :", error);
  }
});
