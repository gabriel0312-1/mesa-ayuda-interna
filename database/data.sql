USE DATABASE mesa_ayuda_db
GO

INSERT INTO rol(nombre, vigente) VALUES
('SOLICITANTE', 1),
('OPERADOR', 1)
GO

INSERT INTO prioridad(nombre, vigente) VALUES
('BAJA', 1),
('MEDIA', 1),
('ALTA', 1)
GO

INSERT INTO estado(nombre, vigente) VALUES
('NUEVO', 1),
('EN PROCESO', 1),
('RESUELTO', 1),
('CERRADO', 1)
GO

INSERT INTO Usuarios (nombres, apellido_paterno, apellido_materno, dni, correo_electronico, id_rol)
VALUES
('Gabriel', 'Ipanaque', 'Bravo', '12345678', 'gipanaqueb@fabrica.com', 1),
('Karla', 'Baldera', 'Santisteban', '87654321', 'kbalderas@fabrica.com', 1)
GO

INSERT INTO Usuarios (nombres, apellido_paterno, apellido_materno, dni, correo_electronico, id_rol)
VALUES
('Carlos', 'Baldera', 'Santisteban', '87654322', 'cbalderas@fabrica.com', 2),
('Elvia', 'Bravo', 'Acha', '12345679', 'ebravoa@fabrica.com', 2)
GO

INSERT INTO solicitud 
(titulo, descripcion, id_prioridad, id_solicitante, id_estado)
VALUES
('Error al iniciar sesión', 'No puedo ingresar al sistema', 3, 1,  1),
('Correo no funciona', 'No recibo correos institucionales', 2, 1,  1),
('PC lenta', 'La computadora tarda en encender', 1, 2,  1),
('Instalar software', 'Necesito instalar Visual Studio', 2, 2, 1),
('Acceso a red', 'No tengo acceso al servidor', 3, 1, 1),
('Impresora dañada', 'No imprime correctamente', 1, 2, 1),
('Cambio de contraseña', 'Olvidé mi contraseña', 1, 1, 1),
('VPN no conecta', 'No puedo conectarme a la VPN', 3, 2, 1),
('Actualización sistema', 'Solicito actualización de Windows', 2, 1, 1),
('Pantalla azul', 'Error crítico en el equipo', 3, 2, 1)
GO




