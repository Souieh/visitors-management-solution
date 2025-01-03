import mongoose, { Schema } from "mongoose";

const EmployeePositionSchema = new Schema(
  {
    title: { type: String, required: true },
    description: { type: String },
    metadata: { type: Object, default: {} },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("EmployeePosition", EmployeePositionSchema);
