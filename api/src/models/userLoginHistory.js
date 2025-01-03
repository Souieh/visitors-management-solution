// src/models/userModel.ts
const { Schema, model } = require("mongoose");

const loginHistorySchema = new Schema(
  {
    user: { type: Schema.Types.ObjectId, ref: "User" },
    username: { type: String, required: true },
    success: { type: Boolean, default: false },
    ip: { type: String }, // Add IP address field
    userAgent: { type: String }, // Add User-Agent field
    deviceType: { type: String },
    deviceModel: { type: String },
    deviceOS: { type: String },
    browser: { type: String },
    country: { type: String },
    city: { type: String },
    method: { type: String },
    url: { type: String },
    headers: { type: Object },
    sessionID: { type: String },
    sessionDuration: { type: Number },
    timestamp: { type: Date, default: Date.now },
  },
  {
    timestamps: true,
  }
);

const LoginHistory = model("LoginHistory", loginHistorySchema);

module.exports = LoginHistory;
