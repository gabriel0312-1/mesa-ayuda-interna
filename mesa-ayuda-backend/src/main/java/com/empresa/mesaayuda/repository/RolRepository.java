package com.empresa.mesaayuda.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.empresa.mesaayuda.entity.Rol;

public interface RolRepository extends JpaRepository<Rol, Integer> {
    List<Rol> findByVigenteTrue();
}
