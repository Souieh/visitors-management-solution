const mongoose = require("mongoose");

const HireHistorySchema = new mongoose.Schema(
  {
    employee: {
      type: mongoose.Types.ObjectId,
      ref: "Employee",
      required: true, // Reference to the employee
    },

    // Employment details at the time of hiring
    employmentDetails: {
      position: {
        type: mongoose.Types.ObjectId,
        ref: "EmployeePosition",
        required: true,
      },
      department: { type: mongoose.Types.ObjectId, ref: "CompanyStructure" },
      location: { type: String, required: true }, // Office or branch location
    },

    // Dates and reasons
    hireDate: { type: Date, required: true }, // Date of hire
    terminationDate: { type: Date }, // If applicable, date of termination
    reasonForTermination: { type: String }, // Voluntary, fired, retired, etc.

    // Metadata
    metadata: {
      type: Object,
      default: {}, // Flexible field for custom data (e.g., initial salary, contract type)
    },
  },
  {
    timestamps: true, // Automatically adds createdAt and updatedAt
  }
);

module.exports = mongoose.model("HireHistory", HireHistorySchema);
