import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { UsuarioService, PrioridadData, RolData } from '../../services/usuario';
import { Observable } from 'rxjs';

interface EstadoData {
  id: number;
  nombre: string;
  vigente: boolean;
}

@Component({
  selector: 'app-mis-solicitudes',
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './mis-solicitudes.html',
  styleUrl: './mis-solicitudes.css',
})

export class MisSolicitudes implements OnInit {
  filtros = {
    estado: '',
    titulo: '',
    fechaInicio: '',
    fechaFin: '',
    prioridad: ''
  };

  estados: EstadoData[] = [];
  prioridades: PrioridadData[] = [];
  solicitudes: any[] = [];
  solicitudesFiltradas: any[] = [];
  fechaMaxima: string = '';
  mostrarModalError = false;
  mensajeError = '';

  constructor(private usuarioService: UsuarioService) {}

  ngOnInit() {
    this.usuarioService.getEstados().subscribe({
      next: (data) => {
        this.estados = data;
        console.log('Estados cargados:', this.estados);
      },
      error: (error) => {
        console.error('Error al cargar estados:', error);
      }
    });

    this.usuarioService.getPrioridades().subscribe({
      next: (data) => {
        this.prioridades = data;
        console.log('Prioridades cargadas:', this.prioridades);
      },
      error: (error) => {
        console.error('Error al cargar prioridades:', error);
      }
    });

    this.usuarioService.getSolicitudesDelUsuarioActual().subscribe({
      next: (data) => {
        this.solicitudes = data;
        this.solicitudesFiltradas = data; 
        console.log('Solicitudes cargadas:', this.solicitudes);
      },
      error: (error) => {
        console.error('Error al cargar solicitudes:', error);
      }
    });

    const hoy = new Date();
    this.fechaMaxima = hoy.toISOString().split('T')[0];
  }

  aplicarFiltros() {
    if (!this.filtros.titulo && !this.filtros.estado && !this.filtros.prioridad && !this.filtros.fechaInicio) {
      this.mensajeError = 'Por favor, selecciona al menos un filtro';
      this.mostrarModalError = true;
      return;
    }

    this.solicitudesFiltradas = this.solicitudes.filter(solicitud => {
      if (this.filtros.titulo && !solicitud.titulo.toLowerCase().includes(this.filtros.titulo.toLowerCase())) {
        return false;
      }

      if (this.filtros.estado && solicitud.estado.nombre !== this.filtros.estado) {
        return false;
      }

      if (this.filtros.prioridad && solicitud.prioridad.nombre !== this.filtros.prioridad) {
        return false;
      }

      if (this.filtros.fechaInicio) {
        const fechaFiltro = new Date(this.filtros.fechaInicio);
        const fechaSolicitud = new Date(solicitud.fechaCreacion);
        if (fechaSolicitud < fechaFiltro) {
          return false;
        }
      }

      return true;
    });

    console.log('Solicitudes filtradas:', this.solicitudesFiltradas);
  }

  cerrarModalError() {
    this.mostrarModalError = false;
  }

  badgeClass (estado: string) {
    return {
      'bg-secondary': estado === 'NUEVO',
      'bg-warning text-dark': estado === 'EN_PROCESO',
      'bg-success': estado === 'RESUELTO',
      'bg-dark': estado === 'CERRADO'
    }
  }
}
