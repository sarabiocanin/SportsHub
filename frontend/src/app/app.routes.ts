import { Routes } from '@angular/router';
import { Homepage } from './homepage/homepage';
import { Login } from './account/login/login';
import { Register } from './account/register/register';
import { Admin } from './admin/admin/admin';
import { Prikaz } from './admin/prikaz/prikaz';
import { Lozinka } from './account/lozinka/lozinka';
import { PromeniLozinku } from './account/promeni-lozinku/promeni-lozinku';
import { Profil } from './account/profil/profil';
import { Sportista } from './sportista/sportista/sportista';
import { Zaposleni } from './zaposleni/zaposleni/zaposleni';
import { DetaljiObjekat } from './admin/detalji-objekat/detalji-objekat';
import { Objekat } from './zaposleni/objekat/objekat';
import { ObjekatSportista } from './sportista/objekat-sportista/objekat-sportista';
import { Tereni } from './zaposleni/tereni/tereni';
import { Proizvodi } from './zaposleni/proizvodi-prikaz/proizvodi';
import { ProizvodUredi } from './zaposleni/proizvod-uredi/proizvod-uredi';
import { Katalog } from './sportista/katalog/katalog';
import { Korpa } from './sportista/korpa/korpa';
import { Statistika } from './sportista/statistika/statistika';


export const routes: Routes = [
    {path:'', component:Homepage},
    {path:'login', component:Login},
    {path:'register',component:Register},
    {path:'lozinka', component:Lozinka},
    {path:'promeniLozinku', component:PromeniLozinku},
    {path:'profil', component:Profil},
    {path:'admin', component:Admin},
    {path:'prikaz', component:Prikaz},
    {path:'sportista', component:Sportista},
    {path:'zaposleni', component: Zaposleni},
    {path:'prikazObjekat', component:DetaljiObjekat},
    {path:'objekat',component:Objekat},
    {path:'objekatDetalji', component:ObjekatSportista},
    {path: 'tereni', component:Tereni},
    {path: 'proizvodi', component:Proizvodi},
    {path: 'proizvod-uredi', component:ProizvodUredi},
    {path: 'katalog', component:Katalog},
    {path: 'korpa', component:Korpa}, 
    {path: 'statistika', component:Statistika}

];
