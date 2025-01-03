const { validateVisitor } = require("@/utils/validator.js");
const picker = require("@/utils/picker.js");
const { visitorModel } = require("@/models/visitsModels/visitor.js");
const asyncHandler = require("@/utils/asyncHandler.js");
const { isValidObjectId } = require("mongoose");

class visitorController {
  static addVisitor = asyncHandler(async (req, res) => {
    const visitorInfo = picker(req.body, [
      "name",
      "identification",
      "contact",
      "company",
    ]);

    const validationResult = validateVisitor(visitorInfo);
    console.log(visitorInfo);

    if (!validationResult.valid) {
      return res.status(400).json({
        message: validationResult.message ?? "Uknown reason",
      });
    }
    const newVisitor = new visitorModel(visitorInfo);

    await newVisitor.save();

    res.status(200).json(newVisitor);
  });

  static getVistors = asyncHandler(async (req, res, next) => {
    const query = req.query ?? {};

    const docs = await visitorModel.find();

    res.status(200).json(docs);
  });

  static getVistorById = async (req, res, next) => {
    const { visitorId } = req.query ?? {};

    if (!isValidObjectId(visitorId)) {
      return res.status(400).json({ message: "Please provide a valid id" });
    }
    const doc = await visitorModel.findById(visitorId);

    if (!doc) {
      return res
        .status(400)
        .json({ message: "Visitor with provided id does not exist" });
    }
    res.json(doc);
  };
}

module.exports = visitorController;
