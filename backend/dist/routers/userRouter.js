"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
var express_1 = __importDefault(require("express"));
var userController_1 = require("../controller/userController");
var userRouter = express_1.default.Router();
userRouter.route('/login').post(function (req, res) {
    new userController_1.UserController().login(req, res);
});
userRouter.route('/register').post(function (req, res) { return new userController_1.UserController().register(req, res); });
userRouter.route('/lozinka/zahtev').post(function (req, res) { return new userController_1.UserController().zahtev(req, res); });
userRouter.route('/lozinka/zahtev/promeni').post(function (req, res) { return new userController_1.UserController().promeniLozinku(req, res); });
userRouter.route('/profil/sacuvaj').post(function (req, res) { return new userController_1.UserController().sacuvajPromene(req, res); });
userRouter.route('/dohvatiKorisnika').post(function (req, res) { return new userController_1.UserController().dohvatiKorisnika(req, res); });
userRouter.route("/allTreneri").get(function (req, res) {
    new userController_1.UserController().getTreneri(req, res);
});
exports.default = userRouter;
