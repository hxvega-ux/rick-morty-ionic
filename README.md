# Consumo de API REST en Angular e Ionic — The Rick and Morty API

Aplicación móvil híbrida desarrollada con **Ionic** y **Angular** que consume la API pública de *Rick and Morty* para mostrar un listado paginado de personajes, filtrado en tiempo real por nombre y una vista detallada de cada personaje.

- **Aplicación desplegada en vivo:** https://hxvega-ux.github.io/rick-morty-ionic/characters

## API Seleccionada
- **Nombre:** The Rick and Morty API


## Estructura del Proyecto
- `src/app/models/character.model.ts`: Interfaces TypeScript (`ApiInfo`, `ApiResponse`, `Character`) para el tipado estricto de las respuestas JSON.
- `src/app/services/rick-morty.ts`: Servicio Angular que gestiona las peticiones HTTP (`GET`) con `HttpClient` y `HttpParams`.
- `src/app/pages/characters/`: Vista principal con listado (`ion-list`), barra de búsqueda (`ion-searchbar`) y desplazamiento infinito (`ion-infinite-scroll`).
- `src/app/pages/character-detail/`: Vista de detalle dinámico por parámetro `:id` con `ion-card`.

## Pasos para Ejecutar el Proyecto
1. Clonar el repositorio:
   ```bash
   git clone https://github.com/hxvega-ux/rick-morty-ionic/settings/pages
   ```
2. Entrar a la carpeta del proyecto e instalar dependencias:
   ```bash
   cd rick-morty-app
   npm install
   ```
3. Iniciar el servidor de desarrollo:
   ```bash
   ionic serve
   ```
