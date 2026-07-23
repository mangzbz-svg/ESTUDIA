/* =========================================================================
   CONTENIDO · ESTUDIA 2º ESO
   =========================================================================
   ESTE ES EL ÚNICO ARCHIVO QUE TIENES QUE TOCAR PARA AÑADIR MATERIA.
   No hay que tocar index.html nunca.

   ESTRUCTURA DE UN TEMA:
   {
     id: "mates-3",              <- identificador único, no lo repitas nunca
     titulo: "Potencias",
     teoria: [ ...tarjetas... ],
     preguntas: [ ...preguntas... ]
   }

   TIPOS DE TARJETA DE TEORÍA:
     { tipo: "concepto", titulo: "...", texto: "..." }   -> la idea base
     { tipo: "regla",    titulo: "...", texto: "..." }   -> la norma que hay que saberse
     { tipo: "ejemplo",  titulo: "...", texto: "..." }   -> ejercicio resuelto paso a paso
     { tipo: "truco",    titulo: "...", texto: "..." }   -> el atajo / el fallo típico

   En el campo "texto" puedes usar:
     \n            -> salto de línea
     `algo`        -> se muestra en tipografía de fórmula (números, ecuaciones)
     **algo**      -> negrita

   TIPOS DE PREGUNTA:
     { tipo: "opciones", enunciado: "...", opciones: ["a","b","c"], correcta: 0, explicacion: "..." }
        correcta = posición de la respuesta buena, empezando a contar en 0

     { tipo: "escribe", enunciado: "...", respuesta: "-7", alternativas: ["−7"], explicacion: "..." }
        alternativas es opcional: otras formas válidas de escribir lo mismo

   VERSION: súbela en 1 cada vez que cambies contenido. Sirve para que la app
   del móvil detecte que hay materia nueva.
   ========================================================================= */

window.CONTENIDO = {
  version: 3,

  asignaturas: [

    /* ===================================================================
       MATEMÁTICAS
       =================================================================== */
    {
      id: "mates",
      nombre: "Matemáticas",
      temas: [
        {
          id: "mates-1",
          titulo: "Números enteros",
          teoria: [
            {
              tipo: "concepto",
              titulo: "Qué son los enteros",
              texto: "Los números **enteros** son los naturales (`1, 2, 3...`), sus opuestos negativos (`-1, -2, -3...`) y el cero.\n\nSe representan en la **recta numérica**: los negativos a la izquierda del 0, los positivos a la derecha.\n\nCuanto más a la derecha, mayor es el número. Por eso `-2` es MAYOR que `-7`, aunque el 7 sea un número más grande que el 2."
            },
            {
              tipo: "regla",
              titulo: "Sumar y restar",
              texto: "**Mismo signo** → sumas y dejas ese signo.\n`(-4) + (-3) = -7`\n\n**Distinto signo** → restas el pequeño del grande y pones el signo del más grande.\n`(-9) + 4 = -5`\n(porque 9 es mayor que 4, y el 9 era negativo)"
            },
            {
              tipo: "regla",
              titulo: "Multiplicar y dividir",
              texto: "Aquí solo hay una cosa que memorizar, la **regla de los signos**:\n\n`(+) · (+) = +`\n`(-) · (-) = +`\n`(+) · (-) = -`\n`(-) · (+) = -`\n\nEn una frase: **signos iguales dan positivo, signos distintos dan negativo.**\n\nFunciona exactamente igual para dividir."
            },
            {
              tipo: "truco",
              titulo: "El doble signo",
              texto: "Cuando te encuentras dos signos seguidos, se juntan en uno usando la regla de los signos:\n\n`5 - (-3)` → el `-` y el `-` dan `+` → `5 + 3 = 8`\n`5 + (-3)` → el `+` y el `-` dan `-` → `5 - 3 = 2`\n\n**El fallo típico:** `5 - (-3) = 2`. Mal. Restar algo negativo es sumar."
            },
            {
              tipo: "ejemplo",
              titulo: "Ejercicio resuelto",
              texto: "Calcula `-3 · (5 - 8) + (-12) : 4`\n\n**1.** Paréntesis primero: `5 - 8 = -3`\n→ `-3 · (-3) + (-12) : 4`\n\n**2.** Multiplicaciones y divisiones (de izquierda a derecha):\n`-3 · (-3) = 9` (signos iguales → positivo)\n`(-12) : 4 = -3` (signos distintos → negativo)\n→ `9 + (-3)`\n\n**3.** Sumas y restas al final:\n`9 - 3 = 6`\n\n**Resultado: 6**"
            }
          ],
          preguntas: [
            { tipo: "opciones", enunciado: "¿Cuál de estos números es mayor?", opciones: ["-3", "-8", "-15"], correcta: 0, explicacion: "En la recta numérica, -3 está más a la derecha que -8 y que -15. Cuanto menos negativo, mayor." },
            { tipo: "escribe", enunciado: "Calcula: (-6) + (-5)", respuesta: "-11", alternativas: ["−11"], explicacion: "Mismo signo: sumas 6 + 5 = 11 y dejas el signo negativo." },
            { tipo: "escribe", enunciado: "Calcula: 7 - (-4)", respuesta: "11", explicacion: "Los dos signos negativos seguidos se convierten en un +. Queda 7 + 4 = 11." },
            { tipo: "opciones", enunciado: "¿Cuánto es (-5) · (-6)?", opciones: ["-30", "30", "-11"], correcta: 1, explicacion: "Signos iguales dan positivo: 5 · 6 = 30, positivo." },
            { tipo: "escribe", enunciado: "Calcula: (-24) : 6", respuesta: "-4", alternativas: ["−4"], explicacion: "Signos distintos dan negativo: 24 : 6 = 4, con signo negativo." },
            { tipo: "escribe", enunciado: "Calcula: -2 · (7 - 10)", respuesta: "6", explicacion: "Primero el paréntesis: 7 - 10 = -3. Luego -2 · (-3) = 6, positivo porque los signos son iguales." }
          ]
        },
        {
          id: "mates-2",
          titulo: "Fracciones",
          teoria: [
            {
              tipo: "concepto",
              titulo: "Qué es una fracción",
              texto: "Una fracción `a/b` significa: divides algo en `b` partes iguales y coges `a` de ellas.\n\n`b` es el **denominador**: en cuántos trozos partes.\n`a` es el **numerador**: cuántos trozos coges.\n\nDos fracciones son **equivalentes** si valen lo mismo aunque se escriban distinto: `2/4` y `1/2` son la misma cantidad."
            },
            {
              tipo: "regla",
              titulo: "Sumar y restar",
              texto: "Solo se pueden sumar fracciones que tengan el **mismo denominador**.\n\n`3/7 + 2/7 = 5/7` (sumas arriba, el de abajo no se toca)\n\nSi los denominadores son distintos, primero hay que igualarlos calculando el **mínimo común múltiplo**:\n\n`1/2 + 1/3` → m.c.m.(2,3) = 6\n`3/6 + 2/6 = 5/6`"
            },
            {
              tipo: "regla",
              titulo: "Multiplicar y dividir",
              texto: "**Multiplicar** es lo fácil: en línea recta.\n`2/3 · 4/5 = 8/15`\n\n**Dividir** es en cruz:\n`2/3 : 4/5 = (2·5)/(3·4) = 10/12 = 5/6`\n\nOtra forma de verlo: dividir es multiplicar por la fracción dada la vuelta."
            },
            {
              tipo: "truco",
              titulo: "Simplifica siempre al final",
              texto: "Un resultado como `10/12` está bien calculado pero **mal terminado**. Se puede simplificar dividiendo arriba y abajo por el mismo número:\n\n`10/12` → divides ambos entre 2 → `5/6`\n\nEn los exámenes esto suele restar puntos. Regla personal: cuando termines, mira si numerador y denominador tienen algún divisor común."
            }
          ],
          preguntas: [
            { tipo: "opciones", enunciado: "¿Cuál es equivalente a 3/4?", opciones: ["6/8", "4/5", "3/8"], correcta: 0, explicacion: "Multiplicando arriba y abajo por 2: 3·2=6 y 4·2=8. Sigue valiendo lo mismo." },
            { tipo: "escribe", enunciado: "Calcula y simplifica: 2/9 + 4/9", respuesta: "6/9", alternativas: ["2/3"], explicacion: "Mismo denominador: sumas los numeradores, 2+4=6, y queda 6/9, que se simplifica a 2/3." },
            { tipo: "opciones", enunciado: "Para sumar 1/4 + 1/6, ¿qué denominador común usas?", opciones: ["10", "12", "24"], correcta: 1, explicacion: "El m.c.m. de 4 y 6 es 12. El 24 también serviría, pero no es el mínimo y complica las cuentas." },
            { tipo: "escribe", enunciado: "Calcula: 3/5 · 2/7", respuesta: "6/35", explicacion: "Multiplicar es en línea recta: 3·2=6 arriba, 5·7=35 abajo." },
            { tipo: "opciones", enunciado: "¿Cuánto es 1/2 : 3/4?", opciones: ["3/8", "2/3", "4/6"], correcta: 1, explicacion: "Se multiplica en cruz: (1·4)/(2·3) = 4/6, que simplificado es 2/3." },
            { tipo: "escribe", enunciado: "Simplifica todo lo posible: 15/25", respuesta: "3/5", explicacion: "Dividiendo arriba y abajo entre 5: 15:5=3 y 25:5=5." }
          ]
        }
,
        {
          id: "mates-3",
          titulo: "Potencias y raíces",
          teoria: [
            {
              tipo: "concepto",
              titulo: "Qué es una potencia",
              texto: "Una potencia es una forma corta de escribir una multiplicación repetida.\n\n`2⁵ = 2 · 2 · 2 · 2 · 2 = 32`\n\nLa **base** (`2`) es el número que se repite.\nEl **exponente** (`5`) dice cuántas veces se repite.\n\n**El fallo número uno del tema:** `2⁵` no es `2 · 5 = 10`. Es multiplicar el 2 por sí mismo cinco veces."
            },
            {
              tipo: "regla",
              titulo: "Las cuatro propiedades",
              texto: "Solo funcionan **si la base es la misma**:\n\n**Multiplicar** → se suman exponentes\n`3² · 3⁴ = 3⁶`\n\n**Dividir** → se restan\n`3⁵ : 3² = 3³`\n\n**Potencia de una potencia** → se multiplican\n`(3²)⁴ = 3⁸`\n\n**Exponente 0** → siempre da 1\n`3⁰ = 1`, `157⁰ = 1`"
            },
            {
              tipo: "regla",
              titulo: "Exponente negativo",
              texto: "Un exponente negativo significa **darle la vuelta a la fracción**:\n\n`a⁻ⁿ = 1/aⁿ`\n\n`2⁻³ = 1/2³ = 1/8`\n`5⁻¹ = 1/5`\n\nNo significa que el resultado sea negativo. `2⁻³` vale `0,125`, que es positivo."
            },
            {
              tipo: "regla",
              titulo: "Signo de la base negativa",
              texto: "Cuando la base es negativa, manda el exponente:\n\n**Exponente par** → resultado positivo\n`(-2)⁴ = 16`\n\n**Exponente impar** → resultado negativo\n`(-2)³ = -8`\n\n**Atención al paréntesis**, cambia el resultado:\n`(-2)² = 4` (el signo entra en la potencia)\n`-2² = -4` (solo se eleva el 2, el signo se queda fuera)"
            },
            {
              tipo: "concepto",
              titulo: "La raíz cuadrada",
              texto: "La raíz cuadrada es la operación contraria a elevar al cuadrado.\n\n`√49 = 7` porque `7² = 49`\n\nUna raíz es **exacta** si da un número entero (`√25 = 5`). Si no, es inexacta (`√30` está entre 5 y 6).\n\n**Los que conviene saberse de memoria:**\n`√1=1, √4=2, √9=3, √16=4, √25=5, √36=6, √49=7, √64=8, √81=9, √100=10`"
            },
            {
              tipo: "ejemplo",
              titulo: "Ejercicio resuelto",
              texto: "Calcula `(2³ · 2²) : 2⁴`\n\n**1.** Dentro del paréntesis, multiplicación de misma base → sumo exponentes:\n`2³ · 2² = 2⁵`\n\n**2.** Ahora división de misma base → resto exponentes:\n`2⁵ : 2⁴ = 2¹`\n\n**3.** `2¹ = 2`\n\n**Resultado: 2**\n\nSin las propiedades habría que calcular `8 · 4 = 32` y luego `32 : 16 = 2`. Sale lo mismo, pero con números grandes las propiedades te salvan."
            }
          ],
          preguntas: [
            { tipo: "escribe", nivel: 1, enunciado: "¿Cuánto vale 3⁴? Escribe solo el número.", respuesta: "81", explicacion: "3 · 3 · 3 · 3 = 81. Cuidado con hacer 3 · 4 = 12, que es el error clásico." },
            { tipo: "opciones", nivel: 1, enunciado: "¿Cuánto es 5² · 5³?", opciones: ["5⁵", "5⁶", "25⁵"], correcta: 0, explicacion: "Misma base: se suman los exponentes, 2 + 3 = 5. La base NO se multiplica." },
            { tipo: "opciones", nivel: 2, enunciado: "¿Cuánto es 7⁸ : 7⁵?", opciones: ["7³", "7¹³", "1³"], correcta: 0, explicacion: "Al dividir potencias de la misma base se restan los exponentes: 8 - 5 = 3." },
            { tipo: "escribe", nivel: 1, enunciado: "¿Cuánto vale 12⁰? Escribe solo el número.", respuesta: "1", explicacion: "Cualquier número (salvo el 0) elevado a 0 da 1. Siempre." },
            { tipo: "opciones", nivel: 2, enunciado: "¿Cuánto es (4³)²?", opciones: ["4⁵", "4⁶", "4⁹"], correcta: 1, explicacion: "Potencia de una potencia: se multiplican los exponentes, 3 · 2 = 6." },
            { tipo: "opciones", nivel: 3, enunciado: "¿Cuál es la diferencia entre (-3)² y -3²?", opciones: ["Ninguna, valen 9", "(-3)²=9 y -3²=-9", "(-3)²=-9 y -3²=9"], correcta: 1, explicacion: "Con paréntesis, el signo se eleva también: (-3)·(-3) = 9. Sin paréntesis solo se eleva el 3 y el menos se queda fuera: -(3·3) = -9." },
            { tipo: "escribe", nivel: 2, enunciado: "¿Cuánto vale (-2)⁵? Escribe el número con su signo.", respuesta: "-32", alternativas: ["−32"], explicacion: "Base negativa con exponente impar da resultado negativo. 2⁵ = 32, con signo menos." },
            { tipo: "opciones", nivel: 3, enunciado: "¿A qué equivale 3⁻²?", opciones: ["-9", "1/9", "-6"], correcta: 1, explicacion: "El exponente negativo invierte: 3⁻² = 1/3² = 1/9. El resultado es positivo." },
            { tipo: "escribe", nivel: 1, enunciado: "¿Cuánto es √64? Escribe solo el número.", respuesta: "8", explicacion: "Porque 8 · 8 = 64." },
            { tipo: "opciones", nivel: 2, enunciado: "¿Entre qué dos números enteros está √50?", opciones: ["Entre 6 y 7", "Entre 7 y 8", "Entre 8 y 9"], correcta: 1, explicacion: "7² = 49 y 8² = 64. Como 50 está entre 49 y 64, su raíz está entre 7 y 8." }
          ]
        },
        {
          id: "mates-4",
          titulo: "Proporcionalidad y porcentajes",
          teoria: [
            {
              tipo: "concepto",
              titulo: "Razón y proporción",
              texto: "Una **razón** es el cociente entre dos cantidades: `a/b`.\n\nUna **proporción** es una igualdad entre dos razones:\n`3/6 = 5/10`\n\nEn toda proporción se cumple que **los productos cruzados son iguales**:\n`3 · 10 = 6 · 5` → `30 = 30`\n\nEsto es lo que permite calcular un dato desconocido."
            },
            {
              tipo: "regla",
              titulo: "Directa o inversa",
              texto: "**Directamente proporcional** → si una sube, la otra sube en la misma medida.\nEl doble de kilos cuesta el doble de dinero.\nSe cumple: `a/b = c/d`\n\n**Inversamente proporcional** → si una sube, la otra baja.\nEl doble de obreros tarda la mitad de tiempo.\nSe cumple: `a · b = c · d`\n\n**Antes de calcular, pregúntate siempre: ¿al aumentar esto, lo otro sube o baja?** Equivocarte aquí invalida todo el ejercicio."
            },
            {
              tipo: "regla",
              titulo: "La regla de tres",
              texto: "**Directa:** 4 bolis cuestan 6 €. ¿Cuánto cuestan 10?\n`4 → 6`\n`10 → x`\nSe multiplica en cruz: `x = (10 · 6) / 4 = 15 €`\n\n**Inversa:** 3 obreros tardan 8 días. ¿Cuánto tardan 6?\n`3 → 8`\n`6 → x`\nAquí se multiplica en línea: `x = (3 · 8) / 6 = 4 días`\n\nMás obreros, menos días. Si te sale más, has usado la directa por error."
            },
            {
              tipo: "concepto",
              titulo: "El porcentaje es una fracción",
              texto: "`25 %` significa literalmente 25 de cada 100, o sea `25/100`.\n\nPara calcular un porcentaje de una cantidad, multiplicas por esa fracción:\n\n**El 25 % de 80** → `80 · 25/100 = 20`\n\nAtajo mental: `25 % = 0,25`. Así que basta con `80 · 0,25 = 20`."
            },
            {
              tipo: "truco",
              titulo: "Subidas y bajadas de un golpe",
              texto: "En vez de calcular el porcentaje y luego sumarlo o restarlo, multiplica **una sola vez**:\n\n**Subir un 21 %** → `× 1,21`\n100 € con IVA: `100 · 1,21 = 121 €`\n\n**Bajar un 30 %** → `× 0,70`\n(porque te queda el 70 %)\n50 € con 30 % de descuento: `50 · 0,70 = 35 €`\n\nMenos pasos, menos fallos. Y es lo que te va a servir toda la vida en las rebajas."
            },
            {
              tipo: "ejemplo",
              titulo: "Ejercicio resuelto",
              texto: "Una camiseta cuesta 24 € y está rebajada un 15 %. ¿Cuánto se paga?\n\n**Método largo:**\n15 % de 24 = `24 · 0,15 = 3,6 €` de descuento\n`24 - 3,6 = 20,40 €`\n\n**Método corto:**\nSi descuentan el 15 %, pagas el 85 %.\n`24 · 0,85 = 20,40 €`\n\n**Resultado: 20,40 €**"
            }
          ],
          preguntas: [
            { tipo: "escribe", nivel: 1, enunciado: "¿Cuánto es el 20 % de 150? Escribe solo el número.", respuesta: "30", explicacion: "150 · 0,20 = 30. También puedes pensarlo como la quinta parte de 150." },
            { tipo: "opciones", nivel: 2, enunciado: "El número de obreros y el tiempo que tardan en una obra son magnitudes...", opciones: ["Directamente proporcionales", "Inversamente proporcionales", "No proporcionales"], correcta: 1, explicacion: "Más obreros significa menos tiempo. Cuando una sube y la otra baja, es proporcionalidad inversa." },
            { tipo: "escribe", nivel: 2, enunciado: "Si 5 kg de naranjas cuestan 8 €, ¿cuánto cuestan 15 kg? Escribe solo el número.", respuesta: "24", explicacion: "Regla de tres directa: (15 · 8) / 5 = 24 €. También puedes ver que 15 es el triple de 5, así que el precio se triplica." },
            { tipo: "escribe", nivel: 3, enunciado: "4 grifos llenan un depósito en 6 horas. ¿Cuánto tardarían 8 grifos? Escribe solo el número de horas.", respuesta: "3", explicacion: "Inversa: más grifos, menos tiempo. (4 · 6) / 8 = 3 horas. El doble de grifos, la mitad de tiempo." },
            { tipo: "opciones", nivel: 2, enunciado: "Para subir un precio un 21 %, ¿por cuánto multiplicas?", opciones: ["Por 0,21", "Por 1,21", "Por 21"], correcta: 1, explicacion: "El 1 mantiene el precio original y el 0,21 añade el aumento. Por eso 1,21 lo hace todo en un paso." },
            { tipo: "escribe", nivel: 2, enunciado: "Un móvil de 200 € tiene un 30 % de descuento. ¿Cuánto pagas? Escribe solo el número.", respuesta: "140", explicacion: "Si descuentan el 30 %, pagas el 70 %: 200 · 0,70 = 140 €." },
            { tipo: "opciones", nivel: 3, enunciado: "Un artículo sube un 10 % y después baja un 10 %. ¿Vale lo mismo que al principio?", opciones: ["Sí, exactamente igual", "No, acaba valiendo menos", "No, acaba valiendo más"], correcta: 1, explicacion: "El segundo 10 % se calcula sobre un precio ya subido, así que es una cantidad mayor. 100 → 110 → 99. Es una trampa muy habitual en los exámenes." },
            { tipo: "escribe", nivel: 2, enunciado: "En una clase de 25 alumnos, 5 llevan gafas. ¿Qué porcentaje es? Escribe solo el número.", respuesta: "20", explicacion: "5/25 = 0,2, que es el 20 %. Para pasar de fracción a porcentaje, divides y multiplicas por 100." },
            { tipo: "opciones", nivel: 1, enunciado: "¿A qué fracción equivale el 50 %?", opciones: ["1/2", "1/5", "5/10 y 1/2, ambas"], correcta: 2, explicacion: "50/100 se simplifica a 5/10 y luego a 1/2. Las tres expresiones valen lo mismo." }
          ]
        },
        {
          id: "mates-5",
          titulo: "Álgebra y ecuaciones",
          teoria: [
            {
              tipo: "concepto",
              titulo: "Para qué sirven las letras",
              texto: "El álgebra usa letras para representar números que no conoces o que pueden cambiar.\n\n**El doble de un número** → `2x`\n**Un número más 5** → `x + 5`\n**La mitad de un número** → `x/2`\n**El siguiente de un número** → `x + 1`\n**El cuadrado de un número** → `x²`\n\nTraducir del castellano a letras es media asignatura. La otra media es despejar."
            },
            {
              tipo: "concepto",
              titulo: "Monomios y términos semejantes",
              texto: "Un **monomio** es un número multiplicado por una letra: `5x`, `-3y²`, `7`.\nEl número se llama **coeficiente**; el exponente de la letra, **grado**.\n\nDos monomios son **semejantes** si tienen la misma letra con el mismo exponente:\n`3x` y `-7x` → semejantes\n`3x` y `3x²` → **no** semejantes\n\n**Solo se pueden sumar o restar los semejantes.**\n`3x + 5x = 8x`\n`3x + 5x²` → se queda así, no se puede juntar."
            },
            {
              tipo: "regla",
              titulo: "Resolver una ecuación de primer grado",
              texto: "Resolver es dejar la `x` sola. Cuatro pasos:\n\n**1.** Quitar paréntesis y denominadores.\n**2.** Pasar las `x` a un lado y los números al otro.\n**3.** Reducir términos semejantes en cada lado.\n**4.** Despejar la `x`.\n\nLa idea de fondo: **lo que le hagas a un lado de la igualdad, hazlo al otro.** Es una balanza."
            },
            {
              tipo: "regla",
              titulo: "Cambiar de miembro",
              texto: "Al pasar algo al otro lado del `=`, la operación se invierte:\n\nSuma → resta:  `x + 5 = 12` → `x = 12 - 5`\nResta → suma:  `x - 3 = 7` → `x = 7 + 3`\nMultiplica → divide:  `4x = 20` → `x = 20/4`\nDivide → multiplica:  `x/3 = 6` → `x = 6 · 3`\n\n**El error que más nota cuesta:** olvidar cambiar el signo al pasar. Si en un examen te sale un resultado raro, empieza revisando esto."
            },
            {
              tipo: "ejemplo",
              titulo: "Ejercicio resuelto",
              texto: "Resuelve `3x + 5 = x + 17`\n\n**1.** Las `x` a la izquierda, los números a la derecha:\n`3x - x = 17 - 5`\n(el `x` pasa restando, el `5` pasa restando)\n\n**2.** Reduzco cada lado:\n`2x = 12`\n\n**3.** El `2` está multiplicando, pasa dividiendo:\n`x = 12/2 = 6`\n\n**4. Comprobación** (esto hazlo siempre):\nIzquierda: `3·6 + 5 = 23`\nDerecha: `6 + 17 = 23`\nCoinciden. **x = 6**"
            },
            {
              tipo: "truco",
              titulo: "Comprueba siempre",
              texto: "Una ecuación es de los pocos ejercicios donde **puedes saber tú solo si está bien**.\n\nSustituyes tu resultado en la ecuación original y calculas los dos lados. Si dan lo mismo, es correcto. Si no, hay un fallo y todavía estás a tiempo.\n\nSon veinte segundos. En un examen es la diferencia entre el 6 y el 8."
            }
          ],
          preguntas: [
            { tipo: "opciones", nivel: 1, enunciado: "¿Cómo se escribe 'el doble de un número menos 3'?", opciones: ["2x - 3", "2(x - 3)", "x² - 3"], correcta: 0, explicacion: "El doble del número es 2x, y luego se le resta 3. Si fuera 2(x-3) sería 'el doble de la diferencia entre un número y 3'." },
            { tipo: "escribe", nivel: 1, enunciado: "Reduce: 7x + 3x - 2x", respuesta: "8x", explicacion: "Todos son términos semejantes, así que se opera con los coeficientes: 7 + 3 - 2 = 8." },
            { tipo: "opciones", nivel: 2, enunciado: "¿Se puede reducir 4x + 3x²?", opciones: ["Sí, da 7x²", "Sí, da 7x³", "No, no son semejantes"], correcta: 2, explicacion: "Tienen la misma letra pero distinto exponente, así que no son términos semejantes y la expresión se queda tal cual." },
            { tipo: "escribe", nivel: 1, enunciado: "Resuelve: x + 8 = 15. Escribe solo el valor de x.", respuesta: "7", explicacion: "El 8 pasa al otro lado restando: x = 15 - 8 = 7." },
            { tipo: "escribe", nivel: 2, enunciado: "Resuelve: 5x = 45. Escribe solo el valor de x.", respuesta: "9", explicacion: "El 5 está multiplicando, así que pasa dividiendo: x = 45/5 = 9." },
            { tipo: "escribe", nivel: 2, enunciado: "Resuelve: 3x - 4 = 11. Escribe solo el valor de x.", respuesta: "5", explicacion: "Primero el 4 pasa sumando: 3x = 15. Luego el 3 pasa dividiendo: x = 5." },
            { tipo: "escribe", nivel: 3, enunciado: "Resuelve: 4x + 2 = 2x + 10. Escribe solo el valor de x.", respuesta: "4", explicacion: "Agrupas: 4x - 2x = 10 - 2, o sea 2x = 8, así que x = 4. Comprueba: 4·4+2 = 18 y 2·4+10 = 18." },
            { tipo: "opciones", nivel: 3, enunciado: "En 'x - 7 = 2', ¿qué le pasa al 7 al cambiar de miembro?", opciones: ["Sigue restando", "Pasa sumando", "Pasa dividiendo"], correcta: 1, explicacion: "La operación se invierte: si estaba restando, pasa sumando. Queda x = 2 + 7 = 9." },
            { tipo: "opciones", nivel: 2, enunciado: "¿Cuál es el grado del monomio -6x³?", opciones: ["-6", "3", "-18"], correcta: 1, explicacion: "El grado es el exponente de la letra. El -6 es el coeficiente." },
            { tipo: "escribe", nivel: 3, enunciado: "Piensa un número: su triple más 4 es igual a 19. ¿Qué número es?", respuesta: "5", explicacion: "Traduces a 3x + 4 = 19, luego 3x = 15 y x = 5. Traducir el enunciado es la parte que más se practica." }
          ]
        }
      ]
    },

    /* ===================================================================
       LENGUA
       =================================================================== */
    {
      id: "lengua",
      nombre: "Lengua",
      temas: [
        {
          id: "lengua-1",
          titulo: "Sílabas y acentuación",
          teoria: [
            {
              tipo: "concepto",
              titulo: "La sílaba tónica",
              texto: "En toda palabra hay una sílaba que pronuncias **más fuerte**: es la sílaba **tónica**. Las demás son átonas.\n\nOJO: la sílaba tónica existe siempre, lleve tilde o no. La tilde es solo la marca escrita, y no siempre se pone.\n\n**ca-MI-no** → tónica: MI (sin tilde)\n**ca-MIÓN** → tónica: MIÓN (con tilde)"
            },
            {
              tipo: "regla",
              titulo: "Los tres tipos de palabra",
              texto: "Según dónde caiga la sílaba tónica, contando desde el final:\n\n**Agudas** → última sílaba. *ca-fé, re-loj, can-tar*\n**Llanas** → penúltima. *ár-bol, ca-sa, lá-piz*\n**Esdrújulas** → antepenúltima. *pá-ja-ro, mú-si-ca*"
            },
            {
              tipo: "regla",
              titulo: "Cuándo se pone la tilde",
              texto: "**Agudas**: llevan tilde si acaban en **vocal, -n o -s**.\n*sofá, camión, además* → sí\n*reloj, cantar, feliz* → no\n\n**Llanas**: justo al revés. Llevan tilde si NO acaban en vocal, -n ni -s.\n*árbol, lápiz, cárcel* → sí\n*casa, examen, crisis* → no\n\n**Esdrújulas**: **siempre** llevan tilde. Sin excepción."
            },
            {
              tipo: "truco",
              titulo: "La tilde diacrítica",
              texto: "Hay palabras iguales que se distinguen solo por la tilde:\n\n**tú** (persona) / **tu** (posesivo) → *Tú tienes tu libro*\n**él** (persona) / **el** (artículo) → *Él cogió el balón*\n**sí** (afirmación) / **si** (condición) → *Sí, iré si puedo*\n**más** (cantidad) / **mas** (pero) → *Quiero más, mas no puedo*\n**té** (bebida) / **te** (pronombre) → *Te preparo un té*\n\nEstas no siguen ninguna regla de agudas o llanas: hay que sabérselas."
            }
          ],
          preguntas: [
            { tipo: "opciones", enunciado: "¿Cómo se clasifica la palabra 'música'?", opciones: ["Aguda", "Llana", "Esdrújula"], correcta: 2, explicacion: "MÚ-si-ca: la fuerza cae en la antepenúltima sílaba, así que es esdrújula. Por eso lleva tilde obligatoria." },
            { tipo: "opciones", enunciado: "¿Por qué 'canción' lleva tilde?", opciones: ["Es esdrújula", "Es aguda y acaba en -n", "Es llana y acaba en vocal"], correcta: 1, explicacion: "Es aguda (la fuerza está en CIÓN) y termina en -n, así que le corresponde tilde." },
            { tipo: "opciones", enunciado: "¿Cuál de estas palabras NO debe llevar tilde?", opciones: ["arbol", "examen", "lapiz"], correcta: 1, explicacion: "'Examen' es llana y acaba en -n, así que no lleva tilde. 'Árbol' y 'lápiz' son llanas que no acaban en vocal, -n ni -s, por eso sí la llevan." },
            { tipo: "opciones", enunciado: "Completa: '___ hermano vino a buscarte'", opciones: ["Tú", "Tu"], correcta: 1, explicacion: "Aquí 'tu' indica de quién es el hermano (posesivo), así que va sin tilde." },
            { tipo: "opciones", enunciado: "¿Todas las esdrújulas llevan tilde?", opciones: ["Sí, siempre", "Solo si acaban en vocal", "Solo si son largas"], correcta: 0, explicacion: "Es la única regla sin excepciones de la acentuación española: toda esdrújula lleva tilde." },
            { tipo: "escribe", enunciado: "¿Cuántas sílabas tiene 'bi-blio-te-ca'? Escribe solo el número.", respuesta: "4", explicacion: "bi-blio-te-ca son 4 sílabas. La tónica es TE, así que es llana acabada en vocal: sin tilde." }
          ]
        },
        {
          id: "lengua-2",
          titulo: "El sintagma nominal",
          teoria: [
            {
              tipo: "concepto",
              titulo: "Qué es un sintagma",
              texto: "Un **sintagma** es un grupo de palabras que funciona como una unidad dentro de la oración.\n\nEl **sintagma nominal (SN)** es el que tiene como palabra principal un **sustantivo** (o un pronombre).\n\n*El perro negro de mi vecino* → todo eso es un solo SN, y su núcleo es **perro**."
            },
            {
              tipo: "regla",
              titulo: "Las piezas del SN",
              texto: "**Núcleo** → el sustantivo. Es obligatorio, es el que manda.\n**Determinante** → va delante y concreta: *el, la, este, mi, dos, algunos*\n**Adyacente** → complementa al núcleo, normalmente un adjetivo: *negro, grande, viejo*\n\n*Las   casas   antiguas*\n*det   núcleo  adyacente*"
            },
            {
              tipo: "truco",
              titulo: "Cómo encontrar el núcleo",
              texto: "Quita palabras hasta que solo quede lo imprescindible. Lo que no puedes quitar sin que la frase se rompa es el núcleo.\n\n*Aquellos tres libros viejos de historia*\n→ quita *aquellos*, *tres*, *viejos*, *de historia*...\n→ **libros** se queda. Ese es el núcleo.\n\n**Otra pista:** el determinante y el adjetivo siempre concuerdan en género y número con el núcleo. Si cambias *libros* a *libro*, se cambia todo lo demás."
            }
          ],
          preguntas: [
            { tipo: "opciones", enunciado: "En 'la pelota roja', ¿cuál es el núcleo?", opciones: ["la", "pelota", "roja"], correcta: 1, explicacion: "'Pelota' es el sustantivo, y es la palabra que no puedes quitar. 'La' es determinante y 'roja' adyacente." },
            { tipo: "opciones", enunciado: "En 'mis dos primos pequeños', ¿qué función tiene 'pequeños'?", opciones: ["Núcleo", "Determinante", "Adyacente"], correcta: 2, explicacion: "Es un adjetivo que complementa al núcleo 'primos', así que funciona como adyacente." },
            { tipo: "opciones", enunciado: "¿Qué palabra es imprescindible en un sintagma nominal?", opciones: ["El determinante", "El núcleo", "El adyacente"], correcta: 1, explicacion: "El núcleo es lo único obligatorio. 'Casas antiguas' o incluso 'casas' a secas siguen siendo sintagmas nominales." },
            { tipo: "escribe", enunciado: "Escribe el núcleo de: 'aquel viejo coche azul'", respuesta: "coche", explicacion: "Es el sustantivo, y el resto (aquel, viejo, azul) concuerda con él en masculino singular." },
            { tipo: "opciones", enunciado: "¿Puede un pronombre ser núcleo de un SN?", opciones: ["Sí", "No, solo los sustantivos"], correcta: 0, explicacion: "Sí. En 'ella llegó tarde', 'ella' es el núcleo del sintagma nominal, porque sustituye a un sustantivo." }
          ]
        }
,
        {
          id: "lengua-3",
          titulo: "El verbo y el sintagma verbal",
          teoria: [
            {
              bloque: 1,
              tipo: "concepto",
              titulo: "Qué nos dice un verbo",
              texto: "El verbo expresa acciones, estados o procesos, y es el **núcleo del predicado**. Sin verbo no hay oración.\n\nUna forma verbal lleva dentro cuatro informaciones a la vez:\n\n**Persona** → quién (1ª, 2ª, 3ª)\n**Número** → singular o plural\n**Tiempo** → presente, pasado o futuro\n**Modo** → indicativo, subjuntivo o imperativo"
            },
            {
              bloque: 1,
              tipo: "regla",
              titulo: "Las tres conjugaciones",
              texto: "Se distinguen por la terminación del infinitivo:\n\n**1ª conjugación** → verbos en **-ar**  *(cantar, saltar)*\n**2ª conjugación** → verbos en **-er**  *(comer, beber)*\n**3ª conjugación** → verbos en **-ir**  *(vivir, partir)*\n\nToda forma verbal se parte en dos: la **raíz** (lo que no cambia) y la **desinencia** (lo que varía).\n\n`cant-ábamos` → raíz `cant-`, desinencia `-ábamos`"
            },
            {
              bloque: 1,
              tipo: "regla",
              titulo: "Los tres modos",
              texto: "**Indicativo** → hechos reales.\n*Estudio todos los días.*\n\n**Subjuntivo** → deseos, dudas, cosas posibles pero no reales.\n*Ojalá estudiara más.*\n\n**Imperativo** → órdenes y peticiones. Solo existe en afirmativo.\n*¡Estudia!*\n\nPara la negación no se usa el imperativo, sino el subjuntivo: *No estudies*."
            },
            {
              bloque: 2,
              tipo: "concepto",
              titulo: "Las formas no personales",
              texto: "Son las tres que **no indican persona ni número**:\n\n**Infinitivo** → `-ar, -er, -ir`   *(cantar, comer, vivir)*\n**Gerundio** → `-ando, -iendo`   *(cantando, comiendo)*\n**Participio** → `-ado, -ido`   *(cantado, comido)*\n\nSe reconocen porque no puedes decir *«yo cantando»* ni *«él cantar»*: no llevan persona."
            },
            {
              bloque: 2,
              tipo: "regla",
              titulo: "Formas simples y compuestas",
              texto: "**Simple** → una sola palabra.\n*canté, comeré, vivíamos*\n\n**Compuesta** → el auxiliar **haber** + participio. Son **dos palabras pero un solo verbo**.\n*he cantado, habías comido, habrán vivido*\n\n**Perífrasis verbal** → dos verbos que funcionan como uno solo y aportan un matiz:\n*voy a estudiar* (algo inmediato), *tengo que irme* (obligación), *está lloviendo* (en curso)"
            },
            {
              bloque: 2,
              tipo: "truco",
              titulo: "Cómo analizar una forma verbal",
              texto: "Con *«habíamos cantado»*, ve por orden:\n\n**1. ¿Qué verbo es?** El auxiliar es *haber*, así que el verbo de verdad es el del participio: **cantar**, 1ª conjugación.\n**2. ¿Persona y número?** *habíamos* → **1ª persona del plural** (nosotros).\n**3. ¿Simple o compuesta?** Lleva *haber* + participio → **compuesta**.\n**4. ¿Modo?** Es un hecho real → **indicativo**.\n\nLa persona la marca siempre el auxiliar, nunca el participio."
            }
          ],
          preguntas: [
            { bloque: 1, tipo: "opciones", nivel: 1, enunciado: "¿A qué conjugación pertenece 'beber'?", opciones: ["Primera", "Segunda", "Tercera"], correcta: 1, explicacion: "El infinitivo acaba en -er, así que es de la segunda conjugación." },
            { bloque: 1, tipo: "escribe", nivel: 2, enunciado: "¿Cuál es la raíz de 'saltábamos'?", respuesta: "salt", explicacion: "La raíz es la parte que no cambia al conjugar: salt-. El resto, -ábamos, es la desinencia." },
            { bloque: 1, tipo: "opciones", nivel: 2, enunciado: "'Ojalá vinieras mañana'. ¿En qué modo está el verbo?", opciones: ["Indicativo", "Subjuntivo", "Imperativo"], correcta: 1, explicacion: "'Ojalá' introduce un deseo, algo que no es un hecho real. Eso es subjuntivo." },
            { bloque: 1, tipo: "opciones", nivel: 1, enunciado: "¿Qué modo se usa para dar una orden en afirmativo?", opciones: ["Indicativo", "Subjuntivo", "Imperativo"], correcta: 2, explicacion: "'¡Ven!', '¡Escucha!' son imperativos. En negativo, en cambio, se usa el subjuntivo: 'no vengas'." },
            { bloque: 1, tipo: "opciones", nivel: 2, enunciado: "¿Qué NO indica una forma verbal?", opciones: ["El tiempo", "El género", "La persona"], correcta: 1, explicacion: "Los verbos no tienen género. Eso es cosa de sustantivos y adjetivos." },
            { bloque: 2, tipo: "opciones", nivel: 1, enunciado: "¿Cuál de estas es un gerundio?", opciones: ["comido", "comer", "comiendo"], correcta: 2, explicacion: "El gerundio acaba en -ando o -iendo. 'Comido' es participio y 'comer' infinitivo." },
            { bloque: 2, tipo: "escribe", nivel: 2, enunciado: "Escribe el participio del verbo 'vivir'", respuesta: "vivido", explicacion: "Los verbos de la 3ª conjugación forman el participio en -ido." },
            { bloque: 2, tipo: "opciones", nivel: 2, enunciado: "'Habíamos comido' es una forma...", opciones: ["Simple", "Compuesta", "No personal"], correcta: 1, explicacion: "Lleva el auxiliar 'haber' más participio, así que es compuesta. Son dos palabras pero un solo verbo." },
            { bloque: 2, tipo: "opciones", nivel: 3, enunciado: "En 'tengo que estudiar', ¿qué hay?", opciones: ["Dos verbos independientes", "Una perífrasis verbal", "Una forma compuesta"], correcta: 1, explicacion: "Es una perífrasis: los dos verbos funcionan como una unidad y aportan el matiz de obligación." },
            { bloque: 2, tipo: "opciones", nivel: 3, enunciado: "En 'habéis cantado', ¿qué persona y número es?", opciones: ["1ª del plural", "2ª del plural", "3ª del plural"], correcta: 1, explicacion: "Lo marca el auxiliar: 'habéis' corresponde a vosotros, o sea 2ª persona del plural." }
          ]
        },
        {
          id: "lengua-4",
          titulo: "Narración y descripción",
          teoria: [
            {
              bloque: 1,
              tipo: "concepto",
              titulo: "Qué es un texto narrativo",
              texto: "Narrar es **contar hechos que le ocurren a alguien a lo largo del tiempo**.\n\nSus cuatro elementos:\n**Narrador** → quien cuenta la historia\n**Personajes** → a quienes les pasa\n**Acción** → los hechos, ordenados en el tiempo\n**Marco** → dónde y cuándo ocurre\n\nUn cuento, una novela, una noticia y hasta contarle a tu madre lo que ha pasado en clase son textos narrativos."
            },
            {
              bloque: 1,
              tipo: "regla",
              titulo: "Tipos de narrador",
              texto: "**1ª persona (interno)** → el narrador está dentro de la historia, es un personaje.\n*Salí de casa sin mirar atrás.*\n\n**3ª persona (externo)** → cuenta desde fuera.\n*Salió de casa sin mirar atrás.*\n\nDentro del externo está el **narrador omnisciente**: lo sabe todo, incluso lo que piensan los personajes.\n*Salió de casa sin mirar atrás, aunque por dentro estaba deseando volver.*"
            },
            {
              bloque: 1,
              tipo: "regla",
              titulo: "La estructura",
              texto: "**Planteamiento** → se presentan personajes y situación.\n**Nudo** → aparece el conflicto, es la parte más larga.\n**Desenlace** → se resuelve.\n\nEn los textos narrativos predominan los **verbos en pasado** (pretérito perfecto simple e imperfecto) y los **conectores de tiempo**: *entonces, después, al día siguiente, de pronto, finalmente*."
            },
            {
              bloque: 2,
              tipo: "concepto",
              titulo: "Qué es un texto descriptivo",
              texto: "Describir es **explicar cómo es** algo o alguien: sus rasgos, sus partes, sus cualidades.\n\nLa diferencia clave con la narración:\n**La narración avanza en el tiempo.** Pasan cosas.\n**La descripción detiene el tiempo.** No pasa nada, se observa.\n\nEn la práctica van casi siempre mezcladas: una novela narra y, cuando aparece un personaje nuevo, se para a describirlo."
            },
            {
              bloque: 2,
              tipo: "regla",
              titulo: "Los rasgos de la descripción",
              texto: "Predominan:\n· los **sustantivos** (para nombrar las partes)\n· los **adjetivos** (para calificarlas)\n· los **verbos en presente o imperfecto**: *es, tiene, había, parecía*\n\n**Objetiva** → describe tal cual es, sin opinar. Es la de los textos científicos y técnicos.\n**Subjetiva** → transmite la impresión personal de quien describe. Es la de los textos literarios."
            },
            {
              bloque: 2,
              tipo: "truco",
              titulo: "Los nombres que caen en el examen",
              texto: "Según lo que se describa, la descripción recibe un nombre propio:\n\n**Retrato** → una persona por fuera **y** por dentro\n**Prosopografía** → solo el **físico**\n**Etopeya** → solo el **carácter**\n**Topografía** → un lugar o paisaje\n\n**Cómo no confundir las dos griegas:** *prosopo-* viene de rostro, así que es lo de fuera. Si aparecen las dos cosas, es un retrato."
            }
          ],
          preguntas: [
            { bloque: 1, tipo: "opciones", nivel: 1, enunciado: "'Salí de casa muy temprano.' ¿Qué tipo de narrador es?", opciones: ["1ª persona", "3ª persona", "Omnisciente"], correcta: 0, explicacion: "El narrador habla de sí mismo, forma parte de la historia. Es un narrador interno en primera persona." },
            { bloque: 1, tipo: "opciones", nivel: 2, enunciado: "¿Qué caracteriza al narrador omnisciente?", opciones: ["Que es un personaje", "Que conoce hasta los pensamientos de los personajes", "Que solo describe lo que ve"], correcta: 1, explicacion: "Omnisciente significa 'que lo sabe todo'. Puede meterse dentro de la cabeza de los personajes." },
            { bloque: 1, tipo: "opciones", nivel: 1, enunciado: "¿En qué parte de la narración aparece el conflicto?", opciones: ["Planteamiento", "Nudo", "Desenlace"], correcta: 1, explicacion: "El nudo es donde se desarrolla el conflicto, y suele ser la parte más extensa." },
            { bloque: 1, tipo: "opciones", nivel: 2, enunciado: "¿Qué tiempo verbal predomina en una narración?", opciones: ["El presente", "El pasado", "El futuro"], correcta: 1, explicacion: "Se cuentan hechos ya ocurridos, así que dominan el pretérito perfecto simple y el imperfecto." },
            { bloque: 1, tipo: "escribe", nivel: 2, enunciado: "¿Cómo se llama la parte final de una narración, donde se resuelve todo?", respuesta: "desenlace", explicacion: "Planteamiento, nudo y desenlace. El desenlace cierra el conflicto." },
            { bloque: 2, tipo: "opciones", nivel: 1, enunciado: "¿Qué tipo de palabras abundan en una descripción?", opciones: ["Los adjetivos", "Los conectores de tiempo", "Los verbos de movimiento"], correcta: 0, explicacion: "Al describir se dice cómo son las cosas, y para eso hacen falta adjetivos y sustantivos." },
            { bloque: 2, tipo: "opciones", nivel: 2, enunciado: "¿Cómo se llama la descripción de solo el carácter de una persona?", opciones: ["Prosopografía", "Etopeya", "Topografía"], correcta: 1, explicacion: "La etopeya describe lo interior. La prosopografía es el físico y la topografía un lugar." },
            { bloque: 2, tipo: "opciones", nivel: 2, enunciado: "Una descripción de un mineral en un libro de ciencias es...", opciones: ["Objetiva", "Subjetiva"], correcta: 0, explicacion: "Los textos científicos describen sin opinar ni transmitir impresiones personales." },
            { bloque: 2, tipo: "escribe", nivel: 3, enunciado: "¿Cómo se llama la descripción de un paisaje o lugar?", respuesta: "topografía", alternativas: ["topografia"], explicacion: "Topo- significa lugar. Describe espacios, no personas." },
            { bloque: 2, tipo: "opciones", nivel: 3, enunciado: "¿Cuál es la diferencia de fondo entre narrar y describir?", opciones: ["Narrar es más largo", "Al narrar avanza el tiempo y al describir se detiene", "Describir solo se hace con personas"], correcta: 1, explicacion: "En la narración pasan cosas una detrás de otra; en la descripción el tiempo se para y se observa." }
          ]
        },
        {
          id: "lengua-5",
          titulo: "La formación de palabras",
          teoria: [
            {
              bloque: 1,
              tipo: "concepto",
              titulo: "Lexema y morfemas",
              texto: "Toda palabra se puede partir en piezas:\n\n**Lexema** (o raíz) → lleva el significado principal y es común a toda la familia.\n**Morfemas** → añaden información alrededor.\n\n`pan-ader-ía`\n`zapat-ero`, `zapat-ería`, `zapat-illa`\n\nEl lexema `zapat-` se repite en todas: es lo que las hace **familia de palabras**."
            },
            {
              bloque: 1,
              tipo: "regla",
              titulo: "Prefijos y sufijos",
              texto: "**Prefijo** → va **delante** del lexema.\n*in-útil, des-hacer, re-leer, sub-marino, anti-virus*\n\n**Sufijo** → va **detrás**.\n*pan-adero, cam-ita, libr-ería, feliz-mente*\n\nAlgunos prefijos muy frecuentes:\n`in-, i-, des-` → lo contrario *(incapaz, ilegal, desatar)*\n`re-` → otra vez *(rehacer)*\n`pre-` → antes *(prever)*\n`sub-` → debajo *(subterráneo)*"
            },
            {
              bloque: 1,
              tipo: "regla",
              titulo: "Derivadas y compuestas",
              texto: "**Simple** → solo el lexema. *(sol, pan, mar)*\n\n**Derivada** → lexema + prefijos o sufijos. *(solano, panadero, marino)*\n\n**Compuesta** → **dos lexemas** juntos. *(sacacorchos, paraguas, lavavajillas, sordomudo)*\n\n**Parasintética** → prefijo + lexema + sufijo **a la vez**, y sin que existan los pasos intermedios. *(enrojecer: no existe ni «enrojo» ni «rojecer»)*"
            },
            {
              bloque: 2,
              tipo: "concepto",
              titulo: "Siglas y acrónimos",
              texto: "**Sigla** → se forma con las **iniciales** y se lee letra a letra o como palabra.\n*ONU, DNI, ESO, RAE*\n\n**Acrónimo** → se toman **trozos** de varias palabras.\n*teleñeco* (televisión + muñeco), *ofimática* (oficina + informática)\n\n**Acortamiento** → se corta una palabra larga.\n*bici* (bicicleta), *profe* (profesor), *cole* (colegio)"
            },
            {
              bloque: 2,
              tipo: "concepto",
              titulo: "Familia léxica y campo semántico",
              texto: "Se confunden constantemente, pero no son lo mismo:\n\n**Familia léxica** → palabras con el **mismo lexema**.\n*mar, marino, marinero, marítimo, submarino*\n\n**Campo semántico** → palabras con **lexemas distintos** que comparten un tema.\n*mesa, silla, armario, sofá* (los muebles)\n\n**La prueba:** si comparten trozo de palabra escrita → familia. Si solo comparten tema → campo semántico."
            },
            {
              bloque: 2,
              tipo: "truco",
              titulo: "Cómo saber si es compuesta",
              texto: "Pregúntate: **¿hay dos palabras con significado propio ahí dentro?**\n\n*sacacorchos* → *saca* + *corchos*. Dos. **Compuesta.**\n*panadero* → *pan* + *-adero*. El `-adero` no significa nada por sí solo. **Derivada.**\n\nEl error típico es confundirlas: si una de las dos piezas no funciona sola, no es compuesta, es derivada."
            }
          ],
          preguntas: [
            { bloque: 1, tipo: "opciones", nivel: 1, enunciado: "En 'deshacer', ¿qué es 'des-'?", opciones: ["Un prefijo", "Un sufijo", "El lexema"], correcta: 0, explicacion: "Va delante del lexema, así que es un prefijo. Aquí indica lo contrario de la acción." },
            { bloque: 1, tipo: "escribe", nivel: 2, enunciado: "¿Cuál es el lexema de 'zapatería'?", respuesta: "zapat", explicacion: "Es la parte común a zapato, zapatero, zapatilla... El resto son morfemas." },
            { bloque: 1, tipo: "opciones", nivel: 2, enunciado: "'Sacacorchos' es una palabra...", opciones: ["Derivada", "Compuesta", "Simple"], correcta: 1, explicacion: "Contiene dos lexemas con significado propio: saca y corchos." },
            { bloque: 1, tipo: "opciones", nivel: 2, enunciado: "'Panadero' es una palabra...", opciones: ["Derivada", "Compuesta", "Simple"], correcta: 0, explicacion: "Es lexema 'pan' más el sufijo '-adero'. Como '-adero' no funciona solo, no es compuesta." },
            { bloque: 1, tipo: "opciones", nivel: 3, enunciado: "¿Por qué 'enrojecer' es parasintética?", opciones: ["Porque tiene dos lexemas", "Porque lleva prefijo y sufijo a la vez y no existen los pasos intermedios", "Porque viene del latín"], correcta: 1, explicacion: "No existen ni 'enrojo' ni 'rojecer': el prefijo y el sufijo se han añadido en el mismo momento." },
            { bloque: 2, tipo: "opciones", nivel: 1, enunciado: "'ONU' es un ejemplo de...", opciones: ["Acrónimo", "Sigla", "Acortamiento"], correcta: 1, explicacion: "Se forma con las iniciales de Organización de las Naciones Unidas." },
            { bloque: 2, tipo: "opciones", nivel: 2, enunciado: "'Profe' por 'profesor' es...", opciones: ["Una sigla", "Un acortamiento", "Un acrónimo"], correcta: 1, explicacion: "Se ha cortado la palabra original, que es lo que define al acortamiento." },
            { bloque: 2, tipo: "opciones", nivel: 3, enunciado: "'Mesa, silla, armario, sofá' forman...", opciones: ["Una familia léxica", "Un campo semántico"], correcta: 1, explicacion: "No comparten lexema, solo el tema (los muebles). Eso es un campo semántico." },
            { bloque: 2, tipo: "opciones", nivel: 3, enunciado: "'Mar, marino, marítimo, submarino' forman...", opciones: ["Una familia léxica", "Un campo semántico"], correcta: 0, explicacion: "Comparten el lexema 'mar-', y eso es lo que define a una familia léxica." },
            { bloque: 2, tipo: "escribe", nivel: 2, enunciado: "Añade un prefijo a 'útil' para que signifique lo contrario", respuesta: "inútil", alternativas: ["inutil", "in-útil"], explicacion: "El prefijo 'in-' expresa negación o lo contrario." }
          ]
        }
      ]
    },

    /* ===================================================================
       INGLÉS
       =================================================================== */
    {
      id: "ingles",
      nombre: "Inglés",
      temas: [
        {
          id: "ingles-1",
          titulo: "Present simple vs continuous",
          teoria: [
            {
              tipo: "concepto",
              titulo: "La diferencia de fondo",
              texto: "**Present simple** → cosas que pasan siempre, por costumbre o rutina.\n*I play football every Saturday.*\n\n**Present continuous** → cosas que están pasando **ahora mismo**, en este momento.\n*I am playing football right now.*\n\nEn español muchas veces usamos la misma forma para las dos. En inglés no: hay que elegir."
            },
            {
              tipo: "regla",
              titulo: "Cómo se forman",
              texto: "**Present simple**\nsujeto + verbo\n`I / you / we / they` → verbo tal cual: *I work*\n`he / she / it` → verbo **+ s**: *he works*\nNegativa: *I don't work* / *he doesn't work*\n\n**Present continuous**\nsujeto + `am / is / are` + verbo**-ing**\n*I am working, he is working, they are working*\nNegativa: *I am not working*"
            },
            {
              tipo: "truco",
              titulo: "Las palabras que te delatan",
              texto: "Ciertas palabras casi siempre indican qué tiempo toca:\n\n**Simple** → *always, usually, often, sometimes, never, every day, on Mondays*\n\n**Continuous** → *now, right now, at the moment, today, look!, listen!*\n\nSi ves *every day* → simple. Si ves *at the moment* → continuous.\n\n**El fallo número uno:** olvidar la `-s` de la tercera persona. *He play* está mal, es *He plays*."
            },
            {
              tipo: "regla",
              titulo: "Verbos que no admiten -ing",
              texto: "Algunos verbos expresan estados, no acciones, y **no se usan en continuous** aunque hables del momento presente:\n\n*like, love, hate, want, need, know, understand, believe, have* (de poseer)\n\n*I am knowing the answer* → **mal**\n*I know the answer* → bien\n\n*She is wanting a coffee* → **mal**\n*She wants a coffee* → bien"
            }
          ],
          preguntas: [
            { tipo: "opciones", enunciado: "Choose: 'She ___ to school every day.'", opciones: ["is going", "goes", "go"], correcta: 1, explicacion: "'Every day' indica rutina → present simple. Y como el sujeto es 'she', el verbo lleva -s: goes." },
            { tipo: "opciones", enunciado: "Choose: 'Look! It ___ .'", opciones: ["rains", "is raining", "rain"], correcta: 1, explicacion: "'Look!' señala algo que ocurre en este instante → present continuous." },
            { tipo: "escribe", enunciado: "Completa con present simple: 'He ___ (play) tennis on Sundays.'", respuesta: "plays", explicacion: "Tercera persona del singular en present simple: se añade -s al verbo." },
            { tipo: "opciones", enunciado: "¿Cuál es correcta?", opciones: ["I am knowing the answer", "I know the answer"], correcta: 1, explicacion: "'Know' es un verbo de estado y no se usa en continuous, aunque hables del presente." },
            { tipo: "opciones", enunciado: "Choose: 'They ___ TV at the moment.'", opciones: ["watch", "watches", "are watching"], correcta: 2, explicacion: "'At the moment' pide present continuous, y con 'they' el auxiliar es 'are'." },
            { tipo: "escribe", enunciado: "Pon en negativa: 'She works here.'", respuesta: "She doesn't work here", alternativas: ["she does not work here", "She does not work here", "she doesn't work here"], explicacion: "En negativa el auxiliar 'doesn't' se lleva la -s, y el verbo principal vuelve a su forma base: work." }
          ]
        },
        {
          id: "ingles-2",
          titulo: "Past simple",
          teoria: [
            {
              tipo: "concepto",
              titulo: "Para qué sirve",
              texto: "El **past simple** se usa para acciones **terminadas** en un momento concreto del pasado.\n\n*I visited my grandmother last summer.*\n*We watched a film yesterday.*\n\nPistas típicas: *yesterday, last week, last year, in 2019, two days ago, when I was a child*."
            },
            {
              tipo: "regla",
              titulo: "Regulares e irregulares",
              texto: "**Regulares** → se añade **-ed**:\n*work → worked, play → played, watch → watched*\n\nSi acaba en `-e`, solo se añade `-d`: *like → liked*\nSi acaba en consonante + `y`, la `y` pasa a `i`: *study → studied*\n\n**Irregulares** → no siguen ninguna norma, hay que memorizarlos:\n*go → went, have → had, see → saw, do → did, make → made, take → took, eat → ate, buy → bought*"
            },
            {
              tipo: "truco",
              titulo: "En negativa e interrogativa, el verbo vuelve al principio",
              texto: "Cuando aparece **did**, el verbo principal pierde el pasado y vuelve a su forma base:\n\n*I went to the party* → *I **didn't go** to the party* (no *didn't went*)\n*She bought a book* → ***Did** she **buy** a book?* (no *did she bought*)\n\n**El fallo más habitual del tema**, y el que más se corrige en los exámenes."
            }
          ],
          preguntas: [
            { tipo: "escribe", enunciado: "Past simple de 'study'", respuesta: "studied", explicacion: "Acaba en consonante + y, así que la y se convierte en i antes de añadir -ed." },
            { tipo: "opciones", enunciado: "¿Cuál es el past simple de 'go'?", opciones: ["goed", "went", "gone"], correcta: 1, explicacion: "'Go' es irregular: went. 'Gone' es el participio, que se usa en otros tiempos." },
            { tipo: "opciones", enunciado: "Choose: 'I ___ to the cinema yesterday.'", opciones: ["go", "went", "am going"], correcta: 1, explicacion: "'Yesterday' marca pasado terminado → past simple, y 'go' es irregular: went." },
            { tipo: "opciones", enunciado: "¿Cuál es correcta?", opciones: ["She didn't went home", "She didn't go home"], correcta: 1, explicacion: "Con 'didn't', el verbo principal va en forma base: go, no went." },
            { tipo: "escribe", enunciado: "Past simple de 'buy'", respuesta: "bought", explicacion: "Es irregular. No existe 'buyed'." }
          ]
        }
,
        {
          id: "ingles-3",
          titulo: "Past continuous",
          teoria: [
            {
              bloque: 1,
              tipo: "concepto",
              titulo: "Para qué sirve",
              texto: "El **past continuous** describe una acción que **estaba ocurriendo** en un momento del pasado, sin importar cuándo empezó ni cuándo acabó.\n\n*At 8 o'clock I **was having** dinner.*\n(a las 8 estaba en mitad de la cena)\n\nEn español equivale a *«estaba haciendo»*."
            },
            {
              bloque: 1,
              tipo: "regla",
              titulo: "Cómo se forma",
              texto: "sujeto + **was / were** + verbo**-ing**\n\n`I / he / she / it` → **was**\n`you / we / they` → **were**\n\n*I was reading.*\n*They were playing.*\n\n**Negativa:** *I wasn't reading. / They weren't playing.*\n**Interrogativa:** *Was he reading? / Were they playing?*"
            },
            {
              bloque: 1,
              tipo: "regla",
              titulo: "There was / There were",
              texto: "Es el *«había»* del pasado:\n\n**There was** + singular o incontable\n*There was a car in the street.*\n*There was some milk.*\n\n**There were** + plural\n*There were three cars in the street.*\n\n**Negativa:** *There wasn't / There weren't*\n**El fallo típico:** decir *there were a car*. El verbo concuerda con lo que viene detrás, no con otra cosa."
            },
            {
              bloque: 2,
              tipo: "regla",
              titulo: "La combinación con past simple",
              texto: "Es lo que de verdad se pregunta en el examen. Se usan juntos así:\n\n**Past continuous** → la acción larga, el fondo\n**Past simple** → la acción corta que la interrumpe\n\n*I **was walking** home **when** it **started** to rain.*\n(caminar es lo largo; empezar a llover, lo corto)\n\n**While** suele ir con la acción larga → *While I was walking...*\n**When** suele ir con la corta → *...when it started to rain.*"
            },
            {
              bloque: 2,
              tipo: "truco",
              titulo: "Cómo decidir cuál va en cada hueco",
              texto: "Ante una frase con dos huecos, pregúntate: **¿cuál de las dos acciones duró más?**\n\n*She ______ (cook) when the phone ______ (ring).*\n\nCocinar dura. Sonar el teléfono es un instante.\n→ *She **was cooking** when the phone **rang**.*\n\nSi las dos son largas y ocurren a la vez, ambas van en continuous:\n*While I was studying, my brother was watching TV.*"
            },
            {
              bloque: 2,
              tipo: "regla",
              titulo: "Cuidado con la -ing",
              texto: "Al añadir `-ing` a veces cambia la escritura:\n\nAcaba en `-e` muda → se quita la `e`\n*make → making, write → writing*\n\nUna vocal + una consonante final acentuada → se **dobla** la consonante\n*run → running, swim → swimming, get → getting*\n\nAcaba en `-ie` → pasa a `-y`\n*lie → lying, die → dying*"
            }
          ],
          preguntas: [
            { bloque: 1, tipo: "opciones", nivel: 1, enunciado: "Choose: 'They ___ playing football at 5 pm.'", opciones: ["was", "were", "are"], correcta: 1, explicacion: "Con 'they' el auxiliar del past continuous es 'were'." },
            { bloque: 1, tipo: "escribe", nivel: 1, enunciado: "Completa: 'She ___ (be) watching TV.'", respuesta: "was", explicacion: "Con he, she, it el auxiliar en pasado es 'was'." },
            { bloque: 1, tipo: "opciones", nivel: 2, enunciado: "Choose: 'There ___ two books on the table.'", opciones: ["was", "were"], correcta: 1, explicacion: "'Two books' es plural, así que corresponde 'there were'." },
            { bloque: 1, tipo: "opciones", nivel: 2, enunciado: "Choose: 'There ___ a big garden behind the house.'", opciones: ["was", "were"], correcta: 0, explicacion: "'A big garden' es singular, así que va 'there was'." },
            { bloque: 1, tipo: "escribe", nivel: 2, enunciado: "Pon en negativa: 'I was sleeping.'", respuesta: "I wasn't sleeping", alternativas: ["i wasn't sleeping", "I was not sleeping", "i was not sleeping"], explicacion: "La negación se añade al auxiliar: was + not = wasn't. El verbo en -ing no cambia." },
            { bloque: 2, tipo: "opciones", nivel: 2, enunciado: "Choose: 'I ___ a shower when the doorbell rang.'", opciones: ["had", "was having", "have"], correcta: 1, explicacion: "Ducharse es la acción larga que se ve interrumpida, así que va en past continuous." },
            { bloque: 2, tipo: "opciones", nivel: 3, enunciado: "Choose: 'While she was cooking, she ___ her finger.'", opciones: ["was cutting", "cut", "cuts"], correcta: 1, explicacion: "Cortarse es un hecho instantáneo que interrumpe la acción larga, así que va en past simple." },
            { bloque: 2, tipo: "opciones", nivel: 3, enunciado: "¿Qué palabra suele acompañar a la acción larga?", opciones: ["When", "While"], correcta: 1, explicacion: "'While' introduce normalmente la acción en continuous, y 'when' la del past simple." },
            { bloque: 2, tipo: "escribe", nivel: 2, enunciado: "Escribe el gerundio (-ing) de 'run'", respuesta: "running", explicacion: "Se dobla la consonante final porque va precedida de una sola vocal y la sílaba es acentuada." },
            { bloque: 2, tipo: "escribe", nivel: 2, enunciado: "Escribe el gerundio (-ing) de 'write'", respuesta: "writing", explicacion: "Se quita la -e muda antes de añadir -ing." }
          ]
        },
        {
          id: "ingles-4",
          titulo: "Comparatives and superlatives",
          teoria: [
            {
              bloque: 1,
              tipo: "concepto",
              titulo: "Comparar dos cosas",
              texto: "Hay tres formas de comparar:\n\n**Superioridad** → *bigger **than***\n*My house is bigger than yours.*\n\n**Igualdad** → ***as** ... **as***\n*My house is as big as yours.*\n\n**Inferioridad** → ***less** ... **than***\n*My house is less big than yours.*\n\nEl **than** es obligatorio en la comparación de superioridad. Olvidarlo es el fallo más habitual."
            },
            {
              bloque: 1,
              tipo: "regla",
              titulo: "Adjetivos cortos y largos",
              texto: "**Cortos** (1 sílaba, o 2 acabadas en `-y`) → se añade `-er`\n*tall → taller, big → bigger, easy → easier*\n\n**Largos** (2 sílabas o más) → se pone `more` delante\n*expensive → more expensive*\n*interesting → more interesting*\n\n**Nunca las dos cosas a la vez.** *More bigger* está mal."
            },
            {
              bloque: 1,
              tipo: "regla",
              titulo: "Cambios de escritura",
              texto: "Acaba en `-e` → solo se añade `-r`\n*nice → nicer*\n\nUna vocal + consonante → se **dobla** la consonante\n*big → bigger, hot → hotter, thin → thinner*\n\nConsonante + `-y` → la `y` pasa a `i`\n*happy → happier, easy → easier*"
            },
            {
              bloque: 2,
              tipo: "regla",
              titulo: "El superlativo",
              texto: "Sirve para decir que algo es **el más** de un grupo. Siempre lleva **the**.\n\n**Cortos** → `the` + adjetivo + `-est`\n*the tallest, the biggest, the easiest*\n\n**Largos** → `the most` + adjetivo\n*the most expensive, the most interesting*\n\n*She is **the tallest** girl **in** the class.*\n\nOJO: se usa **in** con lugares y grupos, no *of*. *The best in the world.*"
            },
            {
              bloque: 2,
              tipo: "regla",
              titulo: "Los irregulares",
              texto: "Cuatro que hay que sabérselos de memoria porque no siguen ninguna regla:\n\n`good → better → the best`\n`bad → worse → the worst`\n`far → further → the furthest`\n`little → less → the least`\n\n*This film is **better than** the other one.*\n*It's **the best** film of the year.*\n\nNunca *gooder* ni *the goodest*."
            },
            {
              bloque: 2,
              tipo: "truco",
              titulo: "Cómo elegir en dos segundos",
              texto: "**¿Cuántas cosas se comparan?**\n\n**Dos** → comparativo, y casi siempre aparecerá `than`.\n*Peter is taller **than** John.*\n\n**Tres o más, o un grupo entero** → superlativo, y llevará `the`.\n*Peter is **the** tallest **in** the team.*\n\nLa palabra `than` es la pista definitiva: si está, es comparativo."
            }
          ],
          preguntas: [
            { bloque: 1, tipo: "escribe", nivel: 1, enunciado: "Escribe el comparativo de 'tall'", respuesta: "taller", explicacion: "Es un adjetivo corto, así que se le añade -er." },
            { bloque: 1, tipo: "opciones", nivel: 2, enunciado: "Choose: 'This book is ___ than that one.'", opciones: ["more interesting", "interestinger", "most interesting"], correcta: 0, explicacion: "'Interesting' es largo, así que se compara con 'more'. Y 'than' confirma que es comparativo." },
            { bloque: 1, tipo: "escribe", nivel: 2, enunciado: "Escribe el comparativo de 'big'", respuesta: "bigger", explicacion: "Vocal más consonante final, así que se dobla la g antes de -er." },
            { bloque: 1, tipo: "escribe", nivel: 2, enunciado: "Escribe el comparativo de 'happy'", respuesta: "happier", explicacion: "Acaba en consonante más -y, así que la y se convierte en i." },
            { bloque: 1, tipo: "opciones", nivel: 2, enunciado: "¿Cuál es correcta?", opciones: ["He is more taller than me", "He is taller than me"], correcta: 1, explicacion: "No se pueden usar 'more' y '-er' a la vez. Con adjetivo corto basta con -er." },
            { bloque: 2, tipo: "escribe", nivel: 1, enunciado: "Escribe el superlativo de 'good' (con the)", respuesta: "the best", alternativas: ["best"], explicacion: "Es irregular: good, better, the best." },
            { bloque: 2, tipo: "opciones", nivel: 2, enunciado: "Choose: 'It's ___ film I've ever seen.'", opciones: ["the worse", "the worst", "worse"], correcta: 1, explicacion: "El superlativo de 'bad' es 'the worst'. 'Worse' es el comparativo." },
            { bloque: 2, tipo: "opciones", nivel: 2, enunciado: "Choose: 'She is the tallest ___ the class.'", opciones: ["of", "in", "from"], correcta: 1, explicacion: "Con lugares y grupos, el superlativo se acompaña de 'in'." },
            { bloque: 2, tipo: "escribe", nivel: 2, enunciado: "Escribe el superlativo de 'expensive' (con the)", respuesta: "the most expensive", alternativas: ["most expensive"], explicacion: "Es un adjetivo largo, así que se usa 'the most' delante." },
            { bloque: 2, tipo: "opciones", nivel: 3, enunciado: "Si en una frase aparece 'than', ¿qué estructura toca?", opciones: ["Comparativo", "Superlativo"], correcta: 0, explicacion: "'Than' solo aparece comparando dos elementos. El superlativo lleva 'the' y no lleva 'than'." }
          ]
        },
        {
          id: "ingles-5",
          titulo: "Countable, uncountable & quantifiers",
          teoria: [
            {
              bloque: 1,
              tipo: "concepto",
              titulo: "Contables e incontables",
              texto: "**Countable** → se pueden contar y tienen plural.\n*one book, two books · an apple, three apples*\n\n**Uncountable** → no se pueden contar de uno en uno y **no tienen plural**.\n*water, milk, money, bread, rice, information, music*\n\n**El fallo típico en español:** *informations*, *moneys*, *advices*. No existen. Siempre en singular."
            },
            {
              bloque: 1,
              tipo: "regla",
              titulo: "A / an / some",
              texto: "**a / an** → solo con contables en singular.\n*a book, an apple, an hour*\n(`an` va delante de sonido vocálico)\n\n**some** → con plurales e incontables, en **afirmativa**.\n*some books, some water*\n\n**any** → con plurales e incontables, en **negativa e interrogativa**.\n*I haven't got any money.*\n*Have you got any brothers?*"
            },
            {
              bloque: 1,
              tipo: "regla",
              titulo: "Cómo medir lo incontable",
              texto: "Como no puedes decir *two waters*, se usa un recipiente o una unidad delante:\n\n*a **bottle of** water*\n*a **glass of** milk*\n*a **piece of** cheese / of information*\n*a **slice of** bread*\n*a **kilo of** rice*\n\nEso sí se puede pluralizar: *two bottles of water*."
            },
            {
              bloque: 2,
              tipo: "regla",
              titulo: "Much / many / a lot of",
              texto: "**many** → con **contables**\n*How many books?*\n\n**much** → con **incontables**\n*How much water?*\n\n**a lot of** → con los dos, y es la que se prefiere en **afirmativa**\n*I have a lot of books. / I have a lot of money.*\n\nUna regla práctica: *much* y *many* aparecen sobre todo en **preguntas y negativas**; en afirmativa se usa *a lot of*."
            },
            {
              bloque: 2,
              tipo: "regla",
              titulo: "A few / a little",
              texto: "**a few** → *unos pocos*, con **contables**\n*a few friends, a few days*\n\n**a little** → *un poco*, con **incontables**\n*a little water, a little time*\n\nY sin el artículo cambia el sentido a algo negativo:\n***few** friends* → pocos amigos, casi ninguno\n***little** time* → poco tiempo, casi nada"
            },
            {
              bloque: 2,
              tipo: "truco",
              titulo: "La prueba de los dos segundos",
              texto: "Ante cualquier duda, prueba a poner un número delante:\n\n*two books* → suena bien → **countable** → many, a few, some/any + plural\n*two waters* → suena mal → **uncountable** → much, a little, some/any en singular\n\nCon eso resuelves prácticamente todos los ejercicios del tema."
            }
          ],
          preguntas: [
            { bloque: 1, tipo: "opciones", nivel: 1, enunciado: "¿Cuál de estas palabras es uncountable?", opciones: ["book", "water", "apple"], correcta: 1, explicacion: "No se puede decir 'two waters'. El agua se mide, no se cuenta de una en una." },
            { bloque: 1, tipo: "opciones", nivel: 2, enunciado: "Choose: 'I haven't got ___ money.'", opciones: ["some", "any", "a"], correcta: 1, explicacion: "Es una frase negativa, así que corresponde 'any'." },
            { bloque: 1, tipo: "opciones", nivel: 1, enunciado: "Choose: 'I'd like ___ apple, please.'", opciones: ["a", "an", "some"], correcta: 1, explicacion: "'Apple' empieza por sonido vocálico, así que lleva 'an'." },
            { bloque: 1, tipo: "opciones", nivel: 2, enunciado: "¿Cuál es correcta?", opciones: ["I need two informations", "I need two pieces of information"], correcta: 1, explicacion: "'Information' es incontable y no tiene plural. Se mide con 'pieces of'." },
            { bloque: 1, tipo: "escribe", nivel: 2, enunciado: "Completa: 'There is ___ milk in the fridge.' (afirmativa)", respuesta: "some", explicacion: "En afirmativa, con incontables, se usa 'some'." },
            { bloque: 2, tipo: "opciones", nivel: 1, enunciado: "Choose: 'How ___ students are there?'", opciones: ["much", "many"], correcta: 1, explicacion: "'Students' es contable en plural, así que va 'many'." },
            { bloque: 2, tipo: "opciones", nivel: 1, enunciado: "Choose: 'How ___ sugar do you want?'", opciones: ["much", "many"], correcta: 0, explicacion: "'Sugar' es incontable, así que corresponde 'much'." },
            { bloque: 2, tipo: "opciones", nivel: 2, enunciado: "Choose: 'I have ___ friends in Madrid.' (afirmativa, muchos)", opciones: ["much", "a lot of", "a little"], correcta: 1, explicacion: "En afirmativa se prefiere 'a lot of', y además sirve con contables e incontables." },
            { bloque: 2, tipo: "opciones", nivel: 2, enunciado: "Choose: 'Can I have ___ water, please?'", opciones: ["a few", "a little"], correcta: 1, explicacion: "'Water' es incontable, así que le corresponde 'a little'." },
            { bloque: 2, tipo: "opciones", nivel: 3, enunciado: "¿Qué diferencia hay entre 'a few friends' y 'few friends'?", opciones: ["Ninguna", "'A few' es positivo (unos cuantos) y 'few' negativo (casi ninguno)", "'Few' es plural y 'a few' singular"], correcta: 1, explicacion: "El artículo cambia el matiz por completo: 'a few' suena a suficiente y 'few' a escaso." }
          ]
        }
      ]
    },

    /* ===================================================================
       FÍSICA Y QUÍMICA
       =================================================================== */
    {
      id: "fyq",
      nombre: "Física y Química",
      temas: [
        {
          id: "fyq-1",
          titulo: "La materia y sus estados",
          teoria: [
            {
              tipo: "concepto",
              titulo: "Qué es la materia",
              texto: "**Materia** es todo lo que tiene masa y ocupa un volumen.\n\nEste año se estudia con la **teoría cinético-molecular**: toda la materia está formada por partículas diminutas que se mueven constantemente. Lo que cambia entre un estado y otro es **cuánto se mueven** y **cómo de juntas están**."
            },
            {
              tipo: "regla",
              titulo: "Los tres estados",
              texto: "**Sólido** → partículas muy juntas, solo vibran en su sitio.\nForma fija, volumen fijo.\n\n**Líquido** → partículas juntas pero pueden deslizarse.\nForma variable (se adapta al recipiente), volumen fijo.\n\n**Gas** → partículas muy separadas, se mueven libres y rápido.\nForma variable, volumen variable. Se puede comprimir."
            },
            {
              tipo: "regla",
              titulo: "Los cambios de estado",
              texto: "Al **dar calor** (las partículas se mueven más):\nsólido → líquido = **fusión**\nlíquido → gas = **vaporización**\nsólido → gas directamente = **sublimación**\n\nAl **quitar calor**:\ngas → líquido = **condensación**\nlíquido → sólido = **solidificación**\ngas → sólido directamente = **sublimación inversa**"
            },
            {
              tipo: "truco",
              titulo: "El detalle que se pregunta en el examen",
              texto: "**Durante un cambio de estado, la temperatura NO sube.**\n\nEl agua hirviendo se queda en `100 ºC` por mucho que le sigas dando fuego. Ese calor no se usa en calentar: se usa en separar las partículas.\n\nEn una gráfica de calentamiento eso se ve como un **tramo horizontal**. Si te preguntan qué pasa ahí, la respuesta es: está cambiando de estado."
            }
          ],
          preguntas: [
            { tipo: "opciones", enunciado: "¿Qué estado tiene volumen fijo pero forma variable?", opciones: ["Sólido", "Líquido", "Gas"], correcta: 1, explicacion: "El líquido se adapta a la forma del recipiente, pero la cantidad de espacio que ocupa no cambia." },
            { tipo: "escribe", enunciado: "¿Cómo se llama el paso de líquido a sólido?", respuesta: "solidificación", alternativas: ["solidificacion"], explicacion: "Se quita calor, las partículas se frenan y quedan fijas en su posición." },
            { tipo: "opciones", enunciado: "Mientras el hielo se está fundiendo, la temperatura...", opciones: ["Sube poco a poco", "Se mantiene constante", "Baja"], correcta: 1, explicacion: "Todo el calor que entra se emplea en romper la estructura del sólido, no en subir la temperatura. Por eso se mantiene en 0 ºC." },
            { tipo: "opciones", enunciado: "¿Cuál de los tres estados se puede comprimir con facilidad?", opciones: ["Sólido", "Líquido", "Gas"], correcta: 2, explicacion: "En un gas hay mucho espacio vacío entre partículas, así que se pueden juntar más." },
            { tipo: "escribe", enunciado: "¿Cómo se llama el paso de gas a líquido?", respuesta: "condensación", alternativas: ["condensacion"], explicacion: "Es lo que ocurre en el espejo del baño al ducharte: el vapor se enfría y se convierte en gotas." },
            { tipo: "opciones", enunciado: "Según la teoría cinético-molecular, ¿qué diferencia a un sólido de un gas?", opciones: ["El tipo de partículas", "Cuánto se mueven y cómo de juntas están", "El color"], correcta: 1, explicacion: "Las partículas pueden ser las mismas (el agua es agua en hielo, líquida o vapor). Lo que cambia es su movimiento y su separación." }
          ]
        },
        {
          id: "fyq-2",
          titulo: "Magnitudes y método científico",
          teoria: [
            {
              tipo: "concepto",
              titulo: "Magnitud y unidad",
              texto: "Una **magnitud** es todo lo que se puede medir: longitud, masa, tiempo, temperatura, volumen.\n\nEl color o el sabor **no son magnitudes**: no se pueden medir con un número.\n\nToda medida se escribe con **número + unidad**. Decir 'mide 5' no significa nada. `5 m` sí."
            },
            {
              tipo: "regla",
              titulo: "Unidades del Sistema Internacional",
              texto: "Longitud → **metro** (`m`)\nMasa → **kilogramo** (`kg`)\nTiempo → **segundo** (`s`)\nTemperatura → **kelvin** (`K`)\n\nOJO con dos confusiones típicas:\n**Masa no es peso.** La masa se mide en kg; el peso es una fuerza y se mide en newtons.\n**El volumen** no es magnitud fundamental: se deriva de la longitud (`m³`), aunque en el día a día usemos litros."
            },
            {
              tipo: "regla",
              titulo: "Los pasos del método científico",
              texto: "**1. Observación** → te fijas en algo que ocurre.\n**2. Hipótesis** → propones una explicación posible.\n**3. Experimentación** → diseñas una prueba para comprobarla.\n**4. Análisis de resultados** → mides y comparas los datos.\n**5. Conclusión** → la hipótesis se confirma o se descarta.\n\nUna hipótesis que no se puede comprobar con un experimento no sirve para la ciencia."
            },
            {
              tipo: "truco",
              titulo: "Cambiar de unidad sin liarse",
              texto: "En la escalera de unidades, cada escalón es `×10`:\n\n`km → hm → dam → m → dm → cm → mm`\n\n**Bajas** (a unidad más pequeña) → **multiplicas**\n**Subes** (a unidad más grande) → **divides**\n\nDe `m` a `cm` bajas 2 escalones → `×100`\n`3 m = 300 cm`\n\nDe `g` a `kg` subes 3 escalones → `:1000`\n`2500 g = 2,5 kg`"
            }
          ],
          preguntas: [
            { tipo: "opciones", enunciado: "¿Cuál de estas NO es una magnitud?", opciones: ["La masa", "El olor", "El tiempo"], correcta: 1, explicacion: "El olor no se puede expresar con un número y una unidad, así que no es una magnitud física." },
            { tipo: "opciones", enunciado: "¿Cuál es la unidad de masa en el Sistema Internacional?", opciones: ["El gramo", "El kilogramo", "El newton"], correcta: 1, explicacion: "La unidad fundamental es el kilogramo. El newton es la unidad de fuerza, que es lo que mide el peso." },
            { tipo: "escribe", enunciado: "¿Cuántos centímetros son 4 metros? Escribe solo el número.", respuesta: "400", explicacion: "De metros a centímetros bajas 2 escalones, así que multiplicas por 100." },
            { tipo: "escribe", enunciado: "¿Cuántos kilogramos son 3500 gramos? Escribe solo el número.", respuesta: "3,5", alternativas: ["3.5"], explicacion: "De gramos a kilogramos subes 3 escalones, así que divides entre 1000." },
            { tipo: "opciones", enunciado: "¿Qué paso del método científico va justo después de la hipótesis?", opciones: ["La conclusión", "La experimentación", "La observación"], correcta: 1, explicacion: "Una vez propuesta la explicación, hay que diseñar un experimento que permita comprobarla." }
          ]
        }
,
        {
          id: "fyq-3",
          titulo: "Mezclas y disoluciones",
          teoria: [
            {
              tipo: "concepto",
              titulo: "Sustancia pura o mezcla",
              texto: "**Sustancia pura** → un solo tipo de materia, con propiedades fijas. El agua destilada, el oxígeno, el hierro.\n\n**Mezcla** → dos o más sustancias juntas que **no reaccionan** entre sí. Cada una conserva sus propiedades y se pueden volver a separar por medios físicos.\n\nEl aire es una mezcla. El agua del grifo también (lleva sales disueltas). El agua destilada no."
            },
            {
              tipo: "regla",
              titulo: "Homogénea o heterogénea",
              texto: "**Heterogénea** → se distinguen los componentes a simple vista o con microscopio.\nAgua con aceite, una ensalada, arena con limaduras de hierro.\n\n**Homogénea** → tiene el mismo aspecto en todos sus puntos, no puedes ver los componentes.\nAgua con sal disuelta, el aire, el acero.\n\nA las mezclas homogéneas se les llama **disoluciones**."
            },
            {
              tipo: "concepto",
              titulo: "Soluto, disolvente y concentración",
              texto: "En una disolución:\n**Soluto** → lo que se disuelve, y está en menor cantidad. (la sal)\n**Disolvente** → lo que disuelve, y está en mayor cantidad. (el agua)\n**Disolución** → la suma de los dos.\n\nLa **concentración** dice cuánto soluto hay:\n\n`concentración = masa de soluto / volumen de disolución`\n\nSe suele expresar en `g/L`. Cuanto más soluto en el mismo volumen, más **concentrada**."
            },
            {
              tipo: "regla",
              titulo: "Cómo separar una mezcla",
              texto: "El método depende de **en qué se diferencian** los componentes:\n\n**Filtración** → sólido insoluble en un líquido. *(arena y agua)*\n**Decantación** → dos líquidos que no se mezclan, o un sólido que se posa. *(agua y aceite)*\n**Destilación** → líquidos con distinta temperatura de ebullición. *(agua y alcohol)*\n**Cristalización o evaporación** → sólido disuelto en un líquido. *(sal del agua de mar)*\n**Imantación** → uno de los componentes es magnético. *(hierro y arena)*\n\nTodos son métodos **físicos**: no cambian las sustancias, solo las separan."
            },
            {
              tipo: "truco",
              titulo: "Cómo elegir el método en el examen",
              texto: "Pregúntate: **¿el sólido está disuelto o no?**\n\n**No está disuelto** (lo ves flotando o en el fondo) → **filtración**\n**Sí está disuelto** (el líquido está transparente) → **evaporación o cristalización**\n\nY si son dos líquidos:\n**¿Se mezclan?** No → **decantación**. Sí → **destilación**.\n\nCon esas dos preguntas aciertas casi todos los casos que te van a poner."
            }
          ],
          preguntas: [
            { tipo: "opciones", nivel: 1, enunciado: "¿Qué es el agua del mar?", opciones: ["Una sustancia pura", "Una mezcla homogénea", "Una mezcla heterogénea"], correcta: 1, explicacion: "Lleva sales disueltas que no se ven a simple vista, así que es una mezcla homogénea, es decir, una disolución." },
            { tipo: "opciones", nivel: 1, enunciado: "En agua con azúcar, ¿cuál es el soluto?", opciones: ["El agua", "El azúcar", "Los dos"], correcta: 1, explicacion: "El soluto es lo que se disuelve y está en menor cantidad: el azúcar. El agua es el disolvente." },
            { tipo: "opciones", nivel: 2, enunciado: "¿Cómo separarías arena mezclada con agua?", opciones: ["Destilación", "Filtración", "Imantación"], correcta: 1, explicacion: "La arena no se disuelve, así que queda retenida en el filtro mientras el agua pasa." },
            { tipo: "opciones", nivel: 2, enunciado: "¿Cómo separarías la sal disuelta en agua?", opciones: ["Filtración", "Evaporación", "Decantación"], correcta: 1, explicacion: "Al estar disuelta, la sal atraviesa cualquier filtro. Hay que evaporar el agua para que la sal quede en el fondo." },
            { tipo: "opciones", nivel: 2, enunciado: "El aceite y el agua se separan mediante...", opciones: ["Decantación", "Destilación", "Cristalización"], correcta: 0, explicacion: "Son dos líquidos que no se mezclan y tienen distinta densidad, así que se separan con un embudo de decantación." },
            { tipo: "escribe", nivel: 3, enunciado: "Disuelves 30 g de sal en agua hasta tener 2 L de disolución. ¿Cuál es la concentración en g/L? Escribe solo el número.", respuesta: "15", explicacion: "Concentración = masa de soluto / volumen = 30 / 2 = 15 g/L." },
            { tipo: "opciones", nivel: 3, enunciado: "¿Por qué los métodos de separación se llaman físicos?", opciones: ["Porque usan máquinas", "Porque las sustancias no cambian, solo se separan", "Porque se estudian en Física"], correcta: 1, explicacion: "En una mezcla cada sustancia conserva sus propiedades. Separarlas no crea sustancias nuevas, a diferencia de una reacción química." },
            { tipo: "opciones", nivel: 2, enunciado: "¿Cuál de estas es una sustancia pura?", opciones: ["El aire", "El agua destilada", "La leche"], correcta: 1, explicacion: "El agua destilada es solo agua. El aire y la leche son mezclas de varias sustancias." },
            { tipo: "opciones", nivel: 3, enunciado: "Tienes limaduras de hierro mezcladas con serrín. ¿Qué método usas?", opciones: ["Imantación", "Filtración", "Destilación"], correcta: 0, explicacion: "El hierro es magnético y el serrín no, así que un imán separa uno del otro. Es la diferencia que hay que aprovechar." }
          ]
        },
        {
          id: "fyq-4",
          titulo: "Las leyes de los gases",
          teoria: [
            {
              tipo: "concepto",
              titulo: "Qué es la presión de un gas",
              texto: "Las partículas de un gas se mueven a gran velocidad y **chocan constantemente contra las paredes** del recipiente. Esos choques son la **presión**.\n\nLa presión sube si:\n· hay **más choques** (menos espacio, o más partículas)\n· los choques son **más fuertes** (más temperatura, partículas más rápidas)\n\nCon esta idea se entienden las tres leyes sin memorizarlas a ciegas."
            },
            {
              tipo: "regla",
              titulo: "Ley de Boyle-Mariotte",
              texto: "**A temperatura constante**, presión y volumen son **inversamente proporcionales**.\n\n`P₁ · V₁ = P₂ · V₂`\n\nSi reduces el volumen a la mitad, la presión se duplica: las partículas tienen menos sitio, chocan más veces contra las paredes.\n\nEs lo que notas al tapar una jeringuilla y empujar el émbolo."
            },
            {
              tipo: "regla",
              titulo: "Ley de Charles y ley de Gay-Lussac",
              texto: "**Charles** — a presión constante, volumen y temperatura son **directamente proporcionales**:\n`V₁/T₁ = V₂/T₂`\nAl calentar un globo, se hincha.\n\n**Gay-Lussac** — a volumen constante, presión y temperatura son **directamente proporcionales**:\n`P₁/T₁ = P₂/T₂`\nPor eso un aerosol no se debe tirar al fuego: el volumen no puede crecer, así que sube la presión hasta reventar."
            },
            {
              tipo: "truco",
              titulo: "La temperatura SIEMPRE en kelvin",
              texto: "**Este es el fallo que más suspende este tema.**\n\nEn las leyes de los gases la temperatura tiene que ir en **kelvin**, nunca en grados centígrados.\n\n`K = ºC + 273`\n\n`25 ºC = 298 K`\n`0 ºC = 273 K`\n\nSi metes 25 en vez de 298, el resultado sale disparatado. En Boyle no hace falta porque la temperatura no aparece, pero en Charles y Gay-Lussac es obligatorio."
            },
            {
              tipo: "ejemplo",
              titulo: "Ejercicio resuelto",
              texto: "Un gas ocupa `4 L` a `2 atm`. Si la presión sube a `8 atm` sin cambiar la temperatura, ¿qué volumen ocupa?\n\n**1.** La temperatura no cambia → es **Boyle**: `P₁·V₁ = P₂·V₂`\n\n**2.** Sustituyo:\n`2 · 4 = 8 · V₂`\n`8 = 8 · V₂`\n\n**3.** Despejo:\n`V₂ = 1 L`\n\n**4. ¿Tiene sentido?** He multiplicado la presión por 4, así que el volumen debe dividirse entre 4: de 4 L a 1 L. Correcto.\n\nEse último paso —comprobar si el resultado es lógico— te evita entregar disparates."
            }
          ],
          preguntas: [
            { tipo: "opciones", nivel: 1, enunciado: "Según la ley de Boyle, si reduces el volumen de un gas a la mitad (a temperatura constante), la presión...", opciones: ["Se reduce a la mitad", "Se duplica", "No cambia"], correcta: 1, explicacion: "Presión y volumen son inversamente proporcionales: al haber menos espacio, las partículas chocan el doble de veces contra las paredes." },
            { tipo: "escribe", nivel: 1, enunciado: "¿Cuántos kelvin son 27 ºC? Escribe solo el número.", respuesta: "300", explicacion: "K = ºC + 273, así que 27 + 273 = 300 K." },
            { tipo: "opciones", nivel: 2, enunciado: "Al calentar un globo cerrado, este se hincha. ¿Qué ley lo explica?", opciones: ["Boyle-Mariotte", "Charles", "Gay-Lussac"], correcta: 1, explicacion: "La presión se mantiene (la atmosférica) y lo que cambian son volumen y temperatura: esa es la ley de Charles." },
            { tipo: "escribe", nivel: 2, enunciado: "Un gas ocupa 6 L a 1 atm. A temperatura constante, ¿qué volumen ocupa a 3 atm? Escribe solo el número de litros.", respuesta: "2", explicacion: "Boyle: 1 · 6 = 3 · V₂, así que V₂ = 2 L. Al triplicar la presión, el volumen se divide entre tres." },
            { tipo: "opciones", nivel: 3, enunciado: "¿Por qué no se debe tirar un aerosol al fuego?", opciones: ["Porque el metal se funde", "Porque sube la temperatura y, al no poder cambiar el volumen, sube la presión", "Porque el gas se convierte en líquido"], correcta: 1, explicacion: "Es la ley de Gay-Lussac: con el volumen fijo del bote, subir la temperatura dispara la presión hasta que revienta." },
            { tipo: "opciones", nivel: 2, enunciado: "En la ley de Charles, ¿en qué unidad hay que poner la temperatura?", opciones: ["Grados centígrados", "Kelvin", "Da igual"], correcta: 1, explicacion: "Siempre en kelvin. Usar centígrados da resultados sin sentido, y es el error más frecuente del tema." },
            { tipo: "opciones", nivel: 3, enunciado: "¿Qué magnitud se mantiene constante en la ley de Gay-Lussac?", opciones: ["La presión", "El volumen", "La temperatura"], correcta: 1, explicacion: "Gay-Lussac relaciona presión y temperatura en un recipiente rígido, es decir, con el volumen fijo." },
            { tipo: "opciones", nivel: 2, enunciado: "Desde la teoría cinética, ¿por qué aumenta la presión al calentar un gas?", opciones: ["Porque hay más partículas", "Porque las partículas se mueven más rápido y chocan con más fuerza", "Porque las partículas se hacen más grandes"], correcta: 1, explicacion: "El calor aumenta la velocidad de las partículas. Ni su número ni su tamaño cambian." },
            { tipo: "escribe", nivel: 3, enunciado: "Un gas está a 2 atm y 300 K en un recipiente rígido. Si la temperatura sube a 600 K, ¿cuál es la presión en atm? Escribe solo el número.", respuesta: "4", explicacion: "Gay-Lussac: P₁/T₁ = P₂/T₂, o sea 2/300 = P₂/600. Al duplicar la temperatura en kelvin, la presión se duplica: 4 atm." }
          ]
        },
        {
          id: "fyq-5",
          titulo: "El átomo y la tabla periódica",
          teoria: [
            {
              tipo: "concepto",
              titulo: "Las tres partículas",
              texto: "Un átomo tiene dos zonas:\n\n**Núcleo** → diminuto, pero concentra casi toda la masa. Ahí están:\n· **Protones** → carga **positiva** (+)\n· **Neutrones** → **sin** carga\n\n**Corteza** → el espacio de alrededor, donde se mueven:\n· **Electrones** → carga **negativa** (−), masa casi despreciable\n\nEn un átomo **neutro** hay tantos protones como electrones, así que las cargas se anulan."
            },
            {
              tipo: "regla",
              titulo: "Número atómico y número másico",
              texto: "**Número atómico (Z)** = número de **protones**.\nEs el carné de identidad del elemento: si cambia Z, ya es otro elemento distinto.\n\n**Número másico (A)** = protones + neutrones.\nEs lo que hay en el núcleo.\n\nDe aquí sale la fórmula que más se usa:\n\n`neutrones = A − Z`\n\nY en un átomo neutro: `electrones = protones = Z`"
            },
            {
              tipo: "regla",
              titulo: "Iones e isótopos",
              texto: "**Ion** → un átomo que ha ganado o perdido **electrones**, así que deja de ser neutro.\n· **Catión** (+) → ha **perdido** electrones\n· **Anión** (−) → ha **ganado** electrones\n\n**Isótopos** → átomos del mismo elemento con **distinto número de neutrones**. Mismo Z, distinto A.\n\n**No los confundas:** los iones cambian electrones, los isótopos cambian neutrones. Ni unos ni otros cambian los protones, porque entonces sería otro elemento."
            },
            {
              tipo: "concepto",
              titulo: "La tabla periódica",
              texto: "Los elementos están ordenados por **número atómico creciente**.\n\n**Grupos** → las 18 columnas. Los elementos de un mismo grupo tienen propiedades parecidas.\n**Periodos** → las 7 filas.\n\nA grandes rasgos: **metales** a la izquierda y en el centro, **no metales** a la derecha, y los **gases nobles** en la última columna, que casi no reaccionan con nada."
            },
            {
              tipo: "truco",
              titulo: "El ejercicio típico, paso a paso",
              texto: "*«El sodio tiene Z = 11 y A = 23. Di cuántos protones, neutrones y electrones tiene.»*\n\n**Protones** = Z = `11`\n**Electrones** = 11 (es neutro, no dice lo contrario)\n**Neutrones** = A − Z = `23 − 11 = 12`\n\nSiempre en ese orden. Y si el enunciado te da un ion, como `Na⁺`, entonces quita un electrón: quedarían 10.\n\nProtones y neutrones **nunca** cambian por ser ion."
            }
          ],
          preguntas: [
            { tipo: "opciones", nivel: 1, enunciado: "¿Qué partícula tiene carga negativa?", opciones: ["El protón", "El neutrón", "El electrón"], correcta: 2, explicacion: "El electrón es negativo, el protón positivo y el neutrón no tiene carga." },
            { tipo: "opciones", nivel: 1, enunciado: "¿Dónde están los protones y los neutrones?", opciones: ["En la corteza", "En el núcleo", "Repartidos por todo el átomo"], correcta: 1, explicacion: "Los dos están en el núcleo. Solo los electrones se mueven por la corteza." },
            { tipo: "escribe", nivel: 2, enunciado: "Un átomo tiene Z = 8 y A = 16. ¿Cuántos neutrones tiene? Escribe solo el número.", respuesta: "8", explicacion: "Neutrones = A − Z = 16 − 8 = 8." },
            { tipo: "escribe", nivel: 1, enunciado: "Un átomo neutro tiene 17 protones. ¿Cuántos electrones tiene? Escribe solo el número.", respuesta: "17", explicacion: "En un átomo neutro hay tantos electrones como protones, para que las cargas se anulen." },
            { tipo: "opciones", nivel: 2, enunciado: "Un átomo que ha perdido electrones se llama...", opciones: ["Anión", "Catión", "Isótopo"], correcta: 1, explicacion: "Al perder cargas negativas queda con carga positiva: es un catión." },
            { tipo: "opciones", nivel: 3, enunciado: "Dos isótopos del mismo elemento se diferencian en...", opciones: ["El número de protones", "El número de neutrones", "El número de electrones"], correcta: 1, explicacion: "Mismo Z (mismos protones) pero distinto A, porque tienen distinto número de neutrones. Si cambiaran los protones sería otro elemento." },
            { tipo: "opciones", nivel: 2, enunciado: "¿Qué indica el número atómico Z?", opciones: ["Los protones", "Los neutrones", "Protones más neutrones"], correcta: 0, explicacion: "Z es el número de protones, y es lo que identifica al elemento. Protones más neutrones es el número másico A." },
            { tipo: "opciones", nivel: 3, enunciado: "¿Cómo están ordenados los elementos en la tabla periódica?", opciones: ["Por orden alfabético", "Por número atómico creciente", "Por masa, de menor a mayor"], correcta: 1, explicacion: "El criterio es el número atómico creciente. Los elementos de una misma columna comparten propiedades." },
            { tipo: "escribe", nivel: 3, enunciado: "El ion Na⁺ procede de un átomo con Z = 11. ¿Cuántos electrones tiene el ion? Escribe solo el número.", respuesta: "10", explicacion: "El átomo neutro tenía 11 electrones. Al ser un catión con carga +1, ha perdido uno: quedan 10. Los 11 protones no cambian." },
            { tipo: "opciones", nivel: 2, enunciado: "¿Cómo se llaman las columnas de la tabla periódica?", opciones: ["Periodos", "Grupos", "Series"], correcta: 1, explicacion: "Las columnas son los grupos (hay 18) y las filas son los periodos (hay 7)." }
          ]
        }
      ]
    }

  ]
};
