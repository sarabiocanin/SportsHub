"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
var express_1 = __importDefault(require("express"));
var porudzbinaController_1 = require("../controller/porudzbinaController");
var porudzbinaRouter = express_1.default.Router();
porudzbinaRouter.route("/dodajPorudzbinu").post(function (req, res) { return new porudzbinaController_1.PorudzbinaController().dodajPorudzbinu(req, res); });
porudzbinaRouter.route("/getPorudzbine").get(function (req, res) { return new porudzbinaController_1.PorudzbinaController().getPorudzbine(req, res); });
porudzbinaRouter.route("/getPorudzbinuPoProizvodu").post(function (req, res) { return new porudzbinaController_1.PorudzbinaController().getPorudzbinuPoProizvodu(req, res); });
porudzbinaRouter.route("/updatePorudzbina").post(function (req, res) { return new porudzbinaController_1.PorudzbinaController().updatePorudzbina(req, res); });
porudzbinaRouter.route("/obrisiPorudzbinu").post(function (req, res) { return new porudzbinaController_1.PorudzbinaController().obrisiPorudzbinu(req, res); });
porudzbinaRouter.route("/getPorudzbinePoKorisniku").post(function (req, res) { return new porudzbinaController_1.PorudzbinaController().getPorudzbinePoKorisniku(req, res); });
porudzbinaRouter.route("/otkaziPorudzbinu").post(function (req, res) { return new porudzbinaController_1.PorudzbinaController().otkaziPorudzbinu(req, res); });
exports.default = porudzbinaRouter;
