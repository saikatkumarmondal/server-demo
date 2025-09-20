const express = require("express");
const bcrypt = require("bcrypt");
const User = require("../models/user");
const upload = require("../middlewares/upload");

const authRouter = express.Router();

authRouter.post("/signup", upload.single("image"), async (req, res) => {
  try {
    const { firstName, lastName, emailId, password, age, gender } = req.body;

    if (!firstName || !emailId || !password) {
      return res
        .status(400)
        .json({ error: "First name, email & password required" });
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const user = new User({
      firstName,
      lastName: lastName || undefined,
      emailId,
      password: passwordHash,
      age: age ? Number(age) : undefined,
      gender: gender || undefined,
      image: req.file ? `/uploads/${req.file.filename}` : undefined,
    });

    await user.save();
    res.status(201).json({ message: "User created successfully!", user });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: err.message });
  }
});

module.exports = authRouter;
