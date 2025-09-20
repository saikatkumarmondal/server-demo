const mongoose = require("mongoose");
const validator = require("validator");

const userSchema = new mongoose.Schema(
  {
    firstName: { type: String, required: true, minLength: 3, maxLength: 30 },
    lastName: { type: String },
    emailId: {
      type: String,
      lowercase: true,
      unique: true,
      required: true,
      trim: true,
      validate(value) {
        if (!validator.isEmail(value)) {
          throw new Error("Invalid email address: " + value);
        }
      },
    },
    password: { type: String, required: true }, // ← ADD THIS
    age: { type: Number, min: 18 },
    gender: { type: String, enum: ["male", "female", "other"] },
    image: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
