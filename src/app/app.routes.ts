import { Routes } from '@angular/router';
import { Formations } from './public/formations/formations';
import { DetailFormations } from './public/detail-formations/detail-formations';
import { GestionFormations } from './admin/gestion-formations/gestion-formations';
import { GestionFormateurs } from './admin/gestions-formateurs/gestions-formateurs';
import { GestionSessions } from './admin/gestion-sessions/gestion-sessions';
import { Admin } from './admin/admin';
import { Accueil } from './public/accueil/accueil';
import { FormCondidat } from './public/form-condidat/form-condidat';
export const routes: Routes = [
    {path : '', component : Accueil },
    {path : 'admin' , component : Admin},
    {path: 'inscription/:sessionId', component: FormCondidat },
    {path: 'formations' , component: Formations },
    {path : 'detail-formations/:id' , component: DetailFormations },
    {path : 'admin/gestion-formations' , component: GestionFormations },
    {path : 'admin/gestions-formateurs' , component: GestionFormateurs },
    {path : 'admin/gestion-sessions' , component: GestionSessions },
    {path : 'public/formations' , component : Formations },
    {path : './detail-formations/:id' , component : DetailFormations }
   
    
];