# Questline · Juego de repaso con rutas de estudio personalizables

Convierte preguntas de estudio en un recorrido por cinco islas. El juego combina misiones, un reto diario y una lista de repaso que se actualiza al corregir errores.

[Demo en GitHub Pages](https://rociosdelgado.github.io/Questline/) · [Código de la interfaz](src/ui.ts) · [Lógica](src/model.ts) · [Pruebas](tests/)

## Recorrido de prueba

Crea una ruta con el contenido de `ejemplos/ruta-accesibilidad.txt`, supera una isla y repasa los errores.

## Decisiones técnicas

**Questline** divide de 4 a 40 preguntas en cuatro misiones y reúne el temario en la quinta. Cada mejor acierto suma 10 XP y cada isla nueva, 30 XP. El repaso y el reto diario sirven para practicar. La ruta de estudio se crea manualmente y queda en el navegador.

La aplicación se ejecuta en el navegador. El directorio src separa la lógica de dominio, la interfaz, el marcado y los estilos. El empaquetador de Node.js reúne los recursos en un único HTML autónomo. Se utiliza TypeScript con sintaxis de tipos eliminable. La compilación no realiza comprobación estática de tipos.

## Ejecución y pruebas

Abre docs/index.html directamente o sirve docs con un servidor local. Para regenerar la aplicación y ejecutar las pruebas desde la raíz utiliza Node.js 24 o posterior. No hay dependencias externas.

```sh
node build.mjs
node --test
```

Las pruebas cubren la lógica y simulan un recorrido con un DOM mínimo. La revisión visual y las pruebas con navegadores reales se realizan por separado.

## Publicación

En Settings → Pages selecciona Deploy from a branch, main y /docs. Si cambias el nombre del repositorio o la cuenta, actualiza el enlace de la demo. Después de editar src, regenera el HTML y súbelo junto con el código.

[Rocío Delgado Crespo](https://github.com/RocioSDelgado)
