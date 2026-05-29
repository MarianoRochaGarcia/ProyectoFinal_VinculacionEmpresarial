# Documento Integral del Proyecto

## Proyecto: FacilTrack - Sistema de Gestión de Incidencias

## 1. Portada
Institución: Universidad Nacional Autónoma de México  
Asignatura: Ingeniería de Software  
Proyecto: FacilTrack - Sistema de Gestión de Incidencias  
Alumno: Mariano Rocha García  
Fecha de entrega: Mayo 2026

## 2. Índice
1. Portada  
2. Índice  
3. Resumen Ejecutivo  
4. Introducción  
5. Planteamiento del Problema  
6. Objetivos  
7. Marco Teórico  
8. Alcance del Sistema  
9. Requerimientos  
10. Casos de Uso  
11. Historias de Usuario  
12. Tecnologías Seleccionadas  
13. Arquitectura  
14. Estructura del Proyecto  
15. Docker y Despliegue  
16. Modelo de Base de Datos  
17. Control de Versiones  
20. Riesgos  
21. Conclusiones  
22. Referencias

## 3. Resumen Ejecutivo
FacilTrack es un sistema web para el registro, consulta y seguimiento de incidencias dentro de una institución educativa. El problema principal es que muchos reportes administrativos se realizan de forma manual, por mensajes o sin un control centralizado, lo que provoca retrasos, pérdida de información y poca visibilidad del estado real de cada incidencia.

La solución propuesta consiste en una aplicación dividida en módulos: registro/login, dashboard administrativo y detalle/seguimiento. El sistema utiliza tecnologías web modernas como Next.js, React, TypeScript, Tailwind CSS, Prisma, PostgreSQL y Docker.

## 4. Introducción
En una institución educativa existen incidencias constantes relacionadas con infraestructura, red, mobiliario, electricidad, seguridad o mantenimiento general. Cuando no existe un sistema de control, estas incidencias pueden quedar sin atender o no contar con un historial claro.

FacilTrack busca digitalizar este proceso mediante una plataforma sencilla, visual y funcional. El objetivo es que el usuario registre un reporte y que el administrador pueda visualizarlo, clasificarlo, cambiar su estado y consultar el historial de atención.

## 5. Planteamiento del Problema
Actualmente el seguimiento de incidencias puede depender de formatos físicos, mensajes informales o comunicación verbal. Esto genera problemas como falta de trazabilidad, poca organización, duplicidad de reportes, retrasos en atención y dificultad para obtener métricas.

## 6. Objetivos
Objetivo general: Desarrollar un sistema web modular para registrar, administrar y dar seguimiento a incidencias institucionales.

Objetivos específicos:
- Implementar un inicio de sesión básico para controlar el acceso.
- Crear un formulario para registrar incidencias.
- Desarrollar un dashboard con métricas generales.
- Permitir el cambio de estado de los reportes.
- Consultar el detalle e historial de cada incidencia.
- Documentar la arquitectura, base de datos y despliegue con Docker.

## 7. Marco Teórico
Un sistema de información permite recopilar, procesar, almacenar y distribuir datos para apoyar procesos administrativos. En este proyecto se utiliza una arquitectura modular basada en microservicios para separar responsabilidades y mejorar la organización del sistema.

Las incidencias representan eventos o problemas que requieren atención. El control de estados permite conocer si un reporte está pendiente, en proceso, atendido o cerrado.

Docker permite empaquetar servicios en contenedores independientes. Git ayuda a controlar versiones mediante ramas, commits y cambios documentados.

## 8. Alcance del Sistema
El sistema permite iniciar sesión, registrar incidencias, visualizar un dashboard, filtrar reportes, consultar detalles y actualizar estados.

No contempla notificaciones reales por correo, autenticación avanzada con JWT productivo ni almacenamiento real de imágenes en nube, ya que el alcance se enfoca en el prototipo funcional académico.

## 9. Requerimientos del Sistema
Requerimientos funcionales:
- RF01: El sistema permitirá iniciar sesión.
- RF02: El sistema permitirá registrar incidencias.
- RF03: El sistema permitirá consultar reportes.
- RF04: El sistema permitirá filtrar por estado.
- RF05: El sistema permitirá cambiar el estado de una incidencia.
- RF06: El sistema mostrará un historial de seguimiento.

Requerimientos no funcionales:
- RNF01: La interfaz deberá ser clara y responsiva.
- RNF02: El sistema deberá ejecutarse en contenedores Docker.
- RNF03: El sistema deberá utilizar una base de datos relacional.
- RNF04: El código deberá organizarse por módulos.
- RNF05: El proyecto deberá contar con documentación técnica.

## 10. Casos de Uso
Actor usuario:
- Iniciar sesión.
- Registrar incidencia.
- Consultar reportes.

Actor administrador:
- Visualizar dashboard.
- Cambiar estado.
- Consultar detalle.
- Revisar historial.

## 11. Historias de Usuario
HU01: Como usuario quiero iniciar sesión para acceder al sistema.  
HU02: Como usuario quiero registrar incidencias para reportar problemas.  
HU03: Como administrador quiero visualizar reportes para dar seguimiento.  
HU04: Como administrador quiero cambiar estados para controlar el avance.  
HU05: Como administrador quiero ver estadísticas para identificar áreas con más problemas.

## 12. Tecnologías Seleccionadas
Frontend: Next.js, React, TypeScript y Tailwind CSS.  
Backend: API Routes de Next.js.  
Base de datos: PostgreSQL.  
ORM: Prisma.  
Contenedores: Docker y Docker Compose.  
Control de versiones: Git y GitHub.

## 13. Arquitectura del Sistema
La arquitectura considera cuatro contenedores:
- Base de datos PostgreSQL.
- Microservicio de registro y login.
- Microservicio de dashboard.
- Microservicio de detalle y seguimiento.

## 14. Estructura del Proyecto
El repositorio incluye carpetas para documentación, contratos de API, configuración Docker, modelo Prisma y código fuente de la aplicación.

## 15. Uso de Contenedores y Despliegue
El sistema se ejecuta con docker-compose. Cada servicio se define en el archivo docker-compose.yml. La base de datos utiliza un volumen para persistencia.

Comando de ejecución:
```bash
docker compose up --build
```

## 16. Modelo de Base de Datos
Entidades principales:
- Usuario
- Incidencia
- Seguimiento
- Evidencia

Relaciones:
- Un usuario puede registrar muchas incidencias.
- Una incidencia puede tener varios seguimientos.
- Una incidencia puede tener varias evidencias.

## 17. Estrategia de Control de Versiones
Ramas propuestas:
- main
- develop
- feature/login
- feature/registro-incidencias
- feature/dashboard
- feature/seguimiento
- fix/docker

Commits ejemplo:
- feat: implement login module
- feat: add incident registration form
- feat: create dashboard metrics
- feat: add detail tracking view
- chore: configure docker services

## 20. Riesgos del Proyecto
Riesgos técnicos:
- Fallas de integración entre módulos.
- Problemas de conexión con la base de datos.
- Errores de configuración Docker.

Riesgos organizacionales:
- Retrasos en desarrollo.
- Falta de claridad en requisitos.
- Cambios de alcance.

## 21. Conclusiones
FacilTrack permite demostrar una solución funcional para la gestión de incidencias, aplicando conceptos de desarrollo web, arquitectura modular, base de datos, control de versiones y contenedores. El proyecto ayuda a entender cómo se organiza una aplicación real desde el análisis hasta el despliegue.

## 22. Referencias
- Documentación oficial de Next.js.
- Documentación oficial de Docker.
- Documentación oficial de Prisma.
- Documentación oficial de PostgreSQL.
