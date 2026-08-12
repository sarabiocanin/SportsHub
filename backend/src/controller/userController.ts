import express from 'express';
import bcrypt from 'bcrypt';

import UserModel from "../models/user"

export class UserController {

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

        if (!user.photo) {
          user.photo = "account.png";
        }

        // 3. Uspešno logovanje
        return res.status(200).json(user);

    } catch (err) {
        console.log(err);
        return res.status(500).json({ message: "Greška na serveru" });
    }
    };

    register = async (req: express.Request, res: express.Response): Promise<void> => {
    try {
      let {
        username,
        password,
        firstname,
        lastname,
        mail,
        phone,
        type,
        photo,
        status,
        sports,
        trener
      } = req.body;

      const hash = await bcrypt.hash(password, this.saltRounds);

      if (!photo) {
        photo = "account.png";
      }

      const kor = new UserModel({
        username,
        password: hash,
        firstname,
        lastname,
        mail,
        phone,
        type,
        photo,
        status,
        sports, 
        trener
      });

      const postojeciUsername = await UserModel.findOne({
        username: username
      });

      if (postojeciUsername) {
        res.status(501).json({
          message: "Korisničko ime već postoji"
        });
        return;
      }

      const postojeciMail = await UserModel.findOne({
        mail: mail
      });

      if (postojeciMail) {
        res.status(502).json({
          message: "Mail ime već postoji"
        });
        return;
      }

      await kor.save();
      res.status(200).json({ message: "ok" });
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "fail register" });
    }
  };

  zahtev = async (req: express.Request, res: express.Response) =>{

    try{
      let username = req.body.username
      let mail = req.body.mail
      let user = null

      if(username){
        user = await UserModel.findOne({username: username});
      }

      if(!user && mail){
        user = await UserModel.findOne({mail: mail});
      }
      res.json(user)
    } catch{
      res.json(null)
    }
  }
  
  sacuvajPromene = (req:express.Request, res:express.Response) => {
        const {id, user} = req.body;

        UserModel.updateOne({username:id}, {$set:{
            firstname: user.firstname,
            lastname: user.lastname,
            mail: user.mail,
            phone: user.phone,
            photo: user.photo,
            sports: user.sports
        }}).then((msg) => {
            res.json("Sacuvano")
        }).catch(()=>{
            res.json("Error")
        })
    }

  promeniLozinku = async (req:express.Request, res:express.Response) => {
        let username = req.body.username
        let password = req.body.password

        const hash = await bcrypt.hash(password, this.saltRounds);

        UserModel.updateOne({username:username}, {$set:{
            password: hash
        }}).then((msg) => {
            res.json("Sacuvana nova lozinka")
        }).catch(()=>{
            res.json("Error")
        })
  }

  dohvatiKorisnika = (req:express.Request, res:express.Response) =>{
    let username = req.body.username

    UserModel.findOne({username: username}).then( (user)=>{
      res.json(user)
    }).catch(()=>{
      res.json(null)
    })
  }

  getTreneri = (req:express.Request, res:express.Response) => {
    UserModel.find({trener: true}).then((user)=>{
      res.json(user);
        }).catch(()=>{
          console.log("Error on find sportisti");
          res.json(null);
        });
  }
}