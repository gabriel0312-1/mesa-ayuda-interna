import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { Rol, UsuarioService } from '../../services/usuario';
import { ReactiveFormsModule, FormBuilder, FormGroup } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-detalle-solicitud',
  imports: [ReactiveFormsModule, RouterModule, CommonModule],
  templateUrl: './detalle-solicitud.html',
  styleUrl: './detalle-solicitud.css',
})
export class DetalleSolicitud implements OnInit {
  solicitud: any = null;
  loading: boolean = true;
  error: string = '';

  constructor(
    private activatedRoute: ActivatedRoute,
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
        this.error = 'No se pudo cargar la solicitud. Por favor, intente de nuevo.';
        this.loading = false;
      }
    });
  }

  obtenerOperador(): string {
    if (!this.solicitud) return 'NO ASIGNADO';
    
    const operador = this.solicitud.operador;
    if (!operador) return 'NO ASIGNADO';
    
    return `${operador.nombres} ${operador.apellidoPaterno} ${operador.apellidoMaterno}`;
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
