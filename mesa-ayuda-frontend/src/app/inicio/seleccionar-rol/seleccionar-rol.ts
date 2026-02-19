

import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { UsuarioService, RolData } from '../../services/usuario';
import { Observable } from 'rxjs';


@Component({
  selector: 'app-seleccionar-rol',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './seleccionar-rol.html',
  styleUrl: './seleccionar-rol.css',
})

export class SeleccionarRol implements OnInit {
  rol = '';
  correo = '';
  roles$!: Observable<RolData[]>;
  correoValido = false;
  correoVerificado = false;
  mensajeError = '';
  private patternEmail = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,4}$/;

  constructor(
    private router: Router, 
    private usuarioService: UsuarioService
  ) {
    this.usuarioService.cerrarSesion();
  }

  ngOnInit() {
    this.roles$ = this.usuarioService.getRoles();
  }

  verificarCorreo() {
    if (this.correo && this.rol && this.patternEmail.test(this.correo)) {
      this.usuarioService.verificarCorreoYRol(this.correo, this.rol).subscribe({
        next: (usuario) => {
          this.correoValido = true;
          this.correoVerificado = true;
          this.mensajeError = '';
        },
        error: (error) => {
          this.correoValido = false;
          this.correoVerificado = true;
          this.mensajeError = 'El correo y/o rol pueden estar incorrectos.';
        }
      });
    }
  }

  continuar() {
    if (!this.rol) {
      this.mensajeError = 'Por favor, selecciona un rol';
      this.mostrarModal();
      return;
    }

    if (!this.correo) {
      this.mensajeError = 'Por favor, ingresa tu correo electrónico';
      this.mostrarModal();
      return;
    }

    if (!this.patternEmail.test(this.correo)) {
      this.mensajeError = 'El formato del correo no es válido. Usa: usuario@fabrica.com';
      this.mostrarModal();
      return;
    }

    if (!this.correoVerificado) {
      this.mensajeError = 'Por favor, espera a que se verifique el correo';
      this.mostrarModal();
      return;
    }

    if (!this.correoValido) {
      this.mostrarModal();
      return;
    }

    this.usuarioService.setUsuario(this.rol as any, this.correo);
    if (this.rol === 'SOLICITANTE') {
      this.router.navigate(['/solicitante/mis-solicitudes']);
    }
    if (this.rol === 'OPERADOR') {
      this.router.navigate(['/operador/pendientes']);
    }
  }

  mostrarModal() {
    const modalElement = document.getElementById('errorModal');
    if (modalElement) {
      const bootstrapModal = new (window as any).bootstrap.Modal(modalElement);
      bootstrapModal.show();
    }
  }

  cerrarModal() {
    const modalElement = document.getElementById('errorModal');
    if (modalElement) {
      const bootstrapModal = (window as any).bootstrap.Modal.getInstance(modalElement);
      if (bootstrapModal) {
        bootstrapModal.hide();
      }
    }
  }
}
