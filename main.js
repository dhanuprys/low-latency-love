const { Client, LocalAuth } = require("whatsapp-web.js");
const qrcode = require("qrcode-terminal");
const logger = require("./utils/logger");
const { GFS } = require("./utils/helpers");
const { handleMessage } = require("./handlers/message-handler");

// Create a new client instance
const client = new Client({
    authStrategy: new LocalAuth(),
    puppeteer: {
        args: ["--no-sandbox"],
    },
});

// When the client is ready, run this code (only once)
client.once("ready", async () => {
    logger.info("Client is ready!");

    // fetch all messages
    for (const gf of GFS) {
        try {
            const chat = await client.getChatById(gf.phone);
            const messages = await chat.fetchMessages({
                limit: gf.chatFetchCount || 50,
            });
            gf.messages = messages;
            logger.info(`Fetched ${messages.length} messages for ${gf.name}`);
        } catch (error) {
            logger.error(`Error fetching messages for ${gf.name}`, { error });
        }
    }
});

// When the client received QR-Code
client.on("qr", (qr) => {
    logger.info("QR RECEIVED", { qr });
    qrcode.generate(qr, { small: true });
});

client.on("message", handleMessage);

// Start your client
client.initialize();
