package com.empresa.mesaayuda.entity;

import java.time.LocalDateTime;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter


@Entity
@Table(name = "Solicitud")
public class Solicitud {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Column(nullable = false, length = 50)
    private String titulo;

    @Column(nullable = false, length = 500)
    private String descripcion;

    @Column(nullable = false, columnDefinition = "DATETIME2 DEFAULT GETDATE()")
    private LocalDateTime fechaCreacion;

    @Column(columnDefinition = "DATETIME2 DEFAULT GETDATE()")
    private LocalDateTime fechaActualizacion;

    @ManyToOne
    @JoinColumn(name = "idPrioridad", nullable = false)
    private Prioridad prioridad;

    @ManyToOne
    @JoinColumn(name = "idEstado", nullable = false)
    private Estado estado;

    @ManyToOne
    @JoinColumn(name = "idSolicitante", nullable = false)
    private Usuarios solicitante;

    @ManyToOne
    @JoinColumn(name = "idOperador", nullable = true)
    private Usuarios operador;





}
