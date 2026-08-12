"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
var mongoose_1 = __importDefault(require("mongoose"));
var userSchema = new mongoose_1.default.Schema({
    username: {
        type: String,
        required: true,
        unique: true
    },
    password: String,
    firstname: String,
    lastname: String,
    mail: {
        type: String,
        require: true,
        unique: true
    },
    phone: String,
    type: String,
    photo: String,
    status: String,
    sports: [String],
    trener: Boolean
});
exports.default = mongoose_1.default.model('UserModel', userSchema, 'user');
