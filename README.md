
# Proyectos de Desarrollo Basado en Plataforma

## Datos generales

- Asignatura: Desarrollo Basado en Plataforma
- Paralelo: "B"

## Integrantes

- Genner Leandro Rivas Romero - GitHub: LeandroRivas
- Mesias Zambrano Jhon Jairo - GitHub: Jhon-Mesias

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

Entrar a la carpeta Rivas/clase10-mi-primer-backend y ejecutar:

```bash
npm install
node server.js
```

Después ingresar a las siguientes rutas desde el navegador:

- http://localhost:3000/mensaje
- http://localhost:3000/estudiante
- http://localhost:3000/info

### API de productos

Entrar a la carpeta Rivas/clase11-api-productos y ejecutar:

```bash
npm install
node server.js
```

Después ingresar a http://localhost:3000 desde el navegador.

Para detener el servidor se utiliza Ctrl + C.

Los proyectos se deben ejecutar por separado, ya que ambos
utilizan el puerto 3000.
## Proyectos de Mesias
### Mi primer backend
En este proyecto se creo un servidor con Node.js y Exprees en el que solo se hicieron tres rutas,
la primera (Mensaje) muestra un mensaje desde el servidor,
la segunda (practica) muestra mis nombres y la asignatura y
la tercera (pratica 2) vuelve a mostrar lo mismo que el anterior pero en otro formato
porque se uso el res.send en lugar del res.json
### API de productos
Es una página web sencilla conectada a un servidor con Node.js y Express para ver,
 agregar, buscar y eliminar productos. 
 En el servidor se validan los datos y el precio, 
 y en la página se muestran los productos, se filtran por nombre y 
 se elimina solo desde los resultados de búsqueda.

## Cómo ejecutar los proyectos
Para ejecutar los proyectos se necesita tener instalado Node.js.
### Mi primer backend
Entrar a la carpeta Mesias/clase10-mi-primer-backend y ejecutar:

```bash
npm install
node server.js
```

Después ingresar a las siguientes rutas desde el navegador:
- http://localhost:3000/mensaje
- http://localhost:3000/practica
- http://localhost:3000/practica2
### API de productos
Desde la raiz del repositorio compartido entrar a la carpeta Mesias/clase11-api-productos y ejecutar:

```bash
npm install
node server.js
```

Después ingresar a http://localhost:3000 desde el navegador.
Para detener el servidor se utiliza Ctrl + C.
Los proyectos se deben ejecutar por separado, ya que ambos
utilizan el puerto 3000.