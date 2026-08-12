import express from "express";
import OglasModel from "../models/oglas";
import RezervacijaModel from "../models/rezervacija";

export class OglasController {

    dodajOglas = (req: express.Request, res: express.Response) => {
        const { rezervacijaId, nazivObjekta, adresa, terenIme, sport, datum, odVreme, doVreme, mesta, rezervisao, zahtevi, status } = req.body;
        const oglas = new OglasModel({ rezervacijaId, nazivObjekta, adresa, terenIme, sport, datum, odVreme, doVreme, mesta, rezervisao, zahtevi, status });
        oglas.save();
        res.status(200).json(oglas);
    }

    getOglasi = (req: express.Request, res: express.Response) => {
        OglasModel.find()
        .then(oglasi => {
            res.json(oglasi);
        })
        .catch(error => {
            res.status(500).json({ message: error.message });
        });
    }

    deaktivirajOglas = (req: express.Request, res: express.Response) => {
        OglasModel.findByIdAndUpdate(req.body.oglasId, { status: "deaktivan" })
        .then(oglas => {
            res.json(oglas);
        })
        .catch(error => {
            res.status(500).json({ message: error.message });
        });
    }

    posaljiZahtev = (req: express.Request, res: express.Response) => {
        OglasModel.findByIdAndUpdate(req.body.oglasId, { $push: { zahtevi: { korisnik: req.body.korisnik, status: "pending" } } })
        .then(oglas => {
            res.json(oglas);
        })
        .catch(error => {
            res.status(500).json({ message: error.message });
        });
    }

    obrisiZahtev = (req: express.Request, res: express.Response) => {
        OglasModel.findByIdAndUpdate(req.body.oglasId, { $pull: { zahtevi: { korisnik: req.body.korisnik } } })
        .then(oglas => {
            res.json(oglas);
        })
        .catch(error => {
            res.status(500).json({ message: error.message });
        });
    }

    prihvatiZahtev = async (req: express.Request, res: express.Response) => {
        try {
            const oglas = await OglasModel.findById(req.body.oglasId);
            if(!oglas){
                console.log("Oglas nije nadjen");
                return res.status(404).json({ message: "Oglas nije nadjen" });
            }
            const rezervacija = await RezervacijaModel.findByIdAndUpdate(oglas.rezervacijaId, 
                {$push: {ucesnici: req.body.korisnik}}, {new: true});
            if(rezervacija){
                if(rezervacija.mesta === rezervacija.ucesnici.length){
                    oglas.status = "deaktivan";
                    await oglas.save();
                }
                oglas.zahtevi.pull({korisnik: req.body.korisnik});
                await oglas.save();
                return res.status(200).json({ message: "Zahtev prihvacen" });
            }
            return res.status(200).json({ message: "Zahtev odbijen" });
            return res.status(404).json({ message: "Rezervacija nije nadjena" });
        } catch (error) {
            return res.status(500).json({ message:"Greska prilikom prihvatanja zahteva" });
        }
    }

    izmeniOglas = (req: express.Request, res: express.Response) => {
        OglasModel.findOneAndUpdate({rezervacijaId: req.body.oglasId}, 
            { $set: {datum: req.body.datum, odVreme: req.body.odVreme, doVreme: req.body.doVreme} }, {new: true})
        .then(oglas => {
                res.status(200).json(oglas);
            })
            .catch(error => {
                res.status(500).json({ "greska": "Greska prilikom izmene oglasa" });
            });
    }
}
