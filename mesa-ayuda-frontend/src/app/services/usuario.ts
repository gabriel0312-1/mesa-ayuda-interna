import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { BehaviorSubject, Observable, tap, switchMap } from "rxjs";

export type Rol = 'SOLICITANTE' | 'OPERADOR';

export interface RolData {
    id: number;
    nombre: string;
    vigente: boolean;
}

export interface PrioridadData {
    id: number;
    nombre: string;
    vigente: boolean;
}

export interface Usuario {
    id?: number;
    nombres: string;
    apellidoPaterno: string;
    apellidoMaterno: string;
    dni: string;
    correoElectronico: string;
    rol: any;
    vigente: boolean;
}

export interface SolicitudRequest {
    titulo: string;
    descripcion: string;
    prioridad: string;
    correoSolicitante: string;
}

@Injectable({
    providedIn: 'root'
})

export class UsuarioService {
    private apiUrl = 'http://localhost:8080/api/usuarios';
    private apiRolesUrl = 'http://localhost:8080/api/roles';
    private apiPrioridadesUrl = 'http://localhost:8080/api/prioridades';
    private apiEstadosUrl = 'http://localhost:8080/api/estados';
    private rolActual = new BehaviorSubject<Rol | null>(null);
    private usuarioActual = new BehaviorSubject<Usuario | null>(null);
    private correo!: string;

    constructor(private http: HttpClient) {
        this.cargarSesion();
    }

    private cargarSesion() {
        const rolGuardado = localStorage.getItem('rolUsuario');
        const correoGuardado = localStorage.getItem('correoUsuario');
        if (rolGuardado && correoGuardado) {
            this.rolActual.next(rolGuardado as Rol);
            this.correo = correoGuardado;
        }
    }

    getRol(): Observable<Rol | null> {
        return this.rolActual.asObservable();
    }

    getRolValue(): Rol | null {
        return this.rolActual.value;
    }

    getRoles(): Observable<RolData[]> {
        return this.http.get<RolData[]>(this.apiRolesUrl);
    }

    getPrioridades(): Observable<PrioridadData[]> {
        return this.http.get<PrioridadData[]>(this.apiPrioridadesUrl);
    }

    getEstados(): Observable<any[]> {
        return this.http.get<any[]>(this.apiEstadosUrl);
    }

    getSolicitudesPorSolicitante(idSolicitante: number): Observable<any[]> {
        return this.http.get<any[]>(`http://localhost:8080/api/solicitudes/solicitante/${idSolicitante}`);
    }

    getSolicitudesDelUsuarioActual(): Observable<any[]> {
        return this.buscarPorCorreo(this.correo).pipe(
            switchMap(usuario => this.getSolicitudesPorSolicitante(usuario.id!))
        );
    }

    getSolicitudesPorOperador(idOperador: number): Observable<any[]> {
        return this.http.get<any[]>(`http://localhost:8080/api/solicitudes/operador/${idOperador}`);
    }

    getSolicitudesDelOperadorActual(): Observable<any[]> {
        return this.buscarPorCorreo(this.correo).pipe(
            switchMap(operador => this.getSolicitudesPorOperador(operador.id!))
        );
    }

    crearSolicitud(solicitud: SolicitudRequest): Observable<any> {
        return this.http.post('http://localhost:8080/api/solicitudes', solicitud);
    }

    getSolicitudPorId(id: number): Observable<any> {
        return this.http.get<any>(`http://localhost:8080/api/solicitudes/${id}`);
    }

    getSolicitudesPorEstado(estado: string): Observable<any[]> {
        return this.http.get<any[]>(`http://localhost:8080/api/solicitudes/estado/${estado}`);
    }

    asignarSolicitudAlOperador(idSolicitud: number, idOperador: number): Observable<any> {
        return this.http.put<any>(`http://localhost:8080/api/solicitudes/${idSolicitud}/asignar-operador/${idOperador}`, {});
    }

    aceptarSolicitud(idSolicitud: number, idOperador: number): Observable<any> {
        return this.http.put<any>(`http://localhost:8080/api/solicitudes/${idSolicitud}/aceptar/${idOperador}`, {});
    }

    cambiarEstado(idSolicitud: number, nuevoEstado: string): Observable<any> {
        const estadoEncodificado = encodeURIComponent(nuevoEstado.trim());
        return this.http.put<any>(`http://localhost:8080/api/solicitudes/${idSolicitud}/cambiar-estado/${estadoEncodificado}`, {});
    }

    verificarCorreoYRol(correo: string, rol: string): Observable<Usuario> {
        return this.http.get<Usuario>(`${this.apiUrl}/verificar/${correo}/${rol}`);
    }

    buscarPorCorreo(correo: string): Observable<Usuario> {
        return this.http.get<Usuario>(`${this.apiUrl}/correo/${correo}`);
    }

    obtenerPorId(id: number): Observable<Usuario> {
        return this.http.get<Usuario>(`${this.apiUrl}/${id}`);
    }

    listarPorRol(rol: string): Observable<Usuario[]> {
        return this.http.get<Usuario[]>(`${this.apiUrl}/rol/${rol}`);
    }

    setUsuario(rol: Rol, correo: string, usuario?: Usuario) {
        this.rolActual.next(rol);
        this.correo = correo;
        if (usuario) {
            this.usuarioActual.next(usuario);
        }
        localStorage.setItem('rolUsuario', rol);
        localStorage.setItem('correoUsuario', correo);
    }

    getCorreo(): string {
        return this.correo;
    }

    getUsuarioActual(): Observable<Usuario | null> {
        return this.usuarioActual.asObservable();
    }

    estaAutenticado(): boolean {
        return !!this.rolActual.value && !!this.correo;
    }

    cerrarSesion() {
        this.rolActual.next(null);
        this.usuarioActual.next(null);
        this.correo = '';
        localStorage.removeItem('rolUsuario');
        localStorage.removeItem('correoUsuario');
    }

}
