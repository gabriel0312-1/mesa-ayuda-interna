import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { UsuarioService } from '../../services/usuario';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-gestionar-solicitud',
  imports: [CommonModule, RouterModule],
  templateUrl: './gestionar-solicitud.html',
  styleUrl: './gestionar-solicitud.css',
})
export class GestionarSolicitud implements OnInit {
  solicitud: any = null;
  loading: boolean = true;
  error: string = '';
  accionEnProgreso: boolean = false;
  mensajeExito: string = '';

  constructor(
    private activatedRoute: ActivatedRoute,
    private router: Router,
    private usuarioService: UsuarioService
  ) {}

  ngOnInit(): void {
    this.activatedRoute.params.subscribe((params) => {
      const id = params['id'];
      if (id) {
        this.cargarSolicitud(id);
      }
    });
  }

  cargarSolicitud(id: number): void {
    this.usuarioService.getSolicitudPorId(id).subscribe({
      next: (datos) => {
        this.solicitud = datos;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error al cargar solicitud:', err);
        this.error = 'No se pudo cargar la solicitud.';
        this.loading = false;
      }
    });
  }

  aceptarSolicitud(): void {
    if (!this.solicitud) return;

    this.accionEnProgreso = true;
    this.error = '';
    this.mensajeExito = '';

    const correoOperador = this.usuarioService.getCorreo();
    
    this.usuarioService.buscarPorCorreo(correoOperador).subscribe({
      next: (operador) => {
        if (!operador.id) {
          this.error = 'No se pudo obtener el ID del operador.';
          this.accionEnProgreso = false;
          return;
        }

        // Aceptar solicitud (asigna operador, cambia estado a EN PROCESO, y actualiza fecha)
        this.usuarioService.aceptarSolicitud(this.solicitud.id, operador.id).subscribe({
          next: (solicitudActualizada) => {
            this.solicitud = solicitudActualizada;
            this.mensajeExito = 'Solicitud aceptada correctamente. Estado cambiado a "En Proceso".';
            this.accionEnProgreso = false;
            
            setTimeout(() => {
              this.router.navigate(['/operador/solicitudes-pendientes']);
            }, 1500);
          },
          error: (err) => {
            console.error('Error al aceptar solicitud:', err);
            this.error = 'Error al aceptar la solicitud. Intente nuevamente.';
            this.accionEnProgreso = false;
          }
        });
      },
      error: (err) => {
        console.error('Error al obtener operador:', err);
        this.error = 'Error al obtener los datos del operador.';
        this.accionEnProgreso = false;
      }
    });
  }

  cerrarDetalle(): void {
    this.router.navigate(['/operador/solicitudes-pendientes']);
  }

  formatearFecha(fecha: string): string {
    if (!fecha) return '';
    const date = new Date(fecha);
    return date.toLocaleDateString('es-ES', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    });
  }
}
