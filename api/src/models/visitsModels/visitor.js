// src/models/visitorModel.ts
const bcrypt = require("bcrypt");
const { Schema, model } = require("mongoose");

const identificationSchema = new Schema({
  idType: { type: String, required: true },
  idNumber: { type: String, required: true },
  photo: { type: String, default: null }, // URL or file reference
});

const contactSchema = new Schema({
  phone: { type: String, default: null },
  email: { type: String, default: null },
  address: { type: String, default: null },
});

const visitorSchema = new Schema(
  {
    name: { type: String, required: true },
    identification: { type: identificationSchema, required: true },
    profession: { type: String, default: null },
    contact: { type: contactSchema, required: true },
    company: { type: String, default: null },
    photoUrl: { type: String, default: null },
    metadata: { type: Map, of: Schema.Types.Mixed, default: null },
  },
  {
    timestamps: true, // This will automatically add createdAt and updatedAt fields
  }
);

const visitorModel = model("visitor", visitorSchema);

module.exports = { identificationSchema, visitorSchema, visitorModel };
