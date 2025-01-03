const { Schema, default: mongoose } = require("mongoose");

const CompanyStructureSchema = new Schema(
  {
    name: { type: String, required: true },
    code: { type: String, required: true },
    type: {
      type: String,
      enum: ["Company", "Department", "Cell", "Role"],
      required: true,
    },
    parent: {
      type: mongoose.Types.ObjectId,
      ref: "CompanyStructure",
      default: null,
    }, // Parent entity reference
    location: { type: String }, // Office location
    head: {
      _id: { type: mongoose.Types.ObjectId, ref: "Employee" },
      name: { type: String },
    },
    metadata: { type: Object, default: {} },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("CompanyStructure", CompanyStructureSchema);
