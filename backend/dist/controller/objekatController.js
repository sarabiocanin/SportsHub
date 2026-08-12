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
exports.ObjekatController = void 0;
var multer_1 = __importDefault(require("multer"));
var fs_1 = __importDefault(require("fs"));
var pdfkit_1 = __importDefault(require("pdfkit"));
var objekat_1 = __importDefault(require("../models/objekat"));
var user_1 = __importDefault(require("../models/user"));
var porudzbine_1 = __importDefault(require("../models/porudzbine"));
var rezervacija_1 = __importDefault(require("../models/rezervacija"));
var upload = (0, multer_1.default)({ dest: 'uploads/' });
function vremeUMinutima(vreme) {
    var _a = vreme.split(":").map(Number), sati = _a[0], minuti = _a[1];
    return sati * 60 + minuti;
}
function brojSlotovaUDanu(open, close) {
    return (vremeUMinutima(close) -
        vremeUMinutima(open)) / 60;
}
var ObjekatController = /** @class */ (function () {
    function ObjekatController() {
        var _this = this;
        this.getObjekti = function (req, res) {
            objekat_1.default.find()
                .then(function (objekti) {
                res.json(objekti);
            })
                .catch(function (err) {
                console.log("Error on find objekti", err);
                res.json(null);
            });
        };
        this.getObjekat = function (req, res) {
            objekat_1.default.findOne({ naziv: req.body.naziv })
                .then(function (objekat) {
                res.json(objekat);
            })
                .catch(function (err) {
                console.log("Error on find objekat", err);
                res.json(null);
            });
        };
        this.registerObjekat = function (req, res) { return __awaiter(_this, void 0, void 0, function () {
            var _a, naziv, adresa, maticniBroj, pib, zaposleni, objekat, err_1;
            var _b, _c;
            return __generator(this, function (_d) {
                switch (_d.label) {
                    case 0:
                        _d.trys.push([0, 2, , 3]);
                        _a = req.body, naziv = _a.naziv, adresa = _a.adresa, maticniBroj = _a.maticniBroj, pib = _a.pib, zaposleni = _a.zaposleni;
                        objekat = new objekat_1.default({
                            naziv: naziv,
                            adresa: adresa,
                            maticniBroj: maticniBroj,
                            pib: pib,
                            like: 0,
                            dislike: 0,
                            zaposleni: zaposleni,
                            cena: 0,
                            kazneni: 0,
                            workingHours: {
                                pon: { open: "", close: "" },
                                uto: { open: "", close: "" },
                                sre: { open: "", close: "" },
                                cet: { open: "", close: "" },
                                pet: { open: "", close: "" },
                                sub: { open: "", close: "" },
                                ned: { open: "", close: "" }
                            },
                            status: "nov zahtev",
                            tereni: [],
                            komentari: [],
                            slike: []
                        });
                        return [4 /*yield*/, objekat.save()];
                    case 1:
                        _d.sent();
                        return [2 /*return*/, res.json({ message: "Registrovan nov objekat" })];
                    case 2:
                        err_1 = _d.sent();
                        if (err_1.code === 11000) {
                            if ((_b = err_1.keyPattern) === null || _b === void 0 ? void 0 : _b.maticniBroj) {
                                return [2 /*return*/, res.status(501).json({
                                        message: "Matični broj već postoji."
                                    })];
                            }
                            if ((_c = err_1.keyPattern) === null || _c === void 0 ? void 0 : _c.pib) {
                                return [2 /*return*/, res.status(502).json({
                                        message: "PIB već postoji."
                                    })];
                            }
                        }
                        console.log(err_1);
                        return [2 /*return*/, res.status(500).json({
                                message: "Greška pri registraciji objekta."
                            })];
                    case 3: return [2 /*return*/];
                }
            });
        }); };
        this.nadjiObjekatPoMaticnomBroju = function (req, res) {
            var maticniBroj = req.body.maticniBroj;
            objekat_1.default.findOne({ maticniBroj: maticniBroj }).then(function (objekti) {
                res.json(objekti);
            })
                .catch(function (err) {
                console.log("Error on find objekti", err);
                res.json(null);
            });
        };
        this.dodajZaposlenog = function (req, res) {
            var maticniBroj = req.body.maticniBroj;
            var zaposleni = req.body.zaposleni;
            objekat_1.default.findOne({ maticniBroj: maticniBroj }).then(function (objekat) {
                if (objekat) {
                    objekat.zaposleni.push(zaposleni);
                    objekat.save().then(function () {
                        res.json({ message: "Zaposleni dodan" });
                    });
                }
                else {
                    res.json(null);
                }
            });
        };
        this.getTopObjekti = function (req, res) {
            objekat_1.default.find({ status: "odobreno" })
                .sort({ like: -1 })
                .limit(3)
                .then(function (objekti) { return res.json(objekti); })
                .catch(function (err) {
                console.log("Error on get top objekti", err);
                res.json(null);
            });
        };
        this.getProizvodi = function (req, res) { return __awaiter(_this, void 0, void 0, function () {
            var objekat, proizvodi, _i, objekat_2, o, _a, _b, p, err_2;
            return __generator(this, function (_c) {
                switch (_c.label) {
                    case 0:
                        _c.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, objekat_1.default.find({ status: "odobreno" })];
                    case 1:
                        objekat = _c.sent();
                        proizvodi = [];
                        for (_i = 0, objekat_2 = objekat; _i < objekat_2.length; _i++) {
                            o = objekat_2[_i];
                            for (_a = 0, _b = o.proizvodi; _a < _b.length; _a++) {
                                p = _b[_a];
                                proizvodi.push(p);
                            }
                        }
                        res.json(proizvodi);
                        return [3 /*break*/, 3];
                    case 2:
                        err_2 = _c.sent();
                        console.log("Error on get proizvodi", err_2);
                        res.json([]);
                        return [3 /*break*/, 3];
                    case 3: return [2 /*return*/];
                }
            });
        }); };
        this.getProizvod = function (req, res) { return __awaiter(_this, void 0, void 0, function () {
            var objekat, proizvod, err_3;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, objekat_1.default.findOne({ "proizvodi._id": req.body.id })];
                    case 1:
                        objekat = _a.sent();
                        if (!objekat) {
                            return [2 /*return*/, res.status(404).json(null)];
                        }
                        proizvod = objekat.proizvodi.find(function (p) { return p._id.toString() === req.body.id; });
                        res.json(proizvod !== null && proizvod !== void 0 ? proizvod : null);
                        return [3 /*break*/, 3];
                    case 2:
                        err_3 = _a.sent();
                        console.log("Error on get proizvod", err_3);
                        res.json(null);
                        return [3 /*break*/, 3];
                    case 3: return [2 /*return*/];
                }
            });
        }); };
        this.getTopAkcije = function (req, res) { return __awaiter(_this, void 0, void 0, function () {
            var topAkcije, err_4;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, objekat_1.default.aggregate([
                                {
                                    $match: {
                                        status: "odobreno"
                                    }
                                },
                                {
                                    $unwind: "$proizvodi"
                                },
                                {
                                    $unwind: "$proizvodi.akcije"
                                },
                                {
                                    $match: {
                                        "proizvodi.akcije.status": true
                                    }
                                },
                                {
                                    $sort: {
                                        "proizvodi.akcije.procenat": -1,
                                        "proizvodi.akcije.fiksni": -1
                                    }
                                },
                                {
                                    $project: {
                                        _id: 0,
                                        objekatNaziv: "$naziv",
                                        proizvodId: "$proizvodi._id",
                                        proizvodNaziv: "$proizvodi.naziv",
                                        proizvodCena: "$proizvodi.cena",
                                        proizvodSlike: "$proizvodi.slike",
                                        akcija: {
                                            naziv: "$proizvodi.akcije.naziv",
                                            status: "$proizvodi.akcije.status",
                                            odDatum: "$proizvodi.akcije.odDatum",
                                            doDatum: "$proizvodi.akcije.doDatum",
                                            procenat: "$proizvodi.akcije.procenat",
                                            fiksni: "$proizvodi.akcije.fiksni"
                                        }
                                    }
                                }
                            ])];
                    case 1:
                        topAkcije = _a.sent();
                        res.json(topAkcije);
                        return [3 /*break*/, 3];
                    case 2:
                        err_4 = _a.sent();
                        console.log("Error on getTopAkcije", err_4);
                        res.json([]);
                        return [3 /*break*/, 3];
                    case 3: return [2 /*return*/];
                }
            });
        }); };
        this.gradovi = function (req, res) {
            objekat_1.default.distinct("adresa")
                .then(function (gradovi) {
                res.json(gradovi);
            })
                .catch(function (err) {
                console.log("Error on get gradovi", err);
                res.json([]);
            });
        };
        this.pronadjiObjektePoKriterijumima = function (req, res) {
            var _a = req.body, adresa = _a.adresa, naziv = _a.naziv, sport = _a.sport, tip = _a.tip;
            var filter = {};
            if (adresa && adresa.trim() !== "") {
                filter.adresa = adresa;
            }
            if (naziv && naziv.trim() !== "") {
                filter.naziv = { $regex: naziv, $options: "i" };
            }
            if (sport === null || sport === void 0 ? void 0 : sport.trim()) {
                filter["tereni.sport"] = sport;
            }
            if (tip === null || tip === void 0 ? void 0 : tip.trim()) {
                filter["tereni.tip"] = tip;
            }
            objekat_1.default.find(filter)
                .then(function (objekti) {
                res.json(objekti);
            })
                .catch(function (err) {
                console.log(err);
                res.json([]);
            });
        };
        this.mojiObjekti = function (req, res) { return __awaiter(_this, void 0, void 0, function () {
            var kor_ime, objekti, mojiObjekti, _i, objekti_1, o, i, err_5;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        kor_ime = req.body.kor_ime;
                        return [4 /*yield*/, objekat_1.default.find({})];
                    case 1:
                        objekti = _a.sent();
                        mojiObjekti = [];
                        for (_i = 0, objekti_1 = objekti; _i < objekti_1.length; _i++) {
                            o = objekti_1[_i];
                            for (i = 0; i < o.zaposleni.length; i++) {
                                if (o.zaposleni[i] == kor_ime)
                                    mojiObjekti.push(o);
                            }
                        }
                        res.json(mojiObjekti);
                        return [3 /*break*/, 3];
                    case 2:
                        err_5 = _a.sent();
                        console.log("Zaposleni nema ni jedan objekat");
                        res.json([]);
                        return [3 /*break*/, 3];
                    case 3: return [2 /*return*/];
                }
            });
        }); };
        this.dodajTeren = function (req, res) { return __awaiter(_this, void 0, void 0, function () {
            var naziv, teren, objekat, err_6;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        naziv = req.body.naziv;
                        teren = {
                            ime: req.body.ime,
                            kapacitet: req.body.kapacitet,
                            tip: req.body.tip,
                            opis: req.body.opis,
                            sport: req.body.sport
                        };
                        return [4 /*yield*/, objekat_1.default.findOneAndUpdate({ naziv: naziv }, { $push: { tereni: teren } }, { new: true })];
                    case 1:
                        objekat = _a.sent();
                        res.json(objekat);
                        return [3 /*break*/, 3];
                    case 2:
                        err_6 = _a.sent();
                        console.log("Error on tereni", err_6);
                        res.status(500).json("Teren nije dodat");
                        return [3 /*break*/, 3];
                    case 3: return [2 /*return*/];
                }
            });
        }); };
        this.obrisiTeren = function (req, res) { return __awaiter(_this, void 0, void 0, function () {
            var _a, nazivObjekta, terenID, objekat, err_7;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        _b.trys.push([0, 2, , 3]);
                        _a = req.body, nazivObjekta = _a.nazivObjekta, terenID = _a.terenID;
                        return [4 /*yield*/, objekat_1.default.findOneAndUpdate({ naziv: nazivObjekta }, { $pull: {
                                    tereni: { _id: terenID }
                                } }, { new: true })];
                    case 1:
                        objekat = _b.sent();
                        res.json(objekat);
                        return [3 /*break*/, 3];
                    case 2:
                        err_7 = _b.sent();
                        res.status(500).json("Greska");
                        return [3 /*break*/, 3];
                    case 3: return [2 /*return*/];
                }
            });
        }); };
        this.urediTeren = function (req, res) { return __awaiter(_this, void 0, void 0, function () {
            var _a, naziv, terenID, ime, kapacitet, tip, opis, sport;
            return __generator(this, function (_b) {
                _a = req.body, naziv = _a.naziv, terenID = _a.terenID, ime = _a.ime, kapacitet = _a.kapacitet, tip = _a.tip, opis = _a.opis, sport = _a.sport;
                objekat_1.default.findOneAndUpdate({
                    naziv: naziv,
                    "tereni._id": terenID
                }, {
                    $set: {
                        "tereni.$.ime": ime,
                        "tereni.$.kapacitet": kapacitet,
                        "tereni.$.tip": tip,
                        "tereni.$.opis": opis,
                        "tereni.$.sport": sport
                    }
                }, { new: true }).then(function (objekat) {
                    res.json(objekat);
                }).catch(function (err) {
                    console.log("Error on urediTeren", err);
                    res.status(500).json(null);
                });
                return [2 /*return*/];
            });
        }); };
        this.dodajProizvod = function (req, res) { return __awaiter(_this, void 0, void 0, function () {
            var naziv, proizvod, objekat, err_8;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        naziv = req.body.objekat;
                        proizvod = {
                            naziv: req.body.naziv,
                            sport: req.body.sport,
                            cena: req.body.cena,
                            zalihe: req.body.zalihe,
                            slike: req.body.slike
                        };
                        return [4 /*yield*/, objekat_1.default.findOneAndUpdate({ naziv: naziv }, { $push: { proizvodi: proizvod } }, { new: true })];
                    case 1:
                        objekat = _a.sent();
                        res.json(objekat);
                        return [3 /*break*/, 3];
                    case 2:
                        err_8 = _a.sent();
                        console.log("Error on dodajProizvod", err_8);
                        res.status(500).json(null);
                        return [3 /*break*/, 3];
                    case 3: return [2 /*return*/];
                }
            });
        }); };
        this.urediProizvod = function (req, res) { return __awaiter(_this, void 0, void 0, function () {
            var _a, proizvodID, naziv, sport, cena, zalihe, objekat, proizvod, err_9;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        _a = req.body, proizvodID = _a.proizvodID, naziv = _a.naziv, sport = _a.sport, cena = _a.cena, zalihe = _a.zalihe;
                        _b.label = 1;
                    case 1:
                        _b.trys.push([1, 3, , 4]);
                        return [4 /*yield*/, objekat_1.default.findOneAndUpdate({
                                "proizvodi._id": proizvodID
                            }, {
                                $set: {
                                    "proizvodi.$.naziv": naziv,
                                    "proizvodi.$.sport": sport,
                                    "proizvodi.$.cena": cena,
                                    "proizvodi.$.zalihe": zalihe
                                }
                            }, { new: true })];
                    case 2:
                        objekat = _b.sent();
                        if (!objekat) {
                            return [2 /*return*/, res.status(404).json(null)];
                        }
                        proizvod = objekat.proizvodi.find(function (p) { return p._id.toString() === proizvodID; });
                        res.json(proizvod);
                        return [3 /*break*/, 4];
                    case 3:
                        err_9 = _b.sent();
                        console.log("Error on urediProizvod", err_9);
                        res.status(500).json(null);
                        return [3 /*break*/, 4];
                    case 4: return [2 /*return*/];
                }
            });
        }); };
        this.obrisiProizvod = function (req, res) { return __awaiter(_this, void 0, void 0, function () {
            var _a, nazivObjekta, proizvodID, objekat, err_10;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        _b.trys.push([0, 2, , 3]);
                        _a = req.body, nazivObjekta = _a.nazivObjekta, proizvodID = _a.proizvodID;
                        return [4 /*yield*/, objekat_1.default.findOneAndUpdate({ naziv: nazivObjekta }, { $pull: {
                                    proizvodi: { _id: proizvodID }
                                } }, { new: true })];
                    case 1:
                        objekat = _b.sent();
                        res.json(objekat);
                        return [3 /*break*/, 3];
                    case 2:
                        err_10 = _b.sent();
                        res.status(500).json("Greska");
                        return [3 /*break*/, 3];
                    case 3: return [2 /*return*/];
                }
            });
        }); };
        this.dodajSlikuProizvod = function (req, res) { return __awaiter(_this, void 0, void 0, function () {
            var _a, nazivObjekta, proizvodID_1, slika, objekat, proizvod, err_11;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        _b.trys.push([0, 2, , 3]);
                        _a = req.body, nazivObjekta = _a.nazivObjekta, proizvodID_1 = _a.proizvodID, slika = _a.slika;
                        return [4 /*yield*/, objekat_1.default.findOneAndUpdate({ naziv: nazivObjekta, "proizvodi._id": proizvodID_1 }, { $push: { "proizvodi.$.slike": slika } }, { new: true })];
                    case 1:
                        objekat = _b.sent();
                        if (!objekat) {
                            return [2 /*return*/, res.status(404).json(null)];
                        }
                        proizvod = objekat.proizvodi.find(function (p) { return p._id.toString() === proizvodID_1; });
                        res.json(proizvod);
                        return [3 /*break*/, 3];
                    case 2:
                        err_11 = _b.sent();
                        res.status(500).json("Greska");
                        return [3 /*break*/, 3];
                    case 3: return [2 /*return*/];
                }
            });
        }); };
        this.obrisiSlikuProizvod = function (req, res) { return __awaiter(_this, void 0, void 0, function () {
            var _a, nazivObjekta, proizvodID_2, slika, objekat, proizvod, err_12;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        _b.trys.push([0, 2, , 3]);
                        _a = req.body, nazivObjekta = _a.nazivObjekta, proizvodID_2 = _a.proizvodID, slika = _a.slika;
                        return [4 /*yield*/, objekat_1.default.findOneAndUpdate({ naziv: nazivObjekta, "proizvodi._id": proizvodID_2 }, { $pull: { "proizvodi.$.slike": slika } }, { new: true })];
                    case 1:
                        objekat = _b.sent();
                        if (!objekat) {
                            return [2 /*return*/, res.status(404).json(null)];
                        }
                        proizvod = objekat.proizvodi.find(function (p) { return p._id.toString() === proizvodID_2; });
                        res.json(proizvod);
                        return [3 /*break*/, 3];
                    case 2:
                        err_12 = _b.sent();
                        res.status(500).json("Greska");
                        return [3 /*break*/, 3];
                    case 3: return [2 /*return*/];
                }
            });
        }); };
        this.obrisiSliku = function (req, res) { return __awaiter(_this, void 0, void 0, function () {
            var _a, nazivObjekta, slika, objekat, err_13;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        _b.trys.push([0, 2, , 3]);
                        _a = req.body, nazivObjekta = _a.nazivObjekta, slika = _a.slika;
                        return [4 /*yield*/, objekat_1.default.findOneAndUpdate({ naziv: nazivObjekta }, { $pull: {
                                    slike: slika
                                } }, { new: true })];
                    case 1:
                        objekat = _b.sent();
                        res.json(objekat);
                        return [3 /*break*/, 3];
                    case 2:
                        err_13 = _b.sent();
                        res.status(500).json("Greska");
                        return [3 /*break*/, 3];
                    case 3: return [2 /*return*/];
                }
            });
        }); };
        this.dodajKomentar = function (req, res) { return __awaiter(_this, void 0, void 0, function () {
            var naziv, kom, objekat, err_14;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        naziv = req.body.naziv;
                        kom = {
                            korisnik: req.body.korisnik,
                            tekst: req.body.tekst,
                        };
                        return [4 /*yield*/, objekat_1.default.findOneAndUpdate({ naziv: naziv }, { $push: { komentari: kom } }, { new: true })];
                    case 1:
                        objekat = _a.sent();
                        res.json(objekat);
                        return [3 /*break*/, 3];
                    case 2:
                        err_14 = _a.sent();
                        console.log("Error on dodajKomentar", err_14);
                        res.status(500).json(null);
                        return [3 /*break*/, 3];
                    case 3: return [2 /*return*/];
                }
            });
        }); };
        this.dostupniSportovi = function (req, res) { return __awaiter(_this, void 0, void 0, function () {
            var objekat, sportovi, i, korisnik, j, err_15;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 6, , 7]);
                        return [4 /*yield*/, objekat_1.default.findOne({ naziv: req.body.naziv })];
                    case 1:
                        objekat = _a.sent();
                        sportovi = [];
                        if (!objekat) return [3 /*break*/, 5];
                        i = 0;
                        _a.label = 2;
                    case 2:
                        if (!(i < objekat.zaposleni.length)) return [3 /*break*/, 5];
                        return [4 /*yield*/, user_1.default.findOne({ username: objekat.zaposleni[i] })];
                    case 3:
                        korisnik = _a.sent();
                        if (korisnik) {
                            for (j = 0; j < korisnik.sports.length; j++) {
                                if (!sportovi.includes(korisnik.sports[j])) {
                                    sportovi.push(korisnik.sports[j]);
                                }
                            }
                        }
                        _a.label = 4;
                    case 4:
                        i++;
                        return [3 /*break*/, 2];
                    case 5:
                        res.json(sportovi);
                        return [3 /*break*/, 7];
                    case 6:
                        err_15 = _a.sent();
                        console.log("Nema dostupnih sportova");
                        res.json([]);
                        return [3 /*break*/, 7];
                    case 7: return [2 /*return*/];
                }
            });
        }); };
        this.sacuvajPromene = function (req, res) { return __awaiter(_this, void 0, void 0, function () {
            var _a, naziv, cena, kazneni, workingHours, objekat, err_16;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        _b.trys.push([0, 2, , 3]);
                        _a = req.body, naziv = _a.naziv, cena = _a.cena, kazneni = _a.kazneni, workingHours = _a.workingHours;
                        return [4 /*yield*/, objekat_1.default.findOneAndUpdate({ naziv: naziv }, {
                                $set: {
                                    cena: cena,
                                    kazneni: kazneni,
                                    workingHours: workingHours
                                }
                            }, { new: true })];
                    case 1:
                        objekat = _b.sent();
                        return [2 /*return*/, res.json(objekat)];
                    case 2:
                        err_16 = _b.sent();
                        console.log(err_16);
                        return [2 /*return*/, res.status(500).json("Greška pri čuvanju promena")];
                    case 3: return [2 /*return*/];
                }
            });
        }); };
        this.updateStatus = function (req, res) { return __awaiter(_this, void 0, void 0, function () {
            var objekat, err_17;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, objekat_1.default.findOneAndUpdate({ naziv: req.body.naziv }, { $set: { status: req.body.status } }, { new: true })];
                    case 1:
                        objekat = _a.sent();
                        res.json(objekat);
                        return [3 /*break*/, 3];
                    case 2:
                        err_17 = _a.sent();
                        console.log("Error on updateStatus", err_17);
                        res.status(500).json(null);
                        return [3 /*break*/, 3];
                    case 3: return [2 /*return*/];
                }
            });
        }); };
        this.dodajSliku = function (req, res) { return __awaiter(_this, void 0, void 0, function () {
            var objekat, err_18;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, objekat_1.default.findOneAndUpdate({ naziv: req.body.naziv }, { $push: { slike: req.body.slika } }, { new: true })];
                    case 1:
                        objekat = _a.sent();
                        res.json(objekat);
                        return [3 /*break*/, 3];
                    case 2:
                        err_18 = _a.sent();
                        console.log("Error on dodajSliku", err_18);
                        res.status(500).json(null);
                        return [3 /*break*/, 3];
                    case 3: return [2 /*return*/];
                }
            });
        }); };
        this.akcijaProizvod = function (req, res) { return __awaiter(_this, void 0, void 0, function () {
            var _a, nazivObjekta, proizvodID_3, naziv, odDatum, doDatum, procenat, fiksni, akcija, objekat, proizvod, err_19;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        _b.trys.push([0, 2, , 3]);
                        _a = req.body, nazivObjekta = _a.nazivObjekta, proizvodID_3 = _a.proizvodID, naziv = _a.naziv, odDatum = _a.odDatum, doDatum = _a.doDatum, procenat = _a.procenat, fiksni = _a.fiksni;
                        akcija = {
                            naziv: naziv,
                            status: true,
                            odDatum: odDatum,
                            doDatum: doDatum,
                            procenat: procenat,
                            fiksni: fiksni
                        };
                        return [4 /*yield*/, objekat_1.default.findOneAndUpdate({ naziv: nazivObjekta, "proizvodi._id": proizvodID_3 }, { $push: { "proizvodi.$.akcije": akcija } }, { new: true })];
                    case 1:
                        objekat = _b.sent();
                        if (!objekat) {
                            return [2 /*return*/, res.status(404).json(null)];
                        }
                        proizvod = objekat.proizvodi.find(function (p) { return p._id.toString() === proizvodID_3; });
                        res.json(proizvod);
                        return [3 /*break*/, 3];
                    case 2:
                        err_19 = _b.sent();
                        console.log("Error on akcijaProizvod", err_19);
                        res.status(500).json(null);
                        return [3 /*break*/, 3];
                    case 3: return [2 /*return*/];
                }
            });
        }); };
        this.aktivirajDeaktivirajAkciju = function (req, res) { return __awaiter(_this, void 0, void 0, function () {
            var _a, nazivObjekta, proizvodID_4, akcijaID, status_1, objekat, proizvod, err_20;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        _b.trys.push([0, 2, , 3]);
                        _a = req.body, nazivObjekta = _a.nazivObjekta, proizvodID_4 = _a.proizvodID, akcijaID = _a.akcijaID, status_1 = _a.status;
                        return [4 /*yield*/, objekat_1.default.findOneAndUpdate({ naziv: nazivObjekta }, { $set: { "proizvodi.$[proizvod].akcije.$[akcija].status": status_1 } }, {
                                new: true,
                                arrayFilters: [
                                    { "proizvod._id": proizvodID_4 },
                                    { "akcija._id": akcijaID }
                                ]
                            })];
                    case 1:
                        objekat = _b.sent();
                        if (!objekat) {
                            return [2 /*return*/, res.status(404).json(null)];
                        }
                        proizvod = objekat.proizvodi.find(function (p) { return p._id.toString() === proizvodID_4; });
                        if (!proizvod) {
                            return [2 /*return*/, res.status(404).json(null)];
                        }
                        res.json(proizvod);
                        return [3 /*break*/, 3];
                    case 2:
                        err_20 = _b.sent();
                        console.log("Error on aktivirajDeaktivirajAkciju", err_20);
                        res.status(500).json(null);
                        return [3 /*break*/, 3];
                    case 3: return [2 /*return*/];
                }
            });
        }); };
        this.dodajLike = function (req, res) { return __awaiter(_this, void 0, void 0, function () {
            var nazivObjekta, objekat, err_21;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        nazivObjekta = req.body.nazivObjekta;
                        return [4 /*yield*/, objekat_1.default.findOneAndUpdate({ naziv: nazivObjekta }, { $inc: { like: 1 } }, { new: true })];
                    case 1:
                        objekat = _a.sent();
                        res.json(objekat);
                        return [3 /*break*/, 3];
                    case 2:
                        err_21 = _a.sent();
                        res.status(500).json("Greska");
                        return [3 /*break*/, 3];
                    case 3: return [2 /*return*/];
                }
            });
        }); };
        this.dodajDislike = function (req, res) { return __awaiter(_this, void 0, void 0, function () {
            var nazivObjekta, objekat, err_22;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        nazivObjekta = req.body.nazivObjekta;
                        return [4 /*yield*/, objekat_1.default.findOneAndUpdate({ naziv: nazivObjekta }, { $inc: { dislike: 1 } }, { new: true })];
                    case 1:
                        objekat = _a.sent();
                        res.json(objekat);
                        return [3 /*break*/, 3];
                    case 2:
                        err_22 = _a.sent();
                        res.status(500).json("Greska");
                        return [3 /*break*/, 3];
                    case 3: return [2 /*return*/];
                }
            });
        }); };
        this.izvestajPorudzbina = function (req, res) { return __awaiter(_this, void 0, void 0, function () {
            var objekat, pocetakMeseca, krajMeseca, promet, _i, _a, proizvod, porudzbine, ukupnaCena, _b, porudzbine_2, porudzbina, doc, y, _c, promet_1, p, err_23;
            return __generator(this, function (_d) {
                switch (_d.label) {
                    case 0:
                        _d.trys.push([0, 6, , 7]);
                        return [4 /*yield*/, objekat_1.default.findOne({ naziv: req.body.naziv })];
                    case 1:
                        objekat = _d.sent();
                        if (!objekat) {
                            res.status(404).json("Objekat nije pronadjen");
                            return [2 /*return*/];
                        }
                        pocetakMeseca = new Date(req.body.godina, req.body.mesec - 1, 1);
                        krajMeseca = new Date(req.body.godina, req.body.mesec, 1);
                        promet = [];
                        _i = 0, _a = objekat.proizvodi;
                        _d.label = 2;
                    case 2:
                        if (!(_i < _a.length)) return [3 /*break*/, 5];
                        proizvod = _a[_i];
                        return [4 /*yield*/, porudzbine_1.default.find({ proizvodId: proizvod._id.toString(), status: "preuzeto", datum: { $gte: pocetakMeseca, $lt: krajMeseca } })];
                    case 3:
                        porudzbine = _d.sent();
                        ukupnaCena = 0;
                        for (_b = 0, porudzbine_2 = porudzbine; _b < porudzbine_2.length; _b++) {
                            porudzbina = porudzbine_2[_b];
                            ukupnaCena += porudzbina.ukupnaCena || 0;
                        }
                        promet.push({ proizvodNaziv: proizvod.naziv || "", ukupnaCena: ukupnaCena });
                        _d.label = 4;
                    case 4:
                        _i++;
                        return [3 /*break*/, 2];
                    case 5:
                        doc = new pdfkit_1.default();
                        res.setHeader('Content-Type', 'application/pdf');
                        res.setHeader('Content-Disposition', 'attachment; filename=izvestaj.pdf');
                        doc.pipe(res);
                        doc.text("Izvestaj o prometu", 100, 100);
                        doc.text("Objekat: " + objekat.naziv, 100, 120);
                        y = 140;
                        for (_c = 0, promet_1 = promet; _c < promet_1.length; _c++) {
                            p = promet_1[_c];
                            doc.text("".concat(p.proizvodNaziv, ": ").concat(p.ukupnaCena), 100, y);
                            y += 20;
                        }
                        doc.end();
                        return [3 /*break*/, 7];
                    case 6:
                        err_23 = _d.sent();
                        res.status(500).json("Greska");
                        return [3 /*break*/, 7];
                    case 7: return [2 /*return*/];
                }
            });
        }); };
        this.izvestajTeren = function (req, res) { return __awaiter(_this, void 0, void 0, function () {
            var objekat, godina, mesec, dani, brojDana, ukupnoSlotova, dan, datum, danUNedelji, radnoVreme, pocetakMeseca, krajMeseca, izvestaj, _i, _a, teren, rezervacije, zauzetiSlotovi, _b, rezervacije_1, rezervacija, popunjenost, doc, y, _c, izvestaj_1, t, err_24;
            return __generator(this, function (_d) {
                switch (_d.label) {
                    case 0:
                        _d.trys.push([0, 6, , 7]);
                        return [4 /*yield*/, objekat_1.default.findOne({
                                naziv: req.body.naziv
                            })];
                    case 1:
                        objekat = _d.sent();
                        if (!objekat) {
                            res.status(404).json("Objekat nije pronadjen");
                            return [2 /*return*/];
                        }
                        godina = req.body.godina;
                        mesec = req.body.mesec;
                        dani = [
                            "ned",
                            "pon",
                            "uto",
                            "sre",
                            "cet",
                            "pet",
                            "sub"
                        ];
                        brojDana = new Date(godina, mesec, 0).getDate();
                        ukupnoSlotova = 0;
                        for (dan = 1; dan <= brojDana; dan++) {
                            datum = new Date(godina, mesec - 1, dan);
                            danUNedelji = dani[datum.getDay()];
                            radnoVreme = objekat.workingHours[danUNedelji];
                            if ((radnoVreme === null || radnoVreme === void 0 ? void 0 : radnoVreme.open) && (radnoVreme === null || radnoVreme === void 0 ? void 0 : radnoVreme.close)) {
                                ukupnoSlotova += brojSlotovaUDanu(radnoVreme.open, radnoVreme.close);
                            }
                        }
                        pocetakMeseca = new Date(godina, mesec - 1, 1);
                        krajMeseca = new Date(godina, mesec, 1);
                        izvestaj = [];
                        _i = 0, _a = objekat.tereni;
                        _d.label = 2;
                    case 2:
                        if (!(_i < _a.length)) return [3 /*break*/, 5];
                        teren = _a[_i];
                        return [4 /*yield*/, rezervacija_1.default.find({
                                terenId: teren._id.toString(),
                                datum: {
                                    $gte: pocetakMeseca,
                                    $lt: krajMeseca
                                }
                            })];
                    case 3:
                        rezervacije = _d.sent();
                        zauzetiSlotovi = 0;
                        for (_b = 0, rezervacije_1 = rezervacije; _b < rezervacije_1.length; _b++) {
                            rezervacija = rezervacije_1[_b];
                            if (rezervacija.odVreme && rezervacija.doVreme) {
                                zauzetiSlotovi += brojSlotovaUDanu(rezervacija.odVreme, rezervacija.doVreme);
                            }
                        }
                        popunjenost = ukupnoSlotova > 0
                            ? (zauzetiSlotovi / ukupnoSlotova) * 100
                            : 0;
                        izvestaj.push({
                            imeTerena: teren.ime || "",
                            ukupanBrojSlotova: ukupnoSlotova,
                            zauzetiSlotovi: zauzetiSlotovi,
                            popunjenostProcenat: Number(popunjenost.toFixed(2))
                        });
                        _d.label = 4;
                    case 4:
                        _i++;
                        return [3 /*break*/, 2];
                    case 5:
                        doc = new pdfkit_1.default();
                        res.setHeader('Content-Type', 'application/pdf');
                        res.setHeader('Content-Disposition', 'attachment; filename=izvestaj.pdf');
                        doc.pipe(res);
                        doc.text("Izvestaj o terenima", 100, 100);
                        doc.text("Objekat: " + objekat.naziv, 100, 120);
                        y = 140;
                        for (_c = 0, izvestaj_1 = izvestaj; _c < izvestaj_1.length; _c++) {
                            t = izvestaj_1[_c];
                            doc.text("Teren: ".concat(t.imeTerena), 100, y);
                            doc.text("Dostupni slotovi: ".concat(t.ukupanBrojSlotova - t.zauzetiSlotovi), 100, y + 20);
                            doc.text("Zauzeti slotovi: ".concat(t.zauzetiSlotovi), 100, y + 20);
                            doc.text("Popunjenost: ".concat(t.popunjenostProcenat, "%"), 100, y + 40);
                            y += 60;
                        }
                        doc.end();
                        return [3 /*break*/, 7];
                    case 6:
                        err_24 = _d.sent();
                        res.status(500).json("Greska");
                        return [3 /*break*/, 7];
                    case 7: return [2 /*return*/];
                }
            });
        }); };
        this.uploadJson = [
            upload.single('file'),
            function (req, res) { return __awaiter(_this, void 0, void 0, function () {
                var filePath, data, objekti, err_25;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0:
                            _a.trys.push([0, 5, , 6]);
                            filePath = req.file.path;
                            data = fs_1.default.readFileSync(filePath, 'utf-8');
                            objekti = JSON.parse(data);
                            if (!Array.isArray(objekti)) return [3 /*break*/, 2];
                            return [4 /*yield*/, objekat_1.default.insertMany(objekti)];
                        case 1:
                            _a.sent();
                            return [3 /*break*/, 4];
                        case 2: return [4 /*yield*/, objekat_1.default.create(objekti)];
                        case 3:
                            _a.sent();
                            _a.label = 4;
                        case 4:
                            res.json({ message: "Uspešan import JSON fajla" });
                            return [3 /*break*/, 6];
                        case 5:
                            err_25 = _a.sent();
                            console.log(err_25);
                            res.status(500).json({ message: "Greška pri upload-u JSON-a" });
                            return [3 /*break*/, 6];
                        case 6: return [2 /*return*/];
                    }
                });
            }); }
        ];
    }
    return ObjekatController;
}());
exports.ObjekatController = ObjekatController;
