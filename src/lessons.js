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
    explanation: 'Sigue el orden de las instrucciones y anota el valor de cada variable. Una asignación calcula primero lo que está a la derecha de = y guarda el resultado en la variable de la izquierda. print muestra el valor que recibe.',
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
  { name: 'Entero', type: 'int', definition: 'Representa un número sin parte fraccionaria.', examples: ['3', '-7'] },
  { name: 'Decimal', type: 'float', definition: 'Representa un número de punto flotante. Python usa un punto para separar la parte decimal.', examples: ['2.5', '0.75'] },
  { name: 'Cadena de texto', type: 'str', definition: 'Representa una secuencia de caracteres escrita entre comillas.', examples: ['"3"', '"hola"'] },
  { name: 'Booleano', type: 'bool', definition: 'Representa uno de dos valores de verdad.', examples: ['True', 'False'] },
  { name: 'Lista', type: 'list', definition: 'Agrupa elementos en orden, entre corchetes y separados por comas.', examples: ['[3]', '["pan", "leche"]'] },
]

export const errorTypes = [
  {
    name: 'Sintaxis',
    when: 'Antes de ejecutar el fragmento, cuando Python analiza su estructura.',
    code: 'colores = ["rojo", "azul"\nprint(colores)',
    effect: 'Falta cerrar el corchete de la lista. Python señala un SyntaxError y el fragmento no se ejecuta.',
  },
  {
    name: 'Ejecución',
    when: 'Durante la ejecución, al llegar a una operación que falla.',
    code: 'total = 12\npersonas = 0\nprint(total / personas)',
    effect: 'Dividir entre cero genera un ZeroDivisionError. La llamada a print se queda sin un valor que mostrar.',
  },
  {
    name: 'Lógica',
    when: 'Al probar el programa y comparar su salida con la que se esperaba.',
    code: 'temperaturas = [18, 24, 21]\nprint(min(temperaturas))',
    effect: 'El programa debía mostrar la temperatura más alta. Al llamar a min, calcula la más baja.',
    output: { expected: '24', actual: '18' },
  },
]
