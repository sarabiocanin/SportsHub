import express from 'express'
import { UserController } from '../controller/userController';



const userRouter = express.Router()

userRouter.route('/login').post(
    (req, res) => {
    new UserController().login(req, res);
}
)

userRouter.route('/register').post(
    (req, res)=>new UserController().register(req, res)
)

userRouter.route('/lozinka/zahtev').post(
    (req, res)=>new UserController().zahtev(req, res)
)

userRouter.route('/lozinka/zahtev/promeni').post(
    (req, res)=>new UserController().promeniLozinku(req, res)
)

userRouter.route('/profil/sacuvaj').post(
    (req, res)=>new UserController().sacuvajPromene(req, res)
)

userRouter.route('/dohvatiKorisnika').post(
    (req,res)=> new UserController().dohvatiKorisnika(req, res)
)

userRouter.route("/allTreneri").get(
    (req, res) => {
    new UserController().getTreneri(req, res);
}
)

export default userRouter;