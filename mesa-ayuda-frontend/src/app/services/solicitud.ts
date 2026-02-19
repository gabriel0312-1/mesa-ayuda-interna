import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";

export interface Solicitud {
    id?: number;
    titulo: string;
    descripcion: string;
    estado: string;
    prioridad: string;
    fechaCreacion?: string;
    fechaActualizacion?: string;
    solicitante: any;
    operador?: any;
    estadoSolicitud?: any;
}

@Injectable({
    providedIn: 'root'
})

export class SolicitudService {
    private apiUrl = 'http://localhost:8080/api/solicitudes';

    constructor(private http: HttpClient) {

    }

    listarSolicitudes(): Observable<Solicitud[]> {
        return this.http.get<Solicitud[]>(this.apiUrl);
    }

    listarPorSolicitante(idSolicitante: number): Observable<Solicitud[]> {
        return this.http.get<Solicitud[]>(`${this.apiUrl}/solicitante/${idSolicitante}`);
    }

    listarPorOperador(idOperador: number): Observable<Solicitud[]> {
        return this.http.get<Solicitud[]>(`${this.apiUrl}/operador/${idOperador}`);
    }

    obtenerDetalle(id: number): Observable<Solicitud> {
        return this.http.get<Solicitud>(`${this.apiUrl}/${id}`);
    }

    crearSolicitud(data: Solicitud): Observable<Solicitud> {
        return this.http.post<Solicitud>(this.apiUrl, data);
    }

    actualizarSolicitud(id: number, data: Solicitud): Observable<Solicitud> {
        return this.http.put<Solicitud>(`${this.apiUrl}/${id}`, data);
    }

    asignarOperador(idSolicitud: number, idOperador: number): Observable<Solicitud> {
        return this.http.put<Solicitud>(`${this.apiUrl}/${idSolicitud}/asignar-operador/${idOperador}`, {});
    }
}