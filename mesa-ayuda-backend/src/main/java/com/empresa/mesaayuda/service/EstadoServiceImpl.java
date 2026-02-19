package com.empresa.mesaayuda.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.empresa.mesaayuda.entity.Estado;
import com.empresa.mesaayuda.repository.EstadoRepository;

@Service
public class EstadoServiceImpl implements EstadoService {

    private final EstadoRepository estadoRepository;

    public EstadoServiceImpl(EstadoRepository estadoRepository) {
        this.estadoRepository = estadoRepository;
    }

    @Override
    public List<Estado> listarVigente() {
        return estadoRepository.findByVigenteTrue();    
    }
    
}
