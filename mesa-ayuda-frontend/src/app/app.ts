import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Sidebar } from './layout/sidebar/sidebar';
import { Navbar } from './layout/navbar/navbar';
import { UsuarioService } from './services/usuario';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [
    CommonModule,
    RouterOutlet,
    Sidebar,
    Navbar
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  estaAutenticado$: Observable<boolean>;

  constructor(private usuarioService: UsuarioService) {
    this.estaAutenticado$ = this.usuarioService.getRol().pipe(
      map(rol => rol !== null)
    );
  }
}
