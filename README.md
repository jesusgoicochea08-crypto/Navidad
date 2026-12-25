# WinterChristmas EXTREME 3.0 — Una experiencia dedicada a Valentina

Experiencia navideña inmersiva para escritorio y móvil, creada especialmente para mi ex Valentina. Proyecto completo en React + Vite + Three.js + React Three Fiber + Drei + GSAP + GLSL + Web Audio API + postprocesado.

## Tecnologías
- **React 19 + Vite 6:** interfaz y servidor de desarrollo.
- **Three.js + React Three Fiber:** escenario 3D interactivo.
- **Drei:** entorno nocturno, estrellas, sombras y utilidades 3D.
- **GLSL:** aurora boreal animada con shader personalizado.
- **GSAP:** animaciones de entrada, tarjetas y transiciones.
- **@react-three/postprocessing:** Bloom, viñeta, ruido y aberración cromática.
- **Web Audio API:** ambiente tonal procedural opcional.
- **Spotify Embed:** reproductor oficial de “Aquel Nap ZzZz” de Rauw Alejandro.

## Requisitos
- Node.js 20.19+ o 22.12+ recomendado.
- VS Code y conexión a internet para instalar paquetes, cargar Google Fonts, el entorno de Drei y Spotify.

## Instalación (Windows CMD)
Abre esta carpeta en VS Code y ejecuta:

```cmd
npm install
npm run dev
```

Abre la dirección local que muestre Vite (normalmente `http://localhost:5173`). Si PowerShell bloquea `npm.ps1`, utiliza CMD o ejecuta `npm.cmd install` y `npm.cmd run dev`.

## Compilar versión de producción
```cmd
npm run build
npm run preview
```

## Experiencia y controles
1. Pulsa **ENTRAR AL BOSQUE** para comenzar la experiencia.
2. Mueve el cursor o el dedo para producir un parallax sutil de cámara.
3. Selecciona los adornos luminosos del árbol para descubrir deseos.
4. Pulsa la estrella superior o el regalo para activar el final navideño.
5. **RENDER HIGH/BALANCED** ajusta el nivel gráfico.
6. **AMBIENCE** activa/desactiva un ambiente tonal original generado con Web Audio API.
7. **MUSIC** abre el reproductor oficial de Spotify para “Aquel Nap ZzZz”. Pulsa reproducir dentro del reproductor. Spotify puede requerir iniciar sesión o conexión a internet.

## Estructura
```text
WinterChristmas-EXTREME/
├── index.html
├── package.json
├── vite.config.js
├── README.md
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── styles.css
    ├── components/
    │   ├── Aurora.jsx
    │   ├── ChristmasTree.jsx
    │   ├── ChristmasWorld.jsx
    │   ├── SnowField.jsx
    │   └── WinterForest.jsx
    └── hooks/
        └── useWinterAudio.js
```

## Personalización
- Textos y deseos: `src/App.jsx`.
- Árbol y adornos: `src/components/ChristmasTree.jsx`.
- Densidad, tamaño y viento de nieve: `src/components/SnowField.jsx`.
- Bosque, cabañas y faroles: `src/components/WinterForest.jsx`.
- Cámara, iluminación y postprocesado: `src/components/ChristmasWorld.jsx`.
- Shader de aurora: `src/components/Aurora.jsx`.
- Estilos: `src/styles.css`.
- Audio procedural: `src/hooks/useWinterAudio.js`.

## Notas
- El escenario se genera proceduralmente en Three.js; no necesita archivos 3D externos para funcionar. Blender queda como herramienta opcional si luego deseas importar modelos `.glb` propios.
- La canción comercial se reproduce mediante Spotify Embed, no se empaqueta dentro del proyecto.
- Google Fonts, Spotify y el preset de entorno nocturno de Drei pueden requerir internet.
- En equipos modestos, selecciona **BALANCED**.


## Música integrada

El botón **MUSIC PLAY** abre el reproductor integrado de YouTube con el audio oficial de **Aquel Nap ZzZz — Rauw Alejandro**. La reproducción puede requerir un clic adicional dentro del reproductor si el navegador bloquea el autoplay. El proyecto no descarga ni incluye el archivo de audio; utiliza la inserción oficial de YouTube.
