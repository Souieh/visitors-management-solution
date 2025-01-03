const visitorController = require("@/controllers/visitorController");
const { initializeRoutes } = require("@/utils/routeUtils");
const express = require("express");
//const visitorController = require("../controllers/visitorController");;

const visitorRouter = express.Router();

const routes = [
  {
    path: "/",
    methodType: "get",
    controllers: [visitorController.getVistors],
  },
  {
    path: "/getbyid",
    methodType: "get",
    controllers: [visitorController.getVistorById],
  },
  {
    path: "/",
    methodType: "post",
    controllers: [visitorController.addVisitor],
  },
];

initializeRoutes(visitorRouter, routes, "/visitor");

module.exports = visitorRouter;
