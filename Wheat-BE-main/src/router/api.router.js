const express = require("express");
const authRouter = require("./auth.router");
const diseaseRoute = require("./wheatDisease.router");
const app = express();

app.use("/auth", authRouter);
app.use("/disease", diseaseRoute);
module.exports = app;
