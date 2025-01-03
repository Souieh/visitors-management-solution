// src/models/checkInModel.ts
const { Schema, model, Types } = require("mongoose");
const { visitorSchema } = require("./visitor");

// Sub-schema for Host
const HostSchema = new Schema({
  name: { type: String },
  departement: { type: String },
});

// Main schema for VisitCheckInType
const visitCheckInSchema = new Schema(
  {
    visitorId: String, // Reference to visitor
    purpose: {
      type: String,
      enum: ["Meeting", "Interview", "Delivery", "Personal", "Other", null], // Enum for purpose
      default: null,
    },
    hostId: String, // Optional host details
    date: { type: Date }, // Visit date
    checkIn: { type: String }, // Check-in time
    checkOut: { type: String, default: null }, // Check-out time
    checkOutComment: { type: String }, // Check-out comments
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date },
  },
  { timestamps: true } // Automatically manages createdAt and updatedAt
);

// Exporting the model
const visitCheckInModel = model("VisitCheckIn", visitCheckInSchema);
module.exports = visitCheckInModel;
