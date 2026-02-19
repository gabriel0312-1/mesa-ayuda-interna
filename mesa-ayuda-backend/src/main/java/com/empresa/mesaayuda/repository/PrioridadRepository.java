package com.empresa.mesaayuda.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.empresa.mesaayuda.entity.Prioridad;

public interface PrioridadRepository extends JpaRepository<Prioridad, Integer> {
    List<Prioridad> findByVigenteTrue();
    Optional<Prioridad> findByNombreAndVigenteTrue(String nombre);
}
