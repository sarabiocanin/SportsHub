import express from "express";
import { RezervacijaController } from "../controller/rezervacijaControler";

const rezervacijaRouter = express.Router();

rezervacijaRouter.route("/dodajRezervaciju").post(
    (req, res) => new RezervacijaController().dodajRezervaciju(req, res)
);
rezervacijaRouter.route("/rezervacijePoObjektu").post(
    (req, res) => new RezervacijaController().rezervacijePoObjektu(req, res)
);
rezervacijaRouter.route("/rezervacijePoTerenu").post(
    (req, res) => new RezervacijaController().rezervacijePoTerenu(req, res)
);

rezervacijaRouter.route("/rezervacijePoKorisniku").post(
    (req, res) => new RezervacijaController().rezervacijePoKorisniku(req, res)
);
rezervacijaRouter.route("/promeniStatusRezervacije").post(
    (req, res) => new RezervacijaController().promeniStatusRezervacije(req, res)
);
rezervacijaRouter.route("/dodajUcesnika").post(
    (req, res) => new RezervacijaController().dodajUcesnika(req, res)
);

rezervacijaRouter.route("/getRezervacijaInfoID").post(
    (req, res) => new RezervacijaController().getRezervacijaInfoID(req, res)
);
rezervacijaRouter.route("/getRezervacijaInfo").get(
    (req, res) => new RezervacijaController().getRezervacijaInfo(req, res)
);

rezervacijaRouter.route("/kazneni").post(
    (req, res) => new RezervacijaController().kazneni(req, res)
);

rezervacijaRouter.route("/promeniRezervaciju").post(
    (req, res) => new RezervacijaController().promeniRezervaciju(req, res)
);

rezervacijaRouter.route("/brPotvrdjenihPoObjektu").post(
    (req, res) => new RezervacijaController().brPotvrdjenihPoObjektu(req, res)
);

rezervacijaRouter.route("/zauzetostTerenaDanas").post(
    (req, res) => new RezervacijaController().zauzetostTerenaDanas(req, res)
);

export default rezervacijaRouter;