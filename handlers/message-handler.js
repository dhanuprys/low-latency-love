const logger = require("../utils/logger");
const { getAnswerFromAI } = require("../services/ai");
const { isGF } = require("../utils/helpers");

let cancelCount = 0;

/**
 * @param {import('whatsapp-web.js').Message} message
 */
async function handleMessage(message) {
    const gf = isGF(message);
    if (!gf) return;

    gf.messages.push(message);
    logger.info(`New message received for ${gf.name}: ${message.body}`);

    // Clear existing timer if any
    if (gf.timer) {
        logger.debug(`Clearing timer for ${gf.name}, new message received...`);
        cancelCount++;
        clearTimeout(gf.timer);

        if (cancelCount >= 3) {
            const chat = await message.getChat();
            await chat.sendStateTyping();
            cancelCount = 0;
        }
    }

    // Set a new timer
    logger.debug(`Setting timer for ${gf.name} (10 seconds)...`);
    gf.timer = setTimeout(async () => {
        cancelCount = 0;

        // gemini api call
        logger.info(`Generating answer for ${gf.name}...`);
        try {
            const answerRaw = await getAnswerFromAI(gf);
            const chat = await message.getChat();
            await chat.sendSeen();

            if (typeof answerRaw === "string" && !answerRaw.startsWith('```json')) {
                await chat.sendMessage(answerRaw);
            } else {
                /** @type {import('../utils/types').AIResponse} */
                const answer = JSON.parse(
                    answerRaw.replace("```json", "").replace("```", ""),
                );

                if (answer.action === 'image') {
                    // Handle image generation later or log unhandled
                    logger.warn('Image generation requested but not implemented yet');
                }

                for (const msg of answer.messages) {
                    await chat.sendMessage(msg);
                }
            }

            logger.info(`Answer generated for ${gf.name}!`);
            logger.debug("Answer content", { answerRaw });

        } catch (error) {
            logger.error(`Error generating/sending answer for ${gf.name}`, { error });
        }

        // Clear timer reference
        gf.timer = undefined;
    }, 10000); // 10 seconds delay
}

module.exports = {
    handleMessage
};
