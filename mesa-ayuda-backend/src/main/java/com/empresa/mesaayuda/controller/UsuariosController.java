package com.empresa.mesaayuda.controller;

import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.empresa.mesaayuda.entity.Usuarios;
import com.empresa.mesaayuda.service.UsuariosService;

@RestController
@RequestMapping("/api/usuarios")
@CrossOrigin(origins = "http://localhost:4200")
public class UsuariosController {
    
    private final UsuariosService service;

    public UsuariosController(UsuariosService service) {
        this.service = service;
    }
    
    @GetMapping("/correo/{correo}")
    public Usuarios buscarPorCorreo(@PathVariable String correo) {
        return service.buscarPorCorreo(correo);
    }

    @GetMapping("/rol/{rol}")
    public List<Usuarios> listarPorRol(@PathVariable String rol) {
        return service.listarPorRol(rol);
    }

    @GetMapping("/verificar/{correo}/{rol}")
    public Usuarios verificarCorreoYRol(@PathVariable String correo, @PathVariable String rol) {
        return service.buscarPorCorreoYRol(correo, rol);
    }

    @GetMapping("/{id}")
    public Usuarios obtenerPorId(@PathVariable Integer id) {
        return service.obtenerPorId(id);
    }
}
