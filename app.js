const courseData = [
    {
        id: 'intro',
        category: 'Inicios',
        title: '¡Bienvenido al Mundo de JavaScript!',
        content: `
            <p>¡Hola! Estás a punto de dar tu primer paso en uno de los lenguajes de programación más populares y poderosos del mundo: <strong>JavaScript</strong>.</p>
            
            <h3>La Trinidad de la Web</h3>
            <p>Para entender dónde encaja JavaScript, imagina que estás construyendo una casa:</p>
            <ul>
                <li><strong>HTML</strong> es la estructura y los cimientos (las paredes, el techo, las puertas).</li>
                <li><strong>CSS</strong> es el diseño y la decoración (la pintura, las alfombras, dónde van los muebles).</li>
                <li><strong>JavaScript</strong> es la electricidad, la fontanería y los electrodomésticos. ¡Es lo que hace que la casa <strong>tome vida y sea interactiva</strong>!</li>
            </ul>
            
            <h3>¿Qué hace a JavaScript tan especial?</h3>
            <p>Creado originalmente en 1995 en tan solo 10 días, JavaScript ha evolucionado hasta convertirse en el rey indiscutible de la web. Hoy en día no solo funciona en tu navegador web, sino que también se utiliza para crear:</p>
            <ul>
                <li>Aplicaciones móviles (con herramientas como React Native o Ionic).</li>
                <li>Servidores robustos y bases de datos (con Node.js).</li>
                <li>Videojuegos, aplicaciones de escritorio e incluso para programar robots.</li>
            </ul>

            <h3>¿Cómo funcionará este curso?</h3>
            <p>La magia de aprender JavaScript es que <strong>ya vive en tu navegador</strong> (Google Chrome, Firefox, Edge, Safari...). No necesitas instalar ningún programa complicado para empezar.</p>
            <p>En este curso a tu derecha (o debajo en móviles) tendrás siempre disponible una <strong>Consola Interactiva</strong>. Será tu campo de pruebas, donde verás cómo el código cobra vida instantáneamente.</p>
            
            <p>💡 <em>Tu primera misión: Observa el código en la consola, dale al botón "Ejecutar Código" y mira qué sucede.</em></p>

            <hr style="padding: 1rem 0; font-size: 1.2rem; font-weight: bold; margin-top: 1rem; border-top: 1px solid var(--border-subtle); border-bottom: none; border-left: none; border-right: none;" />
            <h3>📖 Glosario del Principiante</h3>
            <ul>
                <li><strong>Consola (Console):</strong> Es la "pantalla de texto" donde la computadora escupe mensajes o errores. Es la forma más básica en la que el código se comunica contigo.</li>
                <li><strong>Sintaxis:</strong> Son las "reglas de ortografía" del lenguaje de programación. Si escribes mal una palabra o te falta unas comillas, la computadora no lo entenderá y te dará un error de sintaxis.</li>
                <li><strong><code>console.log()</code>:</strong> Instrucción fundamental en JavaScript que le dice a la computadora: <em>"Imprime este mensaje en la consola"</em>. Todo lo que pongas entre los paréntesis <code>()</code> se mostrará allí.</li>
            </ul>
        `,
        codeRaw: `// Tu primera instrucción en JavaScript
// 'console.log' es la herramienta más básica para comunicarnos con la computadora

console.log("¡Hola, Mundo!");
console.log("¡Estoy listo para dominar JavaScript!");

// Intenta cambiar los textos entre las comillas de arriba
// y vuelve a ejecutar el código.`,
        codeFormatted: `<span class="code-comment">// Tu primera instrucción en JavaScript</span><br/><span class="code-comment">// 'console.log' es la herramienta más básica para comunicarnos con la computadora</span><br/><br/><span class="code-keyword">console</span>.log(<span class="code-string">"¡Hola, Mundo!"</span>);<br/><span class="code-keyword">console</span>.log(<span class="code-string">"¡Estoy listo para dominar JavaScript!"</span>);<br/><br/><span class="code-comment">// Intenta cambiar los textos entre las comillas de arriba</span><br/><span class="code-comment">// y vuelve a ejecutar el código.</span>`,
        quiz: [{ q: '¿Qué hace exactamente la instrucción console.log()?', options: ['Abre una consola de comandos nueva', 'Imprime un mensaje visible en la consola', 'Cambia el color de la página web temporalmente'], correct: 1 }],
        challenge: {
            instruction: "<strong>Reto:</strong> Escribe un <code>console.log()</code> extra abajo del código existente que imprima exactamente la frase <code>JS Academy</code>.",
            validator: (code) => /console\.log\(\s*['"`]JS Academy['"`]\s*\)/i.test(code)
        }
    },
    {
        id: 'ide_setup',
        category: 'Inicios',
        title: 'Preparando tu Entorno Local (IDE)',
        content: `
            <p>Aunque en este curso puedes programar directamente en el navegador, en el mundo real los desarrolladores utilizan un <strong>IDE (Entorno de Desarrollo Integrado)</strong> o un Editor de Código.</p>
            <p>El rey indiscutible para desarrollo web moderno es <strong>Visual Studio Code (VS Code)</strong>.</p>
            <h3>Guía rápida de instalación:</h3>
            <ol>
                <li>Ve a la página oficial: <a href="https://code.visualstudio.com/" target="_blank">code.visualstudio.com</a> y descárgalo para tu sistema operativo.</li>
                <li>Instálalo como cualquier otro programa.</li>
                <li>Abre VS Code y crea una nueva carpeta en tu computadora (ej. <code>mi_proyecto</code>).</li>
                <li>Dentro, crea un archivo llamado <code>app.js</code> y pega el código que quieras probar.</li>
                <li>💡 <strong>Tip Pro:</strong> Instala la extensión <em>"Live Server"</em> en VS Code para ver tus cambios al instante cuando vincules tu JS a un archivo HTML.</li>
            </ol>
            <p><strong>¿Has copiado código de aquí?</strong> Da clic en el botón <span style="font-size:0.9em; border:1px solid #cecece50; padding:2px 5px; border-radius:4px; font-weight:bold;">Copiar</span> de arriba y pégalo directamente en tu editor local para practicar.</p>
        `,
        codeRaw: `// Ejemplo para probar en tu nuevo VS Code:
function saludarLocal() {
    console.log("¡He configurado mi entorno local con éxito!");
    console.log("Ahora puedo escribir código en mi propia computadora.");
}

saludarLocal();`,
        codeFormatted: `<span class="code-comment">// Ejemplo para probar en tu nuevo VS Code:</span><br/><span class="code-keyword">function</span> <span class="code-function">saludarLocal</span>() {<br/>    <span class="code-keyword">console</span>.log(<span class="code-string">"¡He configurado mi entorno local con éxito!"</span>);<br/>    <span class="code-keyword">console</span>.log(<span class="code-string">"Ahora puedo escribir código en mi propia computadora."</span>);<br/>}<br/><br/><span class="code-function">saludarLocal</span>();`,
        quiz: [{ q: '¿Para qué recomiendan los profesionales instalar y usar "Live Server" en VS Code?', options: ['Para hackear páginas de terceros', 'Para ver los cambios del código nuevo guardado en el navegador actualizado al instante', 'Para corregir todos los errores de sintaxis en el CSS'], correct: 1 }],
        challenge: {
            instruction: "<strong>Reto:</strong> Modifica la función <code>saludarLocal</code> reemplazando los dos console.log actuales por uno que imprima exactamente el año <code>2024</code> usando números, sin texto ni comillas.",
            validator: (code) => /console\.log\s*\(\s*2024\s*\)/.test(code) && !/¡He configurado/.test(code)
        }
    },
    {
        id: 'variables',
        category: 'Conceptos Básicos',
        title: 'Variables: Tus Cajas y su Alcance (Scope)',
        content: `
            <p>Las <strong>variables</strong> son como cajas donde guardamos datos. En la actualidad usamos principalmente dos tipos de "cajas":</p>
            <ul>
                <li><code>let</code>: Su contenido <strong>puede cambiar</strong> más adelante. Es una caja reabrible.</li>
                <li><code>const</code>: Una constante. Una vez que le asignes un valor y la selles, <strong>no puede cambiar</strong>.</li>
            </ul>
            
            <h3>Sintaxis Especial</h3>
            <p>Para crear (declarar) una variable siempre usamos esta estructura gramatical: <code>[tipo de caja] [nombre_inventado] = [el valor];</code></p>
            <p>Ejemplo: <code>let miEdad = 25;</code></p>
            
            <h3>El Alcance (Scope) de las Variables</h3>
            <p>Un concepto crucial es saber <em>"desde dónde"</em> puedes usar una variable en tu documento de código. Depende de cómo la hayas creado:</p>
            
            <h4>1. Alcance de Bloque (Block Scope) - let y const</h4>
            <p>Si declaras <code>let</code> o <code>const</code> dentro de unas llaves <code>{ }</code> (por ejemplo, dentro de un <code>if</code>), esa variable <strong>solo existe y vive dentro de esas llaves</strong>. Nadie afuera puede verla.</p>
            
            <h4>2. Alcance de Función (Function Scope) - var</h4>
            <p>La antigua palabra clave <code>var</code> se comporta diferente. Ignora las llaves <code>{ }</code> normales y se "fuga" hacia afuera. Solo queda verdaderamente encerrada si está dentro de una <strong>función completa</strong>.</p>
            <p>Esta "fuga" de variables causaba terribles confusiones en programas grandes, por lo que hoy <strong>casi siempre se recomienda usar <code style="color:var(--js-yellow);">let</code> y <code style="color:var(--js-yellow);">const</code></strong> en su lugar.</p>
            
            <hr style="padding: 1rem 0; font-size: 1.2rem; font-weight: bold; margin-top: 1rem; border-top: 1px solid var(--border-subtle); border-bottom: none; border-left: none; border-right: none;" />
            <h3>📖 Glosario del Principiante</h3>
            <ul>
                <li><strong>Declarar:</strong> Crear la variable por primera vez (ej. <code>let vidas;</code>).</li>
                <li><strong>Asignar:</strong> Darle un valor a esa caja (ej. <code>vidas = 3;</code>) mediante el signo <code>=</code>.</li>
                <li><strong>Variable Global:</strong> Aquella que se declara suelta fuera de cualquier bloque de código y puede usarse mágicamente en todo el programa.</li>
                <li><strong>Variable Local:</strong> Aquella atrapada dentro de unas llaves <code>{ }</code>, protegiéndola de ser modificada desde otras partes del código.</li>
            </ul>
        `,
        codeRaw: `// Variable Global (Disponible en todas partes)
let energia = 100;

if (energia === 100) {
    // Variable LET (Alcance de bloque: se queda dentro de las llaves)
    let mensajeSecreto = "¡Estás al tope!";
    
    // Variable VAR (Ignora el bloque ¡y se escapa hacia afuera!)
    var fuga = "¡Me escapé de las llaves!";
}

// Comprobemos la fuga de 'var'
console.log("Comprobando var:", fuga);

// Si intentas hacer console.log(mensajeSecreto) aquí, dará "ReferenceError"
// porque 'let' respeta las llaves y ya no existe aquí afuera.

function miFuncion() {
    var atrapado = "Aquí adentro 'var' sí está encerrado";
}
// Hacer console.log(atrapado) aquí afuera daría error porque 'var' no escapa de las funciones.`,
        codeFormatted: `<span class="code-comment">// Variable Global (Disponible en todas partes)</span><br/><span class="code-keyword">let</span> energia = <span class="code-number">100</span>;<br/><br/><span class="code-keyword">if</span> (energia === <span class="code-number">100</span>) {<br/>    <span class="code-comment">// Variable LET (Alcance de bloque: se queda dentro de las llaves)</span><br/>    <span class="code-keyword">let</span> mensajeSecreto = <span class="code-string">"¡Estás al tope!"</span>;<br/>    <br/>    <span class="code-comment">// Variable VAR (Ignora el bloque ¡y se escapa hacia afuera!)</span><br/>    <span class="code-keyword">var</span> fuga = <span class="code-string">"¡Me escapé de las llaves!"</span>;<br/>}<br/><br/><span class="code-comment">// Comprobemos la fuga de 'var'</span><br/><span class="code-keyword">console</span>.log(<span class="code-string">"Comprobando var:"</span>, fuga);<br/><br/><span class="code-comment">// Si intentas hacer console.log(mensajeSecreto) aquí, dará "ReferenceError"</span><br/><span class="code-comment">// porque 'let' respeta las llaves y ya no existe aquí afuera.</span><br/><br/><span class="code-keyword">function</span> <span class="code-function">miFuncion</span>() {<br/>    <span class="code-keyword">var</span> atrapado = <span class="code-string">"Aquí adentro 'var' sí está encerrado"</span>;<br/>}<br/><span class="code-comment">// Hacer console.log(atrapado) aquí afuera daría error porque 'var' no escapa de las funciones.</span>`,
        quiz: [
            { q: '¿Qué palabra clave principal usamos hoy en día para crear una variable que SÍ puede cambiar su valor (reabrir su caja) más adelante?', options: ['var', 'let', 'const'], correct: 1 },
            { q: '¿Qué sucede si un "let" es declarado legalmente dentro de unas llaves { } de un condicional u if?', options: ['Se fuga y se hace una variable global de todas formas', 'Solo existe dentro de esas llaves (obteniendo un alcance de bloque cerrado puro)', 'Se destruye automáticamente y arroja error en la consola'], correct: 1 }
        ],
        challenge: {
            instruction: "<strong>Reto:</strong> Borra todo el código e intenta declarar una variable segura usando <code>let</code> llamada <code>miPuntaje</code> y asígnale el valor numérico <code>150</code>.",
            validator: (code) => /let\s+miPuntaje\s*=\s*150/.test(code)
        }
    },
    {
        id: 'datatypes',
        category: 'Conceptos Básicos',
        title: 'Tipos de Datos: ¿Qué metemos en las cajas?',
        content: `
            <p>Las cajas (variables) pueden guardar diferentes <strong>tipos de información</strong>. A diferencia de otros lenguajes, JavaScript es muy inteligente y adivina automáticamente el tipo de dato por la sintaxis que uses.</p>
            
            <h3>1. Cadenas de Texto (Strings)</h3>
            <p>Sirven para guardar palabras, nombres o frases literales. <br/><strong>Sintaxis obligatoria:</strong> Siempre deben ir envueltas en comillas (pueden ser dobles <code>" "</code>, simples <code>' '</code> o invertidas <code>\` \`</code>).</p>
            <p>Ejemplo: <code>let saludo = "Hola, Mundo";</code></p>

            <h3>2. Números (Numbers)</h3>
            <p>Sirven para hacer operaciones matemáticas (sumar, restar, multiplicar). <br/><strong>Sintaxis obligatoria:</strong> Se escriben "pelados", sin comillas de ningún tipo. Si tienen decimales, debes usar un punto <code>.</code> en lugar de coma.</p>
            <p>Ejemplo: <code>let precio = 99.50;</code></p>
            
            <h3>3. Booleanos (Booleans)</h3>
            <p>Solo responden a una pregunta lógica: ¿Sí o No? Solo tienen dos valores posibles. Se usan para encender y apagar interruptores lógicos. <br/><strong>Sintaxis obligatoria:</strong> Se escriben como las palabras clave <code>true</code> (verdadero) o <code>false</code> (falso) totalmente sin comillas.</p>
            <p>Ejemplo: <code>let estaLloviendo = false;</code></p>

            <hr style="padding: 1rem 0; font-size: 1.2rem; font-weight: bold; margin-top: 1rem; border-top: 1px solid var(--border-subtle); border-bottom: none; border-left: none; border-right: none;" />
            <h3>📖 Glosario del Principiante</h3>
            <ul>
                <li><strong>String:</strong> (Cadena de caracteres) Un texto cualquiera.</li>
                <li><strong>Number:</strong> Un valor numérico. Si metes un número entre comillas <code>"42"</code>, JavaScript se confundirá, creerá que es un trozo de texto de la palabra "42" y no podrás hacer matemáticas con él.</li>
                <li><strong>Boolean:</strong> Un pequeño interruptor (on/off, true/false, 1/0, sí/no) que ayuda a la computadora a decidir qué hacer luego.</li>
            </ul>
        `,
        codeRaw: `let esVip = true;\nlet precio = 25.50;\nlet usuario = "Alex";\n\nconsole.log("Usuario:", usuario);\nconsole.log("¿Es VIP?:", esVip);\nconsole.log("Total a pagar:", precio * 2);`,
        codeFormatted: `<span class="code-keyword">let</span> esVip = <span class="code-keyword">true</span>;<br/><span class="code-keyword">let</span> precio = <span class="code-number">25.50</span>;<br/><span class="code-keyword">let</span> usuario = <span class="code-string">"Alex"</span>;<br/><br/><span class="code-keyword">console</span>.log(<span class="code-string">"Usuario:"</span>, usuario);<br/><span class="code-keyword">console</span>.log(<span class="code-string">"¿Es VIP?:"</span>, esVip);<br/><span class="code-keyword">console</span>.log(<span class="code-string">"Total a pagar:"</span>, precio * <span class="code-number">2</span>);`,
        quiz: [
            { q: '¿A qué Tipo de Dato exacto pertenece el valor puro "false"?', options: ['String (Cadena de texto)', 'Number (Número matemático)', 'Boolean (Booleano / Interruptor)'], correct: 2 },
            { q: 'Si envuelves por algún motivo un número usando la sintaxis de comillas ("42"), JavaScript lo tratará como:', options: ['Un texto de nombre "42" literal sin valor matemático (String)', 'Un cálculo algebraico superior especial', 'Un interruptor lógico de tipo Boolean'], correct: 0 }
        ],
        challenge: {
            instruction: "<strong>Reto:</strong> Declara al menos una variable llamada <code>estaActivo</code> que contenga un tipo de dato Boolean puro con valor verdadero (<code>true</code>).",
            validator: (code) => /(let|const|var)\s+estaActivo\s*=\s*true/.test(code)
        }
    },
    {
        id: 'conditionals',
        category: 'Control de Flujo',
        title: 'Condicionales (If / Else)',
        content: `
            <p>En la vida real tomamos decisiones todo el tiempo: <em>"Si llueve, llevo paraguas; si no, llevo gafas de sol"</em>. Los programas necesitan hacer exactamente lo mismo.</p>
            
            <h3>Sintaxis: if / else</h3>
            <p>La estructura básica se escribe usando las palabras en inglés <code>if</code> (si ocurre que...) y <code>else</code> (de lo contrario...).</p>
            <p>La condición a evaluar <strong>siempre va entre paréntesis <code>()</code></strong> y el código que se ejecutará va <strong>entre llaves <code>{}</code></strong>.</p>
            
            <pre style="background:var(--surface-2); padding:1rem; border-radius:8px; font-family:var(--font-code); font-size:0.9em; color:#d4d4d4;"><code>if (condicion_es_verdadera) {
  <span style="color:#6a9955;">// Se ejecuta esto</span>
} else {
  <span style="color:#6a9955;">// Se ejecuta esto otro</span>
}</code></pre>

            <h3>Operadores de Comparación</h3>
            <p>Para crear la "condición" usamos símbolos matemáticos:</p>
            <ul>
                <li><code>&gt;</code> (Mayor que) y <code>&lt;</code> (Menor que).</li>
                <li><code>&gt;=</code> (Mayor o igual) y <code>&lt;=</code> (Menor o igual).</li>
                <li><code>===</code> (Exactamente igual a). ¡Poner tres iguales es obligatorio en JS para evitar bugs!</li>
                <li><code>!==</code> (Diferente de).</li>
            </ul>

            <hr style="padding: 1rem 0; font-size: 1.2rem; font-weight: bold; margin-top: 1rem; border-top: 1px solid var(--border-subtle); border-bottom: none; border-left: none; border-right: none;" />
            <h3>📖 Glosario del Principiante</h3>
            <ul>
                <li><strong>Control de Flujo:</strong> Técnicas que nos permiten alterar el camino recto de nuestro programa, saltando líneas de código si no se cumplen las condiciones.</li>
                <li><strong>Condición (Condition):</strong> Una pregunta de Sí o No (Verdadero o Falso).</li>
                <li><strong>Operador de Comparación:</strong> Los símbolos <code>===</code>, <code>&gt;</code>, etc., que sirven para comparar dos valores. Nunca uses un solo <code>=</code> para comparar, ya que el <code>=</code> sirve para <em>asignar</em> o meter valores a una caja (variable).</li>
            </ul>
        `,
        codeRaw: `let edad = 16;\n\nif (edad >= 18) {\n  console.log("Puedes entrar al club VIP.");\n} else {\n  let falta = 18 - edad;\n  console.log("No puedes entrar. Te faltan " + falta + " años.");\n}`,
        codeFormatted: `<span class="code-keyword">let</span> edad = <span class="code-number">16</span>;<br/><br/><span class="code-keyword">if</span> (edad >= <span class="code-number">18</span>) {<br/>  <span class="code-keyword">console</span>.log(<span class="code-string">"Puedes entrar al club VIP."</span>);<br/>} <span class="code-keyword">else</span> {<br/>  <span class="code-keyword">let</span> falta = <span class="code-number">18</span> - edad;<br/>  <span class="code-keyword">console</span>.log(<span class="code-string">"No puedes entrar. Te faltan "</span> + falta + <span class="code-string">" años."</span>);<br/>}`,
        quiz: [{ q: '¿Cuál de estos símbolos SÍ es utilizado obligatoriamente para comparar en estricto rigor elementos dentro de la evaluación de un "if"?', options: ['El signo unario = (Un igual)', 'El signo triple === (Tres iguales exactos)', 'El signo de interrogación especial ?'], correct: 1 }],
        challenge: {
            instruction: "<strong>Reto:</strong> Modifica la variable inicial a <code>let edad = 20</code> (para ser mayor al club) o añade un bloque si/no (<code>if / else</code>) propio basándote en que un usuario debe tener más de 25 dólares (<code>dinero >= 25</code>) para avanzar.",
            validator: (code) => /edad\s*=\s*(20|2[1-9]|[3-9][0-9])/.test(code) || (/if\s*\(\s*[a-zA-Z]+\s*>=\s*25\s*\)/.test(code) && /else/.test(code))
        }
    },
    {
        id: 'loops_while',
        category: 'Control de Flujo - Bucles',
        title: 'El Bucle While (Mientras)',
        content: `
            <p>Los bucles nos permiten repetir código sin tener que escribirlo múltiples veces manualmente. El más básico y primitivo de todos es el <strong>bucle <code>while</code></strong>.</p>
            
            <h3>Sintaxis: <code>while</code></h3>
            <p>Se lee literalmente como <em>"MIENTRAS la condición que está entre los paréntesis sea verdadera, repite todo el bloque de código entre llaves"</em>.</p>
            
            <pre style="background:var(--surface-2); padding:1rem; border-radius:8px; font-family:var(--font-code); font-size:0.9em; color:#d4d4d4;"><code>while (condicion_sea_verdadera) {
  <span style="color:#6a9955;">// Repetir esto incansablemente</span>
}</code></pre>
            
            <p><strong>⚠️ Cuidado con los Bucles Infinitos:</strong> Si la condición siempre es verdadera y nunca aplicas ningún cambio dentro del bucle que la vuelva falsa en el futuro, el procesador se quedará atascado repitiendo el código para siempre y colapsará el navegador. ¡Siempre avanza tus contadores (ej. <code>contador++</code>)!</p>
        `,
        codeRaw: `let contador = 0;\n\nwhile (contador < 3) {\n  console.log("El contador va en la vuelta:", contador);\n  contador++; // ¡CRÍTICO! Si no sumas esto, será infinito\n}\n\nconsole.log("¡Terminamos de girar en el while!");`,
        codeFormatted: ``,
        quiz: [{ q: '¿Qué palabra clave principal usamos en JS para crear un bucle que significa literalmente "mientras que"?', options: ['for', 'if', 'while'], correct: 2 }],
        challenge: {
            instruction: "<strong>Reto:</strong> Declara <code>let numero = 1</code> y crea un bucle <code>while</code> que imprima los números del 1 al 5 en la consola sumando uno en cada vuelta.",
            validator: (code) => /while\s*\(/.test(code) && /numero\s*\+\+/.test(code) && /numero\s*<=\s*5/.test(code)
        }
    },
    {
        id: 'loops_dowhile',
        category: 'Control de Flujo - Bucles',
        title: 'El Bucle Do...While',
        content: `
            <p>El <strong>bucle <code>do...while</code></strong> (hacer...mientras) es un primo hermano del <code>while</code> original, pero con una diferencia clave y vital: <strong>¡primero dispara y luego hace las preguntas!</strong></p>
            
            <h3>Sintaxis: <code>do...while</code></h3>
            <p>Su mayor uso es garantizar que un bloque de código se va a ejecutar de manera absolutamente firme <strong>por lo menos una sola vez</strong> en la vida de tu programa, incluso si la condición resultara ser falsa desde el instante número uno.</p>
            
            <pre style="background:var(--surface-2); padding:1rem; border-radius:8px; font-family:var(--font-code); font-size:0.9em; color:#d4d4d4;"><code>do {
  <span style="color:#6a9955;">// Esto se ejecuta al menos una vez pase lo que pase</span>
} while (condicion_sea_verdadera);</code></pre>
        `,
        codeRaw: `let intentos = 5;\n\n// Aunque 'intentos' comienza siendo mucho mayor a 3\n// la computadora ejecutará esto ciegamente 1 vez.\ndo {\n  console.log("¡He entrado sin preguntar! Intento N°:", intentos);\n  intentos++;\n} while (intentos < 3);\n\nconsole.log("Fin del programa. La condición lo frenó después.");`,
        codeFormatted: ``,
        quiz: [{ q: '¿Cuál es la diferencia de comportamiento principal entre un While normal y la variante Do...While?', options: ['do...while es drásticamente más rápido calculando millones de números', 'do...while entra a ejecutar el bloque interno sí o sí por lo menos la primera vez impunemente', 'A nivel de máquina no hay diferencia real, son sinónimos idénticos'], correct: 1 }],
        challenge: {
            instruction: "<strong>Reto:</strong> Escribe un código con <code>let carga = 100;</code> y luego un <code>do...while</code> donde simplemente asignes <code>carga = 0</code> adentro antes de que su 'while' evalúe la regla menor estricta de barrera <code>carga &lt; 50</code>.",
            validator: (code) => /do\s*\{/.test(code) && /carga\s*=\s*0/.test(code) && /while\s*\(\s*carga\s*<\s*50\s*\)/.test(code)
        }
    },
    {
        id: 'loops_for',
        category: 'Control de Flujo - Bucles',
        title: 'El Bucle For (Para)',
        content: `
            <p>El rey indiscutible de la programación. El <strong>bucle <code>for</code></strong> es perfecto cuando sabes de antemano matemáticamente <em>cuántas veces exactas</em> quieres que se repita un bloque de código o tarea.</p>
            
            <h3>Sintaxis: <code>for</code></h3>
            <p>La magia de esta estructura es que concentra las 3 reglas vitales de todo bucle en una sola línea pulcra entre sus paréntesis:</p>
            <ol>
                <li><strong>El Inicio:</strong> <code>let i = 0</code> (Creamos el contador 'i').</li>
                <li><strong>El Límite:</strong> <code>i &lt; 5</code> (Condición de parada).</li>
                <li><strong>El Salto:</strong> <code>i++</code> (Incremento automático tras cada vuelta).</li>
            </ol>
            
            <pre style="background:var(--surface-2); padding:1rem; border-radius:8px; font-family:var(--font-code); font-size:0.9em; color:#d4d4d4;"><code>for (inicio; condicion; incremento) {
  <span style="color:#6a9955;">// Código a inyectar</span>
}</code></pre>
        `,
        codeRaw: `console.log("Iniciando cuenta regresiva espacial:");\n\nfor (let i = 3; i > 0; i--) {\n  console.log(i + "...");\n}\n\nconsole.log("¡Despegue de la nave! 🚀");`,
        codeFormatted: ``,
        quiz: [{ q: '¿Qué significa mecánicamente la instrucción mágica "i++" a la hora de declarar el salto de tu poderoso bucle "for"?', options: ['Multiplicará límite por el index principal', 'Anulará el conteo forzando un error', 'Sumará y agregará exactamente un (+1) al contador tras cada vuelta completada'], correct: 2 }],
        challenge: {
            instruction: "<strong>Reto:</strong> Construye un bucle <code>for</code> tradicional que empiece su conteo ascendente en cero (<code>let i = 0</code>), pare en el 10 usando la barrera estricta menor a diez (<code>&lt; 10</code>), y sume uno por vuelta (<code>i++</code>).",
            validator: (code) => /for\s*\(\s*let\s+[a-zA-Z_]+\s*=\s*0\s*;\s*[a-zA-Z_]+\s*<\s*10\s*;\s*[a-zA-Z_]+\+\+\s*\)/.test(code) && !/i\s*>\s*0/.test(code)
        }
    },
    {
        id: 'loops_for_in',
        category: 'Control de Flujo - Bucles Modernos',
        title: 'Iterando Objetos: For...in',
        content: `
            <p>Cuando trabajamos con Objetos en JavaScript (estructuras parecidas a Diccionarios llenas de claves y valores), los contadores numéricos tradicionales no son muy útiles. Para esto nació el <strong>bucle <code>for...in</code></strong>.</p>
            
            <h3>Sintaxis: <code>for...in</code></h3>
            <p>No requiere que tú cuentes ni sumes nada (no hay <code>i++</code>). Simplemente le ordena a la máquina de JavaScript: <em>"Por cada 'Clave' que encuentres listada dentro de este Objeto, dame su nombre y repite mi código"</em>.</p>
            
            <pre style="background:var(--surface-2); padding:1rem; border-radius:8px; font-family:var(--font-code); font-size:0.9em; color:#d4d4d4;"><code>for (let propiedad in miObjetoLleno) {
  <span style="color:#6a9955;">// Imprimir 'propiedad' listará las llaves</span>
}</code></pre>
        `,
        codeRaw: `const superHeroe = {\n  nombre: "Spider-Man",\n  poder: "Sentido Arácnido",\n  edad: 20\n};\n\nfor (let clave in superHeroe) {\n  // Podemos usar la 'clave' inyectada para sacar el 'valor' interno\n  console.log("Llave:", clave, "-> Dato:", superHeroe[clave]);\n}`,
        codeFormatted: ``,
        quiz: [{ q: '¿Para qué tipo de estructura de datos moderna fue diseñado principal y casi exclusivamente el bucle for...in?', options: ['Listados matemáticos de Strings de texto plano', 'Verificaciones Booleanas combinadas', 'Estructuras de Diccionarios y Objetos (Properties / Keys)'], correct: 2 }],
        challenge: {
            instruction: "<strong>Reto:</strong> Crea un objeto JS plano con llaves (<code>{}</code>) llamado <code>auto</code> con dos propiedades (ej: <code>marca</code> y <code>año</code>). Luego, despliega un bucle <code>for...in</code> básico para poder recorrer sus propiedades.",
            validator: (code) => /auto\s*=\s*\{/.test(code) && /marca\s*:/.test(code) && /let\s+[a-zA-Z_]+\s+in\s+auto/.test(code)
        }
    },
    {
        id: 'loops_for_of',
        category: 'Control de Flujo - Bucles Modernos',
        title: 'Iterando Listas Vivas: For...of',
        content: `
            <p>Si alguna vez has intentado recorrer una gran Lista (\`Array\`) con un \`for\` tradicional estarás escribiendo <code>let i=0</code> y leyendo <code>lista[i]</code> muchísimas veces sin parar y el código se torna difícil de leer. El maravilloso <strong>bucle <code>for...of</code></strong> fue creado para automatizar esto magistralmente.</p>
            
            <h3>Sintaxis: <code>for...of</code></h3>
            <p>Extrae <strong>directamente y sin intermediarios</strong> el elemento o valor puro guardado en el lugar sin revelar su índice. Le dice al código: <em>"Inyéctame ítem por ítem en mi variable sin que yo cuente"</em>.</p>
            
            <pre style="background:var(--surface-2); padding:1rem; border-radius:8px; font-family:var(--font-code); font-size:0.9em; color:#d4d4d4;"><code>for (let item of inventario) {
  <span style="color:#6a9955;">// Imprimir 'item' arroja valores literales, ej: "Espada"</span>
}</code></pre>
        `,
        codeRaw: `const inventarioDelJuego = ["Espada Mágica", "Poción de Vida", "Escudo Gigante", "Arco de Fuego"];\n\nfor (let item of inventarioDelJuego) {\n  console.log("¡Has obtenido increíblemente:", item, "!");\n}`,
        codeFormatted: ``,
        quiz: [{ q: '¿A diferencia absoluta de un for...in, qué es lo que extrae automáticamente de forma limpia el bucle for...of si lo iteramos un Array de JavaScript?', options: ['Extrae al instante el VALOR o elemento almacenado interno de forma directa y pura', 'Extrae solo los índices o llaves: es decir, 0, 1, 2, 3...', 'Destruye todas promesas asíncronas para leer la memoria viva'], correct: 0 }],
        challenge: {
            instruction: "<strong>Reto:</strong> Declara un Array que se llame <code>colores</code> con al menos el string 'Rojo'. Únete al equipo creando un <code>for...of</code> moderno (ej. <code>let c of colores</code>) para recorrerlo en una pasada fluida.",
            validator: (code) => /let\s+colores\s*=\s*\[.*['"']Rojo['"'].*\]/i.test(code) && /let\s+[a-zA-Z_]+\s+of\s+colores/.test(code)
        }
    },
    {
        id: 'loops_labels',
        category: 'Control de Flujo - Bucles Avanzados',
        title: 'Domando Bucles Anidados: Labels (Etiquetas)',
        content: `
            <p>A veces, cuando programamos videojuegos o sistemas complejos, tenemos un <strong>bucle dentro de otro bucle</strong> (bucles anidados). Si queremos detener el bucle externo repentinamente desde bien adentro, usar <code>break</code> de forma normal no funciona porque solo rompe el bucle más interno.</p>
            
            <h3>La Solución: Labels (Etiquetas)</h3>
            <p>Una <strong>Etiqueta</strong> (Label) es simplemente un "nombre" arbitrario seguido de dos puntos (<code>:</code>) que le pegamos al lado a un gran bucle para poder referirnos a él a distancia usando las armas pesadas: un <code>break</code> o <code>continue</code> apuntado.</p>
            
            <pre style="background:var(--surface-2); padding:1rem; border-radius:8px; font-family:var(--font-code); font-size:0.9em; color:#d4d4d4;"><code>miBuclePrincipal: <span style="color:#6a9955;">// &lt;-- Declarando la Label</span>
for (let i = 0; i < 5; i++) {
  for (let j = 0; j < 5; j++) {
    if (i === 2 && j === 2) {
      break miBuclePrincipal; <span style="color:#6a9955;">// ¡Rompe ambos bucles de cuajo!</span>
    }
  }
}</code></pre>
            
            <h3>¿Cuándo son convenientes y cuándo NO?</h3>
            <ul>
                <li><strong>✅ Casos Convenientes:</strong> Al buscar un elemento muy específico buscando dentro de matrices 2D (ej. un mapa de un juego de ajedrez o laberintos) y quieres detener toda la búsqueda exhaustiva apenas hallas un resultado para ahorrar CPU y RAM.</li>
                <li><strong>❌ Casos Inconvenientes:</strong> Usar "labels" a lo loco de forma innecesaria crea algo tóxico llamado <em>"Código Espagueti"</em> (saltos de un lado a otro incomprensibles y caóticos). Si tienes más de 3 niveles de profundidad, la mejor práctica profesional es ignorar las etiquetas, extraer ese código gigante a una <strong>Función</strong> independiente, y usar un simple <code>return</code>.</li>
            </ul>
        `,
        codeRaw: `buscarTesoro:\nfor (let fila = 1; fila <= 3; fila++) {\n  for (let columna = 1; columna <= 3; columna++) {\n    console.log("Revisando fila", fila, "columna", columna);\n    if (fila === 2 && columna === 2) {\n      console.log("¡🎉 Tesoro encontrado en 2,2! Abortando expedición...");\n      break buscarTesoro;\n    }\n  }\n}\nconsole.log("Búsqueda finalizada y apagada exitosamente.");`,
        codeFormatted: ``,
        quiz: [{ q: '¿Para qué sirve de forma útil y profesional acompañar la palabra reservada "break" con una "Etiqueta" (Label) previamente declarada?', options: ['Para liberar y destruir las variables locales enteras y limpiar la memoria RAM', 'Para lograr romper y escapar limpiamente de un gran bucle externo estando encasillado dentro de un sub-bucle anidado interno', 'Para guardar permanentemente un bucle infinito en segundo plano sin crashear el navegador'], correct: 1 }],
        challenge: {
            instruction: "<strong>Reto:</strong> Escribe tu propia etiqueta de rastreo, por ejemplo llamada <code>cicloExterno:</code> justo antes de la declaración de un bucle cualquiera (ej. un <code>for</code>). Luego demuestra que sabes operarla usando un <code>break cicloExterno;</code> adentro para detener todo.",
            validator: (code) => /cicloExterno\s*:/.test(code) && /(for|while|do)\s*\(?/.test(code) && /break\s+cicloExterno\s*;?/.test(code)
        }
    },
    {
        id: 'functions',
        category: 'Funciones',
        title: 'Funciones: Reutilizando Código',
        content: `
            <p>¿Recuerdas <code>console.log()</code>? Es un comando mágico preexistente. Las <strong>Funciones</strong> te permiten crear tus propios "comandos" completamente personalizados. Piensa en ellas como pequeñas fábricas o máquinas: tú les pasas ingredientes, la máquina hace un proceso con ellos, y por el final de la cinta transportadora sale un producto terminado.</p>
            
            <h3>Sintaxis: Creando y Usando una Función</h3>
            <p>Para construir la "máquina", usamos la palabra reservada <code>function</code>, luego le inventamos un nombre (como <code>sumar</code>), ponemos paréntesis <code>()</code> y luego las llaves <code>{}</code> con las instrucciones de lo que sucederá en secreto adentro.</p>
            
            <pre style="background:var(--surface-2); padding:1rem; border-radius:8px; font-family:var(--font-code); font-size:0.9em; color:#d4d4d4;"><code><span style="color:#6a9955;">// 1. Fabricando la máquina</span>
function sumar(numeroA, numeroB) {
  return numeroA + numeroB; 
}

<span style="color:#6a9955;">// 2. Usando la máquina (Llamarla o ejecutarla)</span>
let miTotal = sumar(10, 5);</code></pre>

            <hr style="padding: 1rem 0; font-size: 1.2rem; font-weight: bold; margin-top: 1rem; border-top: 1px solid var(--border-subtle); border-bottom: none; border-left: none; border-right: none;" />
            <h3>📖 Glosario del Principiante</h3>
            <ul>
                <li><strong>Parámetros (Parameters):</strong> Son los "huecos" vacíos o "lista de ingredientes que vas a pedir" cuando diseñas tu fábrica. Ej: <code>function hacerJugo(fruta)</code></li>
                <li><strong>Argumentos (Arguments):</strong> Los valores *reales y crudos* que le metes a los huecos cuando por fin enciendes o usas la máquina. Ej: <code>hacerJugo("Naranja")</code></li>
                <li><strong><code>return</code> (Retornar):</strong> Es la entrega del producto final. Cuando la función hace su trabajo mágico en su interior, usa el comando <code>return</code> para devolver ese valioso resultado hacia afuera para que la computadora logre atraparlo en una variable.</li>
                <li><strong>Llamar a una función (Call/Invoke):</strong> Escribir su nombre exacto seguido de paréntesis <code>()</code> para obligar a que todo el código atrapado dentro se encienda y se ejecute de inmediato.</li>
            </ul>
        `,
        codeRaw: `function saludar(nombre) {\n  return "Hola, " + nombre + " ¡Qué bueno verte!";\n}\n\nlet saludo1 = saludar("Ana");\nlet saludo2 = saludar("Juan");\n\nconsole.log(saludo1);\nconsole.log(saludo2);`,
        codeFormatted: `<span class="code-keyword">function</span> <span class="code-function">saludar</span>(nombre) {<br/>  <span class="code-keyword">return</span> <span class="code-string">"Hola, "</span> + nombre + <span class="code-string">" ¡Qué bueno verte!"</span>;<br/>}<br/><br/><span class="code-keyword">let</span> saludo1 = <span class="code-function">saludar</span>(<span class="code-string">"Ana"</span>);<br/><span class="code-keyword">let</span> saludo2 = <span class="code-function">saludar</span>(<span class="code-string">"Juan"</span>);<br/><br/><span class="code-keyword">console</span>.log(saludo1);<br/><span class="code-keyword">console</span>.log(saludo2);`,
        quiz: [{ q: '¿Para qué se utiliza comúnmente en la línea de meta la palabra reservada "return" dentro de las entrañas de una función?', options: ['Para detener el programa y apagar el navegador inmediatamente', 'Para entregar finalizado el producto o resultado oficial hacia fuera de la computadora o variable de llamada', 'Para evitar los temidos bucles infinitos cortándolos desde un parámetro nulo'], correct: 1 }],
        challenge: {
            instruction: "<strong>Reto:</strong> Modifica todo para crear desde cero una función matemática llamada <code>sumar</code> que reciba dos parámetros (e.j. <code>a</code>, <code>b</code>) y utilice el gran <code>return</code> para devolver literalmente la suma de ambos.",
            validator: (code) => /function\s+sumar\s*\(\s*[a-zA-Z]+\s*,\s*[a-zA-Z]+\s*\)/.test(code) && /return\s+[a-zA-Z]+\s*\+\s*[a-zA-Z]+/.test(code)
        }
    },
    {
        id: 'arrays',
        category: 'Estructuras de Datos',
        title: 'Arreglos (Arrays): Listas de elementos',
        content: `
            <p>Hasta ahora, cada variable era una pequeña caja que guardaba un solo dato (ej. el nombre de tu perrito). Pero ¿qué pasa si necesitas registrar los nombres de todos los perros del mundo? Usar millones de variables separadas sería desastroso. Para eso existen los <strong>Arreglos (Arrays)</strong>.</p>
            <p>Imagínalos como un cajonero vertical gigante o un tren con muchísimos vagones etiquetados.</p>
            
            <h3>Sintaxis de los Arrays</h3>
            <p>La clave visual absoluta para reconocer un Array en JavaScript es que usa <strong>corchetes rectos <code>[ ]</code></strong>. Sus contenidos se meten adentro, estrictamente separados por comas <code>,</code>.</p>
            
            <pre style="background:var(--surface-2); padding:1rem; border-radius:8px; font-family:var(--font-code); font-size:0.9em; color:#d4d4d4;"><code>let listaDeAventuras = ["Zelda", "Mario", "Minecraft"];</code></pre>

            <h3>¡El gran secreto informático: Se empieza contando desde cero!</h3>
            <p>Para recuperar un dato en específico, llamamos al Array y le pedimos la posición. Pero atención: en computación tradicional <strong>la primera posición no es el número 1. ¡Es el número 0!</strong></p>
            <p>Si yo ejecuto <code>listaDeAventuras[0]</code>, el resultado será "Zelda". Y <code>listaDeAventuras[2]</code> será "Minecraft".</p>

            <hr style="padding: 1rem 0; font-size: 1.2rem; font-weight: bold; margin-top: 1rem; border-top: 1px solid var(--border-subtle); border-bottom: none; border-left: none; border-right: none;" />
            <h3>📖 Glosario del Principiante</h3>
            <ul>
                <li><strong>Arreglo / Array:</strong> Una estructura muy inteligente que permite empaquetar una lista interminable de valores o datos bajo un mismo y único título (nombre de variable).</li>
                <li><strong>Índice (Index):</strong> El número de "distancia" o posición asignado a un elemento secreto dentro del tren de la lista. Recuerda a grabarlo a fuego: ¡El primer índice siempre es el 0!</li>
                <li><strong>Método <code>.push()</code>:</strong> Un super-poder (función ya pre-programada) dentro de los Arrays que automáticamente inserta tu dato a lo más hondo a final del tren, y hace que el vagón crezca de tamaño permanentemente.</li>
                <li><strong>Propiedad <code>.length</code>:</strong> Atributo que lee automáticamente la longitud. Si le preguntas el length a un Array, siempre te confesará el número exacto del total de objetos que lleva a cuestas dentro de su estómago.</li>
            </ul>
        `,
        codeRaw: `let frutas = ["Manzana", "Pera", "Mango"];\n\nconsole.log("Primera fruta:", frutas[0]); // Los arrays empiezan en 0\n\nfrutas.push("Fresa");\nconsole.log("Todas las frutas:", frutas);\nconsole.log("Tengo", frutas.length, "frutas en total.");`,
        codeFormatted: `<span class="code-keyword">let</span> frutas = [<span class="code-string">"Manzana"</span>, <span class="code-string">"Pera"</span>, <span class="code-string">"Mango"</span>];<br/><br/><span class="code-keyword">console</span>.log(<span class="code-string">"Primera fruta:"</span>, frutas[<span class="code-number">0</span>]); <span class="code-comment">// Los arrays empiezan en 0</span><br/><br/>frutas.push(<span class="code-string">"Fresa"</span>);<br/><span class="code-keyword">console</span>.log(<span class="code-string">"Todas las frutas:"</span>, frutas);<br/><span class="code-keyword">console</span>.log(<span class="code-string">"Tengo"</span>, frutas.length, <span class="code-string">"frutas en total."</span>);`,
        quiz: [
            { q: 'Dada nuestra lista: let cosas = ["Mesa", "Silla", "Cama"]; ¿Cómo obtenemos acceso gramatical exacto a la palabra "Mesa" inicial?', options: ['cosas[1]', 'cosas[0] (Se cuenta desde el cero en todo índice Array)', 'cosas.length absoluto'], correct: 1 },
            { q: '¿Qué método pre-programado o "Super Poder" nativo nos permite con facilidad insertar un nuevo elemento estrictamente al FINAL de la lista o tren?', options: ['.push() exclusivo del lenguaje de prototipos', 'El simple .length atado a variables puras', '.getElementById() de document superior'], correct: 0 }
        ],
        challenge: {
            instruction: "<strong>Reto:</strong> Declara un Array tuyo y completamente nuevo llamado <code>misJuegos</code> e invéntale al menos dos elementos (strings). Posteriormente usa la sintaxis del punto con el método <code>.push()</code> para inyectar obligatoriamente un juego extra al final.",
            validator: (code) => /let\s+misJuegos\s*=\s*\[.*\]/.test(code) && /misJuegos\.push\s*\(/i.test(code)
        }
    },
    {
        id: 'objects',
        category: 'Estructuras de Datos',
        title: 'Objetos y JSON (Diccionarios Reales)',
        content: `
            <p>Con las Listas (Arrays) aprendimos a guardar y poner en fila varios datos sueltos. Pero el mundo real es más complejo: Las cosas no solo son listas formadas, <strong>las cosas tienen atributos, características y vida propia</strong>.</p>
            <p>Así nacen en JavaScript los <strong>Objetos Literales</strong>. Imagínalos como un "diccionario" o una "ficha de personaje de videojuego", donde podemos guardar toda la inmensa información estructurada que modela y resalta a una sola entidad bajo un mismo techo unificado.</p>
            
            <h3>Sintaxis de los Objetos: Las famosas Llaves { }</h3>
            <p>Mientras que los Arrays usaban rígidamente corchetes cuadrados <code>[ ]</code>, la regla de oro para identificar, construir o leer un Objeto JavaScript (o código JSON) dictamina el uso sagrado de <strong>llaves <code>{ }</code></strong>.</p>
            <p>Adentro utilizaremos el inquebrantable formato estructural <strong>"Clave : Valor"</strong> (Key-Value), separando cada atributo individual incansablemente por comas al igual que en un Array.</p>
            
            <pre style="background:var(--surface-2); padding:1rem; border-radius:8px; font-family:var(--font-code); font-size:0.9em; color:#d4d4d4;"><code>let jugador = {
    nombre: "Kratos",
    poder: 99,
    tieneMagia: true
};</code></pre>

            <h3>La imbatible Notación de Punto (.)</h3>
            <p>Lo más hermoso y poderoso de los objetos es la capacidad divina de acceder a su información tabulada exteriormente o mutarla permanentemente desde el código de las sombras usando un simple punto.</p>
            <p>Si escribes <code>jugador.nombre</code> en la consola, tu resultado devuelto inmediato será simplemente "Kratos".</p>
            <p>Pero puedes ir más allá y jugar a ser Dios cambiando el código en caliente en plena partida: <code>jugador.poder = 9999;</code>. Esta sola línea localizará instantáneamente al jugador, borrará el mísero 99 y sellará el nuevo valor supremo final para gobernar las lógicas estáticas.</p>

            <hr style="padding: 1rem 0; font-size: 1.2rem; font-weight: bold; margin-top: 1rem; border-top: 1px solid var(--border-subtle); border-bottom: none; border-left: none; border-right: none;" />
            <h3>📖 Glosario del Principiante</h3>
            <ul>
                <li><strong>Objeto (Object/JSON):</strong> La estructura hiper-avanzada madre universal en todo internet para simular y agrupar un montón de variables inconexas en un único super-paquete biológico atado que hace sentido por sí mismo.</li>
                <li><strong>Key / Clave:</strong> Es la inamovible "etiqueta léxica" literal al lado izquierdo estricto de los eternos dos puntos <code>:</code> (P.e. el 'nombre' o 'vida') que nos sirve para referenciar ciega pero infaliblemente a una caja secreta al interior de su vientre.</li>
                <li><strong>Value / Valor:</strong> Es el mismísimo corazón que late con el puro dato duro amarrado a la derecha de la cadena jerárquica. (El "Kratos" atado a 'nombre' arriba). Puede lógicamente ser un string, array, numérico ¡O incluso otro objeto dentro gestando dimensiones!</li>
                <li><strong>Notación de Punto (Dot notation):</strong> La mágica y omnipresente vía <code>objeto.propiedad</code> que funge de llave de oro pasaporte autorizado para re-escribir con fuerza bruta o extirpar pedazos abstractos incrustrados fuertemente en su corazón genético de variables.</li>
            </ul>
        `,
        codeRaw: `let miPerrito = {\n    nombre: "Firulais",\n    raza: "Labrador",\n    edad: 3,\n    tieneHambre: true\n};\n\nconsole.log("Les presento oficialmente a:", miPerrito.nombre);\nconsole.log("Antes del cumpleaños rotundo, su diminuta edad era:", miPerrito.edad);\n\n// ¡Hora de festejar la fiesta! Alteramos quirúrgicamente sus propiedades base en vida mutando su ficha médica.\nmiPerrito.edad = 4;\nmiPerrito.tieneHambre = false;\n\nconsole.log("¡Feliz cumpleaños ruidoso! Ahora mi canino feroz goza de:", miPerrito.edad, "años.");\nconsole.log("Resumen del estado y Ficha Completa en sistema:", miPerrito);`,
        codeFormatted: `<span class="code-keyword">let</span> miPerrito = {<br/>    nombre: <span class="code-string">"Firulais"</span>,<br/>    raza: <span class="code-string">"Labrador"</span>,<br/>    edad: <span class="code-number">3</span>,<br/>    tieneHambre: <span class="code-keyword">true</span><br/>};<br/><br/><span class="code-keyword">console</span>.log(<span class="code-string">"Les presento oficialmente a:"</span>, miPerrito.nombre);<br/><span class="code-keyword">console</span>.log(<span class="code-string">"Antes del cumpleaños rotundo, su diminuta edad era:"</span>, miPerrito.edad);<br/><br/><span class="code-comment">// ¡Hora de festejar la fiesta! Alteramos quirúrgicamente sus propiedades base en vida mutando su ficha médica.</span><br/>miPerrito.edad = <span class="code-number">4</span>;<br/>miPerrito.tieneHambre = <span class="code-keyword">false</span>;<br/><br/><span class="code-keyword">console</span>.log(<span class="code-string">"¡Feliz cumpleaños ruidoso! Ahora mi canino feroz goza de:"</span>, miPerrito.edad, <span class="code-string">"años."</span>);<br/><span class="code-keyword">console</span>.log(<span class="code-string">"Resumen del estado y Ficha Completa en sistema:"</span>, miPerrito);`,
        quiz: [
            { q: 'Dado el siguiente diccionario local: let auto = { marca: "Ford", puertas: 4 }; ¿Cómo logras la hazaña obligatoria de alterar programáticamente su número anatómico de puertas mutando la instancia para sumarle mágicamente un habitáculo extra resultando netamente en el número final 5 sin re-escribir todo el objeto del génesis let inicial?', options: ['auto[1] = 5', 'auto.puertas = 5 (Vistiendo la indómita notación formal de punto externa)', 'auto.push(5) (Inyección trasera de listas tradicionales)'], correct: 1 },
            { q: '¿A qué icónico signo ortográfico universal delegamos siempre sin dudar la honrosa delatada para envolver violentamente la gestación inicial bruta y declaración de atributos sueltos referenciando todo un Objeto JavaScript literario?', options: ['Corchetes Cuadrados [ ] para enredar estáticamente a las listas planas indexadas', 'Amigables Paréntesis ( ) para resguardar lógicas de operadores o encierres matemáticos', 'Majestuosas Llaves Francesas { } para asentar y encadenar estricta dictadura diccionaria entre combinaciones entrelazadas clave / valor'], correct: 2 }
        ],
        challenge: {
            instruction: "<strong>Reto Supremo de Instanciación:</strong> Deshecha todo. Bórralo de tu lado. Declara obligatoriamente una nueva variable usando let con un objeto completamente lúgubre y liso al nacer llamado estricatamente <code>miAvatar = {}</code> (Acepta llaves huérfanas). Inmediatamente consumado el acto, inyecta e instánciale a esa vasija desde afuera en una siguiente solitaria línea la variable sagrada mediante el punto mutando un valor directo netamente idéntico así: <code>miAvatar.puntuacion = 100</code>.",
            validator: (code) => /(let|const|var)\s+miAvatar\s*=\s*\{\s*\}/.test(code) && /miAvatar\.puntuacion\s*=\s*100/.test(code)
        }
    },
    {
        id: 'advanced_functions',
        category: 'Magia Asistida',
        title: 'Funciones Avanzadas (Flechas, This y Closures)',
        content: `
            <p>Ya dominas la creación de comandos clásicos usando la palabra nativa primitiva <code>function</code>. Pero en el desarrollo web moderno brutal y en toda vacante Junior, la sintaxis ha evolucionado drásticamente a lo actual para lograr comandos más veloces, compactos y resolver problemas matemáticos de memoria oscuros.</p>
            
            <h3>1. Arrow Functions (Funciones Flecha)</h3>
            <p>Son la cúspide evolutiva de código aerodinámico. Olvídate de escribir manual y tediosamente "function". En su lugar milenario, usamos una "flecha gorda" <code>=&gt;</code> que apunta violentamente de los parámetros declarados hacia el sangriento bloque de código local puro.</p>
            <p><strong>Truco Pro:</strong> Si la función matemática es tan corta y bella que simplemente ocupa una sola línea horizontal, la flecha nos regala un hechizo letal llamado el <strong>"Retorno Implícito"</strong>: No necesitas para nada escribir llaves protectoras <code>{}</code> ni tampoco rogar con la palabra formal <code>return</code>; el valor calculado final es succionado estáticamente y devuelto hacia fuera de un tirón invisible.</p>

            <pre style="background:var(--surface-2); padding:1rem; border-radius:8px; font-family:var(--font-code); font-size:0.9em; color:#d4d4d4;"><code><span style="color:#6a9955;">// Versión Clásica Antigua (Aburrida)</span>
const sumarClasica = function(a, b) {
    return a + b;
};

<span style="color:#6a9955;">// La Misma Versión Flecha de 1 sola línea (Retorno Implícito Elegante)</span>
const sumarFlecha = (a, b) =&gt; a + b;</code></pre>

            <h3>2. El dolor psíquico del contexto global: The \`this\`</h3>
            <p>En el corazón de JS, <code>this</code> (Esto) es un fantasma variable mutante que absorbe su significado dependendiendo íntegra y locamente de "quién" dispare o mueva el gatillo final de su llamado estructural.</p>
            <p>Si tu Objeto RPG llama ciegamente a una <code>function</code> clásica ligada, el <code>this</code> se convierte mágica y temporalmente en el pellejo vital de ese mismísimo Objeto local. Pero he aquí la trampa dorada: Las ruteadas Arrow Functions <strong>no tienen, ni reclaman su propio \`this\`</strong> biológico original. Estas flechas "heredan" ciegamente por omisión léxica el \`this\` intocable del ambiente superior donde nacieron gestadas; lo cual asesina directamente las incontables e infames horas de depuración de dolores de cabeza informáticos en las APIs y motores ReactJS del mundo.</p>

            <h3>3. Closures (Cierres con candado: Atrapando el tiempo celular en ámbar)</h3>
            <p>Un enigmático Clousure ocurre físicamente cuando defines fríamente una función anidada directamente dentro de las arterias de otra superior. La increíble función interna (el parásito menor) "recuerda" para toda su eternidad en RAM a todas y cada una de las variables privadas locales de su madre mayor que la parió estáticamente... ¡Incluso siglos después de que la exterior ya murió explotada, ejecutó y desapareció del Main Loop! Es la base inviolable web para crear contadores vitales súper encapsulados y carteras/bancos hiper-privados imposibles de ser robadas o alteradas vía hacks externos al objeto.</p>

            <hr style="padding: 1rem 0; font-size: 1.2rem; font-weight: bold; margin-top: 1rem; border-top: 1px solid var(--border-subtle); border-bottom: none; border-left: none; border-right: none;" />
            <h3>📖 Glosario del Principiante Inquebrantable</h3>
            <ul>
                <li><strong>Arrow Function <code>() =&gt;</code>:</strong> Una función sintética declarativa moderna ultra-minimal, rápida, compacta y letal sin contexto local fuerte. Pieza de la era digital estricta impuesta para la mutación callbacks por las librerías punteras del actual siglo JavaScript limpio.</li>
                <li><strong>Retorno Implícito Obligado:</strong> El super-poder exclusivo de las fechas puras de ahorrarse brutalmente escribir la armadura lógica (llaves inútiles) obligándolas a escupir inercialmente un cálculo al viento por una ranura final instantánea.</li>
                <li><strong>El <code>this</code> Léxico:</strong> Condición indómita de la Arrow donde la flecha nunca se rinde al invocador global sino al entorno madre físico horizontal visual trazado por tu teclado visual de estudio editor en código visual directo donde literalmente nacieron engendradas orgánicamente allí mismo.</li>
                <li><strong>Un poderoso Closure:</strong> Una función abstracta en bucle cerrado encapsulada dentro de las fronteras biológicas de otro bloque matriz. Se roba una burbuja mágica celular exterior del tiempo aislando los secretos operables para que todo el dominio principal visual de la consola entera universal jamás descifre su estatus vivo pero inmortal.</li>
            </ul>
        `,
        codeRaw: `// ----- ARROW FUNCTIONS EXTREMAS -----\nconst multiplicar = (x, y) => x * y;\nconsole.log("3 por 4 calculado y aniquilado con flechas fatales y veloces es:", multiplicar(3, 4));\n\n// ----- CLOSURES O "BURBUJAS TARDÍAS BANCARIAS" -----\nconst crearCofreSecretoBancarioDuro = () => {\n    // Esta variable cruda solo subsiste en este vientre, está en celda ciega del exterior\n    let oroInquebrantableGuardadoLocal = 0;\n    \n    return {\n        depositarHijo: (cantidadTiradaInyectable) => oroInquebrantableGuardadoLocal += cantidadTiradaInyectable,\n        ojearSaldoCiegoLector: () => oroInquebrantableGuardadoLocal\n    };\n};\n\n// Instanciamos lúdicamente ahora sí un cofre material web fresco. \n// Y su corazón letal interno ('oroInquebrantable') sobrevive biológicamente flotando perpetuo en RAM vital gracias única y puramente al Closure nacido allí en aquel vientre!\nconst miNuevoBancoFortaleza = crearCofreSecretoBancarioDuro();\nmiNuevoBancoFortaleza.depositarHijo(300);\nconsole.log("Exitoso depósito ciego: El saldo interno vivo oculto final de su closure cerrado reporta impunemente:", miNuevoBancoFortaleza.ojearSaldoCiegoLector(), "monedas en su corazón.");`,
        codeFormatted: `<span class="code-comment">// ----- ARROW FUNCTIONS EXTREMAS -----</span><br/><span class="code-keyword">const</span> multiplicar = (x, y) => x * y;<br/><span class="code-keyword">console</span>.log(<span class="code-string">"3 por 4 calculado y aniquilado con flechas fatales y veloces es:"</span>, multiplicar(<span class="code-number">3</span>, <span class="code-number">4</span>));<br/><br/><span class="code-comment">// ----- CLOSURES O "BURBUJAS TARDÍAS BANCARIAS" -----</span><br/><span class="code-keyword">const</span> crearCofreSecretoBancarioDuro = () => {<br/>    <span class="code-comment">// Esta variable cruda solo subsiste en este vientre, está en celda ciega del exterior</span><br/>    <span class="code-keyword">let</span> oroInquebrantableGuardadoLocal = <span class="code-number">0</span>;<br/>    <br/>    <span class="code-keyword">return</span> {<br/>        depositarHijo: (cantidadTiradaInyectable) => oroInquebrantableGuardadoLocal += cantidadTiradaInyectable,<br/>        ojearSaldoCiegoLector: () => oroInquebrantableGuardadoLocal<br/>    };<br/>};<br/><br/><span class="code-comment">// Instanciamos lúdicamente ahora sí un cofre material web fresco. <br/>// Y su corazón letal interno ('oroInquebrantable') sobrevive biológicamente flotando perpetuo en RAM vital gracias única y puramente al Closure nacido allí en aquel vientre!</span><br/><span class="code-keyword">const</span> miNuevoBancoFortaleza = crearCofreSecretoBancarioDuro();<br/>miNuevoBancoFortaleza.depositarHijo(<span class="code-number">300</span>);<br/><span class="code-keyword">console</span>.log(<span class="code-string">"Exitoso depósito ciego: El saldo interno vivo oculto final de su closure cerrado reporta impunemente:"</span>, miNuevoBancoFortaleza.ojearSaldoCiegoLector(), <span class="code-string">"monedas en su corazón."</span>);`,
        quiz: [
            { q: 'Pensemos en el Retorno ultrarrápido visual. Si posees el mini script "let duplicarFlechaAcelerada = numVariable => numVariable * 2;" ¿Por qué la brutal omisión tuya del texto explícito original de "return" no desata en lo mas mínimo la furia inminente y letal por un error general de sintaxis destructiva que arruine la carga HTML global?', options: ['Porque Node JS versión obsoleta del motor 2011 deshabilitó los return para facilitar cargas de hardware primitivos antiguos globalizando lógicas pesadas crudas en los servidores locales remotos a tiempo irreal visual directo.', 'Porque tu ausencia rotunda abstracta obligatoria de sus protectoras de bloques físicas { } hace valer fuertemente el hechizo aerodinámico global supremo denominado "Retorno Físico Implícito Letal".', 'Simplemente mutarán las variables estáticas externas globalmente pervertiendo a su matriz web total de carga inhabilitando el propio CSS secundario original colindante para siempre'], correct: 1 },
            { q: 'Una incalculable fortaleza mágica moderna radical de extrema necesidad actual de una limpia pero inmensa Arrow Function, diferenciada bruscamente del "function" ortodoxo antropológico antiguo arcaico de base abismal es su manipulación pura dictatorial global sobre el temible "this". Consiste intrínsecamente rotundo netamente genético celular en purgar qué atadura principal global web destructiva:', options: ['Las indomables mutaciones por click de variables superpuestas del \'this\'. Al ignorarse al dueño absoluto dinámico o agresor principal local disparador forzado, su herencia es lexica física ligada directamente e indiscutiblemente solo a la coordenada madre donde han nacido.', 'La manipulación física pesada total destructiva ocupando muchisimos mega-bytes inútiles biológicos incalculables procesadores del celular de red interna. Se ahorran gigas por uso nativo constante local a niveles hardware brutos ciegos paralelos temporales sin freno.', 'El encierramiento celular de llaves sin sentido ortográficos por culpa de promesas vacías atemporales des-eslabonadas sueltas rotas sin destino en bases nulas'], correct: 0 }
        ],
        challenge: {
            instruction: "<strong>Reto Supremo Anti-Llaves Primitivo:</strong> Renuncia a tu letanía antigua verbal. Deshecha tu código primitivo ineficaz y las obsoletas <code>function</code> locales inmundas pesadas puras. Declara ahora y aquí una desorbitada, nueva e hiper veloz constante inyectándole una moderna y letal purificante <strong>Arrow Function</strong> vacía al nacer <code>=&gt;</code> pero implacable. Condición implícita: ¡No toques las llaves ni implores un mísero RETURN físico local o mi ira frenará tu progreso de avance en seco y no cruzarás al DOM nunca, exigiéndote la suma implícita y total de magia aerodinámica matemática veloz puramente a tu lado global en un oneliner limpio letal horizontal crudo!",
            validator: (code) => /(const|let|var)\s+[a-zA-Z0-9_]+\s*=\s*\(?[a-zA-Z0-9_]*\,?\s*[a-zA-Z0-9_]*\)?\s*=>\s*.+/.test(code) && !/\{/.test(code) && !/return/.test(code) && !/function/.test(code)
        }
    },
    {
        id: 'es6_modern',
        category: 'Magia Asistida Extrema',
        title: 'Magia ES6+ (Descubriendo el Futuro)',
        content: `
            <p>Has dominado los objetos, funciones flecha y los oscuros closures. Pero el estándar JavaScript versión ES6 del 2015 desató una tormenta de sintaxis espectacular que los desarrolladores usan para simplificar tareas faraónicas de datos.</p>
            
            <h3>1. El Asesino de Clones: Spread Operator (...)</h3>
            <p>Históricamente, si tenías un Objeto A y lo igualabas al Objeto B, no hacías una copia verdadera: creabas un lazo físico (Mutabilidad). Al alterar B, también mutabas a A por accidente. Usamos los mágicos tres puntos suspensivos para esparcir y destripar el contenido original y construir una <strong>clonación pura perfecta e inmaculada</strong>, o incluso para fusionar dos objetos en un santiamén.</p>
            <pre style="background:var(--surface-2); padding:1rem; border-radius:8px; font-family:var(--font-code); font-size:0.9em; color:#d4d4d4;"><code>const viejoJugador = { vida: 50 };
<span style="color:#6a9955;">// Esparciendo propiedades hacia un objeto fresco</span>
const nuevoEvo = { ...viejoJugador, magia: 100 };</code></pre>

            <h3>2. La Autopsia Inversa: Desestructuración</h3>
            <p>Antes, para sacar la vida de un jugador, debías declarar una línea redundante repitiendo variables. Hoy abrimos las llaves inversamente del lado creador y "succionamos" del cuerpo las propiedades que queremos materializar. Si dice <code>const { vida } = jugador;</code>, el motor extrae <code>.vida</code> mágicamente lista para la batalla.</p>

            <hr style="padding: 1rem 0; font-size: 1.2rem; font-weight: bold; margin-top: 1rem; border-top: 1px solid var(--border-subtle); border-bottom: none; border-left: none; border-right: none;" />
            <h3>📖 Glosario del Arquitecto Sintáctico</h3>
            <ul>
                <li><strong>Desestructuración:</strong> Extrae rápidamente variables inyectadas de un Objeto de un solo sablazo abriendo llaves invertidas al declarar const.</li>
                <li><strong>Spread Operator (...):</strong> Los místicos tres puntos esparcidores que clonan o pegan Arrays/Objetos de manera 100% aislada destructurando su cascarón interno al vuelo virtual.</li>
                <li><strong>Mutabilidad:</strong> Peligrosa herejía antigua nativa de JavaScript donde dos referencias atadas <code>X = Y</code> apuntan en RAM a un solo núcleo, destruyéndose y matándose mutuamente en red.</li>
            </ul>
        `,
        codeRaw: `// ---------- 1. SPREAD OPERATOR (Fusión Absoluta) ----------\nconst elfoPobre = { especie: "Elfo", escudo: false };\n\nconst reyElfoPoderoso = { ...elfoPobre, magia: 999, corona: true };\nconsole.log("Aldeano inicial:", elfoPobre, "| Rey final indestructible clonado e instanciado al 100%:", reyElfoPoderoso);\n\n// ---------- 2. DESESTRUCTURACIÓN (Succión Vectorial) ----------\n\nconst bestiaMisticaInvocada = { nombre: "Dragón", vida: 50000, fuego: true };\n\n// Succionamos gloriosamente vida y nombre de su núcleo biológico a RAM local purificada:\nconst { vida, fuego, nombre } = bestiaMisticaInvocada;\n\nconsole.log("El letal engendro autodenominado:", nombre, "arde indómito y furioso resguardado por blindaje asíncrono de vida local:", vida);`,
        codeFormatted: `<span class="code-comment">// ---------- 1. SPREAD OPERATOR (Fusión Absoluta) ----------</span><br/><span class="code-keyword">const</span> elfoPobre = { especie: <span class="code-string">"Elfo"</span>, escudo: <span class="code-keyword">false</span> };<br/><br/><span class="code-keyword">const</span> reyElfoPoderoso = { ...elfoPobre, magia: <span class="code-number">999</span>, corona: <span class="code-keyword">true</span> };<br/><span class="code-keyword">console</span>.log(<span class="code-string">"Aldeano inicial:"</span>, elfoPobre, <span class="code-string">"| Rey final indestructible clonado e instanciado al 100%:"</span>, reyElfoPoderoso);<br/><br/><span class="code-comment">// ---------- 2. DESESTRUCTURACIÓN (Succión Vectorial) ----------</span><br/><br/><span class="code-keyword">const</span> bestiaMisticaInvocada = { nombre: <span class="code-string">"Dragón"</span>, vida: <span class="code-number">50000</span>, fuego: <span class="code-keyword">true</span> };<br/><br/><span class="code-comment">// Succionamos gloriosamente vida y nombre de su núcleo biológico a RAM local purificada:</span><br/><span class="code-keyword">const</span> { vida, fuego, nombre } = bestiaMisticaInvocada;<br/><br/><span class="code-keyword">console</span>.log(<span class="code-string">"El letal engendro autodenominado:"</span>, nombre, <span class="code-string">"arde indómito y furioso resguardado por blindaje asíncrono de vida local:"</span>, vida);`,
        quiz: [
            { q: 'Pensemos lógicamente. Tienes a pura disposición biológica al Objeto letal "eslabonMaestroBase". ¿Cuál es a viva voz biológica e inversa la verdadera sintaxis quirúrgica ES6+ perfecta y suprema veloz horizontal de oro para succionar o extirpar mágicamente su vitalidad local interna llamada pura "vida" devolviéndola gloriosamente letal a tu control global atemporal destructurado?', options: ['Escribir ciegamente el código largo biológico: const vidaForzadaDeVariableLocalAburrida = eslabonMaestroBase.vida', 'Abrir ciegamente sus entrañas inversas letales abriendo las llaves destructivas al crear variable pura así: const { vida } = eslabonMaestroBase', 'Corchetes destructivos forzados [vida] asíncronos letales de arrays paralelos.'], correct: 1 },
            { q: 'Si igualaras "LetalJugador2 = JugadorPuro1" en pleno sistema de batalla JavaScript de 1999 sin red y luego inyectas daño crítico letal alterando un brazo del LetalJugador2 a traición local... ¿Por qué el JugadorPuro1 inicial muere ciegamente también goteando un error catastrófico de lazos y fallas generales letales?', options: ['Por la peste de la "Mutabilidad por Referencia". Tú no creaste un clon letal y aislado sino simplemente dos nombres letales atados y condenados ciegamente anclados a la misma entidad virtual global residente central en RAM viva. La cura divina eterna a la pestilencia absoluta síncrona es el "Spread Operator (...)" clonador ES6+', 'Por la falla asíncrona ciega atípica general global del Fetch puro.', 'Bug de Arrays puros ciegos de matriz base desprotegidos puros ES6+'], correct: 0 }
        ],
        challenge: {
            instruction: "<strong>Reto Magno de Cirujano ES6+:</strong> Olvida la escritura redundante. Inicia tu bloque creando y concibiendo un humilde objeto llamado <code>falsoGemeloInmortal</code> que contenga dentro de sí una única propiedad llamada pura e indudablemente <code>magia</code>. Luego, realiza el acto maestro: <strong>Taja el cuerpo biológico de esa entidad virtual por la mitad</strong> utilizando Desestructuración matemática inversa sagrada obligada mediante llaves <code>{}</code> exigiéndole robar, extirpar y resguardar permanentemente en variable const tuya la variable cruda síncrona pura <code>magia</code> arrancada nativa de raíz. ¡No uses notación de punto aburrida ciega! Solo el mandato de <code>const { magia } = falsoGemeloInmortal</code> cruzará mi fuego asíncrono ES6+ general.",
            validator: (code) => /(const|let|var)\s*\{\s*magia\s*\}\s*=\s*falsoGemeloInmortal/.test(code) && /falsoGemeloInmortal\s*=\s*\{.*magia:.*}/.test(code)
        }
    },
    {
        id: 'dom',
        category: 'Magia Web',
        title: 'Manipulando la Página (DOM)',
        content: `
            <p>A lo largo del curso hemos sumado, multiplicado e interactuado tras bambalinas, pero nada visible ante los ojos sin una consola de fondo... ¡Ha llegado el momento de permitir que tu código JavaScript altere la realidad del lienzo web!</p>
            <p>Te presentamos el <strong>DOM (Document Object Model)</strong>. Literalmente significa Modelo de Obejetos de tu Documento en código de un idioma u otro.</p>
            <p>Cuando el navegador (como Chrome) abre y lee tu sencillo código HTML, por detrás elabora, aísla y moldea un gigantesco "árbol frondoso" secreto cargándolo a su memoria principal. Es entonces ahí que JavaScript obtiene el control máximo y divino para leer, mover, inyectar, despintar, modificar y recrear las milimetrías de este famoso árbol a tiempo instantáneo y <strong>en tiempo real</strong>.</p>

            <h3>Sintaxis Básica: La Cacería del Elemento</h3>
            <p>Para manipular con tus herramientas un pedazo invisible de este "DOM", tu código primero debe olfatear el HTML, buscar el elemento, encontrarlo y "atraparlo" para su encadenamiento. Se realiza mayormente dictando al navegador <code>document.getElementById()</code> (Que literalmente se traduce a <em>"Documento, consígueme el elemento utilizando este Número de Identificación (ID) que te señalo"</em>).</p>
            
            <pre style="background:var(--surface-2); padding:1rem; border-radius:8px; font-family:var(--font-code); font-size:0.9em; color:#d4d4d4;"><code><span style="color:#6a9955;">// Imaginando este HTML original: &lt;h1 id="titulo_principal"&gt;Hola&lt;/h1&gt;</span>
let miTitulo = document.getElementById("titulo_principal");

<span style="color:#6a9955;">// Ahora atrapado en "miTitulo" tenemos control total. ¡Cámbialo!</span>
miTitulo.innerText = "He hackeado la web"; 
miTitulo.style.color = "Chartreuse";</code></pre>

            <hr style="padding: 1rem 0; font-size: 1.2rem; font-weight: bold; margin-top: 1rem; border-top: 1px solid var(--border-subtle); border-bottom: none; border-left: none; border-right: none;" />
            <h3>📖 Glosario del Principiante</h3>
            <ul>
                <li><strong>DOM:</strong> DOM = Modelo de Objetos del Documento. Imagínalo como el puente de alta velocidad entre los sesos de tu cerebro (JavaScript) y el museo pictórico de lo hermoso (HTML).</li>
                <li><strong><code>document</code>:</strong> Una palabra especial mágica que representa formal y puramente la totalidad inmensa de la página en la que estás actualmente y todas sus ramificaciones adentro.</li>
                <li><strong><code>.innerText</code>:</strong> Extractor mágico literal. Es una propiedad que te permite extraer como sanguijuela el texto existente dentro de un elemento, o para nuestra gloria, insertarle violentamente un texto nuevecito descartando y fulminando toda historia de lo previo.</li>
                <li><strong><code>.style</code>:</strong> El conducto y pasaporte fundamental por donde disparar inyecciones directas y masivas de puro código CSS mediante JavaScript. Manipular desde el color, rotación e inclusive animaciones, borrando fronteras imaginarias.</li>
            </ul>
        `,
        codeRaw: `// Seleccionando un elemento real de esta página\nconst titulo = document.getElementById("lessonTitle");\n\nconsole.log("El título actual dice:", titulo.innerText);\n\n// Cambiaremos el color del output de la consola mágicamente\nconst consola = document.getElementById("consoleOutput");\nconsola.style.color = "#38bdf8";\n\nconsole.log("¡Puedes manipular todo HTML con JS!");`,
        codeFormatted: `<span class="code-comment">// Seleccionando un elemento real de esta página</span><br/><span class="code-keyword">const</span> titulo = <span class="code-keyword">document</span>.getElementById(<span class="code-string">"lessonTitle"</span>);<br/><br/><span class="code-keyword">console</span>.log(<span class="code-string">"El título actual dice:"</span>, titulo.innerText);<br/><br/><span class="code-comment">// Cambiaremos el color del output de la consola mágicamente</span><br/><span class="code-keyword">const</span> consola = <span class="code-keyword">document</span>.getElementById(<span class="code-string">"consoleOutput"</span>);<br/>consola.style.color = <span class="code-string">"#38bdf8"</span>;<br/><br/><span class="code-keyword">console</span>.log(<span class="code-string">"¡Puedes manipular todo HTML con JS!"</span>);`,
        quiz: [{ q: '¿Para qué utilizaremos normalmente la herramienta de cacería selectiva document.getElementById() a lo largo de este y otros cursos avanzados?', options: ['Para atrapar de raíz, rastrear y finalmente editar/mutar de forma visual o textual un elemento dentro de nuestro diseño HTML', 'Para reventar bucles infinitos estorbosos cortándolos rápidamente de raíz automáticamente sin comprometer el PC', 'Para ordenar toda matriz estática y local alfabéticamente dentro de las consolas Chrome'], correct: 0 }],
        challenge: {
            instruction: "<strong>Reto:</strong> Usa hoy mismo la instrucción mágica <code>document.getElementById(\"lessonTitle\")</code> del DOM para atrapar el título y asignarlo dentro de una constante pura obligatoria llamada explícitamente <code>tituloPaginacion</code>.",
            validator: (code) => /const\s+tituloPaginacion\s*=\s*document\.getElementById\(\s*['"]lessonTitle['"]\s*\)/.test(code)
        }
    },
    {
        id: 'dom_events',
        category: 'Magia Web',
        title: 'Eventos DOM (Escuchando Interacciones)',
        content: `
            <p>Ya dominas el arte de agarrar elementos de la página y teñirlos de rojo con JavaScript. Pero las páginas web 100% vitales no cambian solas al arrancar; <strong>reaccionan de repente a lo que el humano teclea o aprieta</strong>.</p>
            
            <h3>La Trampa Maestra: <code>addEventListener</code></h3>
            <p>Un "Evento" es cualquier destello letal generado por el usuario final (como un doble click, desplazar la rueda del mouse, o presionar 'Enter'). Para que tú y tu software se enteren de esas intrusiones furtivas, debes amarrarle literalmente "Una oreja supersónica con radar" a la etiqueta HTML del botón o la imagen. A esto se le bautiza programar un "EventListener" (Escuchador de Eventos).</p>
            
            <pre style="background:var(--surface-2); padding:1rem; border-radius:8px; font-family:var(--font-code); font-size:0.9em; color:#d4d4d4;"><code><span style="color:#6a9955;">// Paso 1: Agarras brutalmente al botón en tus garras </span>
let botonFisico = document.getElementById("superBtn");

<span style="color:#6a9955;">// Paso 2: Le incrustas letalmente en el centro la antena de escucha.</span>
<span style="color:#6a9955;">// Argumento A: Qué va a escuchar ('click').  Argumento B: ¿Qué quieres hacer cuando ocurra?</span>
botonFisico.addEventListener("click", () => {
    console.log("🔥 ¡KABOOM! Explosión pura porque un invasor hizo CLIC directo.");
});</code></pre>

            <h3>Simulación Interactiva Silenciosa en RAM</h3>
            <p>Como tu simulador web corre un bloque solitario puramente en la nube, el ejemplo interactivo a tu derecha creará silenciosamente en memoria virtual un clon ciego de un mágico botón falso. Agregará un "oido" a la pieza de silicio local y nosotros programaremos para ti ciegamente abajo otra función fantasma que de pura casualidad detonará y aplastará implacablemente tu botón localmente en la placa al pasar un segundo para que veas en consola pura cómo el letal <code>addEventListener</code> lo caza en el aire como si fueras tú un humano presionándolo.</p>

            <hr style="padding: 1rem 0; font-size: 1.2rem; font-weight: bold; margin-top: 1rem; border-top: 1px solid var(--border-subtle); border-bottom: none; border-left: none; border-right: none;" />
            <h3>📖 Glosario del Mago Receptor (Listeners)</h3>
            <ul>
                <li><strong>Evento (Event):</strong> El destello eléctrico de actividad bruta pura ejecutada (Click, Scroll, Keydown, DoubleClick). La red nerviosa del DOM.</li>
                <li><strong><code>addEventListener('accion', arrowFunction)</code>:</strong> El método rey maestro universal que acopla sin fin ciegamente un audífono invisible pegoteado asíncrono a un triste elemento aburrido de HTML inerte volviéndolo una bomba de tiempo lista a detonar infinitamente.</li>
                <li><strong><code>DOMContentLoaded</code>:</strong> Un majestuoso e infaltable super evento atado directamente a <code>document</code> dictaminando en secreto "Jamás inicies o leas nada hasta que todo rincón oscuro y milimétrico de la plantilla HTML se halle íntegra y totalmente incrustada terminada primero".</li>
            </ul>
        `,
        codeRaw: `// ---------- SIMULACIÓN PURA DE CLICK EN TIEMPO REAL ----------\n\n// 1. Engendramos puramente desde la nada virtual en RAM viva a un botón ciego (Sin pegarlo nunca en la UI visible actual)\nconst miSuperBotonFalso = document.createElement("button");\nmiSuperBotonFalso.innerText = "¡Cómpralo Mágico Ya!";\n\nconsole.log("Esperando síncronamente al Click invisible en las sombras...");\n\n// 2. Colocamos celosamente al Botón nuestro letal Oído supersónico (El EventListener)\nmiSuperBotonFalso.addEventListener("click", () => {\n    // Esto NUNCA saltará síncronamente ahora, solo volará cuando alguien dispare el click letal a lo lejos.\n    console.log("🔴 ¡ALERTA SONORA TOTAL! ¡Detector de CLIC biológico interceptado e inyectado con rotundo y brutal éxito inigualable en tu botón interno RAM!");\n});\n\n// 3. ¡Nosotros (El servidor virtual CodeMirror) simulamos presionar implacablemente su placa base plástica por ti luego tardíamente a los 1.5 Segundos!\nsetTimeout(() => {\n    console.log("☝️ (Invisibles) Apretando ciegamente a traición digital el botón de memoria RAM local ahora mismo por ti...");\n    // Disparo mágico del evento emulando humano:\n    miSuperBotonFalso.click();\n}, 1500);`,
        codeFormatted: `<span class="code-comment">// ---------- SIMULACIÓN PURA DE CLICK EN TIEMPO REAL ----------</span><br/><br/><span class="code-comment">// 1. Engendramos puramente desde la nada virtual en RAM viva a un botón ciego (Sin pegarlo nunca en la UI visible actual)</span><br/><span class="code-keyword">const</span> miSuperBotonFalso = <span class="code-keyword">document</span>.createElement(<span class="code-string">"button"</span>);<br/>miSuperBotonFalso.innerText = <span class="code-string">"¡Cómpralo Mágico Ya!"</span>;<br/><br/><span class="code-keyword">console</span>.log(<span class="code-string">"Esperando síncronamente al Click invisible en las sombras..."</span>);<br/><br/><span class="code-comment">// 2. Colocamos celosamente al Botón nuestro letal Oído supersónico (El EventListener)</span><br/>miSuperBotonFalso.addEventListener(<span class="code-string">"click"</span>, () => {<br/>    <span class="code-comment">// Esto NUNCA saltará síncronamente ahora, solo volará cuando alguien dispare el click letal a lo lejos.</span><br/>    <span class="code-keyword">console</span>.log(<span class="code-string">"🔴 ¡ALERTA SONORA TOTAL! ¡Detector de CLIC biológico interceptado e inyectado con rotundo y brutal éxito inigualable en tu botón interno RAM!"</span>);<br/>});<br/><br/><span class="code-comment">// 3. ¡Nosotros (El servidor virtual CodeMirror) simulamos presionar implacablemente su placa base plástica por ti luego tardíamente a los 1.5 Segundos!</span><br/><span class="code-keyword">setTimeout</span>(() => {<br/>    <span class="code-keyword">console</span>.log(<span class="code-string">"☝️ (Invisibles) Apretando ciegamente a traición digital el botón de memoria RAM local ahora mismo por ti..."</span>);<br/>    <span class="code-comment">// Disparo mágico del evento emulando humano:</span><br/>    miSuperBotonFalso.click();<br/>}, <span class="code-number">1500</span>);`,
        quiz: [
            { q: 'Pensemos lógicamente el milisegundo síncrono general, si tú llamas ciegamente a agarrar y forzar pintar de violeta rojo el botón maestro letal `id="pagar"` al instante en tu letal línea 1 pero a esa misma hora tu DOM general recién está descargando lerdamente lento la foto JPG del Header principal superior del Body, ¿Qué falla colosal biológica teórica de carga letal acabas de crear programando crudo síncrono?', options: ['Tu asincronía purpura inyectará el evento `click` local reescribiendo ciegamente todo el `console.log` de RAM local general salvando puramente al DOM global', 'Desatarás el infame letal bug "Cannot read property of null": Tu triste código veloz síncrono JavaScript atacará desesperado en las sombras inyectando oídos letales ciegos a un botón HTML fantasmal lúgubre que el renderizador de Chrome todavía no dibujó ni descargó físicamente de red pura ni alojó jamás materialmente en pantalla visual aún. ¡Siempre blinda tu app con el Evento supremo raíz "DOMContentLoaded" envolviendo todo su vientre en vida!', 'Nada letal en lo más mínimo temporal fallará ciegamente ya que el sagrado JS jamás ejecuta síncrono al inyectar código puramente local HTML nativamente de redes vacías'], correct: 1 },
            { q: 'Analizando el majestuoso corazón interno biológico letal universal de nuestra amada super herramienta "addEventListener()". ¿Cuál es con total y neta letal exactitud la combinación precisa dorada pura blindada arquitectónica biológica para darle vida síncrona real dictatorial inmaculada al arma letal asíncrona receptiva por un milisegundo biológico?', options: ['Requiere inyectarle letales Argumentos de tres clases brutas: Un nombre crudo síncrono puramente escrito en número entero crèando el evento final, con un JSON local puro asíncrono pegado global a variables puras ciegas.', 'Exige inquebrantablemente por absoluta y letal regla de ley vital pasarle de entrada 2 argumentos sagrados indivisibles e inviolables globales: Argumento 1 como un mero y brutal rústico String literal conteniendo puramente envuelto el nombre ciego oficial letal del Evento cazado asíncrono letal (Ej: "click", "keydown"). Y un Argumento final letal 2 cargando viva dentro una flamante función flecha lista blindada preparada síncrona cargada de instrucciones destructivas esperando detonar ciegamente a posteriori.', 'Usa variables booleanas destructivas ciego null retornando true falso sin parámetros vacíos crudos biológicos ciegos inyectables globales de bloque neta letal local asíncronas absolutas.'], correct: 1 }
        ],
        challenge: {
            instruction: "<strong>Reto Magno Interactivo Insuperable del DOM y la Escucha:</strong> Olvida todo conocimiento arcaico letal. Resguarda tu aplicación del crasheo inminente temporal seleccionando y convocando imperativamente con fiereza bruta al gran objeto Dios sagrado base <code>document</code> puro y vacío absoluto nato. Allí mismo engánchale biológica y violentamente atando en su corazón absoluto sin demoras ni titubeos asíncronos el audífono mágico supremo del mundo global infinito <code>addEventListener</code> interceptando como Letal primer argumento puro un string mágico insalvable esperando que el layout baje: <code>'DOMContentLoaded'</code>. En su contensión dictatorial final puramente biológica y paramétrica del Letal Segundo argumento blindado inyéctale y acóplale gloriosa ciegamente tu Flecha de vida temporal vacía aletargada pura silente y dormida inmortal: <code>() =&gt; {}</code>.",
            validator: (code) => /document\.addEventListener\s*\(\s*['"]DOMContentLoaded['"]\s*,\s*\(\s*\)\s*=>\s*\{?\s*\}?\s*\)/.test(code) && !/function/.test(code)
        }
    },
    {
        id: 'async_await',
        category: 'Magia Asistida Extrema',
        title: 'Asincronía y APIs (Fetch API)',
        content: `
            <p>Hasta hoy todo tu código se ejecutó "de arriba hacia abajo" en el instante. JavaScript leía la línea 1, la resolvía, y saltaba a la 2 de forma totalmente <strong>Síncrona</strong>. Pero ¿Qué sucede si la línea 2 le pide a un Servidor el catálogo de películas? Si internet tarda 3 segundos en responder, TODA tu página web quedaría "trabada y congelada" sin vida.</p>
            
            <h3>Bienvenidos a la Ejecución Asíncrona</h3>
            <p>Para evitar colapsos suicidas, JavaScript aprende a delegar el tiempo. Él dispara la tarea, la lanza a un "carril paralelo en segundo plano" (Event Loop) y continúa renderizando tu web libremente. Cuando esa tarea futura se resuelve temporalmente (como una alarma o la llegada de datos remotos), la orden entra triunfal de vuelta lista.</p>
            
            <h3>1. El Viaje en el Tiempo: setTimeout</h3>
            <p>La forma más arcaica de asincronía es pedirle al motor que demore pasivamente una acción <code>X</code> milisegundos netos usando <code>setTimeout(bloqueDeCodigo, tiempoMs)</code>.</p>
            
            <h3>2. La Promesa del Futuro (.then)</h3>
            <p>Cuando hacemos peticiones reales a la vida (como buscar clima en \`fetch('url')\`), la web JAMAS nos devuelve la información instantáneamente. Nos devuelve una caja mágica sellada llamada \`Promesa\`. "Prometo que estos datos de USA llegarán hoy, o prometo que fallaré dando Error 404".</p>
            <p>Para destrabar y leer lo que hay dentro de una Promesa resuelta los ancestros concatenaban eternamente sintaxis de <code>.then()</code> interminables perdiendo sanidad mental.</p>
            
            <h3>3. La Era de Oro: Async y Await</h3>
            <p>Hoy en el ES8 nació una brujería que condensa y hace que <strong>el código asíncrono temporal se lea y dicte hermoso como si fuera estático Síncrono</strong>.</p>
            <pre style="background:var(--surface-2); padding:1rem; border-radius:8px; font-family:var(--font-code); font-size:0.9em; color:#d4d4d4;"><code><span style="color:#6a9955;">// Obligas a que la función suba a rango de Dios Temporal (Magia asíncrona)</span>
const descargarUsuariosAPI = async () => {

    <span style="color:#6a9955;">// Usas AWAIT justo adelante de la lenta acción asíncrona de RED real. El código</span>
    <span style="color:#6a9955;">// milisegundo por milisegundo se frena AQUI (aisladamente) hasta completarse letal.</span>
    let respuestaHaciaElFuturo = await fetch('https://api.tu-web.com/data');
    let informacionTraducidaBruta = await respuestaHaciaElFuturo.json();
    
    console.log(informacionTraducidaBruta);
};</code></pre>

            <hr style="padding: 1rem 0; font-size: 1.2rem; font-weight: bold; margin-top: 1rem; border-top: 1px solid var(--border-subtle); border-bottom: none; border-left: none; border-right: none;" />
            <h3>📖 Glosario del Principiante Asíncrono</h3>
            <ul>
                <li><strong>Síncrono (Synchronous):</strong> Código bloqueante esclavo del tiempo y atado en fila, aguardando tonto a que termine el paso milisegundo actual para atreverse a computar y ejecutar ciegamente uno solo más al siguiente frente letal.</li>
                <li><strong>Asíncrono (Asynchronous):</strong> El nirvana render. Código veloz inbloqueante temporalmente que despacha tareas monstruosas pesadas largadas vivas al Event Loop atrás, dejando a la UI seguir renderizándose sana ante el usuario final y libre.</li>
                <li><strong>Promesa (Promise):</strong> Un juramento etéreo virtual en RAM que enmascara al valor misterioso real final atado temporal que puede materializarse vivo "AHORA" o "EN FUTURO", o que arroje fallas catastróficas ciegamente de lado del Servidor.</li>
                <li><strong><code>async</code>:</strong> Palabra gloriosa colocada religiosamente <strong>inmediatamente</strong> atando como corona a funciones letales confiriéndoles su derecho de parar bruscamente tiempo biológico interiormente paralizando su matrix de código interna de a pasos.</li>
                <li><strong><code>await</code>:</strong> El freno ciego del tiempo absoluto invocado dentro. Operador literal letal que frena biológicamente un hilo vital a una promersa red en bruto (como \`fetch(...)\`) atando y guardando su variable local sin estancar la velocidad física visual del explorador del jugador local.</li>
            </ul>
        `,
        codeRaw: `// ---------- 1. MAGIA LOCAL BÁSICA (setTimeout Asíncrono puro temporal) ----------\nconsole.log("¡1. Hola veloz Inicial! Código normal... síncronamente ejecutado.");\n\nsetTimeout(() => {\n    // Este misterioso bloque viajará biológicamente a 2000 milisegundos aislados puros al futuro absoluto.\n    console.log("¡3. Años despúes! Sorpresa Cronometrada en paralelo del Event Loop 2000ms aletargados vivos!");\n}, 2000);\n\nconsole.log("¡2. Hola Síncrono del final puro... el texto superior durmió al costado sin congelarme brutalmente el render!");\n\n\n// ---------- 2. FETCH EN RED VIVA APIS ABSOLUTAS GLOBALES (Async / Await Magistral) ----------\nconst contactarApiIntercontinentalDeUsuariosPuros = async () => {\n    console.log("✈️ Despegando la red TCP del Fetch al Servidor gratuito central de usuarios...");\n    \n    try {\n        // AWAIT pausa milimétricamente el trayecto interno sin romper el bucle global asíncrono salvador paralelo.\n        const respuestaPeculiar = await fetch('https://jsonplaceholder.typicode.com/users/1');\n        const humanoBrutoInyectadoAsincrono = await respuestaPeculiar.json();\n        \n        console.log("🎉 Info 100% Viva Capturada y Renderizada Lógicamente en Tiempo Real Local desde JSONPlaceholder:", humanoBrutoInyectadoAsincrono.name, "Trabajando en la magna Corporación fantasma local de red:", humanoBrutoInyectadoAsincrono.company.name);\n    } catch (errorOscuroNetworkFatal) {\n        console.log("💀 Error brutal masivo asíncrono TCP (Comprueba si apagaste el WiFi fatal de Router local general): ", errorOscuroNetworkFatal);\n    }\n};\n\ncontactarApiIntercontinentalDeUsuariosPuros();`,
        codeFormatted: `<span class="code-comment">// ---------- 1. MAGIA LOCAL BÁSICA (setTimeout Asíncrono puro temporal) ----------</span><br/><span class="code-keyword">console</span>.log(<span class="code-string">"¡1. Hola veloz Inicial! Código normal... síncronamente ejecutado."</span>);<br/><br/><span class="code-keyword">setTimeout</span>(() => {<br/>    <span class="code-comment">// Este misterioso bloque viajará biológicamente a 2000 milisegundos aislados puros al futuro absoluto.</span><br/>    <span class="code-keyword">console</span>.log(<span class="code-string">"¡3. Años despúes! Sorpresa Cronometrada en paralelo del Event Loop 2000ms aletargados vivos!"</span>);<br/>}, <span class="code-number">2000</span>);<br/><br/><span class="code-keyword">console</span>.log(<span class="code-string">"¡2. Hola Síncrono del final puro... el texto superior durmió al costado sin congelarme brutalmente el render!"</span>);<br/><br/><br/><span class="code-comment">// ---------- 2. FETCH EN RED VIVA APIS ABSOLUTAS GLOBALES (Async / Await Magistral) ----------</span><br/><span class="code-keyword">const</span> contactarApiIntercontinentalDeUsuariosPuros = <span class="code-keyword">async</span> () => {<br/>    <span class="code-keyword">console</span>.log(<span class="code-string">"✈️ Despegando la red TCP del Fetch al Servidor gratuito central de usuarios..."</span>);<br/>    <br/>    <span class="code-keyword">try</span> {<br/>        <span class="code-comment">// AWAIT pausa milimétricamente el trayecto interno sin romper el bucle global asíncrono salvador paralelo.</span><br/>        <span class="code-keyword">const</span> respuestaPeculiar = <span class="code-keyword">await</span> fetch(<span class="code-string">'https://jsonplaceholder.typicode.com/users/1'</span>);<br/>        <span class="code-keyword">const</span> humanoBrutoInyectadoAsincrono = <span class="code-keyword">await</span> respuestaPeculiar.json();<br/>        <br/>        <span class="code-keyword">console</span>.log(<span class="code-string">"🎉 Info 100% Viva Capturada y Renderizada Lógicamente en Tiempo Real Local desde JSONPlaceholder:"</span>, humanoBrutoInyectadoAsincrono.name, <span class="code-string">"Trabajando en la magna Corporación fantasma local de red:"</span>, humanoBrutoInyectadoAsincrono.company.name);<br/>    } <span class="code-keyword">catch</span> (errorOscuroNetworkFatal) {<br/>        <span class="code-keyword">console</span>.log(<span class="code-string">"💀 Error brutal masivo asíncrono TCP (Comprueba si apagaste el WiFi fatal de Router local general): "</span>, errorOscuroNetworkFatal);<br/>    }<br/>};<br/><br/>contactarApiIntercontinentalDeUsuariosPuros();`,
        quiz: [
            { q: 'Al disparar "Ejecutar Código" vivo en esta brutal lección pudiste visualizar certero como el Log #3 se plasmó e insertó netamente CRONOLÓGICAMENTE asíncrono luego del texto 1 a su gusto. Sin embargo el veloz y mágico texto 2 inicial rebasó brutal e infaltable de forma totalmente asíncrona mágica su espera letal inútil por qué...', options: ['Se trata de un bug genético inarreglable del navegador obsoleto de Chrome 16 viejo congelado que arruina el listado secuencial natural alfabético puro total.', 'Es la gran victoria sagrada de lo mágico del JS "Event Loop": Las esperas tontas dormilonas pesadas infinitas de la Promesa pura temporal (SetTimeout asíncrono puro) se delegan estables globalmente y se patean por ley obligada hacia un carril secundario trasero ciego oculto de tareas pasivas para NO interrumpir un hilo vital local principal del programa brutal rendering visual frontal principal JS', 'Porque JavaScript puramente omite y fulmina sin dudar a toda línea interior física con más de 80 palabras atadas en RAM por caprichos crudos lógicamente infalibles sin render puro'], correct: 1 },
            { q: 'Si obligas y exiges invocar feroz y brutal a una red extranjera global asíncrona real empleando sagradamente letal método base primitivo "Fetch()" atrapando redes vivas de TCP. ¿Cual es literalmente el binomio arquitectónico de 2 palabras mágicas modernas doradas que coronan de por vida al ES8 Javascript sin usar anticuados ".then()" aburridos primitivos?', options: ['Anteponer la pura palabra sagrada "await" obligatoria a matar tu "fetch()" paralizando todo interior letal, asegurándote sí o sí coronar formalmente letalmente arriba absoluto primero que nada tu declaración estructural externa función madre bruta abstracta con el decreto de vida o de muerte principal y fundamental asíncrono vital "async" vivo', 'Escribir promesas de corchetes manuales usando ciegamente la herencia viva primitiva general global atada a function(a,b,c) puramente de C++ atemporal ciego.', 'Inyectando "alert()" a todos y ciegamente ignorar cualquier fallo de bloque oscuro principal asíncrono fatal global sin try.catch'], correct: 0 }
        ],
        challenge: {
            instruction: "<strong>Reto Final Asíncrono Inamovible Mítico:</strong> Borra sin piedad el interior vacío ciego total asíncrono local del bloc actual bruto puro. Encarámate a generar una constante majestuosa suprema atestada genéticamente letal con un let local asíncrono mágico Arrow y llamala letal e invictamente variable <code>obtenerSuperUsuarioAsincronoOculto</code> coronada indiscutible y severamente de su sagrado dogma dictatorial vital ciego local biológico de título global <code>async</code> bruto. Adentro invoca brutal al método ciego parásito congelador temporal total letal estricto inigualable <code>await fetch('https://google.com')</code> congelado guardado estéricamente biológico letal y ciego en una sagrada contensión let constante tuya ciegamente nombrada genéricamente let <code>busquedaOcultaCiega</code>.",
            validator: (code) => /async\s*\(\s*\)\s*=>|async\s+function/.test(code) && /await\s+fetch\s*\(/.test(code) && /(const|let|var)\s+busquedaOcultaCiega/.test(code)
        }
    },
    {
        id: 'proyecto_final',
        category: 'Reto Supremo',
        title: 'Proyecto Práctico Integrador',
        content: `
            <p>¡Has llegado muy lejos! Has dominado Variables, Arrays, Bucles, Condicionales y Funciones. Es momento de juntar todas las piezas de este rompecabezas en un único desafío real.</p>
            <h3>🌟 Tu Misión: El Gestor de Pociones 🌟</h3>
            <p>Un mercader RPG de videojuegos tiene un baúl mezclado con ítems basura y pociones valiosas. Te ha pedido que crees un algoritmo automatizado que reciba esa lista revuelta, busque únicamente las pociones místicas y las devuelva purificadas dentro de una lista propia y limpia.</p>
            
            <p><strong>Requisitos técnicos para aprobar:</strong></p>
            <ul>
                <li>Debes crear la función formal llamada <code>filtrarPociones</code>.</li>
                <li>Debes usar un ciclo de recorrido (ya sea <code>for</code> o similares).</li>
                <li>Debes incrustar un bloque condicional <code>if</code> para detectar si el ítem actual es idénticamente igual a <code>"Poción"</code>.</li>
                <li>Debes empujar (<code>.push()</code>) los aciertos encontrados a un array interno tuyo.</li>
                <li>Debes usar la llave <code>return</code> al final de todo tu ciclo para despachar el Array ya cargado hacia el exterior.</li>
            </ul>
            <p>¡Escribe tu poderoso algoritmo en el editor debajo y ejecútalo cuando estés valientemente listo!</p>
        `,
        codeRaw: `// El cajón revuelto del mercader NPC:\nconst cajonDelMercader = ["Poción", "Botas rotas", "Basura", "Poción", "Hueso de perro", "Poción"];\n\n// 1. Declara tu función "filtrarPociones" aquí abajo:\n\n\n\n\n\n// 2. Probamos tu función al final:\n// let pocionesLimpias = filtrarPociones(cajonDelMercader);\n// console.log("Resultado final exportado:", pocionesLimpias);`,
        quiz: [{ q: '¿Cuál es el beneficio real de un "Proyecto Integrador" en la programación moderna?', options: ['Ninguno, el código nunca se cruza en la nube', 'Permite que diferentes herramientas nativas simples (Arrays, Loops, Funciones) colaboren juntas construyendo ecosistemas reales', 'Borra los errores estáticos de JavaScript puro garantizando inmunidad'], correct: 1 }],
        challenge: {
            instruction: "<strong>Reto Supremo:</strong> Completa el algoritmo y la función <code>filtrarPociones</code> cumpliendo con **todos los cinco** hitos lógicos obligatorios (una función, un bucle interno, un 'if' de inspección, un 'push' y un 'return' final).",
            validator: (code) => {
                const req1 = /function\s+filtrarPociones/.test(code);
                const req2 = /(for|while)\s*\(/.test(code);
                const req3 = /if\s*\(/.test(code);
                const req4 = /\.push\s*\(/.test(code);
                const req5 = /return\s+[a-zA-Z_]+/.test(code);
                return req1 && req2 && req3 && req4 && req5;
            }
        }
    },
    {
        id: 'exam',
        category: 'Examen Final',
        title: 'Prueba tus Conocimientos 🎓',
        content: `
            <p>¡Has llegado al final del currículum Junior! Es la hora de la verdad. Hemos construido un <strong>Extenso Examen Oficial de 15 Preguntas Aleatorias</strong> seleccionadas del núcleo base de todo el curso interactivo.</p>
            
            <div class="exam-container" id="examForm">
                <!-- Las preguntas son inyectadas dinámicamente por JavaScript -->
            </div>
            
            <button id="submitExamBtn" class="primary-btn" style="margin-top: 1rem; width:100%; display:none;">Entregar Examen y Ver Calificación</button>
            <div id="examResult" style="margin-top: 1.5rem; font-weight: bold; font-size: 1.1rem; padding: 1rem; border-radius: 8px; display: none;"></div>
        `,
        codeRaw: `// ¡Has llegado al examen final interactivo!
// Presiona "Ejecutar Código" para recibir un diploma honorífico en la terminal.

function entregarDiploma() {
    console.log("==================================================");
    console.log(" 🏆  CERTIFICADO DE COMPLETITUD JS ACADEMY  🏆 ");
    console.log("==================================================");
    console.log("");
    console.log("¡Mucha suerte en el cuestionario de la izquierda!");
}

entregarDiploma();`,
        codeFormatted: `<span class="code-comment">// ¡Has llegado al examen final interactivo!</span><br/><span class="code-comment">// Presiona "Ejecutar Código" para recibir un diploma honorífico en la terminal.</span><br/><br/><span class="code-keyword">function</span> <span class="code-function">entregarDiploma</span>() {<br/>    <span class="code-keyword">console</span>.log(<span class="code-string">"=================================================="</span>);<br/>    <span class="code-keyword">console</span>.log(<span class="code-string">" 🏆  CERTIFICADO DE COMPLETITUD JS ACADEMY  🏆 "</span>);<br/>    <span class="code-keyword">console</span>.log(<span class="code-string">"=================================================="</span>);<br/>    <span class="code-keyword">console</span>.log(<span class="code-string">""</span>);<br/>    <span class="code-keyword">console</span>.log(<span class="code-string">"¡Mucha suerte en el cuestionario de la izquierda!"</span>);<br/>}<br/><br/><span class="code-function">entregarDiploma</span>();`
    }
];

let currentLessonIndex = 0;
let completedLessons = new Set();
let globalEditor = null; // Instancia profesional conectada al DOM

const elems = {
    courseNav: document.getElementById('courseNav'),
    lessonTitle: document.getElementById('lessonTitle'),
    lessonContent: document.getElementById('lessonContent'),
    lessonCategory: document.getElementById('lessonCategory'),
    lessonCode: document.getElementById('lessonCodeEditor'),
    challengeBox: document.getElementById('lessonChallenge'),
    runCodeBtn: document.getElementById('runCodeBtn'),
    copyCodeBtn: document.getElementById('copyCodeBtn'),
    copyBtnText: document.getElementById('copyBtnText'),
    consoleOutput: document.getElementById('consoleOutput'),
    prevBtn: document.getElementById('prevLessonBtn'),
    nextBtn: document.getElementById('nextLessonBtn'),
    progressPercent: document.getElementById('progressPercent'),
    progressBar: document.getElementById('progressBar'),
    menuToggle: document.getElementById('menuToggle'),
    sidebar: document.getElementById('sidebar'),
    closeSidebarBtn: document.getElementById('closeSidebarBtn')
};

function init() {
    renderMenu();
    
    // Inicializar Motor IDE Profesional (CodeMirror) reemplazando la textarea básica
    globalEditor = CodeMirror.fromTextArea(document.getElementById('lessonCodeEditor'), {
        mode: 'javascript',
        theme: 'dracula',
        lineNumbers: true,
        autoCloseBrackets: true,
        matchBrackets: true,
        indentUnit: 4,
        viewportMargin: Infinity
    });
    
    loadLesson(currentLessonIndex);
    setupEventListeners();
    updateProgress();
}

function renderMenu() {
    elems.courseNav.innerHTML = '';
    courseData.forEach((lesson, index) => {
        const btn = document.createElement('button');
        btn.className = `nav-item ${index === currentLessonIndex ? 'active' : ''} ${completedLessons.has(index) ? 'completed' : ''}`;
        
        let icon = completedLessons.has(index) ? '✓' : '•';
        if (index === currentLessonIndex) icon = '►';
        
        btn.innerHTML = `<span class="icon">${icon}</span> ${index + 1}. ${lesson.title}`;
        btn.onclick = () => loadLesson(index);
        elems.courseNav.appendChild(btn);
    });
}

function loadLesson(index) {
    document.querySelector('.main-content').scrollTop = 0;
    
    currentLessonIndex = index;
    const lesson = courseData[index];
    
    elems.lessonCategory.textContent = lesson.category;
    elems.lessonTitle.textContent = lesson.title;
    elems.lessonContent.innerHTML = lesson.content;
    
    // Cargar código al IDE profesional de CodeMirror y mostrar u ocultar reto
    if (globalEditor) {
        globalEditor.setValue(lesson.codeRaw || '');
        
        const wrapper = globalEditor.getWrapperElement();
        if (lesson.id === 'exam') {
            wrapper.style.display = 'none';
        } else {
            wrapper.style.display = 'block';
            setTimeout(() => globalEditor.refresh(), 10); // Redibujado en repintado DOM vital
        }
    }
    
    if (lesson.challenge) {
        elems.challengeBox.style.display = 'block';
        elems.challengeBox.innerHTML = lesson.challenge.instruction;
    } else {
        elems.challengeBox.style.display = 'none';
        elems.challengeBox.innerHTML = '';
    }
    
    // Esconder botones de acción para el examen interactivo
    const actionButtons = document.querySelector('.action-buttons');
    if (actionButtons) {
        actionButtons.style.display = lesson.id === 'exam' ? 'none' : 'flex';
    }
    
    elems.consoleOutput.innerHTML = "Selecciona una lección y ejecuta el código...";
    elems.consoleOutput.className = 'console-output'; 
    elems.consoleOutput.style.color = ''; 
    
    const container = document.querySelector('.lesson-container');
    container.style.animation = 'none';
    container.offsetHeight; 
    container.style.animation = 'fadeIn 0.4s ease-out forwards';
    
    // Reset Terminal Modal State
    const toggleTerminalBtn = document.getElementById('toggleTerminalBtn');
    const terminalModal = document.getElementById('terminalModal');
    if (toggleTerminalBtn && container) {
        if (terminalModal) terminalModal.classList.add('hidden'); // Ocultar siempre al cambiar
        toggleTerminalBtn.style.display = lesson.id === 'exam' ? 'none' : 'flex';
    }
    
    elems.prevBtn.style.visibility = index === 0 ? 'hidden' : 'visible';
    
    if (index === courseData.length - 1) {
        elems.nextBtn.style.display = 'none';
        
        // Generar preguntas aleatorias del banco de datos
        generarExamenAleatorio();
        
        // Conectar el botón del examen interactivo a su función lógica
        const submitExamBtn = document.getElementById('submitExamBtn');
        if (submitExamBtn) {
            submitExamBtn.style.display = 'block';
            submitExamBtn.onclick = evaluarExamen;
        }
    } else {
        elems.nextBtn.style.display = 'block';
        elems.nextBtn.textContent = 'Siguiente Tema';
        
        // Lógica dura: Bloquear botón Siguiente si hay reto y no está completado
        if (lesson.challenge && !completedLessons.has(index)) {
            elems.nextBtn.disabled = true;
            elems.nextBtn.style.opacity = '0.5';
            elems.nextBtn.style.cursor = 'not-allowed';
            elems.nextBtn.title = 'Debes completar el reto en la consola para avanzar';
        } else {
            elems.nextBtn.disabled = false;
            elems.nextBtn.style.opacity = '1';
            elems.nextBtn.style.cursor = 'pointer';
            elems.nextBtn.title = '';
            
            // Si no hay reto, al entrar se completa automáticamente
            if (!lesson.challenge) {
                 completedLessons.add(index);
            }
        }
    }
    
    updateProgress();
    renderMenu();
    
    // Auto-cierra el menú interactivo en móvil tras elegir una opción útil.
    if (window.innerWidth <= 768 && elems.sidebar.classList.contains('open')) {
        elems.sidebar.classList.remove('open');
    }
}

function setupEventListeners() {
    elems.prevBtn.onclick = () => {
        if (currentLessonIndex > 0) loadLesson(currentLessonIndex - 1);
    };
    
    elems.nextBtn.onclick = () => {
        if (currentLessonIndex < courseData.length - 1) {
            loadLesson(currentLessonIndex + 1);
        }
    };
    
    elems.runCodeBtn.onclick = executeCurrentCode;
    elems.copyCodeBtn.onclick = copyToClipboard;
    
    if (elems.menuToggle) {
        elems.menuToggle.onclick = () => {
            elems.sidebar.classList.toggle('open');
        };
    }
    
    if (elems.closeSidebarBtn) {
        elems.closeSidebarBtn.onclick = () => {
            elems.sidebar.classList.remove('open');
        };
    }

    // Funcionalidad mejorada: Cierre automático si se aprieta afura del Sidebar (Backdrop/Overlay)
    document.addEventListener('click', (e) => {
        if (window.innerWidth <= 768 && elems.sidebar.classList.contains('open')) {
            if (!elems.sidebar.contains(e.target) && !elems.menuToggle.contains(e.target)) {
                elems.sidebar.classList.remove('open');
            }
        }
    });
}

function copyToClipboard() {
    const rawCode = globalEditor.getValue();
    navigator.clipboard.writeText(rawCode).then(() => {
        const originalText = elems.copyBtnText.textContent;
        elems.copyBtnText.textContent = '¡Copiado!';
        elems.copyCodeBtn.classList.add('copied');
        
        setTimeout(() => {
            elems.copyBtnText.textContent = originalText;
            elems.copyCodeBtn.classList.remove('copied');
        }, 2000);
    }).catch(err => {
        console.error('Error al copiar: ', err);
    });
}

function executeCurrentCode() {
    const rawCode = globalEditor.getValue();
    const currentLesson = courseData[currentLessonIndex];
    
    elems.consoleOutput.innerHTML = '';
    elems.consoleOutput.className = 'console-output'; 
    
    const originalLog = console.log;
    let localOutput = [];
    
    console.log = function(...args) {
        const textArgs = args.map(arg => {
            if (typeof arg === 'object') return JSON.stringify(arg);
            return String(arg);
        });
        localOutput.push('> ' + textArgs.join(' '));
    };

    let executionSuccess = false;

    try {
        const codeFunc = new Function(rawCode);
        codeFunc();
        executionSuccess = true;
        
        if (localOutput.length === 0) {
            elems.consoleOutput.innerHTML = "<em>(El código se ejecutó sin salidas en consola)</em>";
        } else {
            elems.consoleOutput.innerHTML = localOutput.join('<br/>');
        }
    } catch (error) {
        elems.consoleOutput.innerHTML = '❌ <strong>Error de sintaxis/ejecución:</strong> ' + error.message;
        elems.consoleOutput.className = 'console-output error';
    } finally {
        console.log = originalLog;
    }
    
    // Evaluate Challenge safely if execution didn't throw syntax errors vs Challenge Validator
    if (executionSuccess && currentLesson.challenge) {
        try {
            const passed = currentLesson.challenge.validator(rawCode);
            if (passed) {
                elems.consoleOutput.innerHTML += '<br/><br/><strong style="color:var(--success)">✅ ¡Reto superado! Has aplicado las buenas prácticas requeridas.</strong>';
                
                // Unlock next button in UI immediately upon resolving challenge
                elems.nextBtn.disabled = false;
                elems.nextBtn.style.opacity = '1';
                elems.nextBtn.style.cursor = 'pointer';
                elems.nextBtn.title = '';
                
                // Save progress physically in JS memory array and sync menus
                if (!completedLessons.has(currentLessonIndex)) {
                    completedLessons.add(currentLessonIndex);
                    updateProgress();
                    renderMenu();
                }
            } else {
                elems.consoleOutput.innerHTML += '<br/><br/><strong style="color:var(--js-yellow)">⚠️ El código se ejecutó bien, pero aún no cumple con las instrucciones del Reto. ¡Tú puedes, sigue intentándolo!</strong>';
            }
        } catch(e) {
            console.error("Error validando reto", e);
        }
    }
}

function updateProgress() {
    const percent = Math.round((completedLessons.size / courseData.length) * 100);
    elems.progressPercent.textContent = percent;
    elems.progressBar.style.width = percent + '%';
}

// Lógica Máster para el Examen Aleatorio Dinámico
let preguntasExamenActual = [];

function generarExamenAleatorio() {
    let todasLasPreguntas = [];
    
    // 1. Recolectar del temario
    courseData.forEach((lesson) => {
        if (lesson.quiz && lesson.quiz.length > 0) {
            todasLasPreguntas = todasLasPreguntas.concat(lesson.quiz);
        }
    });
    
    if (todasLasPreguntas.length === 0) return;
    
    // 2. Mezclar el arreglo (Fisher-Yates iterativo)
    for (let i = todasLasPreguntas.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [todasLasPreguntas[i], todasLasPreguntas[j]] = [todasLasPreguntas[j], todasLasPreguntas[i]];
    }
    
    // 3. Tomar las 15 primeras (Nivel Profesional)
    preguntasExamenActual = todasLasPreguntas.slice(0, 15);
    
    // 4. Inyectar HTML
    const examForm = document.getElementById('examForm');
    if (!examForm) return;
    
    let htmlContent = '';
    preguntasExamenActual.forEach((preg, idx) => {
        htmlContent += `
            <div class="question">
                <p><strong>${idx + 1}. ${preg.q}</strong></p>`;
        
        preg.options.forEach((opcion, opIdx) => {
            htmlContent += `
                <label>
                    <input type="radio" name="q${idx}" value="${opIdx}"> ${opcion}
                </label>`;
        });
        htmlContent += `</div>`;
    });
    
    examForm.innerHTML = htmlContent;
}

function evaluarExamen() {
    if (preguntasExamenActual.length === 0) return;
    
    const pesoVariante = 10 / preguntasExamenActual.length;
    let nota = 0;
    let respondidasTodas = true;
    
    preguntasExamenActual.forEach((preg, idx) => {
        const opciones = document.getElementsByName("q" + idx);
        let respondida = false;
        for (const op of opciones) {
            if (op.checked) {
                if (parseInt(op.value) === preg.correct) {
                    nota += pesoVariante;
                }
                respondida = true;
                break;
            }
        }
        if (!respondida) respondidasTodas = false;
    });
    
    if (!respondidasTodas) {
        alert("Por favor, marca una respuesta en absolutamente todas las preguntas antes de entregar el examen.");
        return;
    }
    
    const resultDiv = document.getElementById('examResult');
    resultDiv.style.display = 'block';
    const btn = document.getElementById('submitExamBtn');
    if (btn) btn.style.display = 'none';
    
    // Redondear nota a 1 decimal máximo
    nota = Math.round(nota * 10) / 10;
    
    if (nota >= 9) {
        resultDiv.style.background = "rgba(16, 185, 129, 0.15)";
        resultDiv.style.color = "var(--success)";
        resultDiv.style.border = "1px solid var(--success)";
        resultDiv.innerHTML = `🎉 ¡EXCELENTE PERFECTO! Has sacado ${nota}/10. Eres oficialmente un programador web en crecimiento.`;
        completedLessons.add(currentLessonIndex); 
        updateProgress();
        renderMenu();
    } else if (nota >= 5) {
        resultDiv.style.background = "rgba(247, 223, 30, 0.15)";
        resultDiv.style.color = "var(--js-yellow)";
        resultDiv.style.border = "1px solid var(--js-yellow)";
        resultDiv.innerHTML = `🌟 ¡Aprobaste! Obtuviste un ${nota}/10. Tienes una base sólida, pero siempre se puede mejorar revisando la teoría.`;
        completedLessons.add(currentLessonIndex);
        updateProgress();
        renderMenu();
    } else {
        resultDiv.style.background = "rgba(239, 68, 68, 0.15)";
        resultDiv.style.color = "var(--error)";
        resultDiv.style.border = "1px solid var(--error)";
        resultDiv.innerHTML = `😟 Obtuviste un ${nota}/10. Necesitas repasar los conceptos teóricos básicos de las lecciones pasadas. ¡No te rindas!`;
    }
    
    resultDiv.scrollIntoView({ behavior: 'smooth' });
}

document.addEventListener('DOMContentLoaded', () => {
    init();
    
    // Lógica del Pop-up Onboarding
    const welcomeModal = document.getElementById('welcomeModal');
    const startCourseBtn = document.getElementById('startCourseBtn');
    
    if (welcomeModal && startCourseBtn) {
        startCourseBtn.addEventListener('click', () => {
            welcomeModal.classList.add('hidden');
            setTimeout(() => {
                welcomeModal.style.display = 'none';
            }, 400); // 400ms empata con animaciones CSS
        });
    }

    const toggleTerminalBtn = document.getElementById('toggleTerminalBtn');
    const terminalModal = document.getElementById('terminalModal');
    const closeTerminalBtn = document.getElementById('closeTerminalBtn');
    
    if (toggleTerminalBtn && terminalModal) {
        toggleTerminalBtn.addEventListener('click', () => {
            terminalModal.classList.remove('hidden');
            if (globalEditor) {
                setTimeout(() => {
                    globalEditor.refresh();
                }, 100);
            }
        });
        
        if (closeTerminalBtn) {
            closeTerminalBtn.addEventListener('click', () => {
                terminalModal.classList.add('hidden');
            });
        }
        
        // Cerrar tocando afuera de la caja
        terminalModal.addEventListener('click', (e) => {
            if (e.target === terminalModal) {
                terminalModal.classList.add('hidden');
            }
        });
    }
});
