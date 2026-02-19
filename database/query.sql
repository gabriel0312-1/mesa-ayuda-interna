USE DATABASE mesa_ayuda_db
GO

SELECT
	s.id,
	s.titulo,
	s.descripcion,
	e.nombre AS estado,
	p.nombre AS prioridad,
	u.nombres + ' ' + u.apellidoPaterno AS solicitante,
	s.fechaCreacion
FROM solicitud s
INNER JOIN estado e ON s.id_estado = e.id
INNER JOIN prioridad p ON s.id_prioridad = p.id
INNER JOIN usuarios u ON s.id_solicitante = u.id
WHERE e.nombre = 'EN PROCESO'
  AND p.nombre = 'ALTA'
ORDER BY s.fechaCreacion DESC
GO


SELECT
	s.id,
	s.titulo,
	e.nombre AS estado,
	p.nombre AS prioridad,
	s.fechaCreacion,
	s.fechaActualizacion
FROM Solicitud s
INNER JOIN Estado e ON s.idEstado = e.id
INNER JOIN Prioridad p ON s.idPrioridad = p.id
ORDER BY s.fechaCreacion DESC
GO


