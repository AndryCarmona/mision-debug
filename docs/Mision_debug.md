# Misión Debug · Especificación técnica

**Especificación inicial del proyecto · Versión 0.1**

## 1. Problema y objetivo

Al empezar a programar, un estudiante puede reconocer que un programa falló o que su resultado es incorrecto y aun así tener dificultades para clasificar el error, ubicar su causa y explicar por qué ocurre. El objetivo de **Misión Debug** es que el estudiante practique esas tres habilidades con fragmentos de código de dificultad creciente.

**Público objetivo:** estudiantes que comienzan a programar.

**Primera entrega.** Aplicación web en español con React y JavaScript, compilada con Vite. El nivel 1 incluye tres ejercicios preparados en Python 3, uno por categoría, con código numerado, pista opcional, reintento y explicación de causa y efecto. El ejercicio de lógica compara el resultado obtenido con el esperado. El catálogo vive separado de la interfaz y los fragmentos se muestran como texto.

La aplicación se distribuye como PWA con manifest, iconos y un service worker que guarda los archivos de producción durante la primera carga en línea. La práctica completa funciona sin conexión una vez que el service worker controla la página. El diseño apila los bloques en móvil, limita el desplazamiento horizontal al código y admite teclado con foco visible y retroalimentación textual. Se verifica a 360 y 1280 px con la compilación de producción.

Las fichas interactivas y los niveles 2 y 3 quedan para entregas posteriores. Las secciones siguientes describen también esa progresión y sus requisitos previstos.

## 2. Contenidos y progresión

### Tipos de datos

Las fichas presentan enteros (`int`), decimales de punto flotante (`float`), cadenas (`str`), booleanos (`bool`) y listas (`list`). Cada ficha contiene una explicación breve, un ejemplo y una pregunta interactiva. Un ejercicio puede pedir clasificar `3` y `"3"` y luego usar esa diferencia para analizar una operación entre valores.

### Tipos de errores

| Categoría | Cómo se reconoce | Ejemplos para el banco |
|---|---|---|
| Sintaxis | Python detecta una estructura inválida al analizar el código, antes de que el fragmento pueda ejecutarse. | Faltan dos puntos en un `if` o hay una indentación inválida. |
| Ejecución | Un fragmento sintácticamente válido llega a una operación que produce una excepción. | Sumar texto y un número (`TypeError`), usar un nombre indefinido (`NameError`) o dividir entre cero (`ZeroDivisionError`). |
| Lógica | El programa se ejecuta para el caso presentado y produce una salida distinta de la esperada. | Usar `> 18` cuando deben admitirse personas de 18 años o más, o calcular un promedio con un divisor incorrecto. |

En las preguntas de clasificación se usan las tres categorías de la tabla. Los nombres de excepciones se muestran como subtipos en las explicaciones. Los ejercicios de lógica indican qué debería hacer el programa y muestran un caso con su resultado esperado, para que el estudiante pueda justificar la detección.

| Nivel | Qué hace el estudiante | Qué se confirma |
|---|---|---|
| 1. Clasificación | Examina un fragmento con un error y elige su categoría. | Si identificó la categoría correcta. |
| 2. Localización | Selecciona una línea numerada y asigna una categoría. | Si la ubicación y la categoría coinciden, con comentarios independientes para cada parte. |
| 3. Reto integrador | Marca varios pares de línea y categoría en un solo programa. Puede cambiar o quitar sus marcas. | Cuántas detecciones son correctas, cuántas requieren revisión y cuántas faltan. El reto termina cuando encuentra todos los errores y quita las marcas incorrectas. |

## 3. Historias de usuario

| ID | Historia de usuario | Criterio de aceptación | Requisitos |
|---|---|---|---|
| HU-01 | Como estudiante principiante, quiero explorar ejemplos de tipos de datos para distinguir valores que se parecen. | Al clasificar `3` y `"3"`, la actividad confirma mi selección y explica qué significan las comillas. | RF-01 |
| HU-02 | Como estudiante principiante, quiero consultar ejemplos de sintaxis, ejecución y lógica para reconocer cómo se manifiesta cada error. | Puedo abrir una ficha por categoría y consultar su explicación, código y consecuencia. | RF-02 |
| HU-03 | Como estudiante, quiero elegir el tipo de error de un fragmento para practicar la clasificación. | La actividad acepta una categoría por intento, valida mi elección y me permite volver a intentar si me equivoco. | RF-03, RF-07 |
| HU-04 | Como estudiante, quiero seleccionar la línea que considero problemática y clasificar el error para practicar la localización. | Puedo cambiar la línea o la categoría antes de enviar. Después, recibo retroalimentación independiente sobre cada parte. | RF-04, RF-07 |
| HU-05 | Como estudiante, quiero solicitar pistas cuando me atasque para poder retomar el ejercicio por mi cuenta. | Puedo abrir una pista de razonamiento. Si sigo atascado en los niveles 2 o 3, puedo solicitar una orientación adicional sin que se señale la línea exacta ni se muestre código corregido. | RF-06 |
| HU-06 | Como estudiante, quiero identificar varios errores dentro del mismo programa para aplicar lo aprendido en un caso más realista. | Puedo agregar, editar y quitar detecciones. Si envié una parte correcta, se conserva al reintentar. Puedo ver cuántas faltan y cuáles de mis otras marcas requieren revisión. | RF-05, RF-07 |
| HU-07 | Como estudiante, quiero leer por qué ocurrió un error después de resolverlo para poder reconocerlo en otro programa. | Tras una respuesta correcta, puedo consultar la causa y el efecto. Las explicaciones completas del reto se muestran al finalizarlo. | RF-08 |
| HU-08 | Como estudiante, quiero ver qué niveles completé para saber dónde continuar. | Al resolver una actividad, el estado del nivel se actualiza en la sesión. Puedo volver a los ejercicios anteriores. | RF-09 |

## 4. Requisitos funcionales

| ID | Requisito verificable |
|---|---|
| RF-01 | La aplicación mostrará fichas para los cinco tipos de datos del alcance inicial. Cada ficha incluirá una pregunta interactiva y una explicación posterior a la respuesta. |
| RF-02 | La aplicación mostrará una ficha por categoría de error con definición, fragmento de código y consecuencia. El material de estudio se mantendrá disponible durante la práctica. |
| RF-03 | En el nivel 1, la aplicación presentará fragmentos con un error y permitirá enviar una única categoría elegida entre sintaxis, ejecución y lógica. |
| RF-04 | En el nivel 2, la aplicación mostrará código con líneas numeradas y seleccionables. Para enviar una respuesta, el estudiante deberá indicar una línea y una categoría. |
| RF-05 | En el nivel 3, la aplicación permitirá agregar, editar, quitar y enviar pares de línea y categoría. Admitirá un diagnóstico por línea, evitará duplicados y conservará las detecciones confirmadas entre intentos. Al finalizar todas las detecciones válidas, requerirá retirar las marcas incorrectas para completar el reto. |
| RF-06 | Cada ejercicio ofrecerá al menos una pista voluntaria que sugiera qué revisar. En los niveles 2 y 3 habrá una segunda pista de diagnóstico. Podrá sugerir una categoría cuando hacerlo deje pendiente localizar el error. En el nivel 1, donde la categoría es la respuesta completa, las pistas solo darán preguntas de razonamiento. Las pistas nunca incluirán el número de línea exacto, lo resaltarán ni mostrarán la corrección. |
| RF-07 | Al enviar un intento, la aplicación comprobará las selecciones mediante las respuestas definidas para el ejercicio. En el nivel 2 comunicará por separado el resultado de línea y categoría sin revelar el valor de la parte incorrecta. En el nivel 3 mostrará aciertos, marcas por revisar y detecciones pendientes. Un intento incorrecto podrá repetirse. |
| RF-08 | Tras resolver un ejercicio de nivel 1 o 2, o completar el reto integrador, la aplicación mostrará una explicación de la causa y de su efecto en el programa. |
| RF-09 | La aplicación mostrará qué ejercicios se completaron durante la sesión y permitirá regresar a los anteriores. Un nivel se considerará completado cuando se resuelvan todos sus ejercicios. |
| RF-10 | Una entrega posterior ampliará el catálogo a al menos seis ejercicios de clasificación y seis de localización, con dos por cada categoría en cada nivel, además de un reto integrador con tres errores en líneas distintas. El banco variará causas y contextos, como conversiones, condiciones, índices e indentación. |

## 5. Requisitos no funcionales

| ID | Atributo | Criterio de verificación |
|---|---|---|
| RNF-01 | Accesibilidad por teclado | Se puede recorrer la actividad, elegir una categoría, pedir una pista y enviar una respuesta usando solo el teclado. En entregas con selección de línea, esa acción también debe admitir teclado. El foco visible permite saber en qué control se está. |
| RNF-02 | Claridad visual | Los estados de selección, acierto y revisión se distinguen por texto o iconos además del color. Los números de línea se mantienen visibles junto al código. |
| RNF-03 | Diseño adaptable | En vistas de 360 px y 1280 px de ancho se puede completar cada nivel disponible. Los controles se mantienen visibles o alcanzables y las líneas largas pueden desplazarse dentro del bloque de código sin desbordar la página. |
| RNF-04 | Rendimiento | Con la actividad cargada, la selección de líneas, el despliegue de pistas y la presentación del resultado deben sentirse inmediatos. Meta inicial de prueba: ninguna de esas acciones supera 500 ms en cinco intentos por acción en el navegador y equipo de prueba, los cuales se documentarán. |
| RNF-05 | Mantenibilidad | Cada ejercicio tendrá un identificador único y un registro de su enunciado, código, nivel, respuestas, pistas y explicación. Debe poder agregarse un ejercicio mediante el catálogo de contenido sin modificar la interfaz ni la lógica de calificación. |
| RNF-06 | Compatibilidad | El flujo principal, desde seleccionar la respuesta hasta consultar la retroalimentación, se comprobará en Chrome para la primera entrega. La verificación en Firefox queda prevista para una entrega posterior. |
| RNF-07 | Legibilidad del contenido | Las instrucciones y explicaciones estarán en español. Los nombres de tipos y excepciones se conservarán como aparecen en Python y se explicarán cuando se introduzcan. |

## 6. Ejemplo de un flujo de ejercicio

**Nivel 2.** El programa debe calcular el total de tres boletos de 50 pesos.

```python
precio = "50"
cantidad = 3
total = int(precio) + cantidad
print(total)
```

- **Salida mostrada:** `53`. **Salida esperada:** `150`.
- **Primera pista:** «El programa produce una salida. ¿Qué operación representa el costo de tres boletos?».
- **Segunda pista:** «Podrías estar ante un error de lógica. Revisa cómo se obtiene el total».
- **Respuesta prevista, para el equipo:** línea 3, lógica. La aplicación la explica después del acierto.
- **Ejemplo de retroalimentación parcial:** si se selecciona línea 3 y ejecución, mostrar «La línea seleccionada es correcta. Revisa la categoría».

En el reto integrador, un error de sintaxis puede impedir que Python muestre fallos posteriores. Para que el ejercicio sea coherente, el fragmento se inspeccionará como texto y, si se ofrecen mensajes o salidas para orientar al estudiante, se indicará la etapa del análisis y la entrada utilizada. El equipo verificará que cada fallo posterior pueda observarse tras corregir los que lo bloquean, y que las respuestas del catálogo correspondan a la causa de cada error.

## 7. Orden de construcción

1. Entregar clasificación con tres ejercicios, catálogo, código numerado, validación, reintento y pista. Verificar la práctica con teclado, el diseño adaptable y la instalación y práctica sin conexión desde la compilación de producción.
2. Incorporar las fichas interactivas, la selección por línea y la retroalimentación parcial.
3. Implementar el reto integrador, ampliar el catálogo y comprobar los requisitos de la progresión completa.

La incorporación de un editor o un intérprete de Python se evaluará en una etapa posterior.
