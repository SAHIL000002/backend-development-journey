const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    require: true,
  },
  email: {
    type: string,
    require: true,
    unique: true,
  },
  password: {
    type: String,
    require: true,
  },
    timestamps: true
});

module.exports = mongoose.model("User", userSchema);