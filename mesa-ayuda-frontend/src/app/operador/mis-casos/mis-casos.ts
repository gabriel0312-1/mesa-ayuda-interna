import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UsuarioService } from '../../services/usuario';

@Component({
  selector: 'app-mis-casos',
  imports: [CommonModule, FormsModule],
  templateUrl: './mis-casos.html',
  styleUrl: './mis-casos.css',
})
export class MisCasos implements OnInit, OnDestroy {
  solicitudes: any[] = [];
  cargando = true;
  error: string | null = null;
  solicitudSeleccionada: any = null;
  mostrarModalCambioEstado = false;
  nuevoEstado: string = '';
  mensaje: string | null = null;
  tipoMensaje: 'success' | 'error' = 'success';
  tiempoRestanteInterval: any = null;
  notificacionMostrada = false;

  constructor(private usuarioService: UsuarioService) {}

  ngOnInit() {
    this.cargarSolicitudes();
  }

  cargarSolicitudes() {
    this.usuarioService.getSolicitudesDelOperadorActual().subscribe({
      next: (datos) => {
        this.solicitudes = datos;
        this.cargando = false;
      },
      error: (err) => {
        console.error('Error cargando solicitudes:', err);
        this.error = 'Error al cargar las solicitudes';
        this.cargando = false;
      }
    });
  }

  abrirModalCambioEstado(solicitud: any) {
    this.solicitudSeleccionada = solicitud;
    this.mostrarModalCambioEstado = true;
    this.nuevoEstado = '';
    this.mensaje = null;
    this.notificacionMostrada = false; 

    if (solicitud.estado.nombre === 'EN PROCESO') {
      this.nuevoEstado = 'RESUELTO';
    } else if (solicitud.estado.nombre === 'RESUELTO') {
      this.nuevoEstado = 'CERRADO';
    }

    this.actualizarTiempoRestante();
    if (this.tiempoRestanteInterval) {
      clearInterval(this.tiempoRestanteInterval);
    }
    this.tiempoRestanteInterval = setInterval(() => {
      this.actualizarTiempoRestante();
    }, 1000); 
  }

  actualizarTiempoRestante() {
    if (this.solicitudSeleccionada && this.solicitudSeleccionada.fechaActualizacion) {
      const proximoCambio = new Date(this.solicitudSeleccionada.fechaActualizacion);

      proximoCambio.setMinutes(proximoCambio.getMinutes() + 90);

      const ahora = new Date();
      const tiempoRestante = proximoCambio.getTime() - ahora.getTime();

      if (tiempoRestante > 0) {
        const horas = Math.floor(tiempoRestante / (1000 * 60 * 60));
        const minutos = Math.floor((tiempoRestante % (1000 * 60 * 60)) / (1000 * 60));
        const segundos = Math.floor((tiempoRestante % (1000 * 60)) / 1000);

        this.solicitudSeleccionada.tiempoFormato = `${horas}:${minutos.toString().padStart(2, '0')}:${segundos.toString().padStart(2, '0')}`;

        const minutosRestantes = Math.floor(tiempoRestante / (1000 * 60));
        this.solicitudSeleccionada.minutosRestantes = minutosRestantes;

        if (minutosRestantes <= 10 && !this.notificacionMostrada) {
          this.mostrarNotificacion();
          this.notificacionMostrada = true;
        }

        this.solicitudSeleccionada.tiempoEnRojo = minutosRestantes <= 10;
      } else {
        this.solicitudSeleccionada.tiempoFormato = '0:00:00';
        this.solicitudSeleccionada.minutosRestantes = 0;
        this.solicitudSeleccionada.tiempoEnRojo = false;
      }
    }
  }

  mostrarNotificacion() {

    const notificacion = document.createElement('div');
    notificacion.className = 'notification-warning';
    notificacion.innerHTML = `
      <div style="background-color: #ff6b6b; color: white; padding: 15px; border-radius: 5px; margin-bottom: 10px; font-weight: bold;">
        ⚠️ ¡ADVERTENCIA! Te quedan 10 minutos para cambiar el estado de la solicitud.
      </div>
    `;
    
    const modalBody = document.querySelector('.modal-body');
    if (modalBody) {
      const existente = modalBody.querySelector('.notification-warning');
      if (existente) {
        existente.remove();
      }
      modalBody.insertBefore(notificacion, modalBody.firstChild);
    }

    this.reproducirSonido();
  }

  reproducirSonido() {
    const contexto = new (window as any).AudioContext || new (window as any).webkitAudioContext();
    const oscilador = contexto.createOscillator();
    const ganancia = contexto.createGain();

    oscilador.connect(ganancia);
    ganancia.connect(contexto.destination);

    oscilador.frequency.value = 1000;
    oscilador.type = 'sine';

    ganancia.gain.setValueAtTime(0.3, contexto.currentTime);
    ganancia.gain.exponentialRampToValueAtTime(0.01, contexto.currentTime + 0.5);

    oscilador.start(contexto.currentTime);
    oscilador.stop(contexto.currentTime + 0.5);
  }

  cerrarModal() {
    if (this.tiempoRestanteInterval) {
      clearInterval(this.tiempoRestanteInterval);
    }
    this.mostrarModalCambioEstado = false;
    this.solicitudSeleccionada = null;
    this.mensaje = null;
  }

  cambiarEstado() {
    if (!this.solicitudSeleccionada || !this.nuevoEstado) {
      this.mensaje = 'Por favor selecciona un nuevo estado';
      this.tipoMensaje = 'error';
      return;
    }

    console.log('Intentando cambiar estado:', {
      idSolicitud: this.solicitudSeleccionada.id,
      estadoActual: this.solicitudSeleccionada.estado.nombre,
      nuevoEstado: this.nuevoEstado
    });

    this.usuarioService.cambiarEstado(this.solicitudSeleccionada.id, this.nuevoEstado).subscribe({
      next: (solicitudActualizada) => {
        console.log('Estado cambiado exitosamente:', solicitudActualizada);

        const index = this.solicitudes.findIndex(s => s.id === solicitudActualizada.id);
        if (index !== -1) {
          this.solicitudes[index] = solicitudActualizada;
        }
        
        this.mensaje = `Estado cambiado a ${this.nuevoEstado} exitosamente`;
        this.tipoMensaje = 'success';
        
        setTimeout(() => {
          this.cerrarModal();
        }, 2000);
      },
      error: (err) => {
        console.error('Error completo:', err);
        console.error('Error status:', err.status);
        console.error('Error message:', err.message);
        console.error('Error response:', err.error);
        
        let mensajeError = 'Error al cambiar el estado';
        if (err.error && typeof err.error === 'object') {
          mensajeError = err.error.message || err.error.error || JSON.stringify(err.error);
        } else if (err.error && typeof err.error === 'string') {
          mensajeError = err.error;
        }
        
        this.mensaje = mensajeError;
        this.tipoMensaje = 'error';
      }
    });
  }

  obtenerEstadosSiguientes(estadoActual: string): string[] {
    if (estadoActual === 'EN PROCESO') {
      return ['RESUELTO'];
    } else if (estadoActual === 'RESUELTO') {
      return ['CERRADO'];
    }
    return [];
  }

  puedeChangiarEstado(estado: string): boolean {
    return estado === 'EN PROCESO' || estado === 'RESUELTO';
  }

  obtenerTiempoRestante(solicitud: any): string {
    if (!solicitud.fechaActualizacion) {
      if (solicitud.horasRestantes !== undefined && solicitud.minutosRestantes !== undefined) {
        return `${solicitud.horasRestantes}h ${solicitud.minutosRestantes}m`;
      }
      return '-';
    }

    const proximoCambio = new Date(solicitud.fechaActualizacion);

    proximoCambio.setMinutes(proximoCambio.getMinutes() + 90);

    const ahora = new Date();
    const tiempoRestante = proximoCambio.getTime() - ahora.getTime();

    if (tiempoRestante > 0) {
      const horas = Math.floor(tiempoRestante / (1000 * 60 * 60));
      const minutos = Math.floor((tiempoRestante % (1000 * 60 * 60)) / (1000 * 60));
      return `${horas}h ${minutos}m`;
    } else {
      return 'Disponible';
    }
  }

  esTiempoEnRojo(solicitud: any): boolean {
    if (!solicitud.fechaActualizacion) {
      return false;
    }

    const proximoCambio = new Date(solicitud.fechaActualizacion);
    proximoCambio.setMinutes(proximoCambio.getMinutes() + 90);

    const ahora = new Date();
    const tiempoRestante = proximoCambio.getTime() - ahora.getTime();
    const minutosRestantes = Math.floor(tiempoRestante / (1000 * 60));

    return minutosRestantes <= 10 && minutosRestantes > 0;
  }

  ngOnDestroy() {
    if (this.tiempoRestanteInterval) {
      clearInterval(this.tiempoRestanteInterval);
    }
  }
}
