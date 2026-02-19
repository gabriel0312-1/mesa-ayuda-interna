import { Routes } from '@angular/router';

import { CrearSolicitud } from './solicitante/crear-solicitud/crear-solicitud';
import { MisSolicitudes } from './solicitante/mis-solicitudes/mis-solicitudes';
import { DetalleSolicitud } from './solicitante/detalle-solicitud/detalle-solicitud';

import { SolicitudesPendientes } from './operador/solicitudes-pendientes/solicitudes-pendientes';
import { MisCasos } from './operador/mis-casos/mis-casos';
import { GestionarSolicitud } from './operador/gestionar-solicitud/gestionar-solicitud';

import { SeleccionarRol } from './inicio/seleccionar-rol/seleccionar-rol';

export const routes: Routes = [
    {
        path: '',
        component: SeleccionarRol
    },
    
    {
        path: 'solicitante',
        children: [
            {path: 'crear', component: CrearSolicitud},
            {path: 'mis-solicitudes', component: MisSolicitudes},
            {path: 'detalle/:id', component: DetalleSolicitud}
        ]
    },

    {
        path: 'operador',
        children: [
            {path: 'pendientes', component: SolicitudesPendientes},
            {path: 'mis-casos', component: MisCasos},
            {path: 'gestionar/:id', component: GestionarSolicitud}
        ]
    }
];

