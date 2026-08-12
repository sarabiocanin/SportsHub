import express from 'express';
import bcrypt from 'bcrypt';

import UserModel from "../models/user"

export class AdminController {

    private bcrypt = require("bcrypt")
    private saltRounds = 10  

    login = async (req: express.Request, res: express.Response) => {
    try {
        const username = req.body.username;
        const password = req.body.password;

        const user = await UserModel.findOne({username: username});

        if (!user) {
            return res.status(404).json({ message: "Korisnik ne postoji" });
        }

        // 2. Uporedi sifru
        const valid = await bcrypt.compare(password, user.password ?? "");

        if (!valid) {
            return res.status(401).json({ message: "Pogrešna lozinka" });
        }

        if (user.type != "admin") {
            return res.status(403).json({ message: "Nemate pristup" });
        }

        // 3. Uspešno logovanje
        return res.status(200).json(user);

    } catch (err) {
        console.log(err);
        return res.status(500).json({ message: "Greška na serveru" });
    }
    };

    getSportisti = (req:express.Request, res:express.Response) => {
        UserModel.find({type: "sportista"}).then((users)=>{
            res.json(users);
        }).catch(()=>{
            console.log("Error on find sportisti");
            res.json(null);
        });
    }

    getZaposleni = (req:express.Request, res:express.Response) => {
        UserModel.find({type: "zaposleni"}).then((users)=>{
            res.json(users);
        }).catch(()=>{
            console.log("Error on find sportisti");
            res.json(null);
        });
    }

    obrisiKorisnika = (req:express.Request, res:express.Response) => {
        let username = req.body.username

        UserModel.deleteOne({username: username}).then(()=>{
            res.json({"message":"Korisnik obrisan"});
        }).catch(()=>{
            res.json({"message":"Error"});
        })
    }
 
    odobriKorisnika = async (req: express.Request, res: express.Response) => {
        try {
            const { username, status } = req.body;

            const user = await UserModel.findOneAndUpdate(
                { username },
                { $set: { status } },
                { new: true }
            );

            res.json(user);
        } catch (err) {
            console.log("Error on odobriKorisnika", err);
            res.status(500).json(null);
        }
    }

    noviZahtevi = (req:express.Request, res:express.Response) => {
        UserModel.find({status: "nov zahtev"}).then((users)=>{
            res.json(users);
        }).catch(()=>{
            console.log("Error on find novi zahtevi");
            res.json(null);
        });
    }
}