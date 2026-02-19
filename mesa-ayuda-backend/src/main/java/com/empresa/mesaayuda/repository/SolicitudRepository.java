package com.empresa.mesaayuda.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.empresa.mesaayuda.entity.Solicitud;

public interface SolicitudRepository extends JpaRepository<Solicitud, Integer> {

    List<Solicitud> findBySolicitanteId (Integer idSolicitante);

    List<Solicitud> findByOperadorId (Integer idOperador);

    @Query("SELECT s FROM Solicitud s WHERE UPPER(s.estado.nombre) = UPPER(:nombreEstado)")
    List<Solicitud> findByEstadoNombre (@Param("nombreEstado") String nombreEstado);
    
    
}