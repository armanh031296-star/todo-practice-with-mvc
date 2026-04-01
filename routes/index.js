const { apiRouter } = require("./apiRouter");
const { authRouter } = require("./authRouter");
const { pagesRouter } = require("./pagesRouter");

module.exports.pagesRouter = pagesRouter

module.exports.authRouter = authRouter

module.exports.apiRouter = apiRouter

