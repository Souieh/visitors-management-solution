const cpModal = require("../models/cpModel.js");

export const verifyCPId = async (req, res, next) => {
  const cpId = req.headers["x-cp-id"]; // Assuming the API key is passed in the 'x-api-key' header
  const uId = req.user._id;
  try {
    // Check if API key is missing or invalid
    if (!cpId) {
      return res.status(400).json({ error: "CP id is required" });
    }

    if (typeof cpId != "string") {
      return res.status(400).json({
        message: "Invalid CP Id",
      });
    }
    const cpg = await cpModal.findOne({
      _id: cpId.split(" ")[1],
      ownerId: uId,
    });
    if (!cpg) {
      return res.status(400).json({
        message: "CP  with the provided id does not exist",
      });
    }
    req.cpg = cpg;
    // API key is valid, proceed to the next middleware or route handler
    next();
  } catch (err) {
    getLogger("CP verfication error: ", "red")(err);
    res.status(500).json({ message: "Internal server error" });
  }
};
