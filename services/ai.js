const { GoogleGenAI } = require("@google/genai");
const logger = require("../utils/logger");

const AIModels = ["gemini-2.5-flash-lite", "gemini-2.5-flash"];
const aiFallbackMessages = ["Aduhh sinyale jelek", "Wait", "Hadeuhh", "Beuhhh"];



/**
 * @param {import('../utils/types').GF} gf
 * @returns {string}
 */
function generatePrompt(gf) {
    let prompt = `<basicInfo>Your girlfriend name is "${gf.name}".\n\n`;
    if (gf.alternativeNames.length > 0) {
        prompt += `You can call her by any of these names: ${gf.alternativeNames.join(", ")}</basicInfo>`;
    }
    prompt += `<personality>This is her specific personality: ${gf.personality}</personality>`;
    prompt += `<personlaity>You also can adapt how you respond based on the conversation history below:</personlaity>`;
    prompt += "<conversationHistory>Here is the conversation history:\n\n";
    for (const message of gf.messages.slice(-gf.chatFetchCount - 20)) {
        let content = message.body;
        if (message.type !== "chat") {
            content = `[unsupported content: Just sent a ${message.type}]`;
        }
        const timestamp = new Date(message.timestamp * 1000).toLocaleString("id-ID", { timeZone: "Asia/Makassar" });
        prompt += `[${timestamp}] ${message.fromMe ? "You" : "User"}: ${content}\n`;
    }
    prompt += "</conversationHistory>";
    prompt +=
        "<task>Now, please respond to the last message or message group using related language that used by the user.</task>";
    prompt += "<responseStructure>Give the response as the following JSON structure (writed as typescript interface like): {action: 'text' | 'image', messages: string[], image_type?: 'pap'} When you need a long text you can split the messages into multiple messages</responseStructure>";

    return prompt;
}

/**
 * @param {import('../utils/types').GF} gf
 * @returns {Promise<string>}
 */
async function getAnswerFromAI(gf) {
    // hot reload
    const geminiApiKeys = require("../api_keys.json");
    const usedApiKey =
        geminiApiKeys[Math.floor(Math.random() * geminiApiKeys.length)];

    logger.info(`Loaded ${geminiApiKeys.length} API keys`);
    try {
        const ai = new GoogleGenAI({
            apiKey: usedApiKey,
        });

        const response = await ai.models.generateContent({
            model: AIModels[Math.floor(Math.random() * AIModels.length)],
            contents: generatePrompt(gf),
            config: {
                systemInstruction:
                    "You should act like your'e a boyfriend to your girlfriend. You should adjust how you respont based on the content. You should not use any language that is not related to the content.",
            },
        });

        return response.text;
    } catch (error) {
        if (error.code === 429) {
            return getAnswerFromAI(gf);
        }

        logger.error("Error getting answer from AI", { error, usedApiKey });
        return aiFallbackMessages[
            Math.floor(Math.random() * aiFallbackMessages.length)
        ];
    }
}

module.exports = {
    getAnswerFromAI
};
