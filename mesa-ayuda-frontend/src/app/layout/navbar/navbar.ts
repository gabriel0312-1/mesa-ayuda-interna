import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { UsuarioService, Usuario } from '../../services/usuario';
import { Observable } from 'rxjs';
import { switchMap, map, catchError } from 'rxjs/operators';
import { of } from 'rxjs';

@Component({
  standalone: true,
  selector: 'app-navbar',
  imports: [CommonModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar implements OnInit {
  usuario$: Observable<Usuario | null>;
  estaAutenticado$: Observable<boolean>;

  constructor(
    private usuarioService: UsuarioService,
    private router: Router
  ) {
    this.usuario$ = this.usuarioService.getRol().pipe(
      switchMap(rol => {
        if (rol) {
          const correo = this.usuarioService.getCorreo();
          return this.usuarioService.buscarPorCorreo(correo).pipe(
            catchError(() => of(null))
          );
        }
        return of(null);
      })
    );

    this.estaAutenticado$ = this.usuarioService.getRol().pipe(
      map(rol => rol !== null)
    );
  }

  ngOnInit() {}

  cerrarSesion() {
    this.usuarioService.cerrarSesion();
    this.router.navigate(['/']);
  }

  obtenerNombreCompleto(usuario: Usuario | null): string {
    if (!usuario) return '';
    return `${usuario.nombres} ${usuario.apellidoPaterno} ${usuario.apellidoMaterno}`;
  }
}
