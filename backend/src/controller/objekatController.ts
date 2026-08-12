import express from "express";
import multer from 'multer';
import fs from 'fs';
import PDFDocument from 'pdfkit';
import ObjekatModel from "../models/objekat";
import UserModel from "../models/user"
import PorudzbinaModel from "../models/porudzbine"
import RezervacijaModel from "../models/rezervacija"

interface TopAkcija {
    objekatNaziv: string;
    proizvodId: string;
    proizvodNaziv: string;
    akcija: {
        naziv: string;
        status: boolean;
        odDatum: Date;
        doDatum: Date;
        procenat: number;
        fiksni: number;
    };
}

const upload = multer({ dest: 'uploads/' });


function vremeUMinutima(vreme: string){
    const [sati, minuti] = vreme.split(":").map(Number);
    return sati * 60 + minuti;
}


function brojSlotovaUDanu(open:string, close:string){
    return (
        vremeUMinutima(close) -
        vremeUMinutima(open)
    ) / 60;
}

export class ObjekatController {

    getObjekti = (req: express.Request, res: express.Response) => {
        ObjekatModel.find()
            .then((objekti) => {
                res.json(objekti);
            })
            .catch((err) => {
                console.log("Error on find objekti", err);
                res.json(null);
            });
    }

    getObjekat = (req: express.Request, res: express.Response)=> {
        ObjekatModel.findOne({naziv: req.body.naziv})
            .then((objekat) => {
                res.json(objekat);
            })
            .catch((err) => {
                console.log("Error on find objekat", err);
                res.json(null);
            });
    }

    registerObjekat = async (req: express.Request, res: express.Response) => {
    try {
        const {
            naziv,
            adresa,
            maticniBroj,
            pib,
            zaposleni
        } = req.body;

        const objekat = new ObjekatModel({
            naziv,
            adresa,
            maticniBroj,
            pib,
            like: 0,
            dislike: 0,
            zaposleni,
            cena: 0,
            kazneni: 0,
            workingHours: {
                pon: { open: "", close: "" },
                uto: { open: "", close: "" },
                sre: { open: "", close: "" },
                cet: { open: "", close: "" },
                pet: { open: "", close: "" },
                sub: { open: "", close: "" },
                ned: { open: "", close: "" }
            },
            status: "nov zahtev",
            tereni: [],
            komentari: [],
            slike: []
        });

        await objekat.save();

        return res.json({ message: "Registrovan nov objekat" });

    } catch (err: any) {

        if (err.code === 11000) {

            if (err.keyPattern?.maticniBroj) {
                return res.status(501).json({
                    message: "Matični broj već postoji."
                });
            }

            if (err.keyPattern?.pib) {
                return res.status(502).json({
                    message: "PIB već postoji."
                });
            }
        }

        console.log(err);
        return res.status(500).json({
            message: "Greška pri registraciji objekta."
        });
    }
    }

    nadjiObjekatPoMaticnomBroju = (req: express.Request, res: express.Response) => {
        let maticniBroj = req.body.maticniBroj; 

        ObjekatModel.findOne({ maticniBroj: maticniBroj }).then((objekti) => {
                res.json(objekti);
            })
            .catch((err) => {
                console.log("Error on find objekti", err);
                res.json(null);
            });
    }

    dodajZaposlenog = (req: express.Request, res: express.Response) => {
        let maticniBroj = req.body.maticniBroj;
        let zaposleni = req.body.zaposleni;

        ObjekatModel.findOne({ maticniBroj: maticniBroj }).then((objekat) => {
            if (objekat) {
                objekat.zaposleni.push(zaposleni);
                objekat.save().then(() => {
                    res.json({ message: "Zaposleni dodan" });
                });
            } else {
                res.json(null);
            }
        });
    }

    getTopObjekti = (req: express.Request, res: express.Response) => {
        ObjekatModel.find({status: "odobreno"})
            .sort({ like: -1 })
            .limit(3)
            .then(objekti => res.json(objekti))
            .catch(err => {
                console.log("Error on get top objekti", err);
                res.json(null);
            });
    }

    getProizvodi = async (req: express.Request, res: express.Response) => {
        try{
            const objekat = await ObjekatModel.find({status: "odobreno"})
            let proizvodi = []
            for(let o of objekat){
                for(let p of o.proizvodi){
                    proizvodi.push(p)
                }
            }
            res.json(proizvodi)
        } catch (err){
            console.log("Error on get proizvodi", err);
            res.json([]);
        }
    }

    getProizvod = async (req: express.Request, res: express.Response) => {
        try{
            const objekat = await ObjekatModel.findOne({ "proizvodi._id": req.body.id })
            if(!objekat){
                return res.status(404).json(null);
            }
            const proizvod = objekat.proizvodi.find(
                p => p._id.toString() === req.body.id
            );
            res.json(proizvod ?? null)
        } catch (err){
            console.log("Error on get proizvod", err);
            res.json(null);
        }
    }

    getTopAkcije = async (req: express.Request, res: express.Response) => {
        try {
            const topAkcije: TopAkcija[] = await ObjekatModel.aggregate([
                {
                    $match: {
                        status: "odobreno"
                    }
                },
                {
                    $unwind: "$proizvodi"
                },
                {
                    $unwind: "$proizvodi.akcije"
                },
                {
                    $match: {
                        "proizvodi.akcije.status": true
                    }
                },
                {
                    $sort: {
                        "proizvodi.akcije.procenat": -1,
                        "proizvodi.akcije.fiksni": -1
                    }
                },
                {
                    $project: {
                        _id: 0,
                        objekatNaziv: "$naziv",
                        proizvodId: "$proizvodi._id",
                        proizvodNaziv   : "$proizvodi.naziv",
                        proizvodCena: "$proizvodi.cena",
                        proizvodSlike: "$proizvodi.slike",
                        akcija: {
                            naziv: "$proizvodi.akcije.naziv",
                            status: "$proizvodi.akcije.status",
                            odDatum: "$proizvodi.akcije.odDatum",
                            doDatum: "$proizvodi.akcije.doDatum",
                            procenat: "$proizvodi.akcije.procenat",
                            fiksni: "$proizvodi.akcije.fiksni"
                        }
                    }
                }
            ]);
    
            res.json(topAkcije);
    
        } catch (err) {
            console.log("Error on getTopAkcije", err);
            res.json([]);
        }
    }

    gradovi = (req: express.Request, res: express.Response) => {
        ObjekatModel.distinct("adresa")
            .then((gradovi) => {
                res.json(gradovi);
            })
            .catch((err) => {
                console.log("Error on get gradovi", err);
                res.json([]);
            });
    }

    pronadjiObjektePoKriterijumima = (req: express.Request, res: express.Response) => {
        const { adresa,naziv, sport, tip} = req.body;
        let filter: any = {};

        if (adresa && adresa.trim() !== "") {
            filter.adresa = adresa;
        }

        if (naziv && naziv.trim() !== "") {
            filter.naziv = { $regex: naziv, $options: "i" };
        }

        if (sport?.trim()) {
            filter["tereni.sport"] = sport;
        }

        if (tip?.trim()) {
            filter["tereni.tip"] = tip;
        }

        ObjekatModel.find(filter)
            .then((objekti) => {
                res.json(objekti);
            })
            .catch((err) => {
                console.log(err);
                res.json([]);
            });
    }

    mojiObjekti = async(req: express.Request, res: express.Response) => {
        try{let kor_ime = req.body.kor_ime

        const objekti = await ObjekatModel.find({})

        let mojiObjekti = []

        for(let o of objekti){
            for(let i = 0; i< o.zaposleni.length; i++){
                if(o.zaposleni[i]==kor_ime)
                    mojiObjekti.push(o)
            }
        }
        res.json(mojiObjekti)
        } catch (err){
            console.log("Zaposleni nema ni jedan objekat")
            res.json([])
        }
    }

    dodajTeren = async (req: express.Request, res: express.Response) => {
        try {
            const naziv = req.body.naziv;
            const teren = {
                ime: req.body.ime,
                kapacitet: req.body.kapacitet,
                tip: req.body.tip,
                opis: req.body.opis,
                sport: req.body.sport
            };

            const objekat = await ObjekatModel.findOneAndUpdate(
                { naziv },
                { $push: { tereni: teren } },
                { new: true }
            );

            res.json(objekat);
        } catch (err) {
            console.log("Error on tereni", err);
            res.status(500).json("Teren nije dodat");
        }
    }

    obrisiTeren = async(req: express.Request, res: express.Response) =>{
        try{
            const {nazivObjekta, terenID} = req.body

            const objekat = await ObjekatModel.findOneAndUpdate(
                {naziv: nazivObjekta},
                { $pull:{
                    tereni: {_id: terenID}
                }},
                {new: true}
            );
            res.json(objekat)
        } catch (err){
            res.status(500).json("Greska")
        }
    }

    urediTeren = async (req: express.Request, res: express.Response) => {
        const { naziv, terenID, ime, kapacitet, tip, opis, sport } = req.body;
        ObjekatModel.findOneAndUpdate(
            {
                naziv,
                "tereni._id": terenID
            },
            {
                $set: {
                    "tereni.$.ime": ime,
                    "tereni.$.kapacitet": kapacitet,
                    "tereni.$.tip": tip,
                    "tereni.$.opis": opis,
                    "tereni.$.sport": sport
                }
            },
            { new: true }
        ).then((objekat) => {
            res.json(objekat);
        }).catch((err) => {
            console.log("Error on urediTeren", err);
            res.status(500).json(null);
        });
    }

    dodajProizvod = async (req: express.Request, res: express.Response) => {
        try {
            const naziv = req.body.objekat;
            const proizvod = {
                naziv: req.body.naziv,
                sport: req.body.sport,
                cena: req.body.cena,
                zalihe: req.body.zalihe,
                slike: req.body.slike
            };

            const objekat = await ObjekatModel.findOneAndUpdate(
                { naziv },
                { $push: { proizvodi: proizvod } },
                { new: true }
            );

            res.json(objekat);
        }
        catch (err) {
            console.log("Error on dodajProizvod", err);
            res.status(500).json(null);
        }
    }

    urediProizvod = async (req: express.Request, res: express.Response) => {
        const { proizvodID, naziv, sport, cena, zalihe } = req.body;
    
        try {
            const objekat = await ObjekatModel.findOneAndUpdate(
                {
                    "proizvodi._id": proizvodID
                },
                {
                    $set: {
                        "proizvodi.$.naziv": naziv,
                        "proizvodi.$.sport": sport,
                        "proizvodi.$.cena": cena,
                        "proizvodi.$.zalihe": zalihe
                    }
                },
                { new: true }
            );
    
            if (!objekat) {
                return res.status(404).json(null);
            }
    
            const proizvod = objekat.proizvodi.find(
                p => p._id.toString() === proizvodID
            );
    
            res.json(proizvod);
    
        } catch (err) {
            console.log("Error on urediProizvod", err);
            res.status(500).json(null);
        }
    }

    obrisiProizvod = async(req: express.Request, res: express.Response) =>{
        try{
            const {nazivObjekta, proizvodID} = req.body

            const objekat = await ObjekatModel.findOneAndUpdate(
                {naziv: nazivObjekta},
                { $pull:{
                    proizvodi: {_id: proizvodID}
                }},
                {new: true}
            );
            res.json(objekat)
        } catch (err){
            res.status(500).json("Greska")
        }
    }

    dodajSlikuProizvod = async(req: express.Request, res: express.Response) =>{
        try{
            const {nazivObjekta, proizvodID, slika} = req.body
            const objekat = await ObjekatModel.findOneAndUpdate(
                {naziv: nazivObjekta, "proizvodi._id": proizvodID},
                { $push: { "proizvodi.$.slike": slika } },
                {new: true}
            );
            if (!objekat) {
                return res.status(404).json(null);
            }
    
            const proizvod = objekat.proizvodi.find(
                p => p._id.toString() === proizvodID
            );
    
            res.json(proizvod);
        }
        catch (err){
            res.status(500).json("Greska")
        }
    }

    obrisiSlikuProizvod = async(req: express.Request, res: express.Response) =>{
        try{
            const {nazivObjekta, proizvodID, slika} = req.body
            const objekat = await ObjekatModel.findOneAndUpdate(
                {naziv: nazivObjekta, "proizvodi._id": proizvodID},
                { $pull:{ "proizvodi.$.slike": slika } },
                {new: true}
            );
            if (!objekat) {
                return res.status(404).json(null);
            }
    
            const proizvod = objekat.proizvodi.find(
                p => p._id.toString() === proizvodID
            );
    
            res.json(proizvod);
        }
        catch (err){
            res.status(500).json("Greska")
        }
    }

    obrisiSliku = async(req: express.Request, res: express.Response) =>{
        try{
            const {nazivObjekta, slika} = req.body

            const objekat = await ObjekatModel.findOneAndUpdate(
                {naziv: nazivObjekta},
                { $pull:{
                    slike:slika
                }},
                {new: true}
            );
            res.json(objekat)
        } catch (err){
            res.status(500).json("Greska")
        }
    }

    dodajKomentar = async (req: express.Request, res: express.Response) => {
        try {
            const naziv = req.body.naziv;
            const kom = {
                korisnik: req.body.korisnik,
                tekst: req.body.tekst,
            };

            const objekat = await ObjekatModel.findOneAndUpdate(
                { naziv },
                { $push: { komentari: kom } },
                { new: true }
            );

            res.json(objekat);
        } catch (err) {
            console.log("Error on dodajKomentar", err);
            res.status(500).json(null);
        }
    }

    dostupniSportovi = async(req: express.Request, res: express.Response) =>{
        try{
            const objekat = await ObjekatModel.findOne({naziv: req.body.naziv})

            let sportovi: string[] = [];
            if(objekat){
                for(let i=0; i<objekat.zaposleni.length; i++){
                    let korisnik = await UserModel.findOne({username: objekat.zaposleni[i]})
                    if(korisnik){
                        for(let j=0; j<korisnik.sports.length; j++){
                            if(!sportovi.includes(korisnik.sports[j])){
                                sportovi.push(korisnik.sports[j])
                            }
                        }
                    }
                }
            }
             res.json(sportovi); 
        }catch (err){
            console.log("Nema dostupnih sportova")
            res.json([])
        }
    }

    sacuvajPromene = async (req: express.Request, res: express.Response) => {
    try {
        const { naziv, cena, kazneni, workingHours } = req.body;

        const objekat = await ObjekatModel.findOneAndUpdate(
            { naziv },
            {
                $set: {
                cena,
                kazneni,
                workingHours
            }
            },
            { new: true }
        );

        return res.json(objekat);
    } catch (err) {
        console.log(err);
        return res.status(500).json("Greška pri čuvanju promena");
    }
    };

    updateStatus = async (req: express.Request, res: express.Response) => {
        try {
            const objekat = await ObjekatModel.findOneAndUpdate(
                { naziv: req.body.naziv },
                { $set: { status: req.body.status } },
                { new: true }
            );

            res.json(objekat);
        } catch (err) {
            console.log("Error on updateStatus", err);
            res.status(500).json(null);
        }
    }

    dodajSliku = async (req: express.Request, res: express.Response) => {
        try {
            const objekat = await ObjekatModel.findOneAndUpdate(
                { naziv: req.body.naziv },
                { $push: { slike: req.body.slika } },
                { new: true }
            );

            res.json(objekat);
        } catch (err) {
            console.log("Error on dodajSliku", err);
            res.status(500).json(null);
        }
    }

    akcijaProizvod = async (req: express.Request, res: express.Response) => {
        try {
            const { nazivObjekta, proizvodID, naziv, odDatum, doDatum, procenat, fiksni } = req.body;
            const akcija = {
                naziv: naziv,
                status: true,
                odDatum: odDatum,
                doDatum: doDatum,
                procenat: procenat,
                fiksni: fiksni
            };
            const objekat = await ObjekatModel.findOneAndUpdate(
                { naziv: nazivObjekta, "proizvodi._id": proizvodID },
                { $push: { "proizvodi.$.akcije": akcija } },
                { new: true }
            );
            if (!objekat) {
                return res.status(404).json(null);
            }
    
            const proizvod = objekat.proizvodi.find(
                p => p._id.toString() === proizvodID
            );
    
            res.json(proizvod);
        }
        catch (err) {
            console.log("Error on akcijaProizvod", err);
            res.status(500).json(null);
        }
    }

    aktivirajDeaktivirajAkciju = async(req: express.Request, res: express.Response) =>{
        try {
            const { nazivObjekta, proizvodID, akcijaID, status } = req.body;
            const objekat = await ObjekatModel.findOneAndUpdate(
                { naziv: nazivObjekta },
                { $set: { "proizvodi.$[proizvod].akcije.$[akcija].status": status } },
                {
                    new: true,
                    arrayFilters: [
                        { "proizvod._id": proizvodID },
                        { "akcija._id": akcijaID }
                    ]
                }
            );
            if (!objekat) {
                return res.status(404).json(null);
            }
            const proizvod = objekat.proizvodi.find(
                p => p._id.toString() === proizvodID
            );
            if (!proizvod) {
                return res.status(404).json(null);
            }
            res.json(proizvod);
        }
        catch (err) {
            console.log("Error on aktivirajDeaktivirajAkciju", err);
            res.status(500).json(null);
        }
    }

    dodajLike = async(req: express.Request, res: express.Response) =>{
        try{
            const {nazivObjekta} = req.body
            const objekat = await ObjekatModel.findOneAndUpdate(
                {naziv: nazivObjekta},
                { $inc: { like: 1 } },
                {new: true}
            );
            res.json(objekat)
        }
        catch (err){
            res.status(500).json("Greska")
        }
    }

    dodajDislike = async(req: express.Request, res: express.Response) =>{
        try{
            const {nazivObjekta} = req.body
            const objekat = await ObjekatModel.findOneAndUpdate(
                {naziv: nazivObjekta},
                { $inc: { dislike: 1 } },
                {new: true}
            );
            res.json(objekat)
        }
        catch (err){
            res.status(500).json("Greska")
        }
    }

    izvestajPorudzbina = async(req: express.Request, res: express.Response) =>{
        try{
            const objekat = await ObjekatModel.findOne({naziv: req.body.naziv})
            if(!objekat){
                res.status(404).json("Objekat nije pronadjen")
                return
            }
            const pocetakMeseca = new Date(
                req.body.godina,
                req.body.mesec - 1,
                1
            );
            
            const krajMeseca = new Date(
                req.body.godina,
                req.body.mesec,
                1
            );

            const promet: {proizvodNaziv: string, ukupnaCena: number}[] = []
            for(let proizvod of objekat.proizvodi){
                const porudzbine = await PorudzbinaModel.find({proizvodId: proizvod._id.toString(), status: "preuzeto", datum: {$gte: pocetakMeseca, $lt: krajMeseca}})
                let ukupnaCena = 0
                for(let porudzbina of porudzbine){
                    ukupnaCena += porudzbina.ukupnaCena || 0
                }
                promet.push({proizvodNaziv: proizvod.naziv || "", ukupnaCena: ukupnaCena})
            }

            const doc = new PDFDocument()
            res.setHeader('Content-Type', 'application/pdf')
            res.setHeader('Content-Disposition', 'attachment; filename=izvestaj.pdf')
            doc.pipe(res)
            doc.text("Izvestaj o prometu", 100, 100)
            doc.text("Objekat: " + objekat.naziv, 100, 120)
            let y = 140
            for (const p of promet) {
                doc.text(`${p.proizvodNaziv}: ${p.ukupnaCena}`, 100, y)
                y += 20
            }
            doc.end()
        }
        catch (err){
            res.status(500).json("Greska")
        }
    }

    izvestajTeren = async(req: express.Request, res: express.Response) =>{
        try{
    
            const objekat = await ObjekatModel.findOne({
                naziv: req.body.naziv
            });
    
            if(!objekat){
                res.status(404).json("Objekat nije pronadjen");
                return;
            }
    
    
            const godina = req.body.godina;
            const mesec = req.body.mesec;
    
            const dani = [
                "ned",
                "pon",
                "uto",
                "sre",
                "cet",
                "pet",
                "sub"
            ];
    
    
            const brojDana = new Date(godina, mesec, 0).getDate();
    
            let ukupnoSlotova = 0;
    
            for(let dan = 1; dan <= brojDana; dan++){
    
                const datum = new Date(
                    godina,
                    mesec - 1,
                    dan
                );
    
                const danUNedelji = dani[datum.getDay()];
    
    
                const radnoVreme = objekat.workingHours[
                    danUNedelji as keyof typeof objekat.workingHours
                ];
    
    
                if(radnoVreme?.open && radnoVreme?.close){
    
                    ukupnoSlotova += brojSlotovaUDanu(
                        radnoVreme.open,
                        radnoVreme.close
                    );
    
                }
            }
    
    
            const pocetakMeseca = new Date(
                godina,
                mesec - 1,
                1
            );
    
            const krajMeseca = new Date(
                godina,
                mesec,
                1
            );
    
    
            const izvestaj: {imeTerena: string, ukupanBrojSlotova: number, zauzetiSlotovi: number, popunjenostProcenat: number}[] = [];
    
            for(let teren of objekat.tereni){
    
                const rezervacije = await RezervacijaModel.find({
                    terenId: teren._id.toString(),
                    datum:{
                        $gte: pocetakMeseca,
                        $lt: krajMeseca
                    }
                });
    
    
                let zauzetiSlotovi = 0;
    
    
                for(let rezervacija of rezervacije){
    
                    if(rezervacija.odVreme && rezervacija.doVreme){
    
                        zauzetiSlotovi += brojSlotovaUDanu(
                            rezervacija.odVreme,
                            rezervacija.doVreme
                        );
    
                    }
                }
    
                const popunjenost =
                    ukupnoSlotova > 0
                    ? (zauzetiSlotovi / ukupnoSlotova) * 100
                    : 0;
    
    
                izvestaj.push({
                    imeTerena: teren.ime || "",
                    ukupanBrojSlotova: ukupnoSlotova,
                    zauzetiSlotovi: zauzetiSlotovi,
                    popunjenostProcenat: Number(popunjenost.toFixed(2))
                });
            }

            const doc = new PDFDocument()
            res.setHeader('Content-Type', 'application/pdf')
            res.setHeader('Content-Disposition', 'attachment; filename=izvestaj.pdf')
            doc.pipe(res)
            doc.text("Izvestaj o terenima", 100, 100)
            doc.text("Objekat: " + objekat.naziv, 100, 120)
            let y = 140
            for (const t of izvestaj) {
                doc.text(`Teren: ${t.imeTerena}`, 100, y)
                doc.text(`Dostupni slotovi: ${t.ukupanBrojSlotova - t.zauzetiSlotovi}`, 100, y + 20)
                doc.text(`Zauzeti slotovi: ${t.zauzetiSlotovi}`, 100, y + 20)
                doc.text(`Popunjenost: ${t.popunjenostProcenat}%`, 100, y + 40)
                y += 60
            }
            doc.end()
        }
        catch(err){
            res.status(500).json("Greska");
        }
    }

    uploadJson = [
        upload.single('file'),

        async (req: any, res: any) => {
        try {
            const filePath = req.file.path;

            const data = fs.readFileSync(filePath, 'utf-8');
            const objekti = JSON.parse(data);

            if (Array.isArray(objekti)) {
            await ObjekatModel.insertMany(objekti);
            } else {
            await ObjekatModel.create(objekti);
            }

            res.json({ message: "Uspešan import JSON fajla" });

        } catch (err) {
            console.log(err);
            res.status(500).json({ message: "Greška pri upload-u JSON-a" });
        }
        }
    ];
       
}
