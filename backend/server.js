const dotenv = require("dotenv");
dotenv.config();

const express = require("express");
const app = express();
const cors = require("cors");
const morgan = require("morgan");
const connectDb = require("./config/db");
const helmet = require("helmet");
const ratelimit = require("express-rate-limit");

const authRoutes = require("./routes/auth/authRoute");
const todoRoutes = require("./routes/todo/todoRoutes");

connectDb();

const limiter = ratelimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
});

app.use(cors(), morgan("dev"), express.json(), helmet(), limiter);

app.use("/", authRoutes);
app.use("/", todoRoutes);
app.get("/", (req, res) => {
  res.send("Hello From Server");
});

app.listen(process.env.PORT, () => {
  console.log(`server is started on ${process.env.PORT}`);
});
