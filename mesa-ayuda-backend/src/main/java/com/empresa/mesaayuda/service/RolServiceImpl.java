package com.empresa.mesaayuda.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.empresa.mesaayuda.entity.Rol;
import com.empresa.mesaayuda.repository.RolRepository;

@Service
public class RolServiceImpl implements RolService {

    private final RolRepository rolRepository;

    public RolServiceImpl(RolRepository rolRepository) {
        this.rolRepository = rolRepository;
    }

    @Override
    public List<Rol> listarVigente() {
        return rolRepository.findByVigenteTrue();
    }
    
}
