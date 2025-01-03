const mongoose = require("mongoose");

const EmployeeSchema = new mongoose.Schema(
  {
    // Personal Information
    uid: { type: String, required: true, unique: true },
    fullName: { type: String, required: true },
    contact: {
      address: { type: String },
      email: { type: String, required: true, unique: true },
      phone: { type: String },
    },

    // Position and Department
    employmentDetails: {
      position: {
        type: mongoose.Types.ObjectId,
        ref: "EmployeePosition",
        required: true,
      },
      department: { type: mongoose.Types.ObjectId, ref: "CompanyStructure" },
      supervisor: { type: mongoose.Types.ObjectId, ref: "Employee" }, // Immediate supervisor
      location: { type: String }, // Office location
      hireDate: { type: Date, required: true },
    },

    // Status
    status: {
      isActive: { type: Boolean, default: true }, // Whether the employee is currently active
    },

    // Additional Information
    metadata: {
      type: Object,
      default: {},
    },
  },
  {
    timestamps: true, // Automatically adds createdAt and updatedAt
  }
);

module.exports = mongoose.model("Employee", EmployeeSchema);
