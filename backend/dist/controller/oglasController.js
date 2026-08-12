"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.OglasController = void 0;
var oglas_1 = __importDefault(require("../models/oglas"));
var rezervacija_1 = __importDefault(require("../models/rezervacija"));
var OglasController = /** @class */ (function () {
    function OglasController() {
        var _this = this;
        this.dodajOglas = function (req, res) {
            var _a = req.body, rezervacijaId = _a.rezervacijaId, nazivObjekta = _a.nazivObjekta, adresa = _a.adresa, terenIme = _a.terenIme, sport = _a.sport, datum = _a.datum, odVreme = _a.odVreme, doVreme = _a.doVreme, mesta = _a.mesta, rezervisao = _a.rezervisao, zahtevi = _a.zahtevi, status = _a.status;
            var oglas = new oglas_1.default({ rezervacijaId: rezervacijaId, nazivObjekta: nazivObjekta, adresa: adresa, terenIme: terenIme, sport: sport, datum: datum, odVreme: odVreme, doVreme: doVreme, mesta: mesta, rezervisao: rezervisao, zahtevi: zahtevi, status: status });
            oglas.save();
            res.status(200).json(oglas);
        };
        this.getOglasi = function (req, res) {
            oglas_1.default.find()
                .then(function (oglasi) {
                res.json(oglasi);
            })
                .catch(function (error) {
                res.status(500).json({ message: error.message });
            });
        };
        this.deaktivirajOglas = function (req, res) {
            oglas_1.default.findByIdAndUpdate(req.body.oglasId, { status: "deaktivan" })
                .then(function (oglas) {
                res.json(oglas);
            })
                .catch(function (error) {
                res.status(500).json({ message: error.message });
            });
        };
        this.posaljiZahtev = function (req, res) {
            oglas_1.default.findByIdAndUpdate(req.body.oglasId, { $push: { zahtevi: { korisnik: req.body.korisnik, status: "pending" } } })
                .then(function (oglas) {
                res.json(oglas);
            })
                .catch(function (error) {
                res.status(500).json({ message: error.message });
            });
        };
        this.obrisiZahtev = function (req, res) {
            oglas_1.default.findByIdAndUpdate(req.body.oglasId, { $pull: { zahtevi: { korisnik: req.body.korisnik } } })
                .then(function (oglas) {
                res.json(oglas);
            })
                .catch(function (error) {
                res.status(500).json({ message: error.message });
            });
        };
        this.prihvatiZahtev = function (req, res) { return __awaiter(_this, void 0, void 0, function () {
            var oglas, rezervacija, error_1;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 7, , 8]);
                        return [4 /*yield*/, oglas_1.default.findById(req.body.oglasId)];
                    case 1:
                        oglas = _a.sent();
                        if (!oglas) {
                            console.log("Oglas nije nadjen");
                            return [2 /*return*/, res.status(404).json({ message: "Oglas nije nadjen" })];
                        }
                        return [4 /*yield*/, rezervacija_1.default.findByIdAndUpdate(oglas.rezervacijaId, { $push: { ucesnici: req.body.korisnik } }, { new: true })];
                    case 2:
                        rezervacija = _a.sent();
                        if (!rezervacija) return [3 /*break*/, 6];
                        if (!(rezervacija.mesta === rezervacija.ucesnici.length)) return [3 /*break*/, 4];
                        oglas.status = "deaktivan";
                        return [4 /*yield*/, oglas.save()];
                    case 3:
                        _a.sent();
                        _a.label = 4;
                    case 4:
                        oglas.zahtevi.pull({ korisnik: req.body.korisnik });
                        return [4 /*yield*/, oglas.save()];
                    case 5:
                        _a.sent();
                        return [2 /*return*/, res.status(200).json({ message: "Zahtev prihvacen" })];
                    case 6: return [2 /*return*/, res.status(200).json({ message: "Zahtev odbijen" })];
                    case 7:
                        error_1 = _a.sent();
                        return [2 /*return*/, res.status(500).json({ message: "Greska prilikom prihvatanja zahteva" })];
                    case 8: return [2 /*return*/];
                }
            });
        }); };
        this.izmeniOglas = function (req, res) {
            oglas_1.default.findOneAndUpdate({ rezervacijaId: req.body.oglasId }, { $set: { datum: req.body.datum, odVreme: req.body.odVreme, doVreme: req.body.doVreme } }, { new: true })
                .then(function (oglas) {
                res.status(200).json(oglas);
            })
                .catch(function (error) {
                res.status(500).json({ "greska": "Greska prilikom izmene oglasa" });
            });
        };
    }
    return OglasController;
}());
exports.OglasController = OglasController;
