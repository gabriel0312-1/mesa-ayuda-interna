package com.empresa.mesaayuda.dto;

import com.empresa.mesaayuda.entity.Solicitud;
import com.empresa.mesaayuda.entity.Estado;
import com.empresa.mesaayuda.entity.Prioridad;
import com.empresa.mesaayuda.entity.Usuarios;

import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;

@Getter
@Setter

public class SolicitudResponse {
    private Integer id;
    private String titulo;
    private String descripcion;
    private LocalDateTime fechaCreacion;
    private LocalDateTime fechaActualizacion;
    private Prioridad prioridad;
    private Estado estado;
    private Usuarios solicitante;
    private Usuarios operador;
    private Long horasRestantes;  
    private Long minutosRestantes; 

    public SolicitudResponse(Solicitud solicitud) {
        this.id = solicitud.getId();
        this.titulo = solicitud.getTitulo();
        this.descripcion = solicitud.getDescripcion();
        this.fechaCreacion = solicitud.getFechaCreacion();
        this.fechaActualizacion = solicitud.getFechaActualizacion();
        this.prioridad = solicitud.getPrioridad();
        this.estado = solicitud.getEstado();
        this.solicitante = solicitud.getSolicitante();
        this.operador = solicitud.getOperador();
        
        if (solicitud.getFechaActualizacion() != null) {
            LocalDateTime ahora = LocalDateTime.now();
            LocalDateTime proximoCambio = solicitud.getFechaActualizacion().plusMinutes(90);
            
            if (ahora.isBefore(proximoCambio)) {
                long minutosTotales = java.time.temporal.ChronoUnit.MINUTES.between(ahora, proximoCambio);
                this.horasRestantes = minutosTotales / 60;
                this.minutosRestantes = minutosTotales % 60;
            } else {
                this.horasRestantes = 0L;
                this.minutosRestantes = 0L;
            }
        }
    }
}
