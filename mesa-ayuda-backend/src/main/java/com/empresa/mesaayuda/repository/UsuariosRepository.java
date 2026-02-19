package com.empresa.mesaayuda.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.empresa.mesaayuda.entity.Usuarios;

public interface UsuariosRepository extends JpaRepository<Usuarios, Integer> {
    
    Optional<Usuarios> findByCorreoElectronico(String correoElectronico);

    List<Usuarios> findByRolNombreAndVigenteTrue(String nombreRol);    
    Optional<Usuarios> findByCorreoElectronicoAndRolNombreAndVigenteTrue(String correoElectronico, String rolNombre);    
}
