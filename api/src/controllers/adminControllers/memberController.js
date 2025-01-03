// src/controllers/authController.ts
const { Types } = require("mongoose");
const cpModal = require("../../models/cpModel.js");
import {
  emplyeeAccessCredetnialsModel,
  emplyeeInfoModel,
} from "../../models/employeeModel.js";
import {
  validateEmployeeAccessCredentials,
  validateEmployeeInfo,
} from "../../utils/validators/employeeValidator.js";
const { getLogger } = require("../../utils/consoleLoggerUtils.js");
const picker = require("../../utils/picker.js");

class EmployeeController {
  constructor() {}

  add = async (req, res, next) => {
    try {
      const employeeCredentialsKeys = ["username", "password"];
      const employeeInfoKeys = [
        "firstName",
        "familyName",
        "address",
        "birthDate",
        "dep",
        "post",
      ];
      const cpgId = req.cpg._id;
      const employeeInfoData = picker(req.body, employeeInfoKeys);
      const employeeCredentialsData = picker(req.body, employeeCredentialsKeys);

      let validationResult = await validateEmployeeInfo(employeeInfoData);

      if (!validationResult?.isValid) {
        return res.status(400).json({
          message: validationResult?.messages?.join(", ") ?? "Uknown reason",
        });
      }
      validationResult = await validateEmployeeAccessCredentials(
        employeeCredentialsData
      );
      if (!validationResult?.isValid) {
        return res.status(400).json({
          message: validationResult?.messages?.join(", ") ?? "Uknown reason",
        });
      }
      const employeeId = new Types.ObjectId().toString();
      const newEmployeeInfo = new emplyeeInfoModel({
        _id: employeeId,
        uid: employeeId,
        ...employeeInfoData,
      });
      const newEmployeeCredentials = new emplyeeAccessCredetnialsModel({
        _id: employeeId,
        uid: employeeId,
        ...employeeCredentialsData,
      });
      await newEmployeeCredentials.save();
      await newEmployeeInfo.save();

      await cpModal.updateOne(
        { _id: cpgId },
        {
          $push: {
            members: employeeId,
          },
        }
      );

      res.status(200).json({
        _id: employeeId,
        uid: employeeId,
        ...picker(req.body, [
          "firstName",
          "familyName",
          "address",
          "birthDate",
          "dep",
          "post",
        ]),
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Internal server error" });
    }
  };
  get = async (req, res, next) => {
    const employeeInfoKeys = [
      "_id",
      "firstName",
      "familyName",
      "address",
      "birthDate",
      "dep",
      "post",
    ];
    try {
      const cpgId = req.cpg._id;
      const members = req.cpg.members;
      const emplyees = await emplyeeInfoModel.find({ _id: { $in: members } });
      res.status(200).json(emplyees);
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Internal server error" });
    }
  };
  remove = async (req, res, next) => {
    try {
      const { memberId } = req.query;
      const cpgId = req.cpg._id;
      const members = req.cpg.members;
      if (members.indexOf(memberId) < 0)
        return res.status(400).json({
          message: "Member not found",
        });
      await emplyeeInfoModel.deleteOne({
        _id: memberId,
      });
      res.status(200).json({
        count: members.filter((id) => memberId === id)?.length,
      });
    } catch (error) {
      getLogger("Error members deletions", "red")(error);
      res.status(500).json({ message: "Internal server error" });
    }
  };
}

module.exports = EmployeeController;
