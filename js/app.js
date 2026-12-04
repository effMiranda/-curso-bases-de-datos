const lessonData=[
{title:"El modelo relacional",eyebrow:"MÓDULO 01 · FUNDAMENTOS",intro:"Una base de datos bien diseñada comienza con una buena estructura.",time:"12 minutos"},
{title:"Claves primarias y foráneas",eyebrow:"MÓDULO 02 · IDENTIDAD Y REFERENCIAS",intro:"Aprende a identificar cada registro y conectar tablas de forma consistente.",time:"15 minutos"},
{title:"Relaciones entre tablas",eyebrow:"MÓDULO 03 · MODELADO",intro:"Representa cómo interactúan las entidades de tu sistema.",time:"15 minutos"},
{title:"Modelo entidad-relación",eyebrow:"MÓDULO 04 · DISEÑO VISUAL",intro:"Pasa de una necesidad del negocio a un plano de datos comprensible.",time:"18 minutos"},
{title:"Normalización",eyebrow:"MÓDULO 05 · CALIDAD DE DATOS",intro:"Organiza la información para reducir duplicidad y anomalías.",time:"18 minutos"},
{title:"Tipos y restricciones",eyebrow:"MÓDULO 06 · INTEGRIDAD",intro:"Define qué datos pueden guardarse y qué reglas deben cumplir.",time:"12 minutos"},
{title:"Consultas SQL y JOIN",eyebrow:"MÓDULO 07 · CONSULTAS",intro:"Combina información de varias tablas para responder preguntas reales.",time:"20 minutos"},
{title:"Proyecto integrador",eyebrow:"MÓDULO 08 · APLICACIÓN",intro:"Diseña una base de datos desde el análisis hasta las consultas.",time:"30 minutos"}
];
const quizzes=[
[
{q:"¿Qué representa una fila dentro de una tabla?",a:["Una entidad completa del sistema","Un registro o elemento concreto","El tipo de dato de una columna","Una relación entre dos bases"],c:1,e:"Cada fila representa un registro individual."},
{q:"¿Qué representa una columna?",a:["Una característica o atributo","Una relación entre bases de datos","Un conjunto de tablas","Una consulta SQL"],c:0,e:"Las columnas definen los atributos que describen cada registro."},
{q:"¿Por qué separar usuarios y pedidos?",a:["Para tener más tablas","Para evitar repetir datos del usuario en cada pedido","Porque SQL no permite tablas grandes","Para eliminar las claves"],c:1,e:"Separar entidades evita duplicidad y facilita mantener los datos consistentes."},
{q:"En el ejemplo, ¿qué dato conecta pedidos con usuarios?",a:["El total","El nombre","id_usuario","La fecha"],c:2,e:"id_usuario aparece como identificador en usuarios y referencia en pedidos."},
{q:"¿Una base relacional permite relacionar distintas tablas?",a:["Sí, mediante valores y claves relacionadas","No, cada tabla funciona aislada","Solo si tienen las mismas columnas","Solo si tienen el mismo número de filas"],c:0,e:"Las relaciones conectan registros de distintas tablas mediante claves."}
],
[
{q:"¿Cuál es la función principal de una PK?",a:["Identificar de forma única cada fila","Guardar varias direcciones","Permitir valores duplicados","Ordenar automáticamente la tabla"],c:0,e:"Una PK identifica un registro de manera única y no admite NULL."},
{q:"¿Qué es una FK?",a:["Una clave que siempre es texto","Una columna que referencia una clave única de otra tabla","Una copia de toda la tabla","Un índice para ordenar"],c:1,e:"Una FK mantiene una referencia válida hacia otra tabla."},
{q:"¿Una PK puede repetirse?",a:["Sí, siempre","Solo cuando es numérica","No","Solo si la tabla está vacía"],c:2,e:"La unicidad es una propiedad esencial de la PK."},
{q:"¿Puede repetirse el valor de una FK?",a:["Nunca","Sí, por ejemplo cuando varios pedidos pertenecen al mismo usuario","Solo si es NULL","Solo en tablas temporales"],c:1,e:"En una relación 1:N, muchas filas pueden referenciar la misma fila padre."},
{q:"¿Qué ocurre si guardas un pedido con id_usuario = 99 y ese usuario no existe?",a:["La FK rechaza la referencia","La base crea el usuario","El pedido se guarda sin relación","El ID se convierte en cero"],c:0,e:"La integridad referencial impide guardar una FK que no encuentre una clave válida en la tabla referenciada."},
{q:"¿Cuál puede ser una clave primaria?",a:["Un nombre que se repite","Un identificador id autogenerado","Una descripción larga","Una fecha que puede quedar vacía"],c:1,e:"Un identificador sustituto es una opción común si es único, no nulo y estable."},
{q:"¿Qué es una clave compuesta?",a:["Una clave que combina dos o más columnas","Una FK que apunta a dos bases","Una clave que siempre es texto","Una copia de la PK"],c:0,e:"Dos o más columnas pueden formar juntas la PK; por ejemplo id_pedido + id_producto."},
{q:"¿Para qué sirve ON DELETE RESTRICT?",a:["Borrar automáticamente los registros relacionados","Impedir borrar el padre mientras tenga filas relacionadas","Permitir FK duplicadas","Cambiar la PK"],c:1,e:"RESTRICT protege los registros dependientes hasta resolver sus referencias."}
],
[
{q:"Un cliente puede tener muchos pedidos. ¿Qué relación es?",a:["1:1","1:N","N:M","N:1 en ambos sentidos"],c:1,e:"Un cliente tiene muchos pedidos; cada pedido pertenece a un cliente."},
{q:"Muchos alumnos pueden cursar muchos cursos. ¿Qué relación es?",a:["1:N","1:1","N:M","No existe relación"],c:2,e:"Ambos lados admiten múltiples registros; normalmente se resuelve con una tabla intermedia."},
{q:"¿Cómo se implementa normalmente una relación N:M?",a:["Con una tabla intermedia","Duplicando las tablas","Con una columna de texto con todos los IDs","Eliminando las claves primarias"],c:0,e:"La tabla intermedia guarda las FK de ambas entidades."},
{q:"En una relación 1:N, ¿dónde suele ubicarse la FK?",a:["En el lado 1","En ambas tablas siempre","En el lado N","En una tabla sin relación"],c:2,e:"La FK se coloca normalmente en la tabla del lado muchos."},
{q:"Una persona puede no tener perfil o tener uno; cada perfil pertenece a una sola persona. ¿Qué cardinalidad máxima es?",a:["1:1","1:N","N:M","No existe relación"],c:0,e:"La relación es 1:1. Que sea opcional para la persona no cambia su cardinalidad máxima."},
{q:"En una relación 1:1, ¿qué ayuda a impedir que dos personas compartan el mismo perfil?",a:["Una FK con UNIQUE","Una columna VARCHAR","Un ORDER BY","Una FK sin restricción"],c:0,e:"UNIQUE sobre la FK asegura que cada perfil sea referenciado como máximo por una persona."},
{q:"¿Qué información propia puede guardar una tabla puente detalle_pedido?",a:["La contraseña del cliente","La cantidad del producto dentro del pedido","El nombre de la base de datos","El color de la pantalla"],c:1,e:"Cantidad y precio aplicado describen la asociación entre pedido y producto, no solo al producto."},
{q:"¿Por qué no conviene guardar varios id_producto separados por comas en pedidos?",a:["Porque impide consultar y validar cada relación correctamente","Porque SQL no permite números","Porque una PK no puede ser numérica","Porque toda tabla debe tener una sola columna"],c:0,e:"Cada asociación debe ser un registro; la tabla puente permite claves foráneas, restricciones y consultas correctas."}
],
[
{q:"¿Qué representa una entidad en un modelo ER?",a:["Un proceso SQL","Un objeto o concepto del dominio","Una contraseña","Un archivo de estilos"],c:1,e:"Una entidad es algo sobre lo que necesitamos almacenar información."},
{q:"¿Qué representa un atributo?",a:["Una característica de una entidad","Una conexión física de red","Una consulta","Una copia de seguridad"],c:0,e:"Los atributos describen las propiedades de una entidad."},
{q:"¿Qué debe expresar una relación en un diagrama ER?",a:["El color de las tablas","La regla de asociación entre entidades","El orden de creación","El lenguaje de programación"],c:1,e:"Las relaciones representan cómo se asocian las entidades según las reglas del negocio."},
{q:"¿Cuál de estos elementos suele ser una entidad?",a:["El color de una pantalla","Un pedido que tiene identidad y datos propios","La palabra SELECT","El tamaño de letra"],c:1,e:"Un pedido es algo identificable sobre lo que necesitamos almacenar información."},
{q:"En el caso de pedidos y productos, ¿para qué sirve DETALLE_PEDIDO?",a:["Para reemplazar a los clientes","Para representar cada producto incluido en un pedido y guardar cantidad","Para almacenar contraseñas","Para eliminar la relación"],c:1,e:"La tabla detalle representa la asociación N:M y puede guardar atributos como cantidad y precio."},
{q:"¿Qué conviene hacer antes de convertir el modelo ER en tablas?",a:["Validar las reglas con ejemplos del negocio","Elegir colores para las tablas","Crear todas las columnas posibles","Escribir consultas sin conocer los datos"],c:0,e:"Validar el modelo con ejemplos reales permite detectar reglas omitidas o relaciones incorrectas antes de implementar."},
{q:"¿Toda palabra sustantiva del problema debe convertirse en entidad?",a:["Sí, siempre","No; debe tener identidad y sentido propio en el dominio","Solo si es plural","Solo si tiene más de cinco letras"],c:1,e:"No todo sustantivo necesita una tabla. Hay que analizar si representa algo que debe identificarse y gestionarse."},
{q:"¿Cuándo conviene elaborar el diagrama ER?",a:["Después de programar toda la aplicación","Antes de implementar las tablas","Solo cuando hay errores","Nunca"],c:1,e:"El diagrama permite validar estructura y reglas antes de construir la base."}
],
[
{q:"¿Qué busca la normalización?",a:["Aumentar la repetición","Reducir redundancia y anomalías","Eliminar todas las relaciones","Guardar todo en una tabla"],c:1,e:"La normalización organiza dependencias para reducir problemas de actualización."},
{q:"¿Qué problema ocurre cuando un teléfono repetido queda distinto en algunas filas?",a:["Anomalía de actualización","Anomalía de inserción","Anomalía de eliminación","Error de sintaxis"],c:0,e:"El mismo dato se actualizó en algunos lugares, pero no en todos."},
{q:"¿Qué exige la primera forma normal?",a:["Una lista separada por comas","Un valor individual por celda","Eliminar todas las claves","Una tabla por cada columna"],c:1,e:"1FN evita listas o grupos repetidos dentro de una celda."},
{q:"En detalle_pedido(id_pedido, id_producto, cantidad), con clave compuesta por los dos primeros campos, ¿de qué depende cantidad?",a:["Solo de id_pedido","Solo de id_producto","De la combinación de ambos","Del nombre de la tabla"],c:2,e:"La cantidad de ese producto en ese pedido depende de la combinación pedido-producto."},
{q:"Si id_comuna determina nombre_comuna, ¿dónde conviene guardar nombre_comuna?",a:["Repetido en cada pedido","En la tabla comunas","En la tabla detalle_pedido","En ninguna parte"],c:1,e:"El nombre depende de id_comuna; mantenerlo en COMUNAS evita repetirlo en clientes y otros registros."},
{q:"¿Qué exige principalmente la primera forma normal (1FN)?",a:["Valores atómicos y sin grupos repetidos","Que todas las tablas tengan dos columnas","Eliminar todas las claves","Que cada campo sea texto"],c:0,e:"Cada campo debe contener un valor indivisible para el modelo relacional elegido."},
{q:"¿Qué problema ayuda a evitar la normalización?",a:["Que SQL tenga palabras reservadas","Anomalías al insertar, actualizar o eliminar","Que existan índices","Que una tabla tenga PK"],c:1,e:"Una estructura correcta reduce inconsistencias y anomalías de modificación."},
{q:"¿Normalizar significa crear la mayor cantidad posible de tablas?",a:["Sí, siempre","Solo si hay más de 1000 filas","No; significa representar correctamente datos y dependencias","Sí, una tabla por cada columna"],c:2,e:"El objetivo es un diseño correcto, no maximizar el número de tablas."}
],
[
{q:"¿Qué restricción impide valores nulos?",a:["NOT NULL","ORDER BY","GROUP BY","DISTINCT"],c:0,e:"NOT NULL obliga a que el campo tenga un valor."},
{q:"¿Qué tipo es adecuado para importes monetarios exactos?",a:["FLOAT","DECIMAL","BOOLEAN","TEXT siempre"],c:1,e:"DECIMAL permite precisión fija, apropiada para importes."},
{q:"¿Qué hace UNIQUE?",a:["Permite duplicados","Impide valores repetidos en la columna o combinación definida","Borra los valores nulos","Ordena los registros"],c:1,e:"UNIQUE establece que los valores no se repitan según la restricción."},
{q:"¿Para qué sirve DEFAULT?",a:["Para definir un valor usado si no se entrega otro","Para eliminar una tabla","Para unir dos consultas","Para crear una FK automáticamente"],c:0,e:"DEFAULT asigna un valor predeterminado cuando no se especifica uno."},
{q:"¿Qué tipo elegirías para guardar el precio de un producto?",a:["VARCHAR","FLOAT en todos los casos","DECIMAL(10,2)","BOOLEAN"],c:2,e:"DECIMAL guarda una precisión decimal fija, adecuada para importes monetarios."},
{q:"¿Qué diferencia hay entre DATE y TIMESTAMP?",a:["DATE guarda solo fecha; TIMESTAMP representa fecha y hora","Son siempre idénticos","DATE guarda texto y TIMESTAMP números","TIMESTAMP solo guarda años"],c:0,e:"DATE representa una fecha de calendario; TIMESTAMP incorpora hora y su manejo temporal depende del motor."},
{q:"¿Qué regla evita que el stock sea negativo?",a:["CHECK (stock >= 0)","ORDER BY stock","DEFAULT NULL","UNIQUE (stock)"],c:0,e:"CHECK permite exigir una condición para cada valor guardado."},
{q:"¿Por qué no basta con validar los datos solo en la pantalla?",a:["Porque los datos pueden llegar desde otros procesos o aplicaciones","Porque la base de datos no acepta reglas","Porque NOT NULL solo funciona en pantallas","Porque SQL no permite validar"],c:0,e:"Las restricciones en la base protegen la integridad aunque los datos lleguen desde otra aplicación o integración."}
],
[
{q:"¿Qué hace INNER JOIN?",a:["Combina filas con coincidencia entre tablas","Borra registros duplicados","Crea una base de datos","Devuelve siempre todas las filas de la izquierda"],c:0,e:"INNER JOIN devuelve filas que cumplen la condición de unión."},
{q:"¿Qué devuelve LEFT JOIN?",a:["Solo coincidencias","Todas las filas de la tabla derecha","Todas las filas de la izquierda y coincidencias de la derecha","Solo filas sin coincidencia"],c:2,e:"LEFT JOIN conserva todas las filas de la tabla izquierda, aunque no tengan coincidencia."},
{q:"¿Qué ocurre si un registro padre tiene tres registros relacionados?",a:["El JOIN puede devolver tres filas para ese padre","El JOIN elimina al padre","La consulta siempre falla","Se crea una tabla nueva"],c:0,e:"Una relación 1:N puede multiplicar las filas del resultado. Cada fila representa una combinación válida."},
{q:"¿Qué cláusula define normalmente la condición de unión?",a:["WHERE","ON","ORDER BY","LIMIT"],c:1,e:"ON expresa cómo se relacionan las columnas de ambas tablas."},
{q:"¿Qué diferencia hay entre WHERE y HAVING?",a:["WHERE filtra filas y HAVING filtra grupos","Son idénticos","HAVING ordena filas","WHERE solo funciona con JOIN"],c:0,e:"WHERE actúa antes de agrupar; HAVING filtra los grupos después de GROUP BY."},
{q:"¿Qué consulta cuenta pedidos por usuario?",a:["SELECT id_usuario, COUNT(*) FROM pedidos GROUP BY id_usuario","SELECT COUNT(*) FROM usuarios","SELECT id_usuario FROM pedidos ORDER BY COUNT(*)","SELECT * FROM pedidos WHERE COUNT(*)"],c:0,e:"GROUP BY crea un grupo por usuario y COUNT(*) cuenta los pedidos de cada grupo."},
{q:"¿Cómo se consulta correctamente un valor ausente en correo?",a:["correo = NULL","correo IS NULL","correo == vacío","correo NOT"],c:1,e:"NULL se comprueba con IS NULL o IS NOT NULL, no con el operador de igualdad."},
{q:"Después de un LEFT JOIN, ¿por qué COUNT(p.id_pedido) puede ser mejor que COUNT(*)?",a:["Porque no cuenta la fila conservada del usuario sin pedido","Porque COUNT(*) no existe","Porque COUNT(columna) cuenta valores repetidos","Porque elimina usuarios"],c:0,e:"COUNT(columna) ignora NULL; así un usuario sin pedidos obtiene cero y no uno."}
],
[
{q:"¿Cuál es un buen primer paso antes de crear tablas?",a:["Escribir INSERT","Entender el problema y sus entidades","Crear columnas al azar","Elegir colores para la interfaz"],c:1,e:"Primero se analiza el dominio, sus reglas y relaciones; después se modela."},
{q:"En un sistema de bodega, ¿qué podría ser una entidad?",a:["Un tote","El color del botón","El tamaño de pantalla","Una línea de CSS"],c:0,e:"Un tote puede tener identidad, atributos y relaciones con movimientos u órdenes."},
{q:"¿Qué debe documentarse antes de implementar?",a:["Solo los nombres de las tablas","Entidades, atributos, claves, relaciones y reglas","Solo el diseño visual","Únicamente las consultas finales"],c:1,e:"El modelo debe representar las necesidades y reglas del negocio."},
{q:"¿Qué valida una buena prueba de diseño?",a:["Que las relaciones y restricciones representen el caso real","Que todas las tablas tengan igual cantidad de filas","Que no existan FK","Que todo se guarde en una sola tabla"],c:0,e:"El diseño debe ser consistente y permitir responder preguntas reales del sistema."},
{q:"¿Por qué detalle_pedido necesita una tabla propia?",a:["Para resolver la relación N:M y guardar cantidad por producto y pedido","Para duplicar los pedidos","Para guardar los colores de los productos","Porque una FK no puede repetirse"],c:0,e:"La tabla puente representa cada asociación entre pedido y producto, y puede guardar atributos como cantidad."},
{q:"¿Cómo conservas el historial de un tote?",a:["Sobrescribiendo siempre el estado anterior","Guardando cada evento como una nueva fila relacionada con el tote","Creando una tabla nueva por cada día","Guardando todos los eventos en un texto separado por comas"],c:1,e:"Un registro por evento permite consultar la secuencia, fechas y estados anteriores."},
{q:"¿Qué prueba comprueba la integridad referencial?",a:["Insertar un pedido con un usuario inexistente y verificar que la FK lo rechace","Cambiar el color de una tabla","Ordenar por nombre","Insertar un registro con todas las columnas vacías"],c:0,e:"La FK debe impedir referencias a registros padre que no existen."},
{q:"¿Qué debe incluir una entrega final bien documentada?",a:["Solo capturas de pantalla","Diagrama ER, script SQL, datos de prueba, consultas y explicación","Solo el nombre de las tablas","Únicamente una consulta SELECT"],c:1,e:"La entrega debe demostrar diseño, implementación, pruebas y capacidad de explicar las decisiones."}
]
];
let currentLesson=0;
let answers={};
let submitted=false;
let completed=new Set(JSON.parse(localStorage.getItem("datalab-completed")||"[]"));
let supabaseClient=null,currentUser=null,quizScores={},reflections={},courseOpening=false;
const $=s=>document.querySelector(s);
const $$=s=>document.querySelectorAll(s);
const firstLessonMarkup=$("#lessonContent").innerHTML;
function showToast(msg){const t=$("#toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2300)}
function saveProgress(){localStorage.setItem("datalab-completed",JSON.stringify([...completed]));updateProgress();persistCourseProgress()}
let progressSaveQueue=Promise.resolve();
function persistCourseProgress(){
 if(!currentUser||!supabaseClient)return progressSaveQueue;
 const userId=currentUser.id;
 const status=$("#courseSaveStatus");
 if(status)status.textContent="Guardando en la base de datos…";
 const payload={user_id:userId,completed_lessons:[...completed],current_lesson:currentLesson,quiz_results:{...quizScores},reflections:{...reflections},updated_at:new Date().toISOString()};
 progressSaveQueue=progressSaveQueue.catch(()=>{}).then(async()=>{
  try{
   const {error}=await supabaseClient.from("course_test_progress").upsert(payload,{onConflict:"user_id"});
   if(error)throw error;
   if(currentUser?.id===userId&&status)status.textContent="Guardado en la base de datos";
  }catch(error){
   if(currentUser?.id===userId&&status)status.textContent="Error al guardar";
   console.error("Progreso:",error?.message||error);
  }
 });
 return progressSaveQueue;
}
function updateProgress(){const n=completed.size,p=Math.round(n/8*100);$("#progressPercent").textContent=p+"%";$("#progressBar").style.width=p+"%";$("#progressText").textContent=n+" de 8 clases completadas";const num=$("#currentLessonNumber"),name=$("#currentLessonName"),hint=$("#currentLessonHint");if(num)num.innerHTML=String(currentLesson+1).padStart(2,"0")+" <small class=\"muted-strong\">/ 08</small>";if(name)name.textContent=lessonData[currentLesson].title;if(hint)hint.textContent=completed.has(currentLesson)?"Clase completada":n===0?"Tu primera clase te espera":"Retoma tu aprendizaje";$$(".lesson-link").forEach((el,i)=>{el.querySelector(".lesson-number").classList.toggle("done",completed.has(i));el.querySelector(".lesson-state").textContent=completed.has(i)?"✓":i===currentLesson?"●":"○"})}
function openLesson(i){currentLesson=Math.max(0,Math.min(7,i));$("[data-view=\"inicio\"]").classList.remove("active");answers={};submitted=false;$("#homeView").classList.remove("active");$("#lessonView").classList.add("active");$("#crumbCurrent").textContent="Clase "+String(i+1).padStart(2,"0");$("#lessonEyebrow").textContent=lessonData[i].eyebrow;$("#lessonTitle").innerHTML=lessonData[i].title.replace(/(relacional|foráneas|tablas|entidad-relación|Normalización|restricciones|JOIN|integrador)/i,"<em>$1.</em>");$("#lessonIntro").textContent=lessonData[i].intro;$("#lessonTime").textContent=lessonData[i].time;$("#lessonContent").classList.toggle("future-lesson",i>0);if(i===0){$("#lessonContent").innerHTML=firstLessonMarkup}else{$("#lessonContent").innerHTML=buildComingLesson(i)}if(i===3)renderErBuilder();const reflectionField=$("#reflection");if(reflectionField)reflectionField.value=reflections[currentLesson]||"";renderQuiz();applyGlossaryHints();const savedQuiz=quizScores[currentLesson];if(savedQuiz){const scoreLabel=$("#quizScore");if(scoreLabel)scoreLabel.textContent="Último resultado guardado: "+savedQuiz.score+"/"+savedQuiz.total;}updateProgress();const nextButton=$("#nextLesson"),nextTitle=$("#nextLessonTitle"),nextDescription=$("#nextLessonDescription");if(nextButton)nextButton.textContent=i===7?"Volver al panel principal →":"Siguiente módulo →";if(nextTitle)nextTitle.textContent=i===7?"¡Has completado la ruta!":lessonData[i+1].title;if(nextDescription)nextDescription.textContent=i===7?"Puedes volver al panel para revisar tus avances y repetir las evaluaciones.":lessonData[i+1].intro;persistCourseProgress();$(".lesson-link").forEach((el,j)=>el.classList.toggle("active",j===i));$("#sidebar").classList.remove("open");window.scrollTo({top:0,behavior:"smooth"})}
function buildComingLesson(i){const content=[
["La identidad de cada registro","Una tabla necesita una forma confiable de distinguir una fila de todas las demás. Para eso usamos una clave primaria (PK). Una clave foránea (FK) permite referenciar una fila de otra tabla y mantener la integridad referencial.","Ejemplo: usuarios.id_usuario es PK. En pedidos, id_usuario es FK que apunta a usuarios.id_usuario.","PK: identifica la fila en su propia tabla. FK: referencia una clave de otra tabla. Una FK puede repetirse; una PK no."],
["Las relaciones describen reglas del negocio","Una relación expresa cuántos registros de una entidad pueden asociarse con registros de otra. La cardinalidad debe reflejar las reglas reales del negocio.","1:1 — una persona tiene un perfil. 1:N — un cliente tiene muchos pedidos. N:M — muchos alumnos cursan muchos cursos.","Una relación N:M suele implementarse mediante una tabla puente que contiene las claves foráneas de ambas entidades."],
["Del problema al diagrama","Un diagrama entidad-relación (ER) representa entidades, atributos, claves y relaciones antes de implementar la base de datos.","Identifica sustantivos del problema como posibles entidades; atributos como columnas; y reglas como relaciones y cardinalidades.","No diseñes desde las pantallas de la aplicación: primero comprende la información y las reglas del dominio."],
["Organizar sin repetir innecesariamente","La normalización es un conjunto de principios para estructurar tablas y reducir redundancia y anomalías de inserción, actualización y eliminación.","1FN: valores atómicos y sin grupos repetidos. 2FN: 1FN y dependencia completa de cada clave candidata. 3FN: 2FN y sin dependencias transitivas indebidas de atributos no clave.","Normalizar no significa crear el máximo número de tablas: significa representar dependencias correctamente."],
["Los datos también necesitan reglas","El tipo de dato limita qué valores se almacenan. Las restricciones protegen la calidad y consistencia de la información.","Ejemplos: INT para cantidades enteras, DECIMAL para importes, DATE para fechas, VARCHAR para texto variable. NOT NULL, UNIQUE, CHECK y DEFAULT expresan reglas.","Elige tipos según el significado del dato. Para dinero, evita FLOAT si necesitas precisión decimal."],
["Consultar varias tablas","SQL permite recuperar datos relacionados. JOIN combina filas usando una condición entre columnas.","INNER JOIN devuelve coincidencias. LEFT JOIN conserva todas las filas de la tabla izquierda y agrega coincidencias cuando existen.","Comprueba siempre la cardinalidad: un JOIN puede multiplicar filas si la relación es uno a muchos."],
["Diseña antes de implementar","En el proyecto final analizarás un caso, identificarás entidades, atributos, claves, relaciones y reglas; luego llevarás el modelo a SQL.","Caso sugerido: operación de bodega con usuarios, órdenes, productos, totes y movimientos. Define qué representa cada registro y cómo se conectan.","Un buen diseño debe responder al negocio, evitar inconsistencias y permitir consultas útiles."]
][i-1];const sapExample=i===6?'<div class="content-block"><div class="block-kicker">04 / CASO DE OPERACIÓN · SAP</div><h2>Buscar productos por peso en SAP</h2><p>En un escenario SAP habitual, MARA contiene datos generales del material y MAKT sus descripciones. NTGEW representa peso neto, BRGEW peso bruto y GEWEI la unidad de medida.</p><pre class="sql-example"><code>SELECT M.MATNR, T.MAKTX, M.NTGEW, M.BRGEW, M.GEWEI\nFROM MARA M\nLEFT JOIN MAKT T\n  ON T.MATNR = M.MATNR\n AND T.SPRAS = &#39;S&#39;\nWHERE M.NTGEW BETWEEN 5 AND 10\n  AND M.GEWEI = &#39;KG&#39;\nORDER BY M.NTGEW;</code></pre><div class="insight"><span>✳</span><p><strong>Importante:</strong> ejemplo didáctico para SAP HANA. Tablas, campos, idioma, mandante y permisos dependen de la instalación. No ejecutes SQL directo contra producción sin autorización; en SAP GUI se suelen usar transacciones, reportes o vistas aprobadas.</p></div></div>':'';const architectureExample=i===7?'<div class="content-block"><div class="block-kicker">04 / EJEMPLO SIMPLE · PEDIDO DE BODEGA</div><h2>¿Cómo viaja un pedido?</h2><p>Imagina este pedido ficticio: el cliente solicita 2 productos. SAP registra el pedido y sus líneas; el sistema de bodega genera tareas; el picker confirma cantidades; el tote transporta los productos a la etapa siguiente; Validación revisa y el pedido continúa a despacho.</p><div class="table-demo"><div class="table-title">PEDIDO 45001 · EJEMPLO DIDÁCTICO</div><div class="table-scroll"><table><thead><tr><th>Producto</th><th>Cantidad</th><th>Peso unitario</th></tr></thead><tbody><tr><td>Producto A</td><td>4</td><td>2 kg</td></tr><tr><td>Producto B</td><td>1</td><td>6 kg</td></tr></tbody></table></div></div><p>Una consulta podría buscar productos por peso, otra revisar las líneas pendientes y otra relacionar el pedido con las tareas o movimientos. Los nombres de tablas reales dependen de la instalación de SAP y WMS de la empresa.</p></div><div class="content-block"><div class="block-kicker">05 / ARQUITECTURA · SAP + MYSQL</div><h2>Dos bases, responsabilidades distintas</h2><p>SAP puede utilizar SAP HANA u otro motor compatible. Una aplicación propia puede usar MySQL. No compiten: SAP puede seguir siendo el sistema oficial y la aplicación puede consumir datos mediante APIs, servicios OData, vistas CDS o integraciones autorizadas.</p><div class="definition-grid"><div><b>SAP</b><small>Pedidos, materiales, inventario y procesos oficiales.</small></div><div><b>MySQL</b><small>Datos de la aplicación complementaria, seguimiento o análisis propio.</small></div><div><b>Integración</b><small>Intercambio controlado, permisos y reglas claras de sincronización.</small></div></div><div class="insight"><span>✳</span><p><strong>Regla de oro:</strong> no duplicar sin control el dato maestro ni modificar la base productiva de SAP desde una aplicación externa.</p></div></div>':'';const pkfkLab=i===1?'<div class="content-block"><div class="block-kicker">03 / LABORATORIO INTERACTIVO</div><h2>Comprueba cómo trabajan PK y FK</h2><p>La PK identifica cada usuario. La FK de pedidos apunta a esa identidad. Agrega pedidos y usuarios, o prueba una referencia inválida.</p><div class="pkfk-lab" id="pkfkLab"><div class="pkfk-toolbar"><span class="pkfk-status"><i></i> BASE DE DATOS DE PRUEBA</span><span class="pkfk-counter" id="pkfkSummary">3 usuarios · 2 pedidos</span></div><div class="pkfk-tables"><section class="pkfk-table"><header><b>USUARIOS</b><small>PK · id_usuario</small></header><div class="pkfk-rows" id="pkfkUsers"><div><strong>1</strong><span>Pedro</span><em>PK</em></div><div><strong>2</strong><span>Juan</span><em>PK</em></div><div><strong>3</strong><span>María</span><em>PK</em></div></div></section><div class="pkfk-link">1 <span>──────▶</span> N</div><section class="pkfk-table orders"><header><b>PEDIDOS</b><small>FK · id_usuario</small></header><div class="pkfk-rows" id="pkfkOrders"><div><strong>101</strong><span>Usuario 1</span><em class="fk-tag">FK 1</em></div><div><strong>102</strong><span>Usuario 1</span><em class="fk-tag">FK 1</em></div></div></section></div><div class="pkfk-actions"><button type="button" id="pkfkAddOrder">+ Pedido para Pedro</button><button type="button" id="pkfkAddUser">+ Agregar usuario</button><button type="button" id="pkfkInvalid">Probar FK inválida</button><button type="button" class="subtle" id="pkfkReset">Reiniciar</button></div><p class="pkfk-feedback" id="pkfkFeedback" aria-live="polite">Dos pedidos pueden apuntar al mismo usuario: la FK puede repetirse.</p></div><div class="insight"><span>✳</span><p><strong>Qué debes recordar:</strong> la PK es única dentro de su tabla. La FK puede repetirse, pero debe apuntar a una clave válida (salvo que la relación permita NULL).</p></div></div>':'';const constraintsLab=i===5?'<div class="content-block"><div class="block-kicker">06 / LABORATORIO · RESTRICCIONES</div><h2>¿La base acepta este registro?</h2><p>Simula las reglas de una tabla de productos. Prueba datos válidos e inválidos para entender NOT NULL, UNIQUE y CHECK.</p><div class="constraints-lab" id="constraintsLab"><div class="constraints-form"><label>Código<input id="constraintCode" value="PRD-001" maxlength="16"></label><label>Descripción<input id="constraintName" value="Caja de prueba" maxlength="60"></label><label>Cantidad<input id="constraintQty" type="number" value="5" min="-100" max="1000"></label><button type="button" id="constraintTry">Intentar INSERT</button><button type="button" id="constraintReset" class="subtle">Reiniciar datos</button></div><p id="constraintFeedback" class="sql-practice-feedback" aria-live="polite">Reglas: código y descripción NOT NULL, código UNIQUE, cantidad CHECK (cantidad &gt; 0).</p><div class="table-scroll" id="constraintRows"><table><thead><tr><th>codigo</th><th>descripcion</th><th>cantidad</th></tr></thead><tbody><tr><td>PRD-000</td><td>Producto inicial</td><td>10</td></tr></tbody></table></div></div></div>':'';
const normalizationLab=i===4?'<div class="content-block"><div class="block-kicker">06 / TALLER DE NORMALIZACIÓN</div><h2>Detecta la anomalía</h2><p>Una tabla de pedidos repite nombre y teléfono del cliente en cada fila. Identifica qué problema aparece en cada situación.</p><div class="norm-lab" id="normLab"><div class="norm-case"><b>CASO A · ACTUALIZACIÓN</b><p>Un cliente cambia su teléfono. Tiene 8 pedidos y debes modificar el número en 8 filas. Si olvidas una, quedan datos distintos para la misma persona.</p><div class="norm-options"><button type="button" data-norm-answer="update">Anomalía de actualización</button><button type="button" data-norm-answer="insert">Anomalía de inserción</button><button type="button" data-norm-answer="delete">Anomalía de eliminación</button></div><p class="norm-feedback" aria-live="polite" hidden></p></div><div class="norm-case"><b>CASO B · INSERCIÓN</b><p>Quieres registrar un cliente nuevo, pero el diseño exige crear también un pedido. El cliente todavía no ha comprado y no puedes guardarlo.</p><div class="norm-options"><button type="button" data-norm-answer="insert">Anomalía de inserción</button><button type="button" data-norm-answer="update">Anomalía de actualización</button><button type="button" data-norm-answer="delete">Anomalía de eliminación</button></div><p class="norm-feedback" aria-live="polite" hidden></p></div><div class="norm-case"><b>CASO C · ELIMINACIÓN</b><p>Eliminas el único pedido de un cliente y, sin querer, también pierdes el único registro donde estaba guardado su teléfono.</p><div class="norm-options"><button type="button" data-norm-answer="delete">Anomalía de eliminación</button><button type="button" data-norm-answer="insert">Anomalía de inserción</button><button type="button" data-norm-answer="update">Anomalía de actualización</button></div><p class="norm-feedback" aria-live="polite" hidden></p></div><div class="insight"><span>✳</span><p><strong>Solución de diseño:</strong> separar CLIENTES de PEDIDOS y relacionarlos mediante id_cliente. Así los datos del cliente se almacenan una vez.</p></div></div></div>':'';
const relationshipLab=i===2?'<div class="content-block"><div class="block-kicker">06 / DESAFÍO DE CARDINALIDAD</div><h2>Elige la relación correcta</h2><p>Lee cada regla del negocio y selecciona su cardinalidad. No memorices el dibujo: piensa cuántos registros puede tener cada lado.</p><div class="relationship-lab"><div class="relationship-case"><b>Un cliente puede realizar muchos pedidos; cada pedido pertenece a un cliente.</b><div><button type="button" data-rel-answer="1:1">1:1</button><button type="button" data-rel-answer="1:N">1:N</button><button type="button" data-rel-answer="N:M">N:M</button></div><p aria-live="polite"></p></div><div class="relationship-case"><b>Un producto puede estar en muchos pedidos y un pedido puede contener muchos productos.</b><div><button type="button" data-rel-answer="1:1">1:1</button><button type="button" data-rel-answer="1:N">1:N</button><button type="button" data-rel-answer="N:M">N:M</button></div><p aria-live="polite"></p></div><div class="relationship-case"><b>Cada persona tiene un único perfil y cada perfil pertenece a una persona.</b><div><button type="button" data-rel-answer="1:1">1:1</button><button type="button" data-rel-answer="1:N">1:N</button><button type="button" data-rel-answer="N:M">N:M</button></div><p aria-live="polite"></p></div></div></div>':'';
const erBuilder=i===3?"<div class=\"content-block\"><div class=\"block-kicker\">06 / TALLER DE MODELADO ER</div><h2>Diseña tus propias tablas</h2><p>Construye un pequeño modelo de datos. Agrega entidades, define columnas y marca la clave primaria. El diagrama se actualizará mientras trabajas.</p><div class=\"er-builder\" id=\"erBuilder\"><form id=\"erTableForm\" class=\"er-controls\"><label>Nombre de la tabla<input id=\"erTableName\" maxlength=\"28\" placeholder=\"Ej. productos\" required></label><button type=\"submit\">+ Crear tabla</button></form><div class=\"er-controls er-column-controls\"><label>Tabla<select id=\"erTargetTable\"><option value=\"\">Selecciona una tabla</option></select></label><label>Nombre de columna<input id=\"erColumnName\" maxlength=\"28\" placeholder=\"Ej. nombre\" required></label><label>Tipo<select id=\"erColumnType\"><option>INT</option><option>VARCHAR(100)</option><option>DECIMAL(10,2)</option><option>DATE</option><option>BOOLEAN</option><option>UUID</option></select></label><label class=\"er-check\"><input id=\"erColumnPk\" type=\"checkbox\"> Es clave primaria (PK)</label><label>Referencia FK<select id=\"erColumnFk\"><option value=\"\">Sin referencia</option></select></label><button type=\"button\" id=\"erAddColumn\">+ Agregar columna</button></div><div class=\"er-canvas\" id=\"erCanvas\"><p class=\"er-empty\">Crea tu primera tabla para comenzar el modelo.</p></div><div class=\"er-builder-footer\"><span id=\"erSummary\">0 tablas · 0 columnas</span><button type=\"button\" id=\"erGenerateSql\">Generar SQL CREATE TABLE</button><button type=\"button\" class=\"er-reset\" id=\"erReset\">Reiniciar modelo</button></div><pre class=\"sql-example er-generated\" id=\"erGeneratedSql\" hidden><code></code></pre><p class=\"reflection-hint\" id=\"erFeedback\" aria-live=\"polite\">Consejo: toda tabla debería tener una clave primaria que identifique sus registros.</p></div></div>":"";const sqlFilterLab=i===6?'<div class="content-block"><div class="block-kicker">07 / CONSULTAS · WHERE Y GROUP BY</div><h2>Filtra y resume información</h2><p>Usa datos ficticios de movimientos de bodega. Prueba filtros por andén y agrupa los movimientos para contar totes y sumar unidades. Esto es un simulador didáctico: no ejecuta SQL real.</p><div class="sql-filter-lab" id="sqlFilterLab"><div class="sql-filter-controls"><label>Filtrar por andén<select id="sqlDockFilter"><option value="all">Todos los andenes</option><option value="9020">9020</option><option value="9030">9030</option></select></label><button type="button" data-filter-action="where">Aplicar WHERE</button><button type="button" data-filter-action="group">Agrupar por andén</button><button type="button" data-filter-action="reset">Reiniciar</button></div><pre class="sql-example"><code id="sqlFilterCode">SELECT * FROM movimientos;</code></pre><p id="sqlFilterFeedback" class="sql-practice-feedback" aria-live="polite">Elige una operación para consultar los datos.</p><div class="table-scroll sql-filter-result" id="sqlFilterResult"><span>El resultado aparecerá aquí.</span></div></div></div>':'';
const capstoneSchema=i===7?"<div class=\"content-block\"><div class=\"block-kicker\">07 / SCRIPT BASE · POSTGRESQL</div><h2>Esquema inicial para construir el proyecto</h2><p>Este ejemplo crea las seis tablas relacionadas. Ejecútalo en una base de pruebas vacía y estudia el orden: primero las tablas padre y después las que dependen de ellas.</p><pre class=\"sql-example\"><code>CREATE TABLE usuarios (\n  id_usuario BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,\n  nombre VARCHAR(80) NOT NULL,\n  correo VARCHAR(160) UNIQUE\n);\n\nCREATE TABLE productos (\n  id_producto BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,\n  descripcion VARCHAR(120) NOT NULL,\n  peso_kg NUMERIC(10,3) CHECK (peso_kg > 0)\n);\n\nCREATE TABLE totes (\n  id_tote BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,\n  codigo VARCHAR(40) NOT NULL UNIQUE\n);\n\nCREATE TABLE pedidos (\n  id_pedido BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,\n  id_usuario BIGINT NOT NULL REFERENCES usuarios(id_usuario),\n  fecha TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP\n);\n\nCREATE TABLE detalle_pedido (\n  id_pedido BIGINT NOT NULL REFERENCES pedidos(id_pedido),\n  id_producto BIGINT NOT NULL REFERENCES productos(id_producto),\n  cantidad INTEGER NOT NULL CHECK (cantidad > 0),\n  PRIMARY KEY (id_pedido, id_producto)\n);\n\nCREATE TABLE movimientos_tote (\n  id_movimiento BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,\n  id_tote BIGINT NOT NULL REFERENCES totes(id_tote),\n  id_pedido BIGINT REFERENCES pedidos(id_pedido),\n  estado VARCHAR(30) NOT NULL,\n  fecha TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP\n);</code></pre><div class=\"insight\"><span>✳</span><p><strong>Lectura del esquema:</strong> DETALLE_PEDIDO resuelve la relación N:M entre pedidos y productos. MOVIMIENTOS_TOTE conserva eventos sucesivos de un tote; no reemplaza el historial con un único estado actual.</p></div></div>":"";const capstoneDataLab=i===7?"<div class=\"content-block\"><div class=\"block-kicker\">08 / DATOS DE PRUEBA Y CONSULTAS</div><h2>Prueba que el modelo funciona</h2><p>Con las tablas creadas, inserta datos ficticios en orden: primero las tablas sin dependencias, después las que contienen claves foráneas.</p><pre class=\"sql-example\"><code>INSERT INTO usuarios (nombre, correo) VALUES\n('Ana Pérez','ana@example.test'),\n('Luis Soto','luis@example.test');\n\nINSERT INTO productos (descripcion, peso_kg) VALUES\n('Caja pequeña',2.500),\n('Bidón',8.000);\n\nINSERT INTO totes (codigo) VALUES\n('T-1001'),('T-1002');\n\nINSERT INTO pedidos (id_usuario) VALUES (1),(2);\n\nINSERT INTO detalle_pedido (id_pedido,id_producto,cantidad) VALUES\n(1,1,4),(1,2,1),(2,1,2);\n\nINSERT INTO movimientos_tote (id_tote,id_pedido,estado) VALUES\n(1,1,'EN_PICKING'),(1,1,'EN_VALIDACION'),(2,2,'EN_PICKING');</code></pre><p class=\"reflection-hint\">Nota: estos IDs de ejemplo suponen que la base está vacía y que las identidades comienzan en 1. En una base ya utilizada, consulta los IDs reales antes de insertar.</p><pre class=\"sql-example\"><code>-- Pedidos con nombre de usuario\nSELECT p.id_pedido, u.nombre, p.fecha\nFROM pedidos p\nJOIN usuarios u ON u.id_usuario = p.id_usuario;\n\n-- Unidades por producto\nSELECT pr.descripcion, SUM(d.cantidad) AS unidades\nFROM detalle_pedido d\nJOIN productos pr ON pr.id_producto = d.id_producto\nGROUP BY pr.descripcion\nORDER BY unidades DESC;\n\n-- Historial cronológico de cada tote\nSELECT t.codigo, m.estado, m.fecha\nFROM movimientos_tote m\nJOIN totes t ON t.id_tote = m.id_tote\nORDER BY t.codigo, m.fecha;</code></pre><div class=\"insight\"><span>✳</span><p><strong>Prueba de integridad:</strong> intenta insertar un pedido con id_usuario inexistente. La FK debe rechazarlo. Después consulta el historial del tote: deben aparecer sus eventos, no solo el último estado.</p></div></div>":"";const capstoneLab=i===7?'<div class="content-block"><div class="block-kicker">06 / PROYECTO FINAL · PLAN DE CONSTRUCCIÓN</div><h2>Tu primera base de datos de bodega</h2><p>Construye un modelo ficticio que permita registrar pedidos, productos, totes y movimientos. Esta es una propuesta didáctica: adapta las reglas después de validarlas con el negocio.</p><div class="capstone-map"><div><b>USUARIOS 1:N PEDIDOS</b><small>usuarios.id_usuario → pedidos.id_usuario</small></div><div><b>PEDIDOS 1:N DETALLE_PEDIDO</b><small>detalle_pedido.id_pedido referencia pedidos.id_pedido</small></div><div><b>PRODUCTOS 1:N DETALLE_PEDIDO</b><small>detalle_pedido.id_producto referencia productos.id_producto</small></div><div><b>TOTES 1:N MOVIMIENTOS_TOTE</b><small>movimientos_tote.id_tote referencia totes.id_tote</small></div></div><div class="capstone-steps"><h3>Entregables del proyecto</h3><ol><li>Escribe las reglas del negocio y define qué representa cada registro.</li><li>Identifica entidades y atributos; marca PK y FK.</li><li>Define cardinalidades y resuelve relaciones N:M con tablas puente.</li><li>Normaliza para evitar datos de cliente y producto repetidos en cada línea.</li><li>Genera el SQL y crea las tablas en una base de prueba.</li><li>Inserta datos ficticios y comprueba PK, FK, NOT NULL y CHECK.</li><li>Responde preguntas del negocio con SELECT, WHERE, JOIN y GROUP BY.</li></ol></div><div class="capstone-rubric"><h3>Autoevaluación del proyecto · 100 puntos</h3><div><span>Modelo y cardinalidades</span><b>25 pts</b></div><div><span>PK, FK y restricciones</span><b>20 pts</b></div><div><span>Normalización y consistencia</span><b>20 pts</b></div><div><span>Consultas SQL útiles</span><b>25 pts</b></div><div><span>Documentación y explicación</span><b>10 pts</b></div><p>Considera logrado el proyecto desde 80 puntos, siempre que las relaciones y restricciones principales funcionen correctamente.</p></div><pre class="sql-example"><code>-- Pregunta: ¿cuántas unidades se solicitaron por pedido?\nSELECT id_pedido, SUM(cantidad) AS unidades\nFROM detalle_pedido\nGROUP BY id_pedido;\n\n-- Pregunta: ¿qué productos superan 5 kg?\nSELECT id_producto, descripcion, peso_kg\nFROM productos\nWHERE peso_kg > 5\nORDER BY peso_kg DESC;</code></pre><div class="insight"><span>✳</span><p><strong>Importante:</strong> el modelo es un punto de partida. Por ejemplo, para un historial real de tote debes definir eventos, estados, responsables y referencias a órdenes según el proceso que se quiera analizar.</p></div></div>':'';
const sqlPractice=i===6?`<div class="content-block"><div class="block-kicker">06 / LABORATORIO SQL INTERACTIVO</div><h2>Ejecuta tu primer JOIN</h2><p>Tenemos tres usuarios y tres pedidos. Pedro tiene dos pedidos, Juan tiene uno y María todavía no tiene pedidos. Ejecuta las consultas y observa cómo cambia el resultado.</p><div class="sql-practice" id="sqlPractice"><div class="sql-practice-head"><span>BASE DE DATOS DE PRUEBA</span><span>3 usuarios · 3 pedidos</span></div><div class="sql-practice-tables"><div><b>USUARIOS</b><small>id_usuario · nombre</small><code>1 · Pedro<br>2 · Juan<br>3 · María</code></div><div><b>PEDIDOS</b><small>id_pedido · id_usuario · total</small><code>101 · 1 · $25.000<br>102 · 1 · $8.000<br>103 · 2 · $12.000</code></div></div><pre class="sql-example"><code id="sqlPracticeCode">SELECT u.nombre, p.id_pedido, p.total<br>FROM usuarios u<br>INNER JOIN pedidos p<br>  ON p.id_usuario = u.id_usuario;</code></pre><div class="sql-practice-actions"><button type="button" data-sql-demo="inner">Ejecutar INNER JOIN</button><button type="button" data-sql-demo="left">Ejecutar LEFT JOIN</button><button type="button" data-sql-demo="reset">Limpiar resultado</button></div><p class="sql-practice-feedback" id="sqlPracticeFeedback" aria-live="polite">Elige una consulta para ejecutarla sobre estos datos de ejemplo.</p><div class="table-scroll sql-practice-result" id="sqlPracticeResult"><span>El resultado aparecerá aquí.</span></div><p class="reflection-hint">Observa: INNER JOIN devuelve solo usuarios con pedidos. LEFT JOIN conserva también a María aunque no tenga pedidos.</p></div></div>`:"";const deepDive={1:"<div class=\"content-block\"><div class=\"block-kicker\">04 / PROFUNDIZA · IDENTIDAD</div><h2>PK, FK y reglas de integridad</h2><p>Una clave primaria (PRIMARY KEY) identifica cada fila. Puede ser una columna o una combinación de columnas. No admite NULL ni duplicados. Una clave foránea (FOREIGN KEY) exige que el valor referenciado exista en la tabla padre, salvo que la relación permita NULL.</p><div class=\"definition-grid\"><div><b>PRIMARY KEY</b><small>Identidad única de cada registro.</small></div><div><b>FOREIGN KEY</b><small>Referencia una clave primaria o UNIQUE de otra tabla.</small></div><div><b>UNIQUE</b><small>Impide duplicados en una columna o combinación.</small></div></div><pre class=\"sql-example\"><code>CREATE TABLE usuarios (\n  id_usuario INT PRIMARY KEY,\n  nombre VARCHAR(80) NOT NULL\n);\n\nCREATE TABLE pedidos (\n  id_pedido INT PRIMARY KEY,\n  id_usuario INT NOT NULL,\n  fecha DATE NOT NULL,\n  FOREIGN KEY (id_usuario)\n    REFERENCES usuarios(id_usuario)\n);</code></pre><p>La FK vive en pedidos porque cada pedido pertenece a un usuario. Muchos pedidos pueden apuntar al mismo usuario.</p></div><div class=\"content-block\"><div class=\"block-kicker\">05 / DECISIONES DE DISEÑO</div><h2>¿Qué ocurre al borrar el registro padre?</h2><p>RESTRICT o NO ACTION impide borrar un padre referenciado; CASCADE elimina los hijos; SET NULL deja la FK vacía si admite NULL. La elección depende de la regla del negocio.</p><pre class=\"sql-example\"><code>FOREIGN KEY (id_usuario)\nREFERENCES usuarios(id_usuario)\nON DELETE RESTRICT</code></pre><div class=\"insight\"><span>✳</span><p><strong>Criterio:</strong> no uses CASCADE por comodidad. En pedidos, pagos o movimientos históricos suele ser importante conservar la trazabilidad.</p></div></div>",2:"<div class=\"content-block\"><div class=\"block-kicker\">04 / LAS TRES CARDINALIDADES</div><h2>1:1, 1:N y N:M</h2><p>La cardinalidad responde una pregunta sencilla: ¿cuántos registros de una tabla pueden relacionarse con un registro de la otra? No se decide por cómo se ve el dibujo, sino por las reglas del negocio.</p><div class=\"definition-grid\"><div><b>1:1 · uno a uno</b><small>Una persona tiene un perfil y cada perfil pertenece a una persona. Ejemplo: persona ↔ ficha personal.</small></div><div><b>1:N · uno a muchos</b><small>Un cliente puede tener varios pedidos, pero cada pedido pertenece a un cliente. Ejemplo: cliente → pedidos.</small></div><div><b>N:M · muchos a muchos</b><small>Un pedido puede contener varios productos y un producto puede aparecer en varios pedidos.</small></div></div><h3>Cómo descubrir la cardinalidad</h3><ol><li>Describe la regla desde A hacia B: ¿uno o muchos?</li><li>Invierte la pregunta desde B hacia A.</li><li>Comprueba si la regla permite excepciones o registros todavía no relacionados.</li><li>Documenta si la relación es obligatoria u opcional.</li></ol><p>Ejemplo: un cliente puede tener cero pedidos o muchos. Cada pedido debe pertenecer a un cliente. La cardinalidad máxima es 1:N, pero la participación del cliente puede ser opcional.</p></div><div class=\"content-block\"><div class=\"block-kicker\">05 / DÓNDE SE GUARDA LA FK</div><h2>La FK se coloca según la cardinalidad</h2><p>En una relación 1:N, normalmente la FK se guarda en la tabla del lado N. Así cada pedido almacena el identificador del cliente al que pertenece.</p><pre class=\"sql-example\"><code>CREATE TABLE clientes (\n  id_cliente INT PRIMARY KEY,\n  nombre VARCHAR(80) NOT NULL\n);\n\nCREATE TABLE pedidos (\n  id_pedido INT PRIMARY KEY,\n  id_cliente INT NOT NULL,\n  FOREIGN KEY (id_cliente)\n    REFERENCES clientes(id_cliente)\n);</code></pre><p>En una relación 1:1, la FK necesita además una restricción UNIQUE para impedir que varias filas apunten al mismo registro. En N:M, una FK sola no basta: se crea una tabla puente con dos FK.</p></div><div class=\"content-block\"><div class=\"block-kicker\">06 / IMPLEMENTAR N:M</div><h2>Una tabla puente resuelve la relación</h2><p>Un pedido puede incluir muchos productos y el mismo producto puede aparecer en muchos pedidos. La tabla detalle_pedido representa cada asociación. También puede guardar atributos propios de esa asociación, como cantidad, precio aplicado o descuento.</p><pre class=\"sql-example\"><code>CREATE TABLE detalle_pedido (\n  id_pedido INT NOT NULL,\n  id_producto INT NOT NULL,\n  cantidad INT NOT NULL CHECK (cantidad > 0),\n  precio_unitario DECIMAL(10,2) NOT NULL,\n  PRIMARY KEY (id_pedido, id_producto),\n  FOREIGN KEY (id_pedido) REFERENCES pedidos(id_pedido),\n  FOREIGN KEY (id_producto) REFERENCES productos(id_producto)\n);</code></pre><p>La PK compuesta evita repetir el mismo producto dentro del mismo pedido. Si el negocio permite varias líneas del mismo producto, puedes usar un id_detalle como PK y definir otra regla para identificar cada línea.</p></div><div class=\"content-block\"><div class=\"block-kicker\">07 / ERRORES FRECUENTES</div><h2>Confusiones que debes evitar</h2><ul><li>1:N no significa que el lado N tenga que tener siempre muchos: puede tener cero o uno, según la regla.</li><li>La FK de una relación 1:N va normalmente en el lado N, no en el lado 1.</li><li>Una relación N:M no se resuelve guardando una lista de IDs separada por comas.</li><li>Una tabla puente puede tener atributos propios de la relación, como cantidad o fecha.</li><li>Una relación 1:1 no queda garantizada solo por crear una FK: debes impedir que se repita.</li></ul></div>",3:"<div class=\"content-block\"><div class=\"block-kicker\">04 / QUÉ ES UN MODELO ENTIDAD-RELACIÓN</div><h2>Antes de crear tablas, dibuja la información</h2><p>Un modelo entidad-relación (ER) es un plano de la base de datos. Permite conversar sobre qué información se necesita, cómo se conecta y qué reglas debe respetar antes de escribir SQL.</p><div class=\"definition-grid\"><div><b>Entidad</b><small>Algo identificable sobre lo que guardamos datos: Cliente, Pedido, Producto.</small></div><div><b>Atributo</b><small>Una característica: nombre, fecha, peso, estado.</small></div><div><b>Relación</b><small>Una asociación con significado: Cliente realiza Pedido.</small></div></div><p>El diagrama no es un dibujo decorativo: documenta decisiones del negocio y ayuda a detectar omisiones y contradicciones temprano.</p></div><div class=\"content-block\"><div class=\"block-kicker\">05 / DEL RELATO AL MODELO</div><h2>Un método en seis pasos</h2><ol><li><strong>Lee el problema:</strong> identifica qué necesita registrar y consultar la organización.</li><li><strong>Busca entidades:</strong> sustantivos con identidad propia, como Cliente, Pedido y Producto.</li><li><strong>Define atributos:</strong> datos necesarios para describir cada entidad; evita guardar información que no aporta.</li><li><strong>Elige identificadores:</strong> define una PK para cada entidad.</li><li><strong>Describe relaciones:</strong> usa verbos y define cardinalidad y participación obligatoria u opcional.</li><li><strong>Valida las reglas:</strong> revisa el modelo con ejemplos reales y casos límite.</li></ol><p>No conviertas automáticamente cada sustantivo en una tabla. Pregunta si realmente necesita identidad y si tiene atributos o relaciones propias.</p></div><div class=\"content-block\"><div class=\"block-kicker\">06 / EJEMPLO GUIADO · BODEGA</div><h2>De una descripción a entidades</h2><p><strong>Problema:</strong> un cliente realiza pedidos. Cada pedido contiene productos en determinadas cantidades. Un tote puede registrar varios movimientos durante el proceso.</p><p><strong>Entidades:</strong> CLIENTE, PEDIDO, PRODUCTO, DETALLE_PEDIDO, TOTE y MOVIMIENTO_TOTE.</p><p><strong>Relaciones:</strong></p><pre class=\"sql-example\"><code>CLIENTE  1 ─── N PEDIDO\nPEDIDO   1 ─── N DETALLE_PEDIDO\nPRODUCTO 1 ─── N DETALLE_PEDIDO\nTOTE     1 ─── N MOVIMIENTO_TOTE</code></pre><p>DETALLE_PEDIDO no es un duplicado de PEDIDO ni de PRODUCTO: representa cada producto incluido en un pedido y permite guardar cantidad y precio aplicado. MOVIMIENTO_TOTE registra eventos para conservar trazabilidad.</p></div><div class=\"content-block\"><div class=\"block-kicker\">07 / CÓMO LEER UNA FICHA DE ENTIDAD</div><h2>Ejemplo: PEDIDO</h2><div class=\"table-demo\"><div class=\"table-title\">ENTIDAD PEDIDO</div><div class=\"table-scroll\"><table><thead><tr><th>Atributo</th><th>Significado</th><th>Regla</th></tr></thead><tbody><tr><td>id_pedido</td><td>Identificador del pedido</td><td>PK, obligatorio</td></tr><tr><td>id_cliente</td><td>Cliente que lo realizó</td><td>FK, obligatorio</td></tr><tr><td>fecha</td><td>Fecha de creación</td><td>Obligatoria</td></tr><tr><td>estado</td><td>Situación actual</td><td>Valor controlado</td></tr></tbody></table></div></div><p>Un atributo debe tener significado claro, tipo de dato y reglas de obligatoriedad o unicidad cuando correspondan.</p></div><div class=\"content-block\"><div class=\"block-kicker\">08 / ERRORES FRECUENTES</div><h2>Revisa antes de dar por terminado el diagrama</h2><ul><li>Confundir una entidad con un atributo: dirección puede ser atributo o entidad según si tiene datos y reglas propias.</li><li>Olvidar la tabla intermedia de una relación N:M.</li><li>Definir cardinalidades sin consultar las reglas reales del negocio.</li><li>Guardar el mismo dato en varias entidades sin una razón clara.</li><li>No registrar si una relación es obligatoria u opcional.</li></ul><div class=\"insight\"><span>✳</span><p><strong>Control final:</strong> cada entidad tiene identidad, cada relación puede explicarse con una frase y cada atributo tiene un propósito.</p></div></div>",4:"<div class=\"content-block\"><div class=\"block-kicker\">04 / POR QUÉ NORMALIZAR</div><h2>Evita repetir la misma información</h2><p>Imagina una tabla donde cada fila representa un pedido, pero también repite el nombre y teléfono del cliente. Si un cliente tiene diez pedidos, su teléfono aparece diez veces. Cuando cambia, hay que corregir todas las filas.</p><div class=\"table-demo\"><div class=\"table-title\">TABLA SIN NORMALIZAR</div><div class=\"table-scroll\"><table><thead><tr><th>pedido</th><th>cliente</th><th>teléfono</th><th>producto</th></tr></thead><tbody><tr><td>501</td><td>Pedro</td><td>912345678</td><td>Caja</td></tr><tr><td>502</td><td>Pedro</td><td>912345678</td><td>Botella</td></tr><tr><td>503</td><td>María</td><td>987654321</td><td>Bolsa</td></tr></tbody></table></div></div><p>Este diseño genera redundancia: el mismo dato se almacena varias veces. La redundancia puede producir anomalías.</p><div class=\"definition-grid\"><div><b>Actualización</b><small>Se cambia un teléfono en unas filas, pero se olvida otra.</small></div><div><b>Inserción</b><small>No se puede registrar un cliente hasta que tenga un pedido.</small></div><div><b>Eliminación</b><small>Al borrar el último pedido, se pierde también el teléfono del cliente.</small></div></div></div><div class=\"content-block\"><div class=\"block-kicker\">05 / PRIMERA FORMA NORMAL · 1FN</div><h2>Un valor por celda</h2><p>Una tabla está en 1FN cuando cada celda contiene un valor individual y no se guardan listas o grupos repetidos en una misma columna.</p><div class=\"table-demo\"><div class=\"table-title\">INCORRECTO · LISTA EN UNA CELDA</div><div class=\"table-scroll\"><table><thead><tr><th>id_cliente</th><th>teléfonos</th></tr></thead><tbody><tr><td>1</td><td>912345678, 987654321</td></tr></tbody></table></div></div><p>Si el negocio necesita registrar varios teléfonos por cliente, cada teléfono debe tener su propio registro en una tabla relacionada.</p><pre class=\"sql-example\"><code>clientes(id_cliente PK, nombre)\ntelefonos(id_telefono PK, id_cliente FK, numero)</code></pre></div><div class=\"content-block\"><div class=\"block-kicker\">06 / SEGUNDA FORMA NORMAL · 2FN</div><h2>Depender de toda la clave</h2><p>La 2FN se aplica cuando la tabla ya cumple 1FN. Cada atributo que no forma parte de una clave candidata debe depender de la clave completa, no solo de una parte.</p><p>Ejemplo: en una tabla de detalle con clave compuesta (id_pedido, id_producto), la cantidad depende de ambos valores. En cambio, el nombre del producto depende solo de id_producto y debe guardarse en PRODUCTOS.</p><pre class=\"sql-example\"><code>productos(id_producto PK, nombre_producto)\ndetalle_pedido(id_pedido PK/FK, id_producto PK/FK, cantidad)</code></pre></div><div class=\"content-block\"><div class=\"block-kicker\">07 / TERCERA FORMA NORMAL · 3FN</div><h2>Evita dependencias entre atributos que no son clave</h2><p>La 3FN se aplica sobre una tabla que ya cumple 2FN. Los atributos no clave deben depender de la clave, de toda la clave y no de otro atributo no clave.</p><p>Ejemplo: si una tabla guarda id_cliente, nombre_cliente e id_comuna y el id_comuna determina el nombre de la comuna, ese nombre depende de id_comuna y no directamente del cliente.</p><pre class=\"sql-example\"><code>clientes(id_cliente PK, nombre, id_comuna FK)\ncomunas(id_comuna PK, nombre_comuna)</code></pre></div><div class=\"content-block\"><div class=\"block-kicker\">08 / MODELO RESULTANTE</div><h2>Separar entidades y relacionarlas</h2><pre class=\"sql-example\"><code>clientes(id_cliente PK, nombre, telefono)\npedidos(id_pedido PK, id_cliente FK, fecha)\nproductos(id_producto PK, nombre_producto)\ndetalle_pedido(id_pedido PK/FK, id_producto PK/FK, cantidad)</code></pre><p>Ahora cada dato se guarda en el lugar que le corresponde. Los pedidos referencian clientes; el detalle conecta pedidos con productos. Las consultas pueden combinar las tablas cuando necesitan mostrar toda la información.</p><div class=\"insight\"><span>✳</span><p><strong>Importante:</strong> normalizar no significa crear tablas por crear. Se trata de representar dependencias reales y reducir inconsistencias sin perder información.</p></div></div>",5:"<div class=\"content-block\"><div class=\"block-kicker\">04 / ELEGIR TIPOS DE DATOS</div><h2>El tipo debe representar el significado</h2><p>El tipo de dato no es solo una decisión técnica: ayuda a impedir que guardemos información con un formato que no corresponde. Antes de elegirlo, pregúntate qué representa el campo, qué valores admite y cuál es su rango.</p><div class=\"definition-grid\"><div><b>INT / BIGINT</b><small>Números enteros: cantidades, unidades o identificadores. BIGINT admite un rango mayor.</small></div><div><b>DECIMAL(p,s)</b><small>Importes y medidas que necesitan precisión decimal. p indica dígitos totales y s decimales.</small></div><div><b>VARCHAR(n)</b><small>Texto de longitud variable con un máximo definido: nombres, SKU o códigos.</small></div><div><b>TEXT</b><small>Textos más extensos, como observaciones. El comportamiento y límites dependen del motor.</small></div><div><b>DATE</b><small>Una fecha de calendario, sin hora.</small></div><div><b>TIMESTAMP / DATETIME</b><small>Fecha y hora. La gestión de zona horaria cambia según el motor.</small></div><div><b>BOOLEAN</b><small>Un estado verdadero o falso. Algunos motores lo representan de otra manera.</small></div><div><b>UUID</b><small>Identificador de formato estándar, útil cuando se generan IDs en varios sistemas.</small></div></div><div class=\"insight\"><span>✳</span><p><strong>Regla práctica:</strong> no guardes fechas ni números como VARCHAR solo porque parecen más fáciles. Luego ordenar, comparar, calcular y validar se vuelve más difícil.</p></div></div><div class=\"content-block\"><div class=\"block-kicker\">05 / PRECISIÓN Y RANGOS</div><h2>¿INT, DECIMAL o FLOAT?</h2><p>Supón que registras cajas, precio y peso de un producto:</p><div class=\"table-demo\"><div class=\"table-title\">PRODUCTO · EJEMPLO</div><div class=\"table-scroll\"><table><thead><tr><th>Campo</th><th>Tipo sugerido</th><th>Motivo</th></tr></thead><tbody><tr><td>stock</td><td>INT</td><td>Unidades enteras</td></tr><tr><td>precio</td><td>DECIMAL(10,2)</td><td>Precisión decimal fija</td></tr><tr><td>peso_kg</td><td>DECIMAL(10,3)</td><td>Admite milésimas de kilo</td></tr><tr><td>fecha_ingreso</td><td>DATE</td><td>No requiere hora</td></tr></tbody></table></div></div><p>FLOAT es aproximado y puede introducir pequeñas diferencias de representación. Para dinero y cálculos que exigen decimales exactos, suele preferirse DECIMAL.</p></div><div class=\"content-block\"><div class=\"block-kicker\">06 / RESTRICCIONES EN SQL</div><h2>La base de datos también hace cumplir las reglas</h2><p>Las restricciones se aplican al guardar o modificar datos. Así la integridad no depende únicamente de que cada pantalla de la aplicación esté programada correctamente.</p><pre class=\"sql-example\"><code>CREATE TABLE productos (\n  id_producto INT PRIMARY KEY,\n  sku VARCHAR(30) NOT NULL UNIQUE,\n  nombre VARCHAR(120) NOT NULL,\n  precio DECIMAL(10,2) NOT NULL CHECK (precio >= 0),\n  stock INT NOT NULL DEFAULT 0 CHECK (stock >= 0),\n  activo BOOLEAN NOT NULL DEFAULT TRUE\n);</code></pre><ul><li><strong>NOT NULL:</strong> el campo debe tener un valor.</li><li><strong>UNIQUE:</strong> evita duplicados según la columna o combinación definida.</li><li><strong>CHECK:</strong> exige que una condición sea verdadera.</li><li><strong>DEFAULT:</strong> usa un valor predeterminado cuando no se entrega otro.</li><li><strong>PRIMARY KEY:</strong> identifica cada fila de forma única.</li><li><strong>FOREIGN KEY:</strong> exige que la referencia exista en la tabla relacionada.</li></ul><p>La sintaxis y el cumplimiento de algunas restricciones pueden variar entre motores y versiones. Comprueba la documentación del motor que uses.</p></div><div class=\"content-block\"><div class=\"block-kicker\">07 / VALIDAR EN DOS CAPAS</div><h2>¿La aplicación o la base de datos?</h2><p>Conviene validar en la aplicación para mostrar mensajes claros y evitar solicitudes incorrectas. Pero la base de datos debe conservar las reglas esenciales, porque los datos también pueden llegar desde otras pantallas, procesos o integraciones.</p><div class=\"definition-grid\"><div><b>Aplicación</b><small>Explica el error al usuario, por ejemplo: “el stock no puede ser negativo”.</small></div><div><b>Base de datos</b><small>Rechaza el registro inválido aunque llegue desde otro programa.</small></div><div><b>Ambas</b><small>Mejor experiencia y protección consistente de la información.</small></div></div><div class=\"insight\"><span>✳</span><p><strong>Antes de crear una columna:</strong> define tipo, longitud o precisión, si puede quedar vacía, si admite duplicados y qué rango o regla debe cumplir.</p></div></div>",6:"<div class=\"content-block\"><div class=\"block-kicker\">04 / CONSTRUIR UNA CONSULTA</div><h2>Lee SQL en un orden y ejecútalo en otro</h2><p>Una consulta SELECT describe qué columnas quieres ver, de qué tabla salen y qué condiciones deben cumplir las filas. El motor procesa las cláusulas siguiendo una lógica que conviene entender para evitar errores.</p><pre class=\"sql-example\"><code>SELECT id_pedido, fecha, total\nFROM pedidos\nWHERE total >= 10000\nORDER BY fecha DESC;</code></pre><ul><li><strong>SELECT:</strong> columnas o expresiones que quieres mostrar.</li><li><strong>FROM:</strong> tabla o conjunto de datos de origen.</li><li><strong>WHERE:</strong> filtra filas antes de agrupar.</li><li><strong>ORDER BY:</strong> ordena el resultado; DESC descendente y ASC ascendente.</li><li><strong>LIMIT:</strong> limita la cantidad de filas en motores que lo admiten; la sintaxis equivalente varía.</li></ul><p>Evita usar SELECT * en consultas definitivas si solo necesitas algunas columnas: indicar los campos hace la consulta más clara y reduce datos innecesarios.</p></div><div class=\"content-block\"><div class=\"block-kicker\">05 / AGRUPAR Y CALCULAR</div><h2>COUNT, SUM, AVG, MIN y MAX</h2><p>Las funciones de agregación resumen muchas filas en un resultado. GROUP BY define los grupos y HAVING filtra esos grupos después de calcularlos.</p><pre class=\"sql-example\"><code>SELECT id_usuario,\n       COUNT(*) AS cantidad_pedidos,\n       SUM(total) AS total_comprado,\n       AVG(total) AS promedio\nFROM pedidos\nGROUP BY id_usuario\nHAVING COUNT(*) >= 2\nORDER BY total_comprado DESC;</code></pre><div class=\"definition-grid\"><div><b>COUNT(*)</b><small>Cuenta filas.</small></div><div><b>SUM(campo)</b><small>Suma valores numéricos.</small></div><div><b>AVG(campo)</b><small>Calcula el promedio.</small></div><div><b>MIN / MAX</b><small>Obtiene el menor o mayor valor.</small></div></div><p><strong>WHERE vs HAVING:</strong> WHERE decide qué filas entran al cálculo; HAVING decide qué grupos permanecen después de agrupar.</p></div><div class=\"content-block\"><div class=\"block-kicker\">06 / JOIN CON CRITERIO</div><h2>Combinar tablas sin perder el sentido</h2><p>JOIN combina filas relacionadas. La condición ON debe comparar las claves que representan la relación. Si una fila de la izquierda coincide con tres de la derecha, aparecerán tres filas en el resultado: no es necesariamente un duplicado, sino el efecto de una relación 1:N.</p><pre class=\"sql-example\"><code>-- Solo usuarios que tienen pedidos\nSELECT u.nombre, p.id_pedido\nFROM usuarios u\nINNER JOIN pedidos p\n  ON p.id_usuario = u.id_usuario;\n\n-- Todos los usuarios, incluso sin pedidos\nSELECT u.nombre, p.id_pedido\nFROM usuarios u\nLEFT JOIN pedidos p\n  ON p.id_usuario = u.id_usuario;</code></pre><div class=\"definition-grid\"><div><b>INNER JOIN</b><small>Solo filas con coincidencia en ambos lados.</small></div><div><b>LEFT JOIN</b><small>Todas las filas de la izquierda y sus coincidencias; si no hay, las columnas derechas quedan NULL.</small></div><div><b>RIGHT JOIN</b><small>Conserva todas las filas de la derecha. No está disponible en todos los motores.</small></div></div><p>Un error frecuente es poner una condición de la tabla derecha en WHERE después de un LEFT JOIN: puede eliminar las filas sin coincidencia y cambiar el resultado esperado.</p></div><div class=\"content-block\"><div class=\"block-kicker\">07 / NULL Y ERRORES COMUNES</div><h2>NULL no es cero ni texto vacío</h2><p>NULL representa un valor ausente o desconocido. No se compara con = NULL; se usa IS NULL o IS NOT NULL.</p><pre class=\"sql-example\"><code>SELECT nombre\nFROM usuarios\nWHERE correo IS NULL;\n\nSELECT u.nombre, COUNT(p.id_pedido) AS pedidos\nFROM usuarios u\nLEFT JOIN pedidos p\n  ON p.id_usuario = u.id_usuario\nGROUP BY u.id_usuario, u.nombre;</code></pre><ul><li>Cuenta filas con COUNT(*) y valores no nulos de una columna con COUNT(columna).</li><li>Si usas LEFT JOIN y quieres contar hijos, COUNT(id_hijo) evita contar la fila vacía del usuario sin pedidos.</li><li>Revisa las claves del JOIN y la cantidad de filas antes de confiar en un total.</li><li>Usa alias claros para distinguir columnas con el mismo nombre.</li></ul><div class=\"insight\"><span>✳</span><p><strong>Antes de ejecutar:</strong> di en voz alta qué representa cada fila del resultado. Si no puedes explicarlo, revisa el JOIN o la agrupación.</p></div></div>",7:"<div class=\"content-block\"><div class=\"block-kicker\">04 / EL ENCARGO</div><h2>Diseña una base de datos para una operación de bodega</h2><p>Una operación recibe pedidos, prepara productos, los agrupa en totes y registra los movimientos que ocurren durante el proceso. La base debe permitir saber qué se pidió, qué contiene cada pedido y qué recorrido tuvo cada tote.</p><p><strong>Objetivo:</strong> crear un modelo que almacene información sin duplicarla y permita responder preguntas operativas. Trabajarás con datos ficticios; no representa ni se conecta a SAP, WMS o sistemas productivos.</p><div class=\"definition-grid\"><div><b>Usuarios</b><small>Personas que registran o gestionan pedidos.</small></div><div><b>Pedidos</b><small>Solicitudes realizadas por usuarios.</small></div><div><b>Productos</b><small>Artículos que pueden incluirse en pedidos.</small></div><div><b>Totes</b><small>Contenedores identificados por un código único.</small></div><div><b>Detalle de pedido</b><small>Productos y cantidades que componen cada pedido.</small></div><div><b>Movimientos de tote</b><small>Eventos sucesivos que permiten reconstruir su historial.</small></div></div></div><div class=\"content-block\"><div class=\"block-kicker\">05 / REGLAS DEL NEGOCIO</div><h2>Define las reglas antes de crear tablas</h2><ol><li>Un usuario puede registrar muchos pedidos; cada pedido pertenece a un usuario.</li><li>Un pedido contiene productos; un producto puede aparecer en muchos pedidos.</li><li>La cantidad solicitada debe ser mayor que cero.</li><li>Cada tote tiene un código único.</li><li>Un tote puede registrar muchos movimientos a lo largo del tiempo.</li><li>Cada movimiento pertenece a un tote y puede asociarse a un pedido.</li><li>Los movimientos históricos no se sobrescriben: cada evento nuevo se registra como otra fila.</li></ol><p>Estas son reglas didácticas. En un proyecto real se deben validar con quienes conocen el proceso y documentar excepciones.</p></div><div class=\"content-block\"><div class=\"block-kicker\">06 / PLAN DE CONSTRUCCIÓN</div><h2>Resuelve el proyecto por etapas</h2><div class=\"capstone-steps\"><h3>Entregables</h3><ol><li><strong>Requerimientos:</strong> escribe qué preguntas necesita responder la operación y qué datos hacen falta.</li><li><strong>Modelo ER:</strong> identifica entidades, atributos, PK, FK, cardinalidades y participación opcional u obligatoria.</li><li><strong>Normalización:</strong> evita repetir datos del usuario, producto o tote en cada movimiento.</li><li><strong>Tipos y restricciones:</strong> elige tipos apropiados y define NOT NULL, UNIQUE, CHECK, DEFAULT y FK.</li><li><strong>SQL de creación:</strong> construye primero tablas padre y luego tablas dependientes.</li><li><strong>Datos de prueba:</strong> inserta varios usuarios, pedidos, productos, totes y movimientos.</li><li><strong>Consultas:</strong> responde preguntas usando JOIN, WHERE, GROUP BY y agregaciones.</li><li><strong>Pruebas:</strong> intenta insertar referencias inexistentes, cantidades negativas y códigos repetidos; documenta qué regla los rechaza.</li><li><strong>Explicación:</strong> presenta el modelo, las decisiones y los límites del ejercicio.</li></ol></div><div class=\"insight\"><span>✳</span><p><strong>Consejo:</strong> no empieces por CREATE TABLE. Primero asegúrate de poder explicar cada entidad y cada relación con una regla del negocio.</p></div></div><div class=\"content-block\"><div class=\"block-kicker\">07 / CONSULTAS QUE DEBE RESPONDER</div><h2>Comprueba que el diseño sirve</h2><ul><li>¿Qué pedidos registró cada usuario?</li><li>¿Qué productos y cantidades contiene cada pedido?</li><li>¿Qué totes han tenido movimientos?</li><li>¿Cuál es la secuencia cronológica de movimientos de un tote?</li><li>¿Cuántas unidades se solicitaron por pedido?</li><li>¿Qué usuarios todavía no han registrado pedidos?</li></ul><p>Si una pregunta importante no se puede responder sin inventar datos o duplicar información, revisa el modelo.</p></div><div class=\"content-block\"><div class=\"block-kicker\">08 / CRITERIOS DE EVALUACIÓN</div><h2>¿Cuándo está listo tu proyecto?</h2><div class=\"capstone-rubric\"><h3>Rúbrica · 100 puntos</h3><div><span>Requerimientos y reglas del negocio</span><b>15 pts</b></div><div><span>Modelo ER y cardinalidades</span><b>20 pts</b></div><div><span>PK, FK, tipos y restricciones</span><b>20 pts</b></div><div><span>Normalización y consistencia</span><b>15 pts</b></div><div><span>Consultas SQL correctas</span><b>20 pts</b></div><div><span>Pruebas y explicación</span><b>10 pts</b></div><p>Meta sugerida: 80 puntos o más y ninguna falla crítica en claves, relaciones o integridad.</p></div><p><strong>Entrega final:</strong> diagrama ER, script SQL, datos ficticios, consultas con resultados y una breve explicación de las decisiones tomadas.</p></div>"}[i]||"";return `${pkfkLab}${deepDive}${relationshipLab}${constraintsLab}${normalizationLab}${erBuilder}${sqlPractice}${sqlFilterLab}${capstoneSchema}${capstoneLab}${capstoneDataLab}<div class="content-block"><div class="block-kicker">01 / CONCEPTO CLAVE</div><h2>${content[0]}</h2><p>${content[1]}</p><div class="insight"><span>✳</span><p><strong>Idea central:</strong> ${content[2]}</p></div></div><div class="content-block"><div class="block-kicker">02 / EJEMPLO Y CRITERIO</div><h2>Llévalo a un caso real</h2><p>${content[3]}</p><div class="challenge"><span class="challenge-label">DESAFÍO</span><h3>Explícalo con tus palabras</h3><textarea id="reflection" placeholder="Escribe tu razonamiento aquí..."></textarea><div class="reflection-hint">No se califica. Practica tu criterio de diseño.</div></div></div>${sapExample}${architectureExample}<div class="content-block quiz-block"><div class="block-kicker">03 / COMPRUEBA LO APRENDIDO</div><h2>Evaluación de la clase ${String(i+1).padStart(2,"0")}</h2><p>Responde y revisa la explicación de cada pregunta.</p><div id="quizContainer"></div></div><div class="lesson-end"><button class="primary-btn" id="completeLesson">Marcar clase como completada <span>✓</span></button><span>Tu avance se guarda en la base de datos.</span></div>`}

document.addEventListener("click",e=>{
 const btn=e.target.closest("[data-rel-answer]");if(!btn)return;
 const card=btn.closest(".relationship-case"),feedback=card?.querySelector("p");
 if(!feedback)return;
 const index=[...card.parentElement.querySelectorAll(".relationship-case")].indexOf(card);
 const expected=["1:N","N:M","1:1"][index];
 const explanation=["Un cliente está en el lado 1 y sus pedidos en el lado N. La FK va en pedidos.","Ambos lados admiten muchos registros; se implementa con una tabla puente como detalle_pedido.","La asociación es única en ambos sentidos; una FK con UNIQUE puede reforzar la regla."][index];
 feedback.textContent=btn.dataset.relAnswer===expected?"¡Correcto! "+explanation:"No es esa. "+explanation;
});
document.addEventListener("click",e=>{
 const choice=e.target.closest("[data-norm-answer]");
 if(!choice)return;
 const card=choice.closest(".norm-case"),feedback=card?.querySelector(".norm-feedback");
 if(!feedback)return;
 const expected=card.querySelector("b").textContent.includes("CASO A")?"update":card.querySelector("b").textContent.includes("CASO B")?"insert":"delete";
 const labels={update:"Anomalía de actualización: el mismo dato está repetido y puede quedar inconsistente.",insert:"Anomalía de inserción: una entidad no puede registrarse sin otra que todavía no existe.",delete:"Anomalía de eliminación: al borrar un registro se pierde información de otra entidad."};
 feedback.hidden=false;
 feedback.textContent=choice.dataset.normAnswer===expected?"¡Correcto! "+labels[expected]:"No exactamente. "+labels[expected];
});


let constraintDemoRows=[{code:"PRD-000",name:"Producto inicial",qty:10}];
function renderConstraintRows(){
 const target=$("#constraintRows");if(!target)return;
 target.innerHTML="<table><thead><tr><th>codigo</th><th>descripcion</th><th>cantidad</th></tr></thead><tbody>"+constraintDemoRows.map(r=>"<tr><td>"+escapeHtml(r.code)+"</td><td>"+escapeHtml(r.name)+"</td><td>"+r.qty+"</td></tr>").join("")+"</tbody></table>";
}
document.addEventListener("click",e=>{
 if(e.target.closest("#constraintReset")){
  constraintDemoRows=[{code:"PRD-000",name:"Producto inicial",qty:10}];
  renderConstraintRows();$("#constraintCode").value="PRD-001";$("#constraintName").value="Caja de prueba";$("#constraintQty").value="5";
  $("#constraintFeedback").textContent="Datos reiniciados. Intenta insertar otro registro.";
 }
 if(e.target.closest("#constraintTry")){
  const code=$("#constraintCode").value.trim(),name=$("#constraintName").value.trim(),qty=Number($("#constraintQty").value);
  let error="";
  if(!code||!name)error="Rechazado por NOT NULL: código y descripción son obligatorios.";
  else if(constraintDemoRows.some(r=>r.code.toLowerCase()===code.toLowerCase()))error="Rechazado por UNIQUE: ya existe ese código.";
  else if(!Number.isFinite(qty)||qty<=0)error="Rechazado por CHECK (cantidad > 0): ingresa una cantidad positiva.";
  if(error){$("#constraintFeedback").textContent=error;return;}
  constraintDemoRows.push({code,name,qty});renderConstraintRows();$("#constraintFeedback").textContent="INSERT aceptado: el registro cumple NOT NULL, UNIQUE y CHECK.";
 }
});
const warehouseDemoRows=[
 {tote:"T-1001",dock:"9020",units:12,product:"Producto A"},
 {tote:"T-1002",dock:"9020",units:8,product:"Producto B"},
 {tote:"T-1003",dock:"9030",units:15,product:"Producto A"},
 {tote:"T-1004",dock:"9030",units:6,product:"Producto C"},
 {tote:"T-1005",dock:"9020",units:4,product:"Producto C"}
];
function renderSqlFilterRows(rows,grouped){
 const result=$("#sqlFilterResult");if(!result)return;
 if(grouped){
  result.innerHTML="<table><thead><tr><th>anden</th><th>cantidad_totes</th><th>total_unidades</th></tr></thead><tbody>"+rows.map(r=>"<tr><td>"+r.dock+"</td><td>"+r.count+"</td><td>"+r.units+"</td></tr>").join("")+"</tbody></table>";
 }else{
  result.innerHTML="<table><thead><tr><th>tote</th><th>anden</th><th>unidades</th><th>producto</th></tr></thead><tbody>"+rows.map(r=>"<tr><td>"+r.tote+"</td><td>"+r.dock+"</td><td>"+r.units+"</td><td>"+r.product+"</td></tr>").join("")+"</tbody></table>";
 }
}
document.addEventListener("click",e=>{
 const btn=e.target.closest("[data-filter-action]");if(!btn)return;
 const mode=btn.dataset.filterAction,filter=$("#sqlDockFilter")?.value||"all",code=$("#sqlFilterCode"),feedback=$("#sqlFilterFeedback");
 if(!code||!feedback)return;
 if(mode==="reset"){
  $("#sqlDockFilter").value="all";code.textContent="SELECT * FROM movimientos;";feedback.textContent="Datos reiniciados. Elige una operación.";$("#sqlFilterResult").innerHTML="<span>El resultado aparecerá aquí.</span>";return;
 }
 const filtered=warehouseDemoRows.filter(r=>filter==="all"||r.dock===filter);
 if(mode==="where"){
  code.textContent="SELECT tote, anden, unidades, producto\nFROM movimientos"+(filter==="all"?"":"\nWHERE anden = '"+filter+"'")+";";
  renderSqlFilterRows(filtered,false);
  feedback.textContent="WHERE aplicado: "+filtered.length+" movimientos encontrados.";
 }else{
  const groups=Object.values(filtered.reduce((acc,r)=>{if(!acc[r.dock])acc[r.dock]={dock:r.dock,count:0,units:0};acc[r.dock].count++;acc[r.dock].units+=r.units;return acc;},{}));
  code.textContent="SELECT anden, COUNT(*) AS cantidad_totes,\n       SUM(unidades) AS total_unidades\nFROM movimientos"+(filter==="all"?"":"\nWHERE anden = '"+filter+"'")+"\nGROUP BY anden\nORDER BY anden;";
  renderSqlFilterRows(groups,true);
  feedback.textContent="GROUP BY aplicado: "+groups.length+" grupos. COUNT cuenta filas y SUM suma unidades.";
 }
});
function renderQuiz(){const list=quizzes[currentLesson]||quizzes[0];$("#quizContainer").innerHTML=list.map((q,i)=>`<div class="quiz-question" data-q="${i}"><h3>${i+1}. ${q.q}</h3><div class="quiz-options">${q.a.map((a,j)=>`<label class="quiz-option"><input type="radio" name="q${i}" value="${j}" ${answers[i]===j?"checked":""} ${submitted?"disabled":""}><span>${a}</span></label>`).join("")}</div><div class="quiz-feedback" hidden></div></div>`).join("")+`<div class="quiz-actions"><button class="primary-btn" id="submitQuiz">${submitted?"Volver a intentar":"Corregir respuestas"} <span>→</span></button><span class="quiz-score" id="quizScore"></span></div>`;applyGlossaryHints();$("#quizContainer").querySelectorAll("input").forEach(input=>input.addEventListener("change",e=>{answers[Number(e.target.name.slice(1))]=Number(e.target.value)}));$("#submitQuiz").addEventListener("click",()=>{if(submitted){answers={};submitted=false;renderQuiz();return}if(Object.keys(answers).length<list.length){showToast("Responde todas las preguntas antes de corregir.");return}submitted=true;let score=0;list.forEach((q,i)=>{const el=$(`.quiz-question[data-q="${i}"]`),chosen=answers[i];el.querySelectorAll(".quiz-option").forEach((o,j)=>{if(j===q.c)o.classList.add("correct");if(j===chosen&&chosen!==q.c)o.classList.add("incorrect")});const fb=el.querySelector(".quiz-feedback");fb.hidden=false;fb.textContent=(chosen===q.c?"Correcto. ":"Revisa esta respuesta. ")+q.e;if(chosen===q.c)score++});applyGlossaryHints();$("#submitQuiz").textContent="Repetir evaluación";$("#quizScore").textContent=`Resultado: ${score}/${list.length}`;quizScores[currentLesson]={score,total:list.length,answers:{...answers},completedAt:new Date().toISOString()};persistCourseProgress();if(score===list.length)showToast("¡Excelente! Dominaste esta evaluación.");else showToast("Revisa las explicaciones y vuelve a intentarlo.")})}
function showHome(){$("#lessonView").classList.remove("active");$("#homeView").classList.add("active");$("[data-view=\"inicio\"]").classList.add("active");$("#crumbCurrent").textContent="Panel principal";$("#sidebar").classList.remove("open");updateProgress();window.scrollTo({top:0,behavior:"smooth"})}
document.addEventListener("keydown",e=>{
 const card=e.target.closest("[data-open-lesson]");
 if(!card||(e.key!=="Enter"&&e.key!==" "))return;
 e.preventDefault();openLesson(Number(card.dataset.openLesson));
});
document.addEventListener("click",e=>{const home=e.target.closest("[data-home], [data-view=\"inicio\"]");if(home){e.preventDefault();showHome();return}const l=e.target.closest("[data-lesson]");if(l){openLesson(Number(l.dataset.lesson));return}const c=e.target.closest("[data-open-lesson]");if(c)openLesson(Number(c.dataset.openLesson))});
$("#continueBtn").addEventListener("click",()=>openLesson(currentLesson));

function setSidebarOpen(open){
 $("#sidebar").classList.toggle("open",open);
 $("#sidebarBackdrop").classList.toggle("visible",open);
 $("#menuToggle").setAttribute("aria-expanded",String(open));
}
$("#menuToggle").addEventListener("click",()=>setSidebarOpen(!$("#sidebar").classList.contains("open")));
$("#sidebarClose").addEventListener("click",()=>setSidebarOpen(false));
$("#sidebarBackdrop").addEventListener("click",()=>setSidebarOpen(false));
document.addEventListener("keydown",e=>{if(e.key==="Escape")setSidebarOpen(false)});

function setDataLabTheme(dark){
 document.body.classList.toggle("dark",dark);localStorage.setItem("datalab-theme",dark?"dark":"light");
 const label=dark?"Modo claro":"Modo oscuro",t=$("#authThemeToggle");
 if(t){t.querySelector("span").textContent=label;t.setAttribute("aria-label","Cambiar a "+label);}
 const c=$("#themeToggle");if(c)c.innerHTML="<span>◐</span> "+(dark?"Cambiar a modo claro":"Cambiar apariencia")+" <kbd>☼</kbd>";
}
$("#themeToggle").addEventListener("click",()=>setDataLabTheme(!document.body.classList.contains("dark")));
$("#authThemeToggle").addEventListener("click",()=>setDataLabTheme(!document.body.classList.contains("dark")));
setDataLabTheme(localStorage.getItem("datalab-theme")==="dark");
document.addEventListener("click",e=>{if(e.target.closest("#completeLesson")){completed.add(currentLesson);saveProgress();$("#completionNote")?.replaceChildren(document.createTextNode("¡Clase completada! Tu avance quedó guardado."));showToast("Clase marcada como completada.");}});
$("#nextLesson").addEventListener("click",()=>currentLesson===7?showHome():openLesson(currentLesson+1));
updateProgress();
// Usuarios de prueba administrados en Supabase. No requiere cuenta ni contraseña.
const COURSE_ID="fundamentos-bases-datos";
const COURSE_NAME="Fundamentos de bases de datos";
function courseAuthMessage(message,good=false){const el=$("#courseAuthMessage");if(el){el.textContent=message;el.style.color=good?"#168765":"#bd4c58"}}
function escapeHtml(value){return String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
let testUsers=[];
async function refreshTestUsers(){
 const list=$("#testUserList");
 if(!list||!supabaseClient)return;
 list.innerHTML='<div class="test-user-empty">Conectando y consultando usuarios…</div>';
 courseAuthMessage("Consultando usuarios en Supabase…",true);
 try{
  const usersResult=await supabaseClient.from("course_test_users").select("id,full_name,created_at").order("full_name");
  if(usersResult.error)throw new Error("Usuarios: "+usersResult.error.message);
  const users=usersResult.data||[];
  testUsers=users.map(u=>({...u,course_id:""}));
  renderTestUsers();
  const enrollResult=await supabaseClient.from("course_test_enrollments").select("user_id,course_id");
  if(enrollResult.error){
   courseAuthMessage("Se cargaron los usuarios, pero no las asignaciones: "+enrollResult.error.message);
   return;
  }
  const assigned=new Map((enrollResult.data||[]).map(x=>[x.user_id,x.course_id]));
  // Compatibilidad con usuarios creados antes de activar la matrícula automática.
  const withoutCourse=users.filter(u=>!assigned.has(u.id));
  if(withoutCourse.length){
   const enrollments=withoutCourse.map(u=>({user_id:u.id,course_id:COURSE_ID,assigned_at:new Date().toISOString()}));
   const autoEnroll=await supabaseClient.from("course_test_enrollments").upsert(enrollments,{onConflict:"user_id,course_id"});
   if(autoEnroll.error)throw new Error("No se pudo matricular a los usuarios existentes: "+autoEnroll.error.message);
   withoutCourse.forEach(u=>assigned.set(u.id,COURSE_ID));
  }
  testUsers=testUsers.map(u=>({...u,course_id:assigned.get(u.id)||""}));
  renderTestUsers();
  courseAuthMessage(users.length?"Usuarios listos para entrar al curso.":"Conexión correcta. Todavía no hay usuarios registrados.",true);
 }catch(error){
  list.innerHTML='<div class="test-user-empty">No se pudo consultar la base de datos.</div>';
  courseAuthMessage("Error al conectar con Supabase: "+(error?.message||String(error)));
  console.error("DataLab / carga de usuarios:",error);
 }
}
function renderTestUsers(){
 const list=$("#testUserList");if(!list)return;
 list.innerHTML=testUsers.length?testUsers.map(u=>'<div class="test-user-row"><div class="test-user-actions"><button type="button" class="test-user-option" data-test-user="'+u.id+'" onclick="window.dataLabEnterClick(this.dataset.testUser);return false;"><span class="test-user-avatar">'+escapeHtml((u.full_name||"U").trim().charAt(0).toUpperCase())+'</span><span class="test-user-name">'+escapeHtml(u.full_name||"Usuario")+'</span><span class="test-user-arrow">Entrar →</span></button><button type="button" class="test-user-delete" data-delete-user="'+u.id+'">Eliminar</button></div><label class="test-user-course-label">Curso asignado<select data-enroll-user="'+u.id+'"><option value="">Sin curso asignado</option><option value="'+COURSE_ID+'" '+(u.course_id===COURSE_ID?"selected":"")+'">'+COURSE_NAME+'</option></select></label></div>').join(""):'<div class="test-user-empty">Todavía no hay usuarios. Agrega el primero para comenzar.</div>';
}
async function loadTestProgress(user){
 const {data,error}=await supabaseClient.from("course_test_progress").select("*").eq("user_id",user.id).maybeSingle();
 if(error)throw error;
 completed=new Set(Array.isArray(data?.completed_lessons)?data.completed_lessons:[]);
 currentLesson=Number.isInteger(data?.current_lesson)?Math.max(0,Math.min(7,data.current_lesson)):0;
 quizScores=data?.quiz_results||{};reflections=data?.reflections||{};
 localStorage.setItem("datalab-completed",JSON.stringify([...completed]));
}
async function openCourseFor(user){
 if(courseOpening||!user)return;
 courseOpening=true;
 const buttons=$("#testUserList [data-test-user]");buttons.forEach(button=>button.disabled=true);
 // Navegar primero: el acceso al contenido no debe depender de que la
 // consulta opcional del progreso responda correctamente.
 currentUser=user;
 sessionStorage.setItem("efflab-active-user-id",String(user.id));
 $("#courseAuth").hidden=true;
 $("#courseApp").hidden=false;
 $("#courseUserAvatar").textContent=(user.full_name||"U").trim().charAt(0).toUpperCase();
 courseAuthMessage("");
 const status=$("#courseSaveStatus");
 if(status)status.textContent="Cargando tu progreso…";
 try{
  await loadTestProgress(user);
  updateProgress();
  $("#continueBtn").textContent=completed.size===0?"Comenzar curso →":completed.size===8?"Repasar el curso →":"Continuar clase "+String(currentLesson+1).padStart(2,"0")+" →";
  if(status)status.textContent="Guardado en la base de datos";
 }catch(error){
  console.error("DataLab / carga de progreso:",error);
  if(status)status.textContent="No se pudo cargar el progreso";
  showToast("Entraste al curso, pero no se pudo cargar tu avance.");
  updateProgress();
 }
 courseOpening=false;
 buttons.forEach(button=>button.disabled=false);
}
function closeTestUser(){
 sessionStorage.removeItem("efflab-active-user-id");
 currentUser=null;courseOpening=false;
 $("#courseApp").hidden=true;$("#courseAuth").hidden=false;
 $("#lessonView").classList.remove("active");
 $("#homeView").classList.add("active");
 refreshTestUsers();courseAuthMessage("");
}
// Entrada explícita desde el botón; muestra confirmación antes de consultar el progreso.
window.dataLabEnterClick=function(userId){
 const msg=$("#courseAuthMessage");
 if(msg){msg.style.color="#168765";msg.textContent="Clic detectado. Abriendo el curso…";}
 const user=testUsers.find(u=>String(u.id)===String(userId));
 if(!user){courseAuthMessage("Clic detectado, pero no se encontró el usuario.");return;}
 currentUser=user;
 sessionStorage.setItem("efflab-active-user-id",String(user.id));
 $("#courseAuth").hidden=true;
 $("#courseApp").hidden=false;
 $("#courseUserAvatar").textContent=(user.full_name||"U").trim().charAt(0).toUpperCase();
 const status=$("#courseSaveStatus");
 if(status)status.textContent="Curso abierto · cargando progreso…";
 courseOpening=false;
 loadTestProgress(user).then(()=>{
  updateProgress();
  $("#continueBtn").textContent=completed.size===0?"Comenzar curso →":completed.size===8?"Repasar el curso →":"Continuar clase "+String(currentLesson+1).padStart(2,"0")+" →";
  if(status)status.textContent="Guardado en la base de datos";
 }).catch(error=>{
  console.error("DataLab / carga de progreso:",error);
  updateProgress();
  if(status)status.textContent="Curso abierto · progreso no disponible";
  showToast("Entraste al curso, pero no se pudo recuperar el progreso.");
 });
};
$("#testUserList").addEventListener("click",async e=>{
 const btn=e.target.closest("[data-delete-user]");if(!btn)return;
 const id=btn.dataset.deleteUser,user=testUsers.find(u=>String(u.id)===String(id));if(!user)return;
 const pin=prompt("Ingresa tu clave de administración para eliminar a "+user.full_name+":");if(pin===null)return;
 if(!pin.trim()){courseAuthMessage("Debes ingresar la clave de administración.");return;}
 if(!confirm("¿Eliminar definitivamente a "+user.full_name+" y también su matrícula y progreso?"))return;
 btn.disabled=true;courseAuthMessage("Verificando autorización y eliminando usuario…",true);
 try{
  const {data,error}=await supabaseClient.functions.invoke("delete-test-user",{body:{userId:id,adminKey:pin}});
  if(error)throw new Error(error.message||"No se pudo contactar la función segura de eliminación.");
  if(!data?.success)throw new Error(data?.error||"El servidor no confirmó la eliminación.");
  await refreshTestUsers();
  if(testUsers.some(u=>String(u.id)===String(id)))throw new Error("El servidor confirmó el borrado, pero el usuario sigue apareciendo en la consulta actual. Recarga y revisa.");
  courseAuthMessage("Verificado: '"+user.full_name+"' y sus datos asociados fueron eliminados.",true);
 }catch(err){
  console.error("DataLab / eliminación segura:",err);
  courseAuthMessage("No se pudo eliminar: "+(err.message||String(err)));
  btn.disabled=false;
 }
});
$("#testUserList").addEventListener("change",async e=>{
 const select=e.target.closest("[data-enroll-user]");if(!select)return;
 if(!supabaseClient){courseAuthMessage("Supabase todavía no está conectado.");return}
 const userId=select.dataset.enrollUser,courseId=select.value;
 const user=testUsers.find(u=>u.id===userId),previous=user?.course_id||"";
 select.disabled=true;
 courseAuthMessage("Guardando asignación del curso…",true);
 try{
  // Cada usuario de prueba tiene como máximo un curso activo.
  const remove=await supabaseClient.from("course_test_enrollments").delete().eq("user_id",userId);
  if(remove.error)throw remove.error;
  if(courseId){
   const insert=await supabaseClient.from("course_test_enrollments").insert({user_id:userId,course_id:courseId,assigned_at:new Date().toISOString()});
   if(insert.error)throw insert.error;
  }
  if(user)user.course_id=courseId;
  courseAuthMessage(courseId?"Curso asignado correctamente. Ya puedes entrar.":"Se quitó la asignación del curso.",true);
 }catch(error){
  select.value=previous;
  courseAuthMessage("No se pudo guardar la asignación: "+(error?.message||String(error)));
  console.error("DataLab / asignación:",error);
 }finally{select.disabled=false}
});
$("#addTestUserForm").addEventListener("submit",async e=>{
 e.preventDefault();
 const input=$("#newTestUserName"),name=input?.value.trim();
 const button=e.submitter||e.target.querySelector('button[type="submit"]');
 if(!name){courseAuthMessage("Escribe un nombre para crear el usuario.");return}
 if(!supabaseClient){courseAuthMessage("La conexión con Supabase aún no está lista. Recarga la página e inténtalo otra vez.");return}
 if(button)button.disabled=true;
 courseAuthMessage("Guardando usuario en Supabase…",true);
 try{
  const result=await supabaseClient.from("course_test_users").insert({full_name:name}).select("id,full_name,created_at").single();
  if(result.error)throw result.error;
  // El usuario nuevo queda inscrito automáticamente en el curso disponible.
  const enrollment=await supabaseClient.from("course_test_enrollments").insert({
   user_id:result.data.id,course_id:COURSE_ID,assigned_at:new Date().toISOString()
  });
  if(enrollment.error){
   await refreshTestUsers();
   throw new Error("El usuario se creó, pero no se pudo asignar el curso: "+enrollment.error.message);
  }
  input.value="";
  await refreshTestUsers();
  courseAuthMessage("Usuario "+result.data.full_name+" creado y matriculado. Ya puedes entrar.",true);
 }catch(error){
  const detail=error?.message||error?.details||String(error);
  courseAuthMessage("No se pudo guardar el usuario: "+detail);
  console.error("DataLab / alta de usuario:",error);
 }finally{
  if(button)button.disabled=false;
 }
});
$("#courseLogout").addEventListener("click",closeTestUser);
$("#courseUserAvatar").addEventListener("click",()=>showToast(currentUser?.full_name||"Usuario de prueba"));
document.addEventListener("change",e=>{
 if(e.target.id==="reflection"){reflections[currentLesson]=e.target.value;persistCourseProgress()}
});
async function initCourseUsers(){
 const cfg=window.DATALAB_SUPABASE;
 if(!window.supabase||!cfg?.url||!cfg?.publishableKey){
  courseAuthMessage("No se cargó Supabase. Comprueba la conexión a internet y recarga la página.");
  return;
 }
 try{
  supabaseClient=window.supabase.createClient(cfg.url,cfg.publishableKey);
  courseAuthMessage("Conectando con Supabase…",true);
  await refreshTestUsers();
 }catch(error){
  courseAuthMessage("No se pudo iniciar la conexión: "+(error?.message||String(error)));
  console.error("DataLab / inicio Supabase:",error);
 }
}
initCourseUsers();
// Mini laboratorio: relación uno a muchos
let demoOrderCount=2;
function updateRelationDemo(){
  const orders=$("#demoOrders");
  if(!orders)return;
  orders.innerHTML=Array.from({length:demoOrderCount},(_,i)=>"<span class=\"demo-order-in\">Pedido #"+(101+i)+" <i>FK 1</i></span>").join("");
  $("#demoCount").textContent=demoOrderCount+(demoOrderCount===1?" pedido":" pedidos");
  $("#demoFeedback").textContent=demoOrderCount===1?"Un usuario tiene un pedido.":"Los "+demoOrderCount+" pedidos apuntan al mismo usuario (id = 1).";
}
document.addEventListener("click",e=>{
  if(e.target.closest("#addOrderDemo")){demoOrderCount++;updateRelationDemo();showToast("Pedido agregado: la FK sigue apuntando al usuario 1.");}
  if(e.target.closest("#resetOrderDemo")){demoOrderCount=2;updateRelationDemo();}
});
// Simulador PK/FK para la clase 02
let pkfkUsers=[{id:1,name:"Pedro"},{id:2,name:"Juan"},{id:3,name:"María"}];
let pkfkOrders=[{id:101,userId:1},{id:102,userId:1}];
function renderPkfkLab(){
 const u=$("#pkfkUsers"),o=$("#pkfkOrders");if(!u||!o)return;
 u.innerHTML=pkfkUsers.map(x=>'<div><strong>'+x.id+'</strong><span>'+x.name+'</span><em>PK</em></div>').join("");
 o.innerHTML=pkfkOrders.map(x=>'<div><strong>'+x.id+'</strong><span>Usuario '+x.userId+'</span><em class="fk-tag">FK '+x.userId+'</em></div>').join("");
 $("#pkfkSummary").textContent=pkfkUsers.length+" usuarios · "+pkfkOrders.length+" pedidos";
}
function pkfkMessage(message,kind="info"){
 const el=$("#pkfkFeedback");if(!el)return;el.textContent=message;el.dataset.kind=kind;
}
document.addEventListener("click",e=>{
 if(e.target.closest("#pkfkAddOrder")){
  const id=pkfkOrders.length?Math.max(...pkfkOrders.map(x=>x.id))+1:101;
  pkfkOrders.push({id,userId:1});renderPkfkLab();pkfkMessage("Pedido "+id+" creado. Su FK = 1 referencia a Pedro; repetir una FK es válido.","success");
 }
 if(e.target.closest("#pkfkAddUser")){
  const id=pkfkUsers.length?Math.max(...pkfkUsers.map(x=>x.id))+1:1;
  pkfkUsers.push({id,name:["Ana","Luis","Camila","Diego"][((id-4)%4+4)%4]});renderPkfkLab();pkfkMessage("Usuario creado con PK "+id+". El identificador nuevo es único.","success");
 }
 if(e.target.closest("#pkfkInvalid")){
  const invalidId=999;
  pkfkMessage("Operación rechazada: no existe usuarios.id_usuario = "+invalidId+". La FK no puede apuntar a un registro inexistente.","error");
 }
 if(e.target.closest("#pkfkReset")){
  pkfkUsers=[{id:1,name:"Pedro"},{id:2,name:"Juan"},{id:3,name:"María"}];
  pkfkOrders=[{id:101,userId:1},{id:102,userId:1}];renderPkfkLab();pkfkMessage("Datos reiniciados. Dos pedidos apuntan al usuario 1.","info");
 }
});


document.addEventListener("click",e=>{
 const btn=e.target.closest("[data-sql-demo]");
 if(!btn)return;
 const result=$("#sqlPracticeResult"),code=$("#sqlPracticeCode"),feedback=$("#sqlPracticeFeedback");
 if(!result||!code||!feedback)return;
 const mode=btn.dataset.sqlDemo;
 if(mode==="reset"){code.textContent="Selecciona INNER JOIN o LEFT JOIN para ver el SQL.";feedback.textContent="Resultado limpiado. Elige una consulta.";result.innerHTML="<span>El resultado aparecerá aquí.</span>";return;}
 const inner=mode==="inner";
 code.textContent=inner
  ?"SELECT u.nombre, p.id_pedido, p.total\nFROM usuarios u\nINNER JOIN pedidos p\n  ON p.id_usuario = u.id_usuario;"
  :"SELECT u.nombre, p.id_pedido, p.total\nFROM usuarios u\nLEFT JOIN pedidos p\n  ON p.id_usuario = u.id_usuario;";
 const rows=inner
  ?[["Pedro","101","$25.000"],["Pedro","102","$8.000"],["Juan","103","$12.000"]]
  :[["Pedro","101","$25.000"],["Pedro","102","$8.000"],["Juan","103","$12.000"],["María","NULL","NULL"]];
 feedback.textContent=inner
  ?"Consulta ejecutada: 3 filas. María no aparece porque no tiene pedidos."
  :"Consulta ejecutada: 4 filas. María aparece con NULL porque no tiene pedidos.";
 result.innerHTML="<table><thead><tr><th>nombre</th><th>id_pedido</th><th>total</th></tr></thead><tbody>"+rows.map(r=>"<tr>"+r.map(v=>"<td>"+v+"</td>").join("")+"</tr>").join("")+"</tbody></table>";
});


let erTables=[];
function renderErBuilder(){
 const canvas=$("#erCanvas");if(!canvas)return;
 const target=$("#erTargetTable"),previous=target.value;
 target.innerHTML='<option value="">Selecciona una tabla</option>'+erTables.map(t=>'<option value="'+t.id+'">'+escapeHtml(t.name)+'</option>').join("");
 if(erTables.some(t=>t.id===previous))target.value=previous;
 const fk=$("#erColumnFk");if(fk){const selected=fk.value;fk.innerHTML="<option value=\"\">Sin referencia</option>"+erTables.flatMap(t=>t.columns.filter(c=>c.pk).map(c=>"<option value=\""+t.id+"|"+c.name+"\">"+escapeHtml(t.name)+"."+escapeHtml(c.name)+"</option>")).join("");if([...fk.options].some(o=>o.value===selected))fk.value=selected;}
 canvas.innerHTML=erTables.length?erTables.map(t=>'<section class="er-entity"><header><strong>'+escapeHtml(t.name.toUpperCase())+'</strong><span>'+t.columns.length+' columnas</span></header><div class="er-entity-columns">'+(t.columns.length?t.columns.map(c=>'<div class="er-column"><span class="'+(c.pk?'er-pk':'')+'">'+(c.pk?'🔑 ':'')+escapeHtml(c.name)+'</span><small>'+escapeHtml(c.type)+(c.pk?' · PK':'')+(c.reference?' · FK → '+escapeHtml(c.reference.table)+'.'+escapeHtml(c.reference.column):'')+'</small></div>').join(""):'<small class="er-no-columns">Sin columnas todavía</small>')+'</div></section>').join(""):'<p class="er-empty">Crea tu primera tabla para comenzar el modelo.</p>';
 const count=erTables.reduce((n,t)=>n+t.columns.length,0);$("#erSummary").textContent=erTables.length+" tablas · "+count+" columnas";
}
document.addEventListener("submit",e=>{
 if(e.target.id!=="erTableForm")return;
 e.preventDefault();
 const input=$("#erTableName"),name=input.value.trim().toLowerCase().replace(/\s+/g,"_");
 if(!/^[a-z][a-z0-9_]*$/.test(name)){ $("#erFeedback").textContent="Usa un nombre que comience con letra y contenga solo letras, números o guion bajo.";return;}
 if(erTables.some(t=>t.name===name)){ $("#erFeedback").textContent="Ya existe una tabla con ese nombre.";return;}
 erTables.push({id:"t"+Date.now(),name,columns:[]});input.value="";renderErBuilder();$("#erTargetTable").value=erTables[erTables.length-1].id;$("#erFeedback").textContent="Tabla "+name+" creada. Ahora agrega sus columnas.";
});
document.addEventListener("click",e=>{
 if(e.target.closest("#erAddColumn")){
  const table=erTables.find(t=>t.id===$("#erTargetTable").value),input=$("#erColumnName"),name=input.value.trim().toLowerCase().replace(/\s+/g,"_"),type=$("#erColumnType").value,pk=$("#erColumnPk").checked;
  if(!table){$("#erFeedback").textContent="Primero selecciona una tabla.";return;}
  if(!/^[a-z][a-z0-9_]*$/.test(name)){ $("#erFeedback").textContent="Nombre de columna inválido. Usa letras, números y guion bajo.";return;}
  if(table.columns.some(c=>c.name===name)){ $("#erFeedback").textContent="Esa columna ya existe en la tabla.";return;}
  if(pk&&table.columns.some(c=>c.pk)){ $("#erFeedback").textContent="Esta versión didáctica permite una PK simple por tabla.";return;}
  const fkValue=$("#erColumnFk").value;let reference=null;if(fkValue){const [refId,refColumn]=fkValue.split("|");const refTable=erTables.find(t=>t.id===refId);const refCol=refTable?.columns.find(c=>c.name===refColumn&&c.pk);if(!refTable||!refCol){$("#erFeedback").textContent="La referencia debe apuntar a una PK existente.";return;}if(refCol.type!==type){$("#erFeedback").textContent="La columna FK debe usar el mismo tipo de dato que la PK referenciada ("+refCol.type+").";return;}if(pk){$("#erFeedback").textContent="Una columna no puede ser PK y FK en este ejercicio básico.";return;}reference={table:refTable.name,column:refColumn};}table.columns.push({name,type,pk,reference});input.value="";$("#erColumnPk").checked=false;$("#erColumnFk").value="";renderErBuilder();$("#erFeedback").textContent="Columna "+name+" agregada a "+table.name+".";
 }
 if(e.target.closest("#erGenerateSql")){
  if(!erTables.length){$("#erFeedback").textContent="Crea al menos una tabla antes de generar SQL.";return;}
  const invalid=erTables.find(t=>!t.columns.length||!t.columns.some(c=>c.pk));
  if(invalid){$("#erFeedback").textContent="La tabla "+invalid.name+" necesita al menos una columna y una clave primaria antes de generar SQL.";return;}
  const creates=erTables.map(t=>{
   const cols=t.columns.map(c=>"  "+c.name+" "+c.type+(c.pk?" PRIMARY KEY":""));
   return "CREATE TABLE "+t.name+" (\\n"+cols.join(",\\n")+"\\n);";
  });
  const foreignKeys=erTables.flatMap(t=>t.columns.filter(c=>c.reference).map(c=>"ALTER TABLE "+t.name+" ADD CONSTRAINT fk_"+t.name+"_"+c.name+" FOREIGN KEY ("+c.name+") REFERENCES "+c.reference.table+"("+c.reference.column+");"));
  const sql=creates.join("\n\n")+(foreignKeys.length?"\n\n-- Relaciones (se agregan después de crear todas las tablas)\n"+foreignKeys.join("\n"):"");
  const output=$("#erGeneratedSql");output.hidden=false;output.querySelector("code").textContent=sql;
  $("#erFeedback").textContent="SQL PostgreSQL generado. Crea primero todas las tablas y luego agrega las FK; revisa nombres y reglas antes de ejecutarlo.";
 }
 if(e.target.closest("#erReset")){erTables=[];renderErBuilder();$("#erGeneratedSql").hidden=true;$("#erFeedback").textContent="Modelo reiniciado. Puedes comenzar de nuevo.";}
});


/* EffLab · Diccionario de términos para principiantes */
const glossaryTerms=[
["Base de datos","Fundamentos","Conjunto organizado de información que puede consultarse y actualizarse.","Como el registro digital de productos, pedidos y movimientos de una bodega."],
["Tabla","Fundamentos","Estructura que organiza datos de un mismo tema en filas y columnas.","Una tabla productos puede guardar código, descripción y precio."],
["Registro o fila","Fundamentos","Cada elemento individual guardado en una tabla.","Una fila de la tabla usuarios representa a una persona."],
["Columna o campo","Fundamentos","Cada característica que se guarda para todos los registros de una tabla.","nombre, fecha_ingreso y cantidad son ejemplos de columnas."],
["Entidad","Fundamentos","Objeto, persona, lugar o concepto del que necesitamos guardar información.","Usuario, pedido, producto y tote pueden ser entidades."],
["Atributo","Fundamentos","Característica que describe una entidad; normalmente se representa como columna.","Un producto puede tener código, descripción y peso."],
["PK — Primary Key","Claves","Clave primaria: columna o conjunto de columnas que identifica de forma única cada fila. No admite valores duplicados ni NULL.","En usuarios, id_usuario puede ser PK: 1 identifica a Pedro y 2 identifica a María."],
["FK — Foreign Key","Claves","Clave foránea: columna o conjunto de columnas que referencia una clave única de otra tabla (o de la misma).","pedidos.id_usuario puede apuntar a usuarios.id_usuario para indicar quién hizo el pedido."],
["UNIQUE","Reglas","Restricción que impide repetir los valores no nulos de una columna o combinación de columnas, según el motor.","Si email tiene UNIQUE, dos usuarios no pueden registrar el mismo correo."],
["NULL","Reglas","Representa un valor ausente o desconocido. No es lo mismo que cero ni que un texto vacío.","Una fecha_entrega NULL puede indicar que todavía no se conoce la fecha."],
["NOT NULL","Reglas","Restricción que obliga a que una columna tenga un valor; no permite NULL.","El código de un producto puede definirse NOT NULL."],
["DEFAULT","Reglas","Valor que la base de datos utiliza cuando una inserción no entrega uno para esa columna.","estado DEFAULT 'Pendiente' asigna ese estado si no se especifica otro."],
["CHECK","Reglas","Restricción que valida que un valor cumpla una condición lógica.","CHECK (cantidad > 0) impide cantidades iguales o menores que cero."],
["Integridad referencial","Claves","Regla que mantiene válidas las referencias entre tablas: una FK debe apuntar a una fila existente, salvo que se permita NULL.","Un pedido no debería apuntar a un usuario que no existe."],
["Cardinalidad","Relaciones","Indica cuántos registros de una entidad pueden relacionarse con registros de otra.","Un cliente puede tener muchos pedidos: relación 1:N."],
["Relación 1:1","Relaciones","Cada registro de una tabla se asocia como máximo con uno de la otra, y viceversa.","Una persona y su perfil único."],
["Relación 1:N","Relaciones","Un registro del lado 1 puede relacionarse con muchos del lado N; cada registro del lado N corresponde a uno del lado 1.","Un cliente puede tener muchos pedidos."],
["Relación N:M","Relaciones","Muchos registros de un lado pueden relacionarse con muchos del otro. Se implementa normalmente con una tabla intermedia.","Un pedido contiene muchos productos y un producto puede aparecer en muchos pedidos."],
["Tabla intermedia o puente","Relaciones","Tabla que resuelve una relación N:M y guarda las referencias a las entidades relacionadas.","detalle_pedido puede guardar id_pedido, id_producto y cantidad."],
["Normalización","Fundamentos","Proceso de organizar tablas y dependencias para reducir duplicaciones y anomalías al insertar, actualizar o eliminar.","Separar clientes y pedidos evita repetir el teléfono del cliente en cada pedido."],
["Redundancia","Fundamentos","Repetición innecesaria del mismo dato en varios lugares, que puede generar inconsistencias.","Guardar el teléfono del cliente en diez pedidos distintos crea redundancia."],
["INT","Reglas","Tipo de dato para números enteros, sin parte decimal.","cantidad = 12."],
["VARCHAR","Reglas","Tipo de dato para texto de longitud variable, con un límite definido.","nombre VARCHAR(80)."],
["DECIMAL","Reglas","Tipo numérico de precisión fija, útil para importes y valores que requieren decimales exactos.","precio DECIMAL(10,2)."],
["DATE","Reglas","Tipo de dato para almacenar una fecha, sin hora.","fecha_pedido = 2026-12-01."],
["SQL","SQL","Lenguaje utilizado para definir, consultar y modificar datos en bases de datos relacionales.","SELECT * FROM productos; consulta los registros de productos."],
["SELECT","SQL","Instrucción SQL que recupera datos de una o más tablas.","SELECT nombre FROM usuarios; devuelve la columna nombre."],
["INSERT","SQL","Instrucción SQL que agrega nuevos registros a una tabla.","INSERT INTO usuarios (nombre) VALUES ('Pedro');"],
["UPDATE","SQL","Instrucción SQL que modifica registros existentes. Normalmente debe usarse con WHERE para limitar las filas.","UPDATE productos SET precio=1200 WHERE id=5;"],
["DELETE","SQL","Instrucción SQL que elimina registros. Sin WHERE puede afectar todas las filas de la tabla.","DELETE FROM usuarios WHERE id_usuario=5;"],
["WHERE","SQL","Cláusula que filtra las filas según una condición.","WHERE estado = 'Pendiente'."],
["JOIN","SQL","Operación que combina filas de tablas relacionadas usando una condición de unión.","Unir pedidos con usuarios para mostrar el nombre del cliente."],
["INNER JOIN","SQL","Devuelve las filas que tienen coincidencia en ambas tablas.","Muestra solo usuarios que tienen pedidos coincidentes."],
["LEFT JOIN","SQL","Devuelve todas las filas de la tabla izquierda y las coincidencias de la derecha; si no hay coincidencia, las columnas derechas quedan NULL.","Permite mostrar también usuarios que todavía no tienen pedidos."],
["Índice","SQL","Estructura que puede acelerar búsquedas y ordenamientos, a cambio de espacio y costo adicional al modificar datos.","Un índice sobre codigo_producto puede acelerar búsquedas por código."],
["Esquema o schema","Fundamentos","Espacio lógico que agrupa objetos de una base de datos, como tablas, vistas y funciones.","En PostgreSQL, public es un esquema habitual donde pueden estar las tablas de una aplicación."],
["DBMS / SGBD","Fundamentos","Sistema gestor de bases de datos: software que permite crear, consultar, proteger y administrar bases de datos.","PostgreSQL, MySQL y SQL Server son sistemas gestores de bases de datos."],
["Consulta o query","SQL","Instrucción o conjunto de instrucciones que se envía a la base de datos para obtener o modificar información.","SELECT nombre FROM usuarios WHERE activo = true; es una consulta."],
["CRUD","SQL","Sigla de las cuatro operaciones básicas: crear, leer, actualizar y eliminar datos.","INSERT crea, SELECT lee, UPDATE actualiza y DELETE elimina registros."],
["Clave compuesta","Claves","Clave formada por dos o más columnas que, juntas, identifican de forma única una fila.","En detalle_pedido, (id_pedido, id_producto) puede identificar cada producto dentro de un pedido."],
["Clave sustituta","Claves","Identificador creado por el sistema, sin significado propio del negocio, usado como clave primaria.","Un id_usuario autogenerado puede ser una clave sustituta."],
["Clave natural","Claves","Dato del mundo real que tiene significado para el negocio y puede identificar una entidad, si su unicidad y estabilidad están garantizadas.","Un código de producto oficial puede funcionar como clave natural si la empresa garantiza que no se repite ni cambia."],
["AUTO INCREMENT / IDENTITY","Reglas","Mecanismo del motor de base de datos para generar automáticamente valores consecutivos o identificadores al insertar filas.","Al insertar un usuario, la base puede asignar el siguiente id sin que la aplicación lo envíe."],
["Transacción","SQL","Grupo de operaciones que se ejecutan como una unidad: se confirman juntas o se revierten si ocurre un error.","Al registrar un pedido y sus detalles, una transacción evita guardar solo una parte si falla el proceso."],
["COMMIT","SQL","Confirma los cambios realizados dentro de una transacción.","Después de insertar el pedido y sus detalles correctamente, COMMIT confirma ambos cambios."],
["ROLLBACK","SQL","Revierte los cambios de una transacción que todavía no se han confirmado.","Si falla el detalle del pedido, ROLLBACK puede deshacer también la cabecera insertada."],
["ON DELETE CASCADE","Claves","Regla de una clave foránea que elimina automáticamente las filas dependientes cuando se elimina la fila referenciada.","Si se borra un pedido, sus filas de detalle pueden borrarse automáticamente si la FK está configurada con CASCADE."],
["GROUP BY","SQL","Agrupa filas que comparten valores para calcular resultados por grupo, normalmente con funciones como COUNT o SUM.","GROUP BY id_anden permite contar cuántos totes hay en cada andén."],
["ORDER BY","SQL","Ordena el resultado de una consulta por una o más columnas.","ORDER BY fecha_pedido DESC muestra primero los pedidos más recientes."],
["COUNT","SQL","Función de agregación que cuenta filas o valores no nulos, según la expresión utilizada.","COUNT(*) cuenta cuántos pedidos devuelve cada grupo."],
["SUM","SQL","Función de agregación que suma valores numéricos.","SUM(cantidad) calcula el total de unidades pedidas."],
["AS — Alias","SQL","Da un nombre temporal a una columna o tabla dentro de una consulta.","SELECT nombre AS cliente FROM usuarios; muestra la columna con el encabezado cliente."]
];
let glossaryCategory="Todos";
function renderGlossary(){
 const box=$("#glossaryResults"),search=$("#glossarySearch");if(!box)return;
 const query=(search?.value||"").trim().toLocaleLowerCase("es");
 const terms=glossaryTerms.filter(t=>(glossaryCategory==="Todos"||t[1]===glossaryCategory)&&(!query||t.join(" ").toLocaleLowerCase("es").includes(query)));
 box.innerHTML=terms.length?terms.map(t=>'<article class="glossary-entry"><div class="glossary-entry-head"><h3>'+escapeHtml(t[0])+'</h3><span class="glossary-category">'+escapeHtml(t[1])+'</span></div><p>'+escapeHtml(t[2])+'</p><div class="glossary-example"><strong>Ejemplo:</strong> '+escapeHtml(t[3])+'</div></article>').join(""):'<div class="glossary-empty">No encontramos ese término. Prueba con otra palabra o sigla.</div>';
}
function openGlossary(){const modal=$("#glossaryModal");if(!modal)return;modal.classList.add("open");modal.setAttribute("aria-hidden","false");document.body.classList.add("glossary-open");renderGlossary();setTimeout(()=>$("#glossarySearch")?.focus(),50);}
function closeGlossary(){const modal=$("#glossaryModal");if(!modal)return;modal.classList.remove("open");modal.setAttribute("aria-hidden","true");document.body.classList.remove("glossary-open");}
document.addEventListener("click",e=>{
 if(e.target.closest("#openGlossary"))openGlossary();
 if(e.target.closest("[data-glossary-close]"))closeGlossary();
 const category=e.target.closest("[data-glossary-category]");
 if(category){glossaryCategory=category.dataset.glossaryCategory;document.querySelectorAll("[data-glossary-category]").forEach(b=>b.classList.toggle("active",b===category));renderGlossary();}
});
document.addEventListener("input",e=>{if(e.target.id==="glossarySearch")renderGlossary();});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeGlossary();});


/* EffLab · ayudas contextuales del diccionario */
const glossaryAliases=[
 ...glossaryTerms.map(t=>[t[0],t[0]]),
 ["Primary Key","PK — Primary Key"],["Foreign Key","FK — Foreign Key"],
 ["Clave primaria","PK — Primary Key"],["Clave foránea","FK — Foreign Key"],
 ["PK","PK — Primary Key"],["FK","FK — Foreign Key"],["SGBD","DBMS / SGBD"],
 ["schema","Esquema o schema"],["query","Consulta o query"],["AUTO INCREMENT","AUTO INCREMENT / IDENTITY"],
 ["1:N","Relación 1:N"],["1:1","Relación 1:1"],["N:M","Relación N:M"]
].sort((a,b)=>b[0].length-a[0].length);
function closeGlossaryTooltip(){
 const tip=$("#glossaryTooltip");if(!tip)return;
 tip.classList.remove("visible");tip.setAttribute("aria-hidden","true");
}
function showGlossaryTooltip(button){
 const key=String(button.dataset.glossaryTerm||"").toLocaleLowerCase("es");
 const entry=glossaryTerms.find(t=>t[0].toLocaleLowerCase("es")===key)
  ||glossaryTerms.find(t=>t[0].toLocaleLowerCase("es").includes(key)||key.includes(t[0].toLocaleLowerCase("es")));
 if(!entry)return;
 let tip=$("#glossaryTooltip");
 if(!tip){
  tip=document.createElement("aside");tip.id="glossaryTooltip";tip.className="glossary-tooltip";
  tip.setAttribute("role","tooltip");tip.setAttribute("aria-hidden","true");
  tip.innerHTML='<div class="glossary-tooltip-head"><span class="glossary-tooltip-category"></span><button type="button" class="glossary-tooltip-close" aria-label="Cerrar explicación">×</button></div><h3></h3><p class="glossary-tooltip-definition"></p><div class="glossary-tooltip-example"><b>Ejemplo:</b> <span></span></div>';
  document.body.append(tip);tip.querySelector(".glossary-tooltip-close").addEventListener("click",closeGlossaryTooltip);
 }
 tip.querySelector(".glossary-tooltip-category").textContent=entry[1];
 tip.querySelector("h3").textContent=entry[0];
 tip.querySelector(".glossary-tooltip-definition").textContent=entry[2];
 tip.querySelector(".glossary-tooltip-example span").textContent=entry[3];
 tip.classList.add("visible");tip.setAttribute("aria-hidden","false");
 const rect=button.getBoundingClientRect(),w=Math.min(340,window.innerWidth-24);
 tip.style.width=w+"px";const height=tip.offsetHeight;
 const left=Math.max(12,Math.min(window.innerWidth-w-12,rect.left+rect.width/2-w/2));
 let top=rect.bottom+10;if(top+height>window.innerHeight-12&&rect.top-height-10>12)top=rect.top-height-10;
 tip.style.left=left+"px";tip.style.top=Math.max(12,Math.min(top,window.innerHeight-height-12))+"px";
}
function applyGlossaryHints(){
 const roots=[$("#lessonContent"),$("#lessonIntro"),$("#lessonTitle")].filter(Boolean);
 const usableAliases=glossaryAliases.filter(x=>x[0].toLocaleUpperCase("es")!=="AS");
 const escaped=usableAliases.map(x=>x[0].split("").map(ch=>".*+?^${}()|[]\\".includes(ch)?"\\"+ch:ch).join(""));
 const pattern=new RegExp("(^|[^\\p{L}\\p{N}_])("+escaped.join("|")+")(?![\\p{L}\\p{N}_])","giu");
 roots.forEach(root=>{
  const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{
   acceptNode(node){
    const p=node.parentElement;
    if(!p||!node.nodeValue.trim()||p.closest("button,a,code,pre,textarea,input,select,script,style,.glossary-term,.glossary-entry,.glossary-tooltip"))return NodeFilter.FILTER_REJECT;
    pattern.lastIndex=0;const hasTerm=pattern.test(node.nodeValue);pattern.lastIndex=0;
    return hasTerm?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT;
   }
  });
  const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
  nodes.forEach(node=>{
   const value=node.nodeValue,frag=document.createDocumentFragment();let last=0,match;pattern.lastIndex=0;
   while((match=pattern.exec(value))){
    const termStart=match.index+match[1].length;
    if(termStart>last)frag.append(document.createTextNode(value.slice(last,termStart)));
    const alias=usableAliases.find(x=>x[0].toLocaleLowerCase("es")===match[2].toLocaleLowerCase("es"));
    const button=document.createElement("button");button.type="button";button.className="glossary-term";
    button.dataset.glossaryTerm=alias?alias[1]:match[2];button.textContent=match[2];
    button.title="Ver explicación de "+match[2];button.setAttribute("aria-label","Ver explicación de "+match[2]);
    frag.append(button);last=termStart+match[2].length;pattern.lastIndex=last;
   }
   if(last<value.length)frag.append(document.createTextNode(value.slice(last)));
   if(last)node.parentNode.replaceChild(frag,node);
  });
 });
}
document.addEventListener("click",e=>{
 const term=e.target.closest("[data-glossary-term]");
 if(term){e.preventDefault();e.stopPropagation();showGlossaryTooltip(term);return;}
 if(!e.target.closest("#glossaryTooltip"))closeGlossaryTooltip();
 if(e.target.closest("#homeOpenGlossary,#lessonOpenGlossary"))openGlossaryFor("");
});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeGlossaryTooltip();});
window.addEventListener("resize",closeGlossaryTooltip);
window.addEventListener("scroll",closeGlossaryTooltip,true);

