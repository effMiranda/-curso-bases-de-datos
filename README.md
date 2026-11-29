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
- Progreso local mediante localStorage

No requiere instalación, servidor ni base de datos. Abre `index.html` en un navegador.

## Publicar con GitHub Pages

1. Entra a **Settings → Pages** en este repositorio.
2. En **Build and deployment**, selecciona **Deploy from a branch**.
3. Elige la rama **main** y la carpeta **/(root)**.
4. Guarda. GitHub publicará el sitio en unos minutos.

## Desarrollo

La plataforma está preparada para crecer: cada módulo puede ampliarse con explicaciones, diagramas, prácticas SQL y evaluaciones. El progreso se guarda en el navegador del dispositivo y no se sincroniza automáticamente entre equipos.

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

El curso principal ahora utiliza el mismo proyecto Supabase y la misma cuenta que el Laboratorio de Datos. Al iniciar sesión, carga el progreso guardado de esa cuenta.

Para activar la sincronización del curso en un proyecto Supabase que ya tenía el esquema anterior, vuelve a ejecutar el archivo completo `supabase/schema.sql` desde SQL Editor. El script es idempotente y agrega `course_progress` junto con sus políticas RLS.

Se sincronizan:
- Clases completadas.
- Última clase visitada para continuar donde se dejó.
- Resultados de evaluaciones.
- Reflexiones escritas en las clases.

La autenticación usa Supabase Auth. Cada alumno solo puede leer y modificar su propio progreso mediante RLS.
