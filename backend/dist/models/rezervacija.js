"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
var mongoose_1 = __importDefault(require("mongoose"));
var rezervacijeSchema = new mongoose_1.default.Schema({
    objekatId: String,
    terenId: String,
    rezervisao: String,
    trener: String,
    mesta: Number,
    ucesnici: [String],
    datum: Date,
    odVreme: String,
    doVreme: String,
    individualni: Boolean,
    status: String,
    sport: String
});
exports.default = mongoose_1.default.model("RezervacijeModel", rezervacijeSchema, "rezervacije");
