const express = require("express");
const app = express()

const usermodel = require("./userModel");

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.get("/create", async (req, res) => {
  let createduser = await usermodel.create({
    name: "sahil",
    username: "sahil000002",
    email: "sahilansari28150@gmail.com",
  });
  res.send(createduser);
});

app.listen(3000, () => {
  console.log("server is runing at port 3000");
});
