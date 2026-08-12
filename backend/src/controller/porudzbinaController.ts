import express from "express";
import PorudzbinaModel from "../models/porudzbine";

export class PorudzbinaController {
    dodajPorudzbinu = (req: express.Request, res: express.Response) => {
        const items = Array.isArray(req.body) ? req.body : [req.body];
        const docs = items.map((p: {
            kupac: string;
            proizvodId: string;
            proizvodNaziv: string;
            kolicina: number;
            cena: number;
            ukupnaCena: number;
            datum: Date;
            status: string;
            sport: string;
        }) => ({
            kupac: p.kupac,
            proizvodId: p.proizvodId,
            proizvodNaziv: p.proizvodNaziv,
            kolicina: p.kolicina,
            cena: p.cena,
            ukupnaCena: p.ukupnaCena,
            datum: p.datum,
            status: p.status,
            sport: p.sport,
        }));
        PorudzbinaModel.insertMany(docs).then(() => {
            res.json({ message: "Uspesno naruceno" });
        }).catch(err => {
            res.status(500).json({ message: err.message });
        });
    }

    getPorudzbine = (req: express.Request, res: express.Response) => {
        PorudzbinaModel.find().then(porudzbine => {
            res.json(porudzbine);
        }).catch(err => {
            res.status(500).json({ message: err.message });
        });
    }

    getPorudzbinuPoProizvodu = (req: express.Request, res: express.Response) => {
        PorudzbinaModel.find({ proizvodId: req.body.proizvodID }).then(porudzbine => {
            res.json(porudzbine);
        }).catch(err => {
            res.status(500).json({ message: err.message });
        });
    }

    updatePorudzbina = (req: express.Request, res: express.Response) => {
        PorudzbinaModel.findOneAndUpdate({_id: req.body.id}, {status: req.body.status}).then(porudzbina => {
            res.json(porudzbina);
        }).catch(err => {
            res.status(500).json({ message: err.message });
        });
    }

    obrisiPorudzbinu = (req: express.Request, res: express.Response) => {
        PorudzbinaModel.findByIdAndDelete(req.params.id).then(porudzbina => {
            res.json(porudzbina);
        }).catch(err => {
            res.status(500).json({ message: err.message });
        });
    }

    getPorudzbinePoKorisniku = (req: express.Request, res: express.Response) => {
        PorudzbinaModel.find({kupac: req.body.kupac}).then(porudzbine => {
            res.json(porudzbine);
        }).catch(err => {
                res.status(500).json({ message: err.message });
        });
    }

    otkaziPorudzbinu = (req: express.Request, res: express.Response) => {
        PorudzbinaModel.findByIdAndUpdate(req.body.id, { status: "otkazano" }).then(porudzbine => {
            res.json(porudzbine);
        }).catch(err => {
            res.status(500).json({ message: err.message });
        });
    }
}