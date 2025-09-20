// console.log("Om Namah Shivaya");
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/database");
const authRouter = require("./routes/auth");
const path = require("path");
const router = require("./routes/user");
const app = express();

const PORT = process.env.PORT || 7777;

app.use(cors());
app.use(express.json());

app.use("/uploads", express.static(path.join(__dirname, "uploads")));
app.use("/", authRouter);
app.use("/users", router);
connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log("Database connection established...");
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.log(err);
  });
