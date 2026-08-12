import mongoose from "mongoose";

const zahtevSchema = new mongoose.Schema({
    korisnik: String,
    status: String
})

const oglasSchema = new mongoose.Schema({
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

export default mongoose.model("OglasModel", oglasSchema, "oglasi");