package com.empresa.mesaayuda.service;

import java.util.List;

import com.empresa.mesaayuda.dto.SolicitudRequest;
import com.empresa.mesaayuda.entity.Solicitud;

public interface SolicitudService {

    Solicitud crearSolicitud(SolicitudRequest solicitudRequest);

    List<Solicitud> listarSolicitudes();

    Solicitud asignarOperador(Integer idSolicitud, Integer idOperador);

    Solicitud aceptarSolicitud(Integer idSolicitud, Integer idOperador);

    Solicitud cambiarEstado(Integer idSolicitud, String nuevoEstado);
    
    List<Solicitud> listarPorSolicitante(Integer idSolicitante);
    
    List<Solicitud> listarPorOperador(Integer idOperador);
    
    List<Solicitud> listarPorEstado(String nombreEstado);
    
    Solicitud obtenerPorId(Integer id);


}
