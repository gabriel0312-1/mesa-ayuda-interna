import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GestionarSolicitud } from './gestionar-solicitud';

describe('GestionarSolicitud', () => {
  let component: GestionarSolicitud;
  let fixture: ComponentFixture<GestionarSolicitud>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GestionarSolicitud]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GestionarSolicitud);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
