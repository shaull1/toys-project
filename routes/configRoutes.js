const indexR = require("./index");
const toysR = require("./toys");

exports.configRoutes = (app) => {
  app.use("/",indexR)
  app.use("/toys",toysR)
}
