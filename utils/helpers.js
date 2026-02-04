const GFS = require("../gfs.json");

/**
 * @param {import('whatsapp-web.js').Message} message
 * @returns {import('./types').GF | undefined}
 */
function isGF(message) {
    return GFS.find((gf) => gf.phone === message.from);
}

module.exports = {
    isGF,
    GFS
};
