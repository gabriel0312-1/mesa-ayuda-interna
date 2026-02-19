package com.empresa.mesaayuda.controller;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.web.bind.annotation.*;

import com.empresa.mesaayuda.dto.SolicitudRequest;
import com.empresa.mesaayuda.dto.SolicitudResponse;
import com.empresa.mesaayuda.entity.Solicitud;
import com.empresa.mesaayuda.service.SolicitudService;

@RestController
@RequestMapping("/api/solicitudes")
@CrossOrigin(origins = "http://localhost:4200")
public class SolicitudController {
    private final SolicitudService service;

    public SolicitudController(SolicitudService service) {
        this.service = service;
    }

    @PostMapping
    public Solicitud crear(@RequestBody SolicitudRequest solicitudRequest) {
        return service.crearSolicitud(solicitudRequest);
    }

    @PutMapping("/{id}/asignar-operador/{idOperador}")
    public SolicitudResponse asignarOperador(@PathVariable Integer id,
        @PathVariable Integer idOperador) {

        Solicitud solicitud = service.asignarOperador(id, idOperador);
        return new SolicitudResponse(solicitud);
    }

    @PutMapping("/{id}/aceptar/{idOperador}")
    public SolicitudResponse aceptarSolicitud(@PathVariable Integer id,
        @PathVariable Integer idOperador) {

        Solicitud solicitud = service.aceptarSolicitud(id, idOperador);
        return new SolicitudResponse(solicitud);
    }

    @GetMapping("/operador/{id}")
    public List<SolicitudResponse> porOperador(@PathVariable Integer id) {
        return service.listarPorOperador(id).stream()
            .map(SolicitudResponse::new)
            .collect(Collectors.toList());
    }

    @GetMapping
    public List<Solicitud> listar() {
        return service.listarSolicitudes();
    }

    @GetMapping("/solicitante/{id}")
    public List<Solicitud> porSolicitante(@PathVariable Integer id) {
        return service.listarPorSolicitante(id);
    }

    @GetMapping("/estado/{nombre}")
    public List<Solicitud> porEstado(@PathVariable String nombre) {
        return service.listarPorEstado(nombre);
    }

    @GetMapping("/{id}")
    public SolicitudResponse obtener(@PathVariable Integer id) {
        Solicitud solicitud = service.obtenerPorId(id);
        return new SolicitudResponse(solicitud);
    }

    @PutMapping("/{id}/cambiar-estado/{nuevoEstado}")
    public SolicitudResponse cambiarEstado(@PathVariable Integer id,
        @PathVariable String nuevoEstado) {

        try {
            Solicitud solicitud = service.cambiarEstado(id, nuevoEstado);
            return new SolicitudResponse(solicitud);
        } catch (RuntimeException e) {
            System.out.println("Error en cambiarEstado: " + e.getMessage());
            throw e;
        }
    }

    
}