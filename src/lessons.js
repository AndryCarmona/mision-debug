export const lessons = [
  {
    title: 'Tipos de datos',
    summary: 'Distingue números, texto y otros valores.',
    theory: 'types',
    code: 'cantidad = 3\ntexto = "3"\nprecio = 2.5\ndisponible = True\nproductos = ["pan", "leche"]',
    question: '¿Qué tipos tienen cantidad y texto, en ese orden?',
    options: ['Dos enteros (int)', 'Un entero (int) y una cadena (str)', 'Una cadena (str) y un entero (int)'],
    answer: 1,
    retry: 'Fíjate en cuál de los dos valores está entre comillas.',
    feedback: 'Aunque ambos valores se ven como un 3, las comillas hacen que texto sea una cadena. cantidad es un entero y puede sumarse con otro entero.',
  },
  {
    title: 'Leer un fragmento',
    summary: 'Sigue los valores hasta la salida del programa.',
    theory: 'trace',
    code: 'puntos = 4\nbono = 2\npuntos = puntos + bono\nprint(puntos)',
    question: '¿Qué número muestra la última línea?',
    options: ['2', '4', '6'],
    answer: 2,
    retry: 'Revisa la asignación de la línea 3, `puntos = puntos + bono`. Usa los valores guardados en las líneas 1 y 2 antes de llegar a `print()`.',
    feedback: 'Antes de la línea 3, `puntos` vale `4` y `bono` vale `2`. Python calcula `4 + 2` y guarda `6` en `puntos`, reemplazando el `4`. La línea 4 muestra `6` con `print(puntos)`.',
  },
  {
    title: 'Reconocer los errores',
    summary: 'Distingue cuándo y cómo falla un programa.',
    theory: 'errors',
    code: 'precio = 50\ncantidad = 3\ntotal = precio + cantidad\nprint(total)',
    question: 'El total esperado es 150. El programa termina y muestra 53. ¿Qué tipo de error hay?',
    options: ['Sintaxis', 'Ejecución', 'Lógica'],
    answer: 2,
    retry: 'Compara la salida esperada con la obtenida y fíjate en si el programa pudo terminar.',
    feedback: 'Es un error de lógica. El programa puede sumar los valores, pero para obtener el costo de tres boletos debe multiplicar el precio por la cantidad.',
  },
]

export const dataTypes = [
  {
    name: 'Entero',
    type: 'int',
    definition: 'Representa un número sin parte fraccionaria. Se escribe con dígitos, sin punto decimal. Úsalo para contar elementos o registrar puntos.',
    examples: ['3', '-7'],
    prediction: { expression: '3 + 2', options: ['32', '5', '"32"'], result: '5', hint: 'Observa que los dos valores están escritos sin comillas.', explanation: 'Con enteros, `+` suma los valores. Por eso `3 + 2` da el entero `5`.' },
  },
  {
    name: 'Decimal',
    type: 'float',
    definition: 'Representa un número de punto flotante. Puedes usarlo para medir una distancia. En Python, la parte decimal se separa con un punto.',
    examples: ['2.5', '0.75'],
    prediction: { expression: '2.5 + 0.75', options: ['2.575', '3.75', '3.25'], result: '3.25', hint: 'Alinea los puntos decimales al sumar.', explanation: 'Sumar `2.50` y `0.75` da `3.25`, un valor de tipo `float`.' },
  },
  {
    name: 'Cadena de texto',
    type: 'str',
    definition: 'Representa texto escrito entre comillas. Puedes usarla para guardar nombres, mensajes o códigos como "007".',
    examples: ['"3"', '"hola"'],
    prediction: { expression: '"3" + "2"', options: ['5', '"32"', '32'], result: '"32"', hint: 'Las comillas cambian el tipo de los dos valores.', explanation: 'Con cadenas, `+` concatena el texto. Une `"3"` y `"2"` para formar la cadena `"32"`.' },
  },
  {
    name: 'Booleano',
    type: 'bool',
    definition: 'Representa verdadero o falso. En Python se escribe `True` o `False`, con inicial mayúscula. Úsalo para decidir si se cumple una condición.',
    examples: ['True', 'False'],
    prediction: { expression: '7 > 10', options: ['True', 'False'], result: 'False', hint: 'El símbolo `>` pregunta si el valor de la izquierda es mayor.', explanation: 'Siete es menor que diez, así que la comparación es falsa.' },
  },
  {
    name: 'Lista',
    type: 'list',
    definition: 'Agrupa elementos en orden. Se escribe entre corchetes, con comas entre los elementos. Úsala para guardar, por ejemplo, una lista de compras.',
    examples: ['[3]', '["pan", "leche"]'],
    prediction: { expression: '["pan", "leche"][0]', options: ['"leche"', '0', '"pan"'], result: '"pan"', hint: 'En Python, el primer índice de una lista es cero.', explanation: 'Los índices empiezan en `0`. Por eso `[0]` devuelve el primer elemento, `"pan"`.' },
  },
]

export const traceExample = {
  code: 'saldo = 10\ngasto = 3\nsaldo = saldo - gasto\nprint(saldo)',
  steps: [
    {
      title: 'Sigue el orden de las líneas',
      description: 'La línea 1 guarda `10` en `saldo`. La línea 2 guarda `3` en `gasto`.',
    },
    {
      title: 'Actualiza el valor de la variable',
      description: 'Antes de la línea 3, `saldo` vale `10` y `gasto` vale `3`. Python calcula primero `10 - 3` a la derecha de `=` y guarda `7` en `saldo`. `gasto` conserva su valor.',
    },
    {
      title: 'Predice qué muestra `print()`',
      description: 'La línea 4 usa el valor actual de `saldo`. Por eso `print(saldo)` muestra `7`.',
    },
  ],
}

export const errorTypes = [
  {
    name: 'Sintaxis',
    when: 'Antes de ejecutar el fragmento, cuando Python analiza su estructura.',
    code: 'colores = ["rojo", "azul"\nprint(colores)',
    clue: 'Revisa si quedaron comillas, paréntesis o corchetes abiertos. Si Python señala una línea, revisa también la anterior.',
    effect: 'Falta cerrar el corchete de la lista. Python señala un SyntaxError y el fragmento no se ejecuta.',
  },
  {
    name: 'Ejecución',
    when: 'Durante la ejecución, al llegar a una operación que falla.',
    code: 'total = 12\npersonas = 0\nprint(total / personas)',
    clue: 'Lee la última línea del mensaje de error y revisa los valores que recibió la operación que falló.',
    effect: 'Dividir entre cero genera un ZeroDivisionError. La llamada a print se queda sin un valor que mostrar.',
  },
  {
    name: 'Lógica',
    when: 'Al probar el programa y comparar su salida con la que se esperaba.',
    code: 'temperaturas = [18, 24, 21]\nprint(min(temperaturas))',
    clue: 'Calcula a mano la salida para una entrada pequeña. Después sigue las variables y compara con lo que muestra el programa.',
    effect: 'El programa debía mostrar la temperatura más alta. Al llamar a min, calcula la más baja.',
    output: { expected: '24', actual: '18' },
  },
]
