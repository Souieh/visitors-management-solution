const { BASE_NAME } = require("@/config/envConfig.js");
const authRouter = require("./authRouter.js");
const visitorRouter = require("./visitorRouter.js");
const checkInRouter = require("./checkInRouter.js");
const { verifyToken } = require("@/middlewares/authorizations.js");

const initRoutes = (app) => {
  app.use(BASE_NAME, authRouter);
  app.use(BASE_NAME, verifyToken, visitorRouter);
  app.use(BASE_NAME, verifyToken, checkInRouter);

  app.use(`${BASE_NAME}/*`, (req, res) => {
    res.status(404).json({
      error: "Not Found",
      message: "The requested resource does not exist.",
    });
  });
};

module.exports = initRoutes;
