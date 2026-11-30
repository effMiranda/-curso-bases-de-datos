# DataLab — Curso de Bases de Datos

Plataforma educativa interactiva y responsive para repasar diseño y arquitectura de bases de datos relacionales.

## Contenido

1. Modelo relacional
2. Claves primarias y foráneas (PK / FK)
3. Relaciones 1:1, 1:N y N:M
4. Modelo entidad-relación
5. Normalización (1FN, 2FN y 3FN)
6. Tipos de datos y restricciones
7. SQL y JOIN
8. Proyecto integrador

## Tecnologías

- HTML5
- CSS3 responsive
- JavaScript vanilla
- HTML, CSS y JavaScript sin framework
- Supabase (PostgreSQL) para usuarios de prueba y progreso sincronizado

El sitio se publica como web estática en GitHub Pages. Para usar el modo de curso conectado se requiere configurar Supabase y ejecutar el esquema SQL.

## Publicar con GitHub Pages

1. Entra a **Settings → Pages** en este repositorio.
2. En **Build and deployment**, selecciona **Deploy from a branch**.
3. Elige la rama **main** y la carpeta **/(root)**.
4. Guarda. GitHub publicará el sitio en unos minutos.

## Desarrollo

El curso contiene ocho módulos, prácticas interactivas y 33 preguntas de evaluación. Los simuladores del curso son ejercicios didácticos ejecutados en el navegador; no son un motor SQL ni se conectan a los sistemas productivos de SAP, WMS o de la empresa.

El progreso del curso se guarda en Supabase por usuario de prueba: clases completadas, última clase visitada, resultados de evaluaciones y reflexiones.

---
**DataLab · Aprende a pensar antes de crear tablas.**

## Laboratorio conectado a Supabase

El panel experimental está disponible en `laboratorio.html`. Permite crear una cuenta, crear proyectos y administrar registros JSON mediante operaciones CRUD.

### Configuración inicial

1. En Supabase, abre **SQL Editor → New query**.
2. Copia y ejecuta el contenido de `supabase/schema.sql`.
3. Abre [el laboratorio publicado](https://effmiranda.github.io/-curso-bases-de-datos/laboratorio.html).
4. Crea una cuenta con un correo tuyo. Si Supabase exige confirmar el correo, abre el mensaje de confirmación antes de iniciar sesión.
5. Para pruebas, utiliza datos ficticios; no introduzcas RUT reales.

La configuración del navegador usa solamente la **publishable key**. No agregues claves `secret` ni `service_role` al repositorio. Las tablas tienen Row Level Security (RLS): cada cuenta solo puede consultar y modificar sus propios registros.

La primera versión ofrece CRUD de proyectos y registros JSON. Las consultas SQL libres se ejecutan desde el SQL Editor de Supabase, no desde el navegador.

## Acceso al curso y progreso sincronizado

El curso principal usa un selector de **usuarios de prueba** sin correo ni contraseña. Desde el panel se pueden crear usuarios ficticios, asignarles el curso y abrir su avance. No es un sistema de autenticación de alumnos ni debe usarse para información personal real.

Las tablas `course_test_users`, `course_test_enrollments` y `course_test_progress` tienen políticas RLS abiertas a `anon` para facilitar esta etapa de pruebas: cualquier visitante que conozca el proyecto puede consultar y modificar los datos de prueba. **Esto no es seguro para producción ni para datos reales.** Antes de incorporar alumnos reales, hay que reemplazar estas políticas por autenticación individual y permisos por usuario, o mantener el curso en un entorno de pruebas aislado.

Se sincronizan:
- Clases completadas.
- Última clase visitada para continuar donde se dejó.
- Resultados de evaluaciones.
- Reflexiones escritas en las clases.

El laboratorio de `laboratorio.html` es independiente: ese sí usa Supabase Auth y políticas RLS para que cada cuenta administre sus propios proyectos y registros. No confundas esa autenticación con el selector público de usuarios de prueba del curso.

La configuración del navegador usa solamente la **publishable key**. Nunca agregues claves `secret` ni `service_role` al repositorio.
