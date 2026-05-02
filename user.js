const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  username: String,
  password: String,

  role: {
    type: String,
    default: "user"
  },

  // NEW FIELD (FOR RESET SECURITY)
  securityAnswer: {
    type: String,
    default: ""
  }
});

module.exports = mongoose.model("User", UserSchema);