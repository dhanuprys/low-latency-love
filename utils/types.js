/**
 * @typedef {Object} AIResponse
 * @property {'text' | 'image'} action
 * @property {Array<string>} messages
 * @property {'pap' | undefined} image_type
 */

/**
 * @typedef {Object} GF
 * @property {string} name
 * @property {Array<string>} alternativeNames
 * @property {string} phone
 * @property {string} personality
 * @property {Array<import('whatsapp-web.js').Message>} messages
 * @property {NodeJS.Timeout} [timer]
 * @property {number} [chatFetchCount]
 */

module.exports = {};
