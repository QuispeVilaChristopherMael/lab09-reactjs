# Laboratorio 9 - Desarrollo de Aplicaciones Web con ReactJS

## Información del curso
- **Curso:** Desarrollo de Aplicaciones Web
- **Tema:** ReactJS
- **Estudiante:** Hector Manrique Morante
- **Institución:** Tecsup
- **Laboratorio:** 09

## Descripción del proyecto

Este proyecto corresponde al **Laboratorio 9** de la asignatura Desarrollo de Aplicaciones Web. Consiste en la creación de una aplicación en **ReactJS** que muestra una tabla de artículos con la posibilidad de eliminar registros dinámicamente, utilizando el entorno de desarrollo basado en Node.js y Create React App.

Además, como **tarea adicional (proyecto integrador)**, se implementó **Bootstrap 5** para mejorar el diseño visual de las tablas y botones.

## Funcionalidades implementadas

1. **Entorno de desarrollo configurado**
   - Instalación de Node.js (versión LTS)
   - Instalación global de `create-react-app`
   - Creación del proyecto con `create-react-app lab09`

2. **Componente principal `App.js`**
   - Componente de clase con `constructor` y manejo de estado (`this.state`)
   - Arreglo de datos de artículos con campos: `codigo`, `descripcion`, `precio`
   - Renderizado de una tabla dinámica usando `.map()` y la propiedad `key`
   - Función `borrar(cod)` para eliminar un artículo del estado mediante `filter` y `setState`

3. **Diseño con Bootstrap 5 (Tarea adicional)**
   - Instalación de `bootstrap` mediante npm
   - Importación del CSS de Bootstrap en `src/index.js`
   - Clases aplicadas:
     - `container mt-5`: contenedor centrado con margen superior
     - `table table-striped table-bordered`: tabla con filas alternadas y bordes
     - `table-dark`: encabezado de tabla con fondo oscuro
     - `btn btn-danger btn-sm`: botón de eliminar en color rojo, tamaño pequeño

## Estructura del proyecto

```
lab09/
├── public/
│   └── index.html
├── src/
│   ├── App.js          # Componente principal con tabla y función borrar
│   ├── index.js        # Punto de entrada, importa Bootstrap CSS
│   ├── App.css         # Estilos adicionales
│   ├── index.css       # Estilos base
│   ├── logo.svg
│   ├── reportWebVitals.js
│   └── setupTests.js
├── .gitignore          # Archivos ignorados por Git (protege claves y entorno)
├── package.json        # Dependencias del proyecto (incluye bootstrap)
└── README.md           # Este archivo
```

## Cómo ejecutar el proyecto

1. Clona este repositorio o descarga el código.
2. Instala las dependencias:
   ```bash
   npm install
   ```
3. Inicia el servidor de desarrollo:
   ```bash
   npm start
   ```
4. Abre el navegador en:
   ```
   http://localhost:3000
   ```

## Tecnologías utilizadas

- **ReactJS** (vía Create React App)
- **JavaScript (ES6+)**
- **Bootstrap 5** (diseño de la tabla)
- **Node.js** y **npm**
- **Git** (control de versiones)

## Criterios de evaluación cubiertos

- Instalación y configuración del entorno Node.js/npm
- Creación correcta del proyecto React
- Estructura de carpetas del proyecto React
- Ejecución del servidor de desarrollo
- Tarea adicional: modificación del componente App (implementación de Bootstrap)

## Notas importantes

- El archivo `.gitignore` está configurado para evitar subir archivos sensibles como claves privadas (`.pem`, `.key`, `*.id_rsa`), variables de entorno (`.env`, `*.env`) y carpetas de dependencias (`node_modules`).
- Para subir este repositorio a GitHub, se utilizó un repositorio vacío sin README, sin .gitignore y sin licencia inicial.

---

**Desarrollado como parte del Laboratorio 9 de Desarrollo de Aplicaciones Web - ReactJS (Tecsup).**