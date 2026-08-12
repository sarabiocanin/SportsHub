import express from 'express'
import { ObjekatController } from '../controller/objekatController';

const objekatRouter = express.Router()

objekatRouter.route('/registerObjekat').post(
    (req, res) => new ObjekatController().registerObjekat(req, res)
);

objekatRouter.route('/getObjekte').get(
    (req, res) => new ObjekatController().getObjekti(req, res)
);

objekatRouter.route('/getObjekat').post(
    (req, res) => new ObjekatController().getObjekat(req, res)
);

objekatRouter.route('/getTopObjekti').get(
    (req, res) => new ObjekatController().getTopObjekti(req, res)
);

objekatRouter.route('/getProizvodi').get(
    (req, res) => new ObjekatController().getProizvodi(req, res)
);

objekatRouter.route('/getProizvod').post(
    (req, res) => new ObjekatController().getProizvod(req, res)
);

objekatRouter.route('/getTopAkcije').get(
    (req, res) => new ObjekatController().getTopAkcije(req, res)
);

objekatRouter.route('/nadjiObjekatPoMaticnomBroju').post(
    (req, res) => new ObjekatController().nadjiObjekatPoMaticnomBroju(req, res)
);

objekatRouter.route('/dodajZaposlenog').post(
    (req, res) => new ObjekatController().dodajZaposlenog(req, res)
);

objekatRouter.route('/gradovi').get(
    (req, res) => new ObjekatController().gradovi(req, res)
);

objekatRouter.route('/pronadjiObjekat').post(
    (req, res) => new ObjekatController().pronadjiObjektePoKriterijumima(req,res)
)

objekatRouter.route('/mojiObjekti').post(
    (req, res) => new ObjekatController().mojiObjekti(req,res)
)

objekatRouter.route('/dodajTeren').post(
    (req, res) => new ObjekatController().dodajTeren(req,res)
)

objekatRouter.route('/obrisiTeren').post(
    (req, res) => new ObjekatController().obrisiTeren(req,res)
)

objekatRouter.route('/urediTeren').post(
    (req, res) => new ObjekatController().urediTeren(req,res)
)

objekatRouter.route('/dodajProizvod').post(
    (req, res) => new ObjekatController().dodajProizvod(req,res)
)

objekatRouter.route('/urediProizvod').post(
    (req, res) => new ObjekatController().urediProizvod(req,res)
)

objekatRouter.route('/obrisiProizvod').post(
    (req, res) => new ObjekatController().obrisiProizvod(req,res)
)

objekatRouter.route('/dodajSlikuProizvod').post(
    (req, res) => new ObjekatController().dodajSlikuProizvod(req,res)
)

objekatRouter.route('/obrisiSlikuProizvod').post(
    (req, res) => new ObjekatController().obrisiSlikuProizvod(req,res)
)

objekatRouter.route('/obrisiSliku').post(
    (req, res) => new ObjekatController().obrisiSliku(req,res)
)  

objekatRouter.route('/dodajKomentar').post(
    (req, res) => new ObjekatController().dodajKomentar(req,res)
)

objekatRouter.route('/dostupniSportovi').post(
    (req, res) => new ObjekatController().dostupniSportovi(req,res)
)

objekatRouter.route('/sacuvajPromene').post(
    (req, res) => new ObjekatController().sacuvajPromene(req,res)
)

objekatRouter.route('/updateStatus').post(
    (req, res) => new ObjekatController().updateStatus(req,res)
)

objekatRouter.route('/dodajSliku').post(
    (req, res) => new ObjekatController().dodajSliku(req,res)
)

objekatRouter.route('/akcijaProizvod').post(
    (req, res) => new ObjekatController().akcijaProizvod(req,res)
)

objekatRouter.route('/aktivirajDeaktivirajAkciju').post(
    (req, res) => new ObjekatController().aktivirajDeaktivirajAkciju(req,res)
)

objekatRouter.route('/dodajLike').post(
    (req, res) => new ObjekatController().dodajLike(req,res)
)

objekatRouter.route('/dodajDislike').post(
    (req, res) => new ObjekatController().dodajDislike(req,res)
)

objekatRouter.route('/izvestajPorudzbina').post(
    (req, res) => new ObjekatController().izvestajPorudzbina(req,res)
)

objekatRouter.route('/upload-json').post(
  new ObjekatController().uploadJson
);

objekatRouter.route('/izvestajTeren').post(
    (req, res) => new ObjekatController().izvestajTeren(req,res)
)
export default objekatRouter;