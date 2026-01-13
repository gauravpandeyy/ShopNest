const express = require("express");

const cookieParser = require("cookie-parser");

const mongoose = require("mongoose");

const cors = require("cors");

const app = express();

app.use(
  cors({
    origin: "http://localhost:5173/",
    methods: ["GET", "PUT", "POST", "DELETE"],
    allowedHeaders:[
        "Content-Type",
        "Authorization",
        "Cache-Control",
        "Expires",
        "Pragma"
    ],
    credentials:true
  })
);

app.use(cookieParser())

app.use(express.json())
mongoose
  .connect("mongodb+srv://gaurav:gaurav@cluster0.dzq5jba.mongodb.net/")
  .then(
    app.listen(5000, () => {
      console.log("db connected successfully");
      console.log("server is running successfully");
    })
  )
  .catch(() => {
    console.log("can not connect to db");
  });
