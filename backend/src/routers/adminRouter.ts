import express from 'express'
import { AdminController } from '../controller/adminController';
import { UserController } from '../controller/userController';

const adminRouter = express.Router()

adminRouter.route('').post(
   (req, res) => {
    new AdminController().login(req, res);
}
)

adminRouter.route("/allSportisti").get(
    (req, res) => {
    new AdminController().getSportisti(req, res);
}
)

adminRouter.route("/noviZahtevi").get(
      (req, res) => {
         new AdminController().noviZahtevi(req, res);
   }
)

adminRouter.route("/allZaposleni").get(
      (req, res) => {
         new AdminController().getZaposleni(req, res);
   }
)

adminRouter.route("/prikaz/obrisi").post(
   (req, res) =>{
     new AdminController().obrisiKorisnika(req,res);
   }
)

adminRouter.route("/prikaz/odobri").post(
     (req, res) =>{
        new AdminController().odobriKorisnika(req,res);
     }
)

adminRouter.route("/prikaz/sacuvaj").post(
     (req, res) =>{
        new UserController().sacuvajPromene(req,res);
     }
)

adminRouter.route("/prikaz/lozinka").post(
     (req, res) =>{
        new UserController().promeniLozinku(req,res);
     }
)

export default adminRouter;