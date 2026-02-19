import { Component, OnInit, ViewChild, ElementRef, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { UsuarioService, PrioridadData, SolicitudRequest } from '../../services/usuario';
import { Observable } from 'rxjs';

declare var bootstrap: any;

@Component({
  selector: 'app-crear-solicitud',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './crear-solicitud.html',
  styleUrl: './crear-solicitud.css',
})
export class CrearSolicitud implements OnInit {
  @ViewChild('validacionModal') validacionModal!: ElementRef;
  
  form;
  prioridades$!: Observable<PrioridadData[]>;
  
  modalActivo: string | null = null;
  mensajeModal = '';
  tipoModal = '';
  tituloModal = '';
  
  private patternTitulo = /^.{5,}$/; 
  private patternDescripcion = /^.{10,}$/;

  constructor(
    private fb: FormBuilder,
    private usuarioService: UsuarioService,
    private cdr: ChangeDetectorRef
  ) {
    this.form = this.fb.group({
      titulo: ['', [Validators.required, Validators.pattern(this.patternTitulo.source)]],
      descripcion: ['', [Validators.required, Validators.pattern(this.patternDescripcion.source)]],
      prioridad: ['', Validators.required]
    });
  }

  ngOnInit() {
    this.prioridades$ = this.usuarioService.getPrioridades();
  }

  guardar() {
    const titulo = this.form.get('titulo');
    const descripcion = this.form.get('descripcion');
    const prioridad = this.form.get('prioridad');

    if (titulo?.invalid) {
      if (titulo?.errors?.['required']) {
        this.abrirModal('titulo', '📝 Título Faltante', 'El título de la solicitud es obligatorio. Por favor, proporciona un título descriptivo.');
      } else if (titulo?.errors?.['pattern']) {
        this.abrirModal('titulo', '📊 Título Muy Corto', 'El título debe tener al menos 5 caracteres para que sea descriptivo.');
      }
      return;
    }

    if (descripcion?.invalid) {
      if (descripcion?.errors?.['required']) {
        this.abrirModal('descripcion', '📋 Descripción Faltante', 'La descripción es obligatoria. Por favor, detalla tu solicitud con más información.');
      } else if (descripcion?.errors?.['pattern']) {
        this.abrirModal('descripcion', '📝 Descripción Muy Corta', 'La descripción debe tener al menos 10 caracteres para que sea clara.');
      }
      return;
    }

    if (prioridad?.invalid) {
      this.abrirModal('prioridad', '⚡ Prioridad No Seleccionada', 'Por favor, selecciona un nivel de importancia para tu solicitud.');
      return;
    }

    const solicitudRequest: SolicitudRequest = {
      titulo: titulo!.value ?? '',
      descripcion: descripcion!.value ?? '',
      prioridad: prioridad!.value ?? '',
      correoSolicitante: this.usuarioService.getCorreo()
    };

    this.usuarioService.crearSolicitud(solicitudRequest).subscribe({
      next: (respuesta) => {
        console.log('Solicitud creada exitosamente:', respuesta);
        console.log('Abriendo modal de éxito');
        this.abrirModal('exito', '✅ ¡Se guardó correctamente!', 'Tu solicitud ha sido guardada en la base de datos exitosamente. Un operador la revisará pronto.');
        
        setTimeout(() => {
          console.log('Reseteando formulario');
          this.form.reset();
        }, 2000);
      },
      error: (error) => {
        console.error('Error al crear solicitud:', error);
        this.abrirModal('error', '❌ No se guardó', 'Hubo un problema al guardar la solicitud. Por favor, intenta nuevamente.');
      }
    });
  }

  abrirModal(tipo: string, titulo: string, mensaje: string) {
    console.log(`abrirModal llamado con tipo: ${tipo}, titulo: ${titulo}`);
    
    this.tipoModal = tipo;
    this.tituloModal = titulo;
    this.mensajeModal = mensaje;
    
    console.log('Valores actualizados:', { tipoModal: this.tipoModal, tituloModal: this.tituloModal, mensajeModal: this.mensajeModal });
    
    this.form.get('titulo')?.markAsTouched();
    this.form.get('descripcion')?.markAsTouched();
    this.form.get('prioridad')?.markAsTouched();
    
    this.cdr.detectChanges();
    console.log('Change detection ejecutado');
    
    setTimeout(() => {
      console.log('validacionModal:', this.validacionModal);
      console.log('validacionModal.nativeElement:', this.validacionModal?.nativeElement);
      
      if (this.validacionModal && this.validacionModal.nativeElement) {
        try {
          const bootstrapModal = (window as any).bootstrap.Modal.getInstance(this.validacionModal.nativeElement);
          if (bootstrapModal) {
            bootstrapModal.hide();
          }
          
          const modal = new (window as any).bootstrap.Modal(this.validacionModal.nativeElement, {
            backdrop: 'static',
            keyboard: false
          });
          console.log('Modal creado, llamando show()');
          modal.show();
          console.log('modal.show() ejecutado');
        } catch (error) {
          console.error('Error al abrir modal:', error);
        }
      } else {
        console.error('validacionModal no está disponible');
      }
    }, 100);
  }

  cerrarModal() {
    if (this.validacionModal && this.validacionModal.nativeElement) {
      try {
        const modalInstance = bootstrap.Modal.getInstance(this.validacionModal.nativeElement);
        if (modalInstance) {
          modalInstance.hide();
        }
      } catch (error) {
        console.error('Error al cerrar modal:', error);
      }
    }
  }

  getModalTitle(): string {
    return this.tituloModal || 'Validación';
  }
}
