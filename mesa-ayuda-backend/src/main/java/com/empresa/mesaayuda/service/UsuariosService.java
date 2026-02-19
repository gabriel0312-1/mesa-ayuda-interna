package com.empresa.mesaayuda.service;

import java.util.List;

import com.empresa.mesaayuda.entity.Usuarios;

public interface UsuariosService {
    Usuarios buscarPorCorreo(String correo);

    List<Usuarios> listarPorRol(String nombreRol);

    Usuarios obtenerPorId(Integer id);

    Usuarios buscarPorCorreoYRol(String correo, String nombreRol);
}
