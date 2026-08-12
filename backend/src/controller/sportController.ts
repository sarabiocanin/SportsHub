import express from "express";
import SportModel from "../models/sport";

export class SportController {

    getSportovi = (req: express.Request, res: express.Response) => {
        SportModel.find()
            .then((sportovi) => {
                res.json(sportovi); 
            })
            .catch((err) => {
                console.log("Error on find sportovi", err);
                res.json(null);
            });

    }

    dodajSport = async (req: express.Request, res: express.Response) => {
        try {
            const { naziv } = req.body;
            const sport = new SportModel({ naziv });
            await sport.save();
            return res.json({ message: "Dodat novi sport" });
        } catch (err: any) {
            if (err.code === 11000) {
                return res.status(501).json({ message: "Sport sa tim nazivom već postoji." });
            }
            console.log(err);
            return res.status(500).json({ message: "Greška pri dodavanju sporta." });
        }       
    }

    ukloniSport = async (req: express.Request, res: express.Response) => {
        try {
            const naziv = req.body.naziv;       
            await SportModel.deleteOne({ naziv });
            return res.json({ message: "Sport uspešno uklonjen." });
        } catch (err: any) {
            console.log(err);
            return res.status(500).json({ message: "Greška pri uklanjanju sporta." });
        }
    }   
}