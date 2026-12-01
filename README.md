# Misión Debug

La primera unidad de la ruta de aprendizaje combina tres lecciones breves y un reto con tres ejercicios de clasificación en Python 3. Cada actividad completada habilita la siguiente. Puedes repasar las anteriores y usar **Continuar** para retomar el avance guardado en el navegador. Los catálogos están en [src/lessons.js](src/lessons.js) y [src/exercises.js](src/exercises.js).

## Desarrollo

Con Node.js 22.12 o posterior de la rama 22, o Node.js 24 o posterior, y npm:

```sh
npm ci
npm run dev
```

Abre la URL que imprime Vite. Para probar el service worker, sirve la compilación de producción:

```sh
npm run build
npm run preview
```

## Instalación y práctica sin conexión

1. Abre la URL local que imprime `npm run preview` en Chrome, en una ventana normal. Para publicar la app en otro equipo, sirve `dist/` por HTTPS.
2. En DevTools, abre **Application → Service Workers** y espera a que el service worker esté activo y controle la página. En **Application → Manifest** puedes inspeccionar su nombre e iconos.
3. Usa el icono de instalación de la barra de direcciones o el menú de Chrome para instalar **Misión Debug**. Abre la app instalada y comprueba que se muestra en una ventana independiente.
4. Vuelve a la pestaña de la app, activa **Offline** en DevTools y recarga. Combina esta comprobación con el modo adaptable a 360 y 1280 px. Puedes probar también cerrando la app y abriéndola desde el lanzador con la red desactivada.
5. Pulsa **Continuar**, responde las lecciones y verifica que cada acierto habilite el siguiente paso. Vuelve a la ruta y abre una lección completada para repasarla.
6. Resuelve el primer ejercicio del reto, recarga sin conexión y pulsa **Continuar**. La app debe abrir el segundo ejercicio. Termina el reto y recarga para comprobar que la unidad sigue completada.

El service worker prepara la caché durante la primera carga en línea. El avance se guarda en el almacenamiento local del navegador para la URL usada. Se guardan las actividades y los ejercicios del reto que ya acertaste.
