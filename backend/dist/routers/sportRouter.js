"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
var express_1 = __importDefault(require("express"));
var sportController_1 = require("../controller/sportController");
var sportRouter = express_1.default.Router();
sportRouter.route("/getSportovi").get(new sportController_1.SportController().getSportovi);
sportRouter.route("/dodajSport").post(new sportController_1.SportController().dodajSport);
sportRouter.route("/ukloniSport").post(new sportController_1.SportController().ukloniSport);
exports.default = sportRouter;
