const checkInController = require("@/controllers/checkInController");
const { initializeRoutes } = require("@/utils/routeUtils");
const express = require("express");

const checkInRouter = express.Router();

const routes = [
  {
    path: "/",
    methodType: "get",
    controllers: [checkInController.getCheckInList],
  },
  {
    path: "/",
    methodType: "post",
    controllers: [checkInController.addCheckIn],
  },
  {
    path: "/check-out",
    methodType: "post",
    controllers: [checkInController.CheckOut],
  },
];

initializeRoutes(checkInRouter, routes, "/check-in");

module.exports = checkInRouter;
