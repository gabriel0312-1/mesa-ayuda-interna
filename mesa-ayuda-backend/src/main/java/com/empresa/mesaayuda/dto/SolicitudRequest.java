package com.empresa.mesaayuda.dto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class SolicitudRequest {
    private String titulo;
    private String descripcion;
    private String prioridad;
    private String correoSolicitante;
}
