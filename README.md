
# Proyectos de Desarrollo Basado en Plataforma

## Datos generales

- Asignatura: Desarrollo Basado en Plataforma
- Paralelo: "B"

## Integrantes

- Genner Leandro Rivas Romero - GitHub: LeandroRivas
- [Nombre de tu compañero] - GitHub: [Usuario]

## Proyectos de Rivas

### Mi primer backend

En este proyecto se creó un servidor utilizando Node.js y Express,
en el cual se agregaron tres rutas:

- /mensaje: muestra un mensaje desde el servidor.
- /estudiante: muestra mi nombre y la asignatura.
- /info: muestra información del proyecto y su estado.

### API de productos

En este proyecto se creó un catálogo de productos utilizando
Node.js, Express, HTML, CSS y JavaScript.

El sistema permite agregar, listar, buscar, actualizar y eliminar
productos. También se agregó una validación para evitar precios
negativos y la opción de buscar productos presionando Enter.

## Cómo ejecutar los proyectos

Para ejecutar los proyectos se necesita tener instalado Node.js.

### Mi primer backend

Entrar a la carpeta Rivas/mi-primer-backend y ejecutar:

```bash
npm install
node server.js
```

Después ingresar a las siguientes rutas desde el navegador:

- http://localhost:3000/mensaje
- http://localhost:3000/estudiante
- http://localhost:3000/info

### API de productos

Entrar a la carpeta Rivas/api-productos y ejecutar:

```bash
npm install
node server.js
```

Después ingresar a http://localhost:3000 desde el navegador.

Para detener el servidor se utiliza Ctrl + C.

Los proyectos se deben ejecutar por separado, ya que ambos
utilizan el puerto 3000.
