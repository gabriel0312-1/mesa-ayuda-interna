import { Component, OnInit, ViewChild } from '@angular/core';
import { RouterModule } from '@angular/router';
import { UsuarioService } from '../../services/usuario';
import { CommonModule } from '@angular/common';

declare var bootstrap: any;

@Component({
  selector: 'app-solicitudes-pendientes',
  imports: [CommonModule, RouterModule],
  templateUrl: './solicitudes-pendientes.html',
  styleUrl: './solicitudes-pendientes.css',
})
export class SolicitudesPendientes implements OnInit {
  solicitudes: any[] = [];
  loading: boolean = true;
  error: string = '';
  detalleError: string = '';

  solicitudSeleccionada: any = null;
  modalAbierto: boolean = false;
  cargandoDetalle: boolean = false;
  aceptandoSolicitud: boolean = false;
  mensajeExito: string = '';

  @ViewChild('modalDetalleSolicitud') modalDetalleSolicitud: any;

  constructor(private usuarioService: UsuarioService) {}

  ngOnInit(): void {
    this.cargarSolicitudesPendientes();
  }

  cargarSolicitudesPendientes(): void {
    this.loading = true;
    this.error = '';
    this.detalleError = '';
    
    this.usuarioService.getSolicitudesPorEstado('NUEVO').subscribe({
      next: (datos) => {
        console.log('Solicitudes cargadas:', datos);
        this.solicitudes = datos;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error completo:', err);
        console.error('Status:', err.status);
        console.error('Message:', err.message);
        
        this.error = 'Error al cargar las solicitudes pendientes.';
        
        if (err.status === 404) {
          this.detalleError = 'Endpoint no encontrado. Verifique que el servidor está ejecutándose.';
        } else if (err.status === 500) {
          this.detalleError = err.error?.message || 'Error interno del servidor.';
        } else if (err.status === 0) {
          this.detalleError = 'No hay conexión con el servidor. Verifique que el backend está en ejecución en puerto 8080.';
        } else {
          this.detalleError = `Error ${err.status}: ${err.message}`;
        }
        
        this.loading = false;
      }
    });
  }

  verDetalle(solicitud: any): void {
    this.cargandoDetalle = true;
    this.mensajeExito = '';
    
    this.usuarioService.getSolicitudPorId(solicitud.id).subscribe({
      next: (datos) => {
        this.solicitudSeleccionada = datos;
        this.cargandoDetalle = false;
        this.abrirModal();
      },
      error: (err) => {
        console.error('Error al cargar solicitud:', err);
        this.cargandoDetalle = false;
      }
    });
  }

  abrirModal(): void {
    setTimeout(() => {
      const modal = new bootstrap.Modal(this.modalDetalleSolicitud.nativeElement);
      modal.show();
      this.modalAbierto = true;
    }, 100);
  }

  cerrarModal(): void {
    const modalElement = this.modalDetalleSolicitud.nativeElement;
    const modal = bootstrap.Modal.getInstance(modalElement);
    if (modal) {
      modal.hide();
    }
    this.modalAbierto = false;
    this.solicitudSeleccionada = null;
    this.mensajeExito = '';
  }

  aceptarSolicitud(): void {
    if (!this.solicitudSeleccionada) return;

    this.aceptandoSolicitud = true;
    const correoOperador = this.usuarioService.getCorreo();
    const solicitudId = this.solicitudSeleccionada.id;
    
    this.usuarioService.buscarPorCorreo(correoOperador).subscribe({
      next: (operador) => {
        if (!operador.id) {
          console.error('No se pudo obtener el ID del operador');
          this.aceptandoSolicitud = false;
          return;
        }

        console.log('Aceptando solicitud ID:', solicitudId, 'Operador ID:', operador.id);
        
        this.usuarioService.aceptarSolicitud(solicitudId, operador.id).subscribe({
          next: (solicitudActualizada) => {
            console.log('Respuesta del servidor:', solicitudActualizada);
            
            this.usuarioService.getSolicitudPorId(solicitudId).subscribe({
              next: (solicitudFresh) => {
                console.log('Datos frescos del servidor:', solicitudFresh);
                this.solicitudSeleccionada = solicitudFresh;
                this.mensajeExito = 'Solicitud aceptada correctamente. Estado cambiado a "En Proceso".';
                this.aceptandoSolicitud = false;
                
                setTimeout(() => {
                  this.cerrarModal();
                  this.cargarSolicitudesPendientes();
                }, 1500);
              },
              error: (err) => {
                console.error('Error al recargar solicitud:', err);
                this.solicitudSeleccionada = solicitudActualizada;
                this.mensajeExito = 'Solicitud aceptada correctamente.';
                this.aceptandoSolicitud = false;
                
                setTimeout(() => {
                  this.cerrarModal();
                  this.cargarSolicitudesPendientes();
                }, 1500);
              }
            });
          },
          error: (err) => {
            console.error('Error al aceptar solicitud:', err);
            console.error('Error status:', err.status);
            console.error('Error message:', err.message);
            console.error('Error body:', err.error);
            this.aceptandoSolicitud = false;
          }
        });
      },
      error: (err) => {
        console.error('Error al obtener operador:', err);
        this.aceptandoSolicitud = false;
      }
    });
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
