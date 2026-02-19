package com.empresa.mesaayuda.controller;

import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.empresa.mesaayuda.entity.Prioridad;
import com.empresa.mesaayuda.service.PrioridadService;

@RestController
@RequestMapping("/api/prioridades")
@CrossOrigin(origins = "http://localhost:4200")
public class PrioridadController {

    private final PrioridadService service;

    public PrioridadController(PrioridadService service) {
        this.service = service;
    }

    @GetMapping
    public List<Prioridad> listarVigentes() {
        return service.listarVigente();
    }
    
}
