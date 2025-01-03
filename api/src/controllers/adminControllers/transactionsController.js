// src/controllers/authController.ts
const userModel = require("../../models/userModel.js");
const picker = require("../../utils/picker.js");
const {
  validateEmployeeInfo,
} = require("../../utils/validators/employeeValidator.js");

class TransactionsController {
  constructor() {}

  add = async (req, res, next) => {
    try {
      const employeeInfoKeys = [
        "username",
        "firstName",
        "lastName",
        "address",
        "birthDate",
        "email",
        "password",
      ];
      const employeeInfo = picker(req.body, employeeInfoKeys);

      const validationResult = await validateEmployeeInfo(employeeInfo);

      if (!validationResult?.isValid) {
        return res.status(400).json({
          message: validationResult?.messages?.join(", ") ?? "Uknown reason",
        });
      }
      const newUser = new userModel({
        ...employeeInfo,
        userType: "employee",
      });

      await newUser.save();

      res.status(200).json({ message: "employee registered successfully" });
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Internal server error" });
    }
  };
  get = async (req, res, next) => {
    const employeeInfoKeys = [
      "username",
      "firstName",
      "lastName",
      "address",
      "birthDate",
      "email",
    ];
    const query = req.query;
    try {
      const q = {
        userType: "employee",
      };
      employeeInfoKeys.forEach((key) => {
        const value = query[key];
        if (Array.isArray(value) && value.length > 0) {
          q[key] = { $in: value };
        }
      });
      const emplyees = await userModel.find(q, employeeInfoKeys);
      res.status(200).json(emplyees);
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Internal server error" });
    }
  };
}

module.exports = EmployeeController;
