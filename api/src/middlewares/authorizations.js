const getLogger = require("@/utils/consoleLoggerUtils.js");
const passport = require("../config/passportConfig.js");

const verifyToken = async (req, res, next) => {
  try {
    getLogger("Auth", "blue")(req.headers);
    passport.authenticate("jwt", { session: false }, (err, user, ops) => {
      if (!!err) {
        return res.status(403).json({ message: "Unauthorized" });
      } else if (!user) {
        return res.status(403).json({ message: "Unauthorized" });
      } else {
        req.user = { id: user._id, _id: user._id };
        next();
      }
    })(req, res);
  } catch (error) {
    getLogger("Error verifing token", "red")(error);
  }
};

module.exports = { verifyToken };
