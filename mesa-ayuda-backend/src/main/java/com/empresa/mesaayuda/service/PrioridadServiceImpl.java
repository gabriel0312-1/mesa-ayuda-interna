package com.empresa.mesaayuda.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.empresa.mesaayuda.entity.Prioridad;
import com.empresa.mesaayuda.repository.PrioridadRepository;

@Service
public class PrioridadServiceImpl implements PrioridadService {
    
    private final PrioridadRepository prioridadRepository;

    public PrioridadServiceImpl(PrioridadRepository prioridadRepository) {
        this.prioridadRepository = prioridadRepository;
    }

    @Override
    public List<Prioridad> listarVigente() {
        return prioridadRepository.findByVigenteTrue();
    }



}
