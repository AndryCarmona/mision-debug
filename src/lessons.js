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
    retry: 'Antes de llegar a print, revisa dónde cambia el valor de puntos.',
    feedback: 'La línea 3 suma 4 y 2, guarda 6 en puntos y reemplaza el valor anterior. La línea 4 muestra ese nuevo valor.',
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
    definition: 'Representa un número sin parte fraccionaria. Es útil para contar elementos o registrar puntos.',
    examples: ['3', '-7'],
    prediction: { expression: '3 + 2', result: '5', explanation: 'Al sumar dos enteros obtienes un entero.' },
  },
  {
    name: 'Decimal',
    type: 'float',
    definition: 'Representa un número de punto flotante. Puedes usarlo para medir una distancia. En Python, la parte decimal se separa con un punto.',
    examples: ['2.5', '0.75'],
    prediction: { expression: '2.5 + 0.75', result: '3.25', explanation: 'Esta suma produce un valor de tipo float.' },
  },
  {
    name: 'Cadena de texto',
    type: 'str',
    definition: 'Representa texto escrito entre comillas. Puedes usarla para guardar nombres, mensajes o códigos como "007".',
    examples: ['"3"', '"hola"'],
    prediction: { expression: '"3" + "2"', result: '"32"', explanation: 'Con dos cadenas, + une el texto en el mismo orden.' },
  },
  {
    name: 'Booleano',
    type: 'bool',
    definition: 'Representa una condición verdadera o falsa. Una comparación produce este tipo de valor.',
    examples: ['True', 'False'],
    prediction: { expression: '7 > 10', result: 'False', explanation: 'Siete es menor que diez, así que la comparación es falsa.' },
  },
  {
    name: 'Lista',
    type: 'list',
    definition: 'Agrupa elementos en orden. Los índices empiezan en cero, así que el primero se consulta con [0].',
    examples: ['[3]', '["pan", "leche"]'],
    prediction: { expression: '["pan", "leche"][0]', result: '"pan"', explanation: 'El índice cero apunta al primer elemento.' },
  },
]

export const traceExample = {
  code: 'saldo = 10\ngasto = 3\nsaldo = saldo - gasto\nprint(saldo)',
  steps: [
    'La línea 1 guarda 10 en saldo.',
    'La línea 2 guarda 3 en gasto.',
    'La línea 3 lee los valores actuales de saldo y gasto, resta 10 − 3 y guarda 7 en saldo.',
    'La línea 4 muestra el valor actual de saldo: 7.',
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
