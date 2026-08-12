import express from "express";
import RezervacijaModel from "../models/rezervacija";
import ObjekatModel from "../models/objekat";

export class RezervacijaController {

    dodajRezervaciju = (req: express.Request, res: express.Response) => {
        const {
            objekatId,
            terenId,
            rezervisao,
            trener,
            mesta,
            datum,
            odVreme,
            doVreme,
            individualni,
            status,
            sport
        } = req.body;

        const rezervacija = new RezervacijaModel({
            objekatId,
            terenId,
            rezervisao,
            trener,
            mesta,
            ucesnici: [],
            datum,
            odVreme,
            doVreme,
            individualni,
            status,
            sport
        });

        rezervacija.save()
            .then(saved => {
                res.json(rezervacija);
            })
            .catch(error => {
                res.status(500).json({ message: error.message });
            });
    }

    rezervacijePoObjektu = (req: express.Request, res: express.Response) => {
        let objekatId = req.body.objekatId;
        RezervacijaModel.find({ objekatId })
            .then(rezervacije => {
                res.status(200).json(rezervacije);
            })
            .catch(error => {
                res.status(500).json({ message: error.message });
            });
    }

    rezervacijePoTerenu = (req: express.Request, res: express.Response) => {
        let terenId= req.body.terenId;
        RezervacijaModel.find({ terenId })
        .then(rezervacije => {
            res.status(200).json(rezervacije);
        })
        .catch(error => {
            res.status(500).json({ message: error.message });
        });
    }

    rezervacijePoKorisniku = (req: express.Request, res: express.Response) => {
        let korisnik  = req.body.korisnik;
        RezervacijaModel.find({ rezervisao: korisnik })
        .then(rezervacije => {
            res.json(rezervacije);
        })
        .catch(error => {
            res.status(500).json({ message: error.message });
        });
    }

    promeniStatusRezervacije = (req: express.Request, res: express.Response) => {
        RezervacijaModel.findByIdAndUpdate(req.body.rezervacijaId, { status: req.body.status }, { new: true })
        .then(rezervacija => {
            res.json(rezervacija);
        })
        .catch(error => {
            res.status(500).json({"greska": "Greska prilikom promene statusa rezervacije"});
        });
    }

    dodajUcesnika = (req: express.Request, res: express.Response) => {
        const { rezervacijaId } = req.body.rezervacijaId;
        const { ucesnik } = req.body.ucesnik;
        RezervacijaModel.findByIdAndUpdate(rezervacijaId, { $push: { ucesnici: ucesnik } })
        .then(rezervacija => {
            res.status(200).json(rezervacija);
        })
        .catch(error => {
            res.status(500).json({ message: error.message });
        });
    }

    getRezervacijaInfo = async (req: express.Request, res: express.Response) => {
        try {
            const rezervacije = await RezervacijaModel.find();
            let rezInfoNiz = [];
            for(let rezervacija of rezervacije){
                let rezInfo = {
                    rezervacija: rezervacija,
                    objekatNaziv: "",
                    adresa: "",
                    terenIme: ""
                };
                const objekat = await ObjekatModel.findById(rezervacija.objekatId);
    
                if (objekat) {
                    rezInfo.objekatNaziv = objekat.naziv;
                    rezInfo.adresa = objekat.adresa;
    
                    const teren = objekat.tereni.find(
                        (t: any) =>
                            String(t._id) === String(rezervacija.terenId)
                    );
    
                    if (teren) {
                        rezInfo.terenIme = teren.ime || "";
                    }
                }

                rezInfoNiz.push(rezInfo);
            }
            res.json(rezInfoNiz);
        } catch (err) {
            console.log("Error on getRezervacijaInfo", err);
            res.status(500).json(null);
        }
    }
    
    getRezervacijaInfoID = async (req: express.Request, res: express.Response) => {
        try {
            const rezervacija = await RezervacijaModel.findById(req.body.rezervacijaId);
    
            let rezInfo = {
                rezervacija: rezervacija,
                objekatNaziv: "",
                adresa: "",
                terenIme: ""
            };
    
            if (rezervacija) {
                const objekat = await ObjekatModel.findById(rezervacija.objekatId);
    
                if (objekat) {
                    rezInfo.objekatNaziv = objekat.naziv;
                    rezInfo.adresa = objekat.adresa;
    
                    const teren = objekat.tereni.find(
                        (t: any) =>
                            String(t._id) === String(rezervacija.terenId)
                    );
    
                    if (teren) {
                        rezInfo.terenIme = teren.ime || "";
                    }
                }
            }
    
            res.json(rezInfo);
    
        } catch (err) {
            console.log("Error on getRezervacijaInfo", err);
            res.status(500).json(null);
        }
    }

    promeniRezervaciju = (req: express.Request, res: express.Response) => {
        RezervacijaModel.findByIdAndUpdate(req.body.rezervacijaId, { datum: req.body.datum, odVreme: req.body.odVreme, doVreme: req.body.doVreme }, { new: true })
        .then(rezervacija => {
            res.status(200).json(rezervacija);
        })
        .catch(error => {
            res.status(500).json({ "greska": "Greska prilikom promene rezervacije" });
        });
    }

    kazneni = (req: express.Request, res: express.Response) => {
        RezervacijaModel.countDocuments({ objekatId: req.body.objekatId , rezervisao: req.body.rezervisao , status: "odjavljen"})
        .then(kazneni => {
            res.status(200).json({kazneni});
        })
        .catch(error => {
            res.status(500).json({ "greska": "Greska prilikom kaznenja" });
        });
    }

    brPotvrdjenihPoObjektu = (req: express.Request, res: express.Response) => {
        RezervacijaModel.countDocuments({ objekatId: req.body.objekatId , rezervisao: req.body.rezervisao , status: "potvrdjena"})
        .then(brPotvrdjenih => {
            res.status(200).json({brPotvrdjenih});
        })
        .catch(error => {
            res.status(500).json({ "greska": "Greska prilikom dobijanja broja potvrdjenih rezervacija" });
        });
    }

    zauzetostTerenaDanas = async (req: express.Request, res: express.Response) => {
        try {
            const rezervacije = await RezervacijaModel.find({
                objekatId: req.body.objekatId,
                terenId: req.body.terenId,
                datum: req.body.datum
            });
    
            let zauzetost = 0;
    
            if(rezervacije){
                rezervacije.forEach(rez => {
                    const pocetak = Number(rez.odVreme?.split(":")[0]);
                    const kraj = Number(rez.doVreme?.split(":")[0]);
                    zauzetost += kraj - pocetak;
                });
            }
            res.status(200).json({ zauzetost });
    
        } catch(error) {
            res.status(500).json({ 
                "greska": "Greska prilikom dobijanja zauzetosti terena danas" 
            });
        }
    }
}