"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PorudzbinaController = void 0;
var porudzbine_1 = __importDefault(require("../models/porudzbine"));
var PorudzbinaController = /** @class */ (function () {
    function PorudzbinaController() {
        this.dodajPorudzbinu = function (req, res) {
            var items = Array.isArray(req.body) ? req.body : [req.body];
            var docs = items.map(function (p) { return ({
                kupac: p.kupac,
                proizvodId: p.proizvodId,
                proizvodNaziv: p.proizvodNaziv,
                kolicina: p.kolicina,
                cena: p.cena,
                ukupnaCena: p.ukupnaCena,
                datum: p.datum,
                status: p.status,
                sport: p.sport,
            }); });
            porudzbine_1.default.insertMany(docs).then(function () {
                res.json({ message: "Uspesno naruceno" });
            }).catch(function (err) {
                res.status(500).json({ message: err.message });
            });
        };
        this.getPorudzbine = function (req, res) {
            porudzbine_1.default.find().then(function (porudzbine) {
                res.json(porudzbine);
            }).catch(function (err) {
                res.status(500).json({ message: err.message });
            });
        };
        this.getPorudzbinuPoProizvodu = function (req, res) {
            porudzbine_1.default.find({ proizvodId: req.body.proizvodID }).then(function (porudzbine) {
                res.json(porudzbine);
            }).catch(function (err) {
                res.status(500).json({ message: err.message });
            });
        };
        this.updatePorudzbina = function (req, res) {
            porudzbine_1.default.findOneAndUpdate({ _id: req.body.id }, { status: req.body.status }).then(function (porudzbina) {
                res.json(porudzbina);
            }).catch(function (err) {
                res.status(500).json({ message: err.message });
            });
        };
        this.obrisiPorudzbinu = function (req, res) {
            porudzbine_1.default.findByIdAndDelete(req.params.id).then(function (porudzbina) {
                res.json(porudzbina);
            }).catch(function (err) {
                res.status(500).json({ message: err.message });
            });
        };
        this.getPorudzbinePoKorisniku = function (req, res) {
            porudzbine_1.default.find({ kupac: req.body.kupac }).then(function (porudzbine) {
                res.json(porudzbine);
            }).catch(function (err) {
                res.status(500).json({ message: err.message });
            });
        };
        this.otkaziPorudzbinu = function (req, res) {
            porudzbine_1.default.findByIdAndUpdate(req.body.id, { status: "otkazano" }).then(function (porudzbine) {
                res.json(porudzbine);
            }).catch(function (err) {
                res.status(500).json({ message: err.message });
            });
        };
    }
    return PorudzbinaController;
}());
exports.PorudzbinaController = PorudzbinaController;
