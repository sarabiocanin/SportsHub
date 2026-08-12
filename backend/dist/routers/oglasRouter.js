"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
var express_1 = __importDefault(require("express"));
var oglasController_1 = require("../controller/oglasController");
var oglasRouter = express_1.default.Router();
oglasRouter.route("/dodajOglas").post(function (req, res) { return new oglasController_1.OglasController().dodajOglas(req, res); });
oglasRouter.route("/getOglasi").get(function (req, res) { return new oglasController_1.OglasController().getOglasi(req, res); });
oglasRouter.route("/deaktivirajOglas").post(function (req, res) { return new oglasController_1.OglasController().deaktivirajOglas(req, res); });
oglasRouter.route("/posaljiZahtev").post(function (req, res) { return new oglasController_1.OglasController().posaljiZahtev(req, res); });
oglasRouter.route("/obrisiZahtev").post(function (req, res) { return new oglasController_1.OglasController().obrisiZahtev(req, res); });
oglasRouter.route("/prihvatiZahtev").post(function (req, res) { return new oglasController_1.OglasController().prihvatiZahtev(req, res); });
oglasRouter.route("/izmeniOglas").post(function (req, res) { return new oglasController_1.OglasController().izmeniOglas(req, res); });
exports.default = oglasRouter;
