import { Timestamp } from "mongodb";
import mongoose from "mongoose";

const rezervacijeSchema = new mongoose.Schema({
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

export default mongoose.model("RezervacijeModel", rezervacijeSchema, "rezervacije");