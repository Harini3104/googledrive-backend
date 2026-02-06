const mongoose = require("mongoose");

const fileSchema = new mongoose.Schema({
  fileName: String,
  fileUrl: String,
  owner: mongoose.Schema.Types.ObjectId,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("File", fileSchema);
