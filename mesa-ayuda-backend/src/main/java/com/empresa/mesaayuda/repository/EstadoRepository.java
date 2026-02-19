package com.empresa.mesaayuda.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.empresa.mesaayuda.entity.Estado;

public interface EstadoRepository extends JpaRepository<Estado, Integer> {
    List<Estado> findByVigenteTrue();
    
    @Query("SELECT e FROM Estado e WHERE UPPER(e.nombre) = UPPER(:nombre) AND e.vigente = true")
    Optional<Estado> findByNombreAndVigenteTrue(@Param("nombre") String nombre);
}
