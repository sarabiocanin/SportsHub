"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
var mongoose_1 = __importDefault(require("mongoose"));
var akcijaSchema = new mongoose_1.default.Schema({
    naziv: String,
    status: Boolean,
    odDatum: Date,
    doDatum: Date,
    procenat: Number,
    fiksni: Number
});
var terenSchema = new mongoose_1.default.Schema({
    id: mongoose_1.default.Schema.Types.ObjectId,
    ime: String,
    tip: String,
    kapacitet: Number,
    opis: String,
    sport: String,
    akcije: [akcijaSchema]
});
var komentarSchema = new mongoose_1.default.Schema({
    korisnik: String,
    tekst: String
});
var proizvodSchema = new mongoose_1.default.Schema({
    id: mongoose_1.default.Schema.Types.ObjectId,
    naziv: String,
    sport: String,
    cena: Number,
    zalihe: Number,
    slike: [String],
    akcije: [akcijaSchema]
});
var objekatSchema = new mongoose_1.default.Schema({
    naziv: {
        type: String,
        required: true
    },
    adresa: {
        type: String,
        required: true
    },
    maticniBroj: {
        type: String,
        required: true,
        unique: true
    },
    pib: {
        type: String,
        required: true,
        unique: true
    },
    like: Number,
    dislike: Number,
    zaposleni: [String],
    cena: Number,
    kazneni: Number,
    workingHours: {
        type: {
            pon: { open: String, close: String },
            uto: { open: String, close: String },
            sre: { open: String, close: String },
            cet: { open: String, close: String },
            pet: { open: String, close: String },
            sub: { open: String, close: String },
            ned: { open: String, close: String }
        },
        default: {
            pon: { open: "", close: "" },
            uto: { open: "", close: "" },
            sre: { open: "", close: "" },
            cet: { open: "", close: "" },
            pet: { open: "", close: "" },
            sub: { open: "", close: "" },
            ned: { open: "", close: "" }
        }
    },
    status: {
        type: String,
        default: "nov zahtev"
    },
    tereni: [terenSchema],
    proizvodi: [proizvodSchema],
    komentari: [komentarSchema],
    slike: [String]
});
exports.default = mongoose_1.default.model('ObjekatModel', objekatSchema, 'objekti');
