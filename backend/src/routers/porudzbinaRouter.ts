import express from "express";
import { PorudzbinaController } from "../controller/porudzbinaController";

const porudzbinaRouter = express.Router();

porudzbinaRouter.route("/dodajPorudzbinu").post(
    (req, res) => new PorudzbinaController().dodajPorudzbinu(req, res)
);
porudzbinaRouter.route("/getPorudzbine").get(
    (req, res) => new PorudzbinaController().getPorudzbine(req, res)
);
porudzbinaRouter.route("/getPorudzbinuPoProizvodu").post(
    (req, res) => new PorudzbinaController().getPorudzbinuPoProizvodu(req, res)
);
porudzbinaRouter.route("/updatePorudzbina").post(
    (req, res) => new PorudzbinaController().updatePorudzbina(req, res)
);
porudzbinaRouter.route("/obrisiPorudzbinu").post(
    (req, res) => new PorudzbinaController().obrisiPorudzbinu(req, res)
);
porudzbinaRouter.route("/getPorudzbinePoKorisniku").post(
    (req, res) => new PorudzbinaController().getPorudzbinePoKorisniku(req, res)
);
porudzbinaRouter.route("/otkaziPorudzbinu").post(
    (req, res) => new PorudzbinaController().otkaziPorudzbinu(req, res)
);

export default porudzbinaRouter;
