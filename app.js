const express = require("express");
const http = require("http");
const {configRoutes} = require("./routes/configRoutes")
// התחברות למסד נתנים
require("./db/mongoConnect")


const app = express()

app.use(express.json());

// הגדרת כל הראוטים
configRoutes(app);

const server = http.createServer(app);

server.listen(3001);
console.log("http://localhost:3001")
