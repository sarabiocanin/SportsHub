"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
var mongoose_1 = __importDefault(require("mongoose"));
var zahtevSchema = new mongoose_1.default.Schema({
    korisnik: String,
    status: String
});
var oglasSchema = new mongoose_1.default.Schema({
    rezervacijaId: String,
    nazivObjekta: String,
    adresa: String,
    terenIme: String,
    sport: String,
    datum: Date,
    odVreme: String,
    doVreme: String,
    mesta: Number,
    rezervisao: String,
    zahtevi: [zahtevSchema],
    status: String
});
exports.default = mongoose_1.default.model("OglasModel", oglasSchema, "oglasi");
