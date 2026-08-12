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
exports.RezervacijaController = void 0;
var rezervacija_1 = __importDefault(require("../models/rezervacija"));
var objekat_1 = __importDefault(require("../models/objekat"));
var RezervacijaController = /** @class */ (function () {
    function RezervacijaController() {
        var _this = this;
        this.dodajRezervaciju = function (req, res) {
            var _a = req.body, objekatId = _a.objekatId, terenId = _a.terenId, rezervisao = _a.rezervisao, trener = _a.trener, mesta = _a.mesta, datum = _a.datum, odVreme = _a.odVreme, doVreme = _a.doVreme, individualni = _a.individualni, status = _a.status, sport = _a.sport;
            var rezervacija = new rezervacija_1.default({
                objekatId: objekatId,
                terenId: terenId,
                rezervisao: rezervisao,
                trener: trener,
                mesta: mesta,
                ucesnici: [],
                datum: datum,
                odVreme: odVreme,
                doVreme: doVreme,
                individualni: individualni,
                status: status,
                sport: sport
            });
            rezervacija.save()
                .then(function (saved) {
                res.json(rezervacija);
            })
                .catch(function (error) {
                res.status(500).json({ message: error.message });
            });
        };
        this.rezervacijePoObjektu = function (req, res) {
            var objekatId = req.body.objekatId;
            rezervacija_1.default.find({ objekatId: objekatId })
                .then(function (rezervacije) {
                res.status(200).json(rezervacije);
            })
                .catch(function (error) {
                res.status(500).json({ message: error.message });
            });
        };
        this.rezervacijePoTerenu = function (req, res) {
            var terenId = req.body.terenId;
            rezervacija_1.default.find({ terenId: terenId })
                .then(function (rezervacije) {
                res.status(200).json(rezervacije);
            })
                .catch(function (error) {
                res.status(500).json({ message: error.message });
            });
        };
        this.rezervacijePoKorisniku = function (req, res) {
            var korisnik = req.body.korisnik;
            rezervacija_1.default.find({ rezervisao: korisnik })
                .then(function (rezervacije) {
                res.json(rezervacije);
            })
                .catch(function (error) {
                res.status(500).json({ message: error.message });
            });
        };
        this.promeniStatusRezervacije = function (req, res) {
            rezervacija_1.default.findByIdAndUpdate(req.body.rezervacijaId, { status: req.body.status }, { new: true })
                .then(function (rezervacija) {
                res.json(rezervacija);
            })
                .catch(function (error) {
                res.status(500).json({ "greska": "Greska prilikom promene statusa rezervacije" });
            });
        };
        this.dodajUcesnika = function (req, res) {
            var rezervacijaId = req.body.rezervacijaId.rezervacijaId;
            var ucesnik = req.body.ucesnik.ucesnik;
            rezervacija_1.default.findByIdAndUpdate(rezervacijaId, { $push: { ucesnici: ucesnik } })
                .then(function (rezervacija) {
                res.status(200).json(rezervacija);
            })
                .catch(function (error) {
                res.status(500).json({ message: error.message });
            });
        };
        this.getRezervacijaInfo = function (req, res) { return __awaiter(_this, void 0, void 0, function () {
            var rezervacije, rezInfoNiz, _loop_1, _i, rezervacije_1, rezervacija, err_1;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 6, , 7]);
                        return [4 /*yield*/, rezervacija_1.default.find()];
                    case 1:
                        rezervacije = _a.sent();
                        rezInfoNiz = [];
                        _loop_1 = function (rezervacija) {
                            var rezInfo, objekat, teren;
                            return __generator(this, function (_b) {
                                switch (_b.label) {
                                    case 0:
                                        rezInfo = {
                                            rezervacija: rezervacija,
                                            objekatNaziv: "",
                                            adresa: "",
                                            terenIme: ""
                                        };
                                        return [4 /*yield*/, objekat_1.default.findById(rezervacija.objekatId)];
                                    case 1:
                                        objekat = _b.sent();
                                        if (objekat) {
                                            rezInfo.objekatNaziv = objekat.naziv;
                                            rezInfo.adresa = objekat.adresa;
                                            teren = objekat.tereni.find(function (t) {
                                                return String(t._id) === String(rezervacija.terenId);
                                            });
                                            if (teren) {
                                                rezInfo.terenIme = teren.ime || "";
                                            }
                                        }
                                        rezInfoNiz.push(rezInfo);
                                        return [2 /*return*/];
                                }
                            });
                        };
                        _i = 0, rezervacije_1 = rezervacije;
                        _a.label = 2;
                    case 2:
                        if (!(_i < rezervacije_1.length)) return [3 /*break*/, 5];
                        rezervacija = rezervacije_1[_i];
                        return [5 /*yield**/, _loop_1(rezervacija)];
                    case 3:
                        _a.sent();
                        _a.label = 4;
                    case 4:
                        _i++;
                        return [3 /*break*/, 2];
                    case 5:
                        res.json(rezInfoNiz);
                        return [3 /*break*/, 7];
                    case 6:
                        err_1 = _a.sent();
                        console.log("Error on getRezervacijaInfo", err_1);
                        res.status(500).json(null);
                        return [3 /*break*/, 7];
                    case 7: return [2 /*return*/];
                }
            });
        }); };
        this.getRezervacijaInfoID = function (req, res) { return __awaiter(_this, void 0, void 0, function () {
            var rezervacija_2, rezInfo, objekat, teren, err_2;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 4, , 5]);
                        return [4 /*yield*/, rezervacija_1.default.findById(req.body.rezervacijaId)];
                    case 1:
                        rezervacija_2 = _a.sent();
                        rezInfo = {
                            rezervacija: rezervacija_2,
                            objekatNaziv: "",
                            adresa: "",
                            terenIme: ""
                        };
                        if (!rezervacija_2) return [3 /*break*/, 3];
                        return [4 /*yield*/, objekat_1.default.findById(rezervacija_2.objekatId)];
                    case 2:
                        objekat = _a.sent();
                        if (objekat) {
                            rezInfo.objekatNaziv = objekat.naziv;
                            rezInfo.adresa = objekat.adresa;
                            teren = objekat.tereni.find(function (t) {
                                return String(t._id) === String(rezervacija_2.terenId);
                            });
                            if (teren) {
                                rezInfo.terenIme = teren.ime || "";
                            }
                        }
                        _a.label = 3;
                    case 3:
                        res.json(rezInfo);
                        return [3 /*break*/, 5];
                    case 4:
                        err_2 = _a.sent();
                        console.log("Error on getRezervacijaInfo", err_2);
                        res.status(500).json(null);
                        return [3 /*break*/, 5];
                    case 5: return [2 /*return*/];
                }
            });
        }); };
        this.promeniRezervaciju = function (req, res) {
            rezervacija_1.default.findByIdAndUpdate(req.body.rezervacijaId, { datum: req.body.datum, odVreme: req.body.odVreme, doVreme: req.body.doVreme }, { new: true })
                .then(function (rezervacija) {
                res.status(200).json(rezervacija);
            })
                .catch(function (error) {
                res.status(500).json({ "greska": "Greska prilikom promene rezervacije" });
            });
        };
        this.kazneni = function (req, res) {
            rezervacija_1.default.countDocuments({ objekatId: req.body.objekatId, rezervisao: req.body.rezervisao, status: "odjavljen" })
                .then(function (kazneni) {
                res.status(200).json({ kazneni: kazneni });
            })
                .catch(function (error) {
                res.status(500).json({ "greska": "Greska prilikom kaznenja" });
            });
        };
        this.brPotvrdjenihPoObjektu = function (req, res) {
            rezervacija_1.default.countDocuments({ objekatId: req.body.objekatId, rezervisao: req.body.rezervisao, status: "potvrdjena" })
                .then(function (brPotvrdjenih) {
                res.status(200).json({ brPotvrdjenih: brPotvrdjenih });
            })
                .catch(function (error) {
                res.status(500).json({ "greska": "Greska prilikom dobijanja broja potvrdjenih rezervacija" });
            });
        };
        this.zauzetostTerenaDanas = function (req, res) { return __awaiter(_this, void 0, void 0, function () {
            var rezervacije, zauzetost_1, error_1;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, rezervacija_1.default.find({
                                objekatId: req.body.objekatId,
                                terenId: req.body.terenId,
                                datum: req.body.datum
                            })];
                    case 1:
                        rezervacije = _a.sent();
                        zauzetost_1 = 0;
                        if (rezervacije) {
                            rezervacije.forEach(function (rez) {
                                var _a, _b;
                                var pocetak = Number((_a = rez.odVreme) === null || _a === void 0 ? void 0 : _a.split(":")[0]);
                                var kraj = Number((_b = rez.doVreme) === null || _b === void 0 ? void 0 : _b.split(":")[0]);
                                zauzetost_1 += kraj - pocetak;
                            });
                        }
                        res.status(200).json({ zauzetost: zauzetost_1 });
                        return [3 /*break*/, 3];
                    case 2:
                        error_1 = _a.sent();
                        res.status(500).json({
                            "greska": "Greska prilikom dobijanja zauzetosti terena danas"
                        });
                        return [3 /*break*/, 3];
                    case 3: return [2 /*return*/];
                }
            });
        }); };
    }
    return RezervacijaController;
}());
exports.RezervacijaController = RezervacijaController;
