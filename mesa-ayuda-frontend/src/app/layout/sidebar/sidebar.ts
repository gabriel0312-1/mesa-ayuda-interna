import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UsuarioService, Rol } from '../../services/usuario';
import { RouterLink } from '@angular/router';
import { Observable } from 'rxjs';

@Component({
  standalone: true,
  selector: 'app-sidebar',
  imports: [CommonModule, RouterLink],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css',
})

export class Sidebar {
  rol$: Observable<Rol | null>;

  constructor(private usuarioService: UsuarioService) {
    this.rol$ = this.usuarioService.getRol();
  }
}
