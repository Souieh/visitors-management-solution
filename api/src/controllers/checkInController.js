const {
  validateVisitCheckIn,
  validateVisitCheckOut,
} = require("@/utils/validator.js");
const picker = require("@/utils/picker.js");
const checkInModel = require("@/models/visitsModels/visitCheckIn.js");
const asyncHandler = require("@/utils/asyncHandler.js");
const visitCheckInModel = require("@/models/visitsModels/visitCheckIn.js");
const { isValidObjectId } = require("mongoose");

class checkInController {
  static addCheckIn = asyncHandler(async (req, res) => {
    const checkinInfo = picker(req.body, [
      "visitorId",
      "hostId",
      "date",
      "checkIn",
      "purpose",
    ]);

    const validationResult = validateVisitCheckIn(checkinInfo);

    if (!validationResult.valid) {
      return res.status(400).json({
        message: validationResult.message ?? "Uknown reason",
      });
    }
    const newCheckIn = new visitCheckInModel(checkinInfo);

    await newCheckIn.save();

    res.status(200).json(newCheckIn);
  });

  static CheckOut = asyncHandler(async (req, res) => {
    const checkinInfo = picker(req.body, ["checkOut", "checkOutComment"]);
    const checkId = req.body._id;

    const validationResult = validateVisitCheckOut({
      ...checkinInfo,
      checkInId: checkId,
    });

    if (!validationResult.valid) {
      return res.status(400).json({
        message: validationResult.message ?? "Uknown reason",
      });
    }
    const isExist = await visitCheckInModel.exists({
      _id: checkId,
    });
    if (!isExist) {
      return res.status(404).json({
        message: "Can't check out this",
      });
    }

    const newCheckIn = await visitCheckInModel.updateOne(
      {
        _id: checkId,
      },
      { $set: checkinInfo }
    );

    console.log(newCheckIn, checkinInfo);

    res.status(200).json(newCheckIn);
  });

  static getCheckInList = asyncHandler(async (req, res, next) => {
    const {
      visitorIdList, // Array of visitor IDs to filter
      hostIdList, // Host name to filter
      purpose, // Specific purpose to filter
      dateFrom, // Start date for filtering
      dateTo, // End date for filtering
      isCheckedOut, // Boolean: whether checkOut is defined
    } = req.query ?? {};

    // Build the query object dynamically
    const query = {};

    if (visitorIdList) {
      query.visitorId = {
        $in: visitorIdList.filter((id) => isValidObjectId(id)),
      }; // Split comma-separated values
    }
    if (hostIdList) {
      query.hostId = {
        $in: hostIdList.filter((id) => isValidObjectId(id)),
      }; // Split comma-separated values
    }

    if (purpose) {
      query.purpose = purpose;
    }
    if (dateFrom || dateTo) {
      query.date = {};
      if (dateFrom) query.date.$gte = new Date(dateFrom);
      if (dateTo) query.date.$lte = new Date(dateTo);
    }

    if (isCheckedOut !== undefined) {
      query.checkOut = isCheckedOut === "true" ? { $ne: null } : null;
    }

    // Fetch the filtered documents
    const docs = await visitCheckInModel.find(query);
    console.log(typeof isCheckedOut, query, docs);

    res.status(200).json(docs);
  });

  static getVistorById = async (req, res, next) => {
    res.json({ authenticated: req.isAuthenticated() });
  };
}

module.exports = checkInController;
