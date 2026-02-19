package com.empresa.mesaayuda.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.empresa.mesaayuda.entity.Usuarios;
import com.empresa.mesaayuda.repository.UsuariosRepository;

@Service
public class UsuariosServiceImpl implements UsuariosService {

    private final UsuariosRepository usuariosRepository;

    public UsuariosServiceImpl(UsuariosRepository usuariosRepository) {
        this.usuariosRepository = usuariosRepository;
    }

    @Override
    public Usuarios buscarPorCorreo(String correo) {
        return usuariosRepository.findByCorreoElectronico(correo).orElseThrow();

    }

    @Override
    public List<Usuarios> listarPorRol(String nombreRol) {
        return usuariosRepository.findByRolNombreAndVigenteTrue(nombreRol);
    }

    @Override
    public Usuarios obtenerPorId(Integer id) {
        return usuariosRepository.findById(id).orElseThrow();
    }
    
    @Override
    public Usuarios buscarPorCorreoYRol(String correo, String nombreRol) {
        return usuariosRepository.findByCorreoElectronicoAndRolNombreAndVigenteTrue(correo, nombreRol).orElseThrow();
    }
}
