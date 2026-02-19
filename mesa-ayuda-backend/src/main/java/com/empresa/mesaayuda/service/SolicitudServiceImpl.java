package com.empresa.mesaayuda.service;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.stereotype.Service;

import com.empresa.mesaayuda.dto.SolicitudRequest;
import com.empresa.mesaayuda.entity.Estado;
import com.empresa.mesaayuda.entity.Prioridad;
import com.empresa.mesaayuda.entity.Solicitud;
import com.empresa.mesaayuda.entity.Usuarios;
import com.empresa.mesaayuda.repository.EstadoRepository;
import com.empresa.mesaayuda.repository.PrioridadRepository;
import com.empresa.mesaayuda.repository.SolicitudRepository;
import com.empresa.mesaayuda.repository.UsuariosRepository;

@Service
public class SolicitudServiceImpl implements SolicitudService{

    private final SolicitudRepository solicitudRepository;
    private final UsuariosRepository usuariosRepository;
    private final PrioridadRepository prioridadRepository;
    private final EstadoRepository estadoRepository;

    public SolicitudServiceImpl(SolicitudRepository solicitudRepository, 
        UsuariosRepository usuariosRepository,
        PrioridadRepository prioridadRepository,
        EstadoRepository estadoRepository) {
        this.solicitudRepository = solicitudRepository;
        this.usuariosRepository = usuariosRepository;
        this.prioridadRepository = prioridadRepository;
        this.estadoRepository = estadoRepository;
    }

    @Override
    public List<Solicitud> listarSolicitudes() {
        return solicitudRepository.findAll();
    }

    @Override
    public Solicitud crearSolicitud(SolicitudRequest solicitudRequest) {

        Prioridad prioridad = prioridadRepository.findByNombreAndVigenteTrue(solicitudRequest.getPrioridad())
            .orElseThrow(() -> new RuntimeException("Prioridad no encontrada"));
        
        Estado estado = estadoRepository.findByNombreAndVigenteTrue("NUEVO")
            .orElseThrow(() -> new RuntimeException("Estado 'NUEVO' no encontrado"));
        
        Usuarios solicitante = usuariosRepository.findByCorreoElectronico(solicitudRequest.getCorreoSolicitante())
            .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));
        
        Solicitud solicitud = new Solicitud();
        solicitud.setTitulo(solicitudRequest.getTitulo());
        solicitud.setDescripcion(solicitudRequest.getDescripcion());
        solicitud.setPrioridad(prioridad);
        solicitud.setEstado(estado);
        solicitud.setSolicitante(solicitante);
        solicitud.setFechaCreacion(LocalDateTime.now());
        solicitud.setFechaActualizacion(LocalDateTime.now());
        solicitud.setOperador(null);
        
        return solicitudRepository.save(solicitud);
    }

    public Solicitud actualizarSolicitud(Integer id, Solicitud solicitud) {
        Solicitud existente = solicitudRepository.findById(id).orElseThrow();
        
        existente.setDescripcion(solicitud.getDescripcion());
        existente.setEstado(solicitud.getEstado());
        existente.setOperador(solicitud.getOperador());
        existente.setFechaActualizacion(LocalDateTime.now());
        return solicitudRepository.save(existente);
    }

    @Override
    public List<Solicitud> listarPorSolicitante(Integer idSolicitante) {
        return solicitudRepository.findBySolicitanteId(idSolicitante);    
    }

    @Override
    public List<Solicitud> listarPorOperador(Integer idOperador) {
        return solicitudRepository.findByOperadorId(idOperador);
    }

    @Override
    public List<Solicitud> listarPorEstado(String nombreEstado) {
        return solicitudRepository.findByEstadoNombre(nombreEstado);
    }

    @Override
    public Solicitud obtenerPorId(Integer id) {
        return solicitudRepository.findById(id).orElseThrow();
    }

    @Override
    public Solicitud asignarOperador(Integer idSolicitud, Integer idOperador) {
        Solicitud solicitud = solicitudRepository.findById(idSolicitud).orElseThrow();
        Usuarios operador = usuariosRepository.findById(idOperador).orElseThrow();
        
        Estado estadoEnProceso = estadoRepository.findByNombreAndVigenteTrue("EN PROCESO")
            .orElseThrow(() -> new RuntimeException("Estado 'EN PROCESO' no encontrado en la base de datos"));
        
        solicitud.setOperador(operador);
        solicitud.setEstado(estadoEnProceso);
        solicitud.setFechaActualizacion(LocalDateTime.now());
        
        return solicitudRepository.save(solicitud);
    }

    @Override
    public Solicitud aceptarSolicitud(Integer idSolicitud, Integer idOperador) {
        System.out.println("=== Iniciando aceptarSolicitud ===");
        System.out.println("ID Solicitud: " + idSolicitud + ", ID Operador: " + idOperador);
        
        Solicitud solicitud = solicitudRepository.findById(idSolicitud)
            .orElseThrow(() -> new RuntimeException("Solicitud no encontrada"));
        System.out.println("Solicitud encontrada: " + solicitud.getId() + " - Estado actual: " + solicitud.getEstado().getNombre());
        
        Usuarios operador = usuariosRepository.findById(idOperador)
            .orElseThrow(() -> new RuntimeException("Operador no encontrado"));
        System.out.println("Operador encontrado: " + operador.getNombres() + " " + operador.getApellidoPaterno());
        
        Estado estadoEnProceso = estadoRepository.findByNombreAndVigenteTrue("EN PROCESO")
            .orElseThrow(() -> new RuntimeException("Estado 'EN PROCESO' no encontrado en la base de datos"));
        System.out.println("Estado EN PROCESO encontrado: " + estadoEnProceso.getNombre());
        
        solicitud.setOperador(operador);
        solicitud.setEstado(estadoEnProceso);
        solicitud.setFechaActualizacion(LocalDateTime.now());
        
        Solicitud resultado = solicitudRepository.save(solicitud);
        System.out.println("Solicitud guardada exitosamente");
        System.out.println("Estado guardado: " + resultado.getEstado().getNombre());
        System.out.println("Operador guardado: " + (resultado.getOperador() != null ? resultado.getOperador().getNombres() : "null"));
        System.out.println("=== Fin aceptarSolicitud ===");
        
        return resultado;
    }

    @Override
    public Solicitud cambiarEstado(Integer idSolicitud, String nuevoEstado) {
        System.out.println("=== Iniciando cambiarEstado ===");
        System.out.println("ID Solicitud: " + idSolicitud + ", Nuevo Estado: " + nuevoEstado);
        
        Solicitud solicitud = solicitudRepository.findById(idSolicitud)
            .orElseThrow(() -> new RuntimeException("Solicitud no encontrada"));
        
        System.out.println("Solicitud encontrada. Estado actual: " + solicitud.getEstado().getNombre());
        
        if ("CERRADO".equals(solicitud.getEstado().getNombre())) {
            throw new RuntimeException("No se puede cambiar una solicitud que está en estado CERRADO");
        }
        
        String estadoActual = solicitud.getEstado().getNombre();
        System.out.println("Validando transición: " + estadoActual + " -> " + nuevoEstado);
        
        if (!("EN PROCESO".equals(estadoActual) && "RESUELTO".equals(nuevoEstado)) &&
            !("RESUELTO".equals(estadoActual) && "CERRADO".equals(nuevoEstado))) {
            System.out.println("Transición no permitida");
            throw new RuntimeException("Transición de estado no permitida: " + estadoActual + " -> " + nuevoEstado);
        }
        
        Estado nuevoEstadoObj = estadoRepository.findByNombreAndVigenteTrue(nuevoEstado)
            .orElseThrow(() -> new RuntimeException("Estado '" + nuevoEstado + "' no encontrado en la base de datos"));
        
        System.out.println("Estado encontrado: " + nuevoEstadoObj.getNombre());
        
        solicitud.setEstado(nuevoEstadoObj);
        solicitud.setFechaActualizacion(LocalDateTime.now());
        
        Solicitud resultado = solicitudRepository.save(solicitud);
        System.out.println("Solicitud actualizada exitosamente. Nuevo estado: " + resultado.getEstado().getNombre());
        System.out.println("=== Fin cambiarEstado ===");
        
        return resultado;
    }

    
}
