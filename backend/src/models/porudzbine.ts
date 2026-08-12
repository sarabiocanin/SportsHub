import mongoose from "mongoose";

const porudzbineSchema = new mongoose.Schema({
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
export default mongoose.model("PorudzbineModel", porudzbineSchema, "porudzbine");