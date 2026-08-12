import mongoose from 'mongoose'

const akcijaSchema = new mongoose.Schema({
    naziv: String,
    status: Boolean,
    odDatum:Date,
    doDatum:Date,
    procenat: Number,
    fiksni: Number
})

const terenSchema = new mongoose.Schema({
    id: mongoose.Schema.Types.ObjectId,
    ime: String,
    tip: String,
    kapacitet: Number,
    opis: String,
    sport: String,
    akcije: [akcijaSchema]
})

const komentarSchema = new mongoose.Schema({
    korisnik: String,
    tekst: String
})

const proizvodSchema = new mongoose.Schema({
    id: mongoose.Schema.Types.ObjectId,
    naziv: String,
    sport: String,
    cena:Number,
    zalihe: Number,
    slike: [String],
    akcije: [akcijaSchema]
})

const objekatSchema = new mongoose.Schema({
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

export default mongoose.model('ObjekatModel', objekatSchema, 'objekti');