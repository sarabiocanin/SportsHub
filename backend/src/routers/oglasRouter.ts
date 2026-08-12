import express from "express";
import { OglasController } from "../controller/oglasController";

const oglasRouter = express.Router();

oglasRouter.route("/dodajOglas").post(
    (req, res) => new OglasController().dodajOglas(req, res)
);

oglasRouter.route("/getOglasi").get(
    (req, res) => new OglasController().getOglasi(req, res)
);

oglasRouter.route("/deaktivirajOglas").post(
    (req, res) => new OglasController().deaktivirajOglas(req, res)
);

oglasRouter.route("/posaljiZahtev").post(
    (req, res) => new OglasController().posaljiZahtev(req, res)
);

oglasRouter.route("/obrisiZahtev").post(
    (req, res) => new OglasController().obrisiZahtev(req, res)
);

oglasRouter.route("/prihvatiZahtev").post(
    (req, res) => new OglasController().prihvatiZahtev(req, res)
);

oglasRouter.route("/izmeniOglas").post(
    (req, res) => new OglasController().izmeniOglas(req, res)
);
export default oglasRouter;