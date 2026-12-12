
const {
  default: makeWASocket,
  useMultiFileAuthState,
  DisconnectReason
} = require("baron-baileys-v2");

const pino = require("pino");

let sock = null;
let connectionStatus = "DISCONNECTED";

async function connectWhatsApp() {
  const { state, saveCreds } =
    await useMultiFileAuthState("./whatsapp-session");

  sock = makeWASocket({
    auth: state,
    logger: pino({ level: "silent" }),
    browser: ["SILENCIEUX CHECK", "Chrome", "1.0.0"]
  });

  sock.ev.on("creds.update", saveCreds);

  sock.ev.on("connection.update", async (update) => {
    const { connection, lastDisconnect } = update;

    if (connection === "open") {
      connectionStatus = "CONNECTED";
      console.log("WhatsApp connecté !");
    }

    if (connection === "close") {
      connectionStatus = "DISCONNECTED";

      const code = lastDisconnect?.error?.output?.statusCode;

      if (code !== DisconnectReason.loggedOut) {
        setTimeout(connectWhatsApp, 5000);
      }
    }
  });

  return sock;
}

async function checkNumber(phone) {
  if (!sock || connectionStatus !== "CONNECTED") {
    return {
      status: "UNAVAILABLE",
      message: "WhatsApp n'est pas connecté."
    };
  }

  try {
    const results = await sock.onWhatsApp(phone);

    if (!results || results.length === 0) {
      return {
        status: "UNKNOWN",
        message: "Aucune information disponible."
      };
    }

    const exists = results[0].exists;

    return {
      status: exists ? "REGISTERED" : "NOT_REGISTERED",
      phone,
      exists
    };

  } catch (error) {
    console.error("Erreur WhatsApp :", error.message);

    return {
      status: "ERROR",
      message: "Vérification impossible."
    };
  }
}

async function checkIntegrity(jid) {
  if (!sock || connectionStatus !== "CONNECTED") {
    return {
      status: "UNAVAILABLE"
    };
  }

  try {
    const result = await sock.contactIntegrityQuery([jid]);

    return {
      status: "INTEGRITY_AVAILABLE",
      result
    };

  } catch (error) {
    return {
      status: "UNKNOWN",
      message: "Informations d'intégrité indisponibles."
    };
  }
}

module.exports = {
  connectWhatsApp,
  checkNumber,
  checkIntegrity
};
