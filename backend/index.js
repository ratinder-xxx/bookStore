import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import cors from "cors";
import bookRouter from "./route/book.js";
import userRouter from "./route/user.js";

const app = express();
app.use(cors());
app.use(express.json());
dotenv.config();

app.get("/", (req, res) => {
  res.send("hello world");
});

try {
  mongoose.connect(process.env.MongoDBURI);
  console.log("connected to mongodb");
} catch (e) {
  console.log("error", e);
}

app.use("/book", bookRouter);
app.use("/user", userRouter);

console.log(process.env.PORT);

app.listen(process.env.PORT);
