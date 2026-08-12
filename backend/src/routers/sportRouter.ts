import express from 'express'
import { SportController } from '../controller/sportController';

const sportRouter = express.Router();   

sportRouter.route("/getSportovi").get(new SportController().getSportovi)

sportRouter.route("/dodajSport").post(new SportController().dodajSport)

sportRouter.route("/ukloniSport").post(new SportController().ukloniSport) 


export default sportRouter;