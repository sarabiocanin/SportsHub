"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
var mongoose_1 = __importDefault(require("mongoose"));
var porudzbineSchema = new mongoose_1.default.Schema({
    kupac: String,
    proizvodId: String,
    proizvodNaziv: String,
    kolicina: Number,
    cena: Number,
    ukupnaCena: Number,
    datum: Date,
    status: String,
    sport: String
});
exports.default = mongoose_1.default.model("PorudzbineModel", porudzbineSchema, "porudzbine");
