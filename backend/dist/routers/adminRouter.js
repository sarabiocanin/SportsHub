"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
var express_1 = __importDefault(require("express"));
var adminController_1 = require("../controller/adminController");
var userController_1 = require("../controller/userController");
var adminRouter = express_1.default.Router();
adminRouter.route('').post(function (req, res) {
    new adminController_1.AdminController().login(req, res);
});
adminRouter.route("/allSportisti").get(function (req, res) {
    new adminController_1.AdminController().getSportisti(req, res);
});
adminRouter.route("/noviZahtevi").get(function (req, res) {
    new adminController_1.AdminController().noviZahtevi(req, res);
});
adminRouter.route("/allZaposleni").get(function (req, res) {
    new adminController_1.AdminController().getZaposleni(req, res);
});
adminRouter.route("/prikaz/obrisi").post(function (req, res) {
    new adminController_1.AdminController().obrisiKorisnika(req, res);
});
adminRouter.route("/prikaz/odobri").post(function (req, res) {
    new adminController_1.AdminController().odobriKorisnika(req, res);
});
adminRouter.route("/prikaz/sacuvaj").post(function (req, res) {
    new userController_1.UserController().sacuvajPromene(req, res);
});
adminRouter.route("/prikaz/lozinka").post(function (req, res) {
    new userController_1.UserController().promeniLozinku(req, res);
});
exports.default = adminRouter;
