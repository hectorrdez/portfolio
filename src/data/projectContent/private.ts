import { page, type ProjectPageContent } from './types';

/** Proyectos privados: solo descripción de alto nivel. */
export const PRIVATE_CONTENT: Record<string, ProjectPageContent> = {
  'dev-harness-skills': page(
    'Cada proyecto con asistentes de código empezaba con un flujo distinto, difícil de repetir.',
    'Empaquetar el mismo flujo de trabajo en skills que sirvan en Claude Code, Codex y Antigravity.',
    [
      ['Preparar el proyecto', 'Una skill crea el proyecto o instala el harness en uno que ya existe.'],
      ['Planificar features', 'Cada cambio se escribe como una feature inmutable, ordenada por dependencias.'],
      ['Construir y verificar', 'La feature solo se cierra cuando pasan las comprobaciones.'],
    ],
    [
      ['Skills portables', 'Agentes', 'Cada tarea es un paquete independiente: crear proyecto, añadir features o mover el tablero.'],
      ['Pruebas de API', 'Bruno', 'Un grupo de skills genera y verifica colecciones de Bruno.'],
      ['Kanban y uso', 'Gestión', 'Hay skills para sincronizar el tablero y limitar el consumo de la suscripción.'],
    ],
    [
      'Escribir el flujo como skills permite reutilizarlo sin explicarlo de nuevo en cada proyecto.',
      'El resultado depende de que cada agente siga las instrucciones. Algunas integraciones son experimentales.',
      'Seguir afinando las skills con el uso en proyectos reales.',
    ],
  ),

  'claude-code-mods': page(
    'En sesiones largas no se ve bien qué hacen los agentes ni cuánto uso y contexto quedan.',
    'Mostrar esa información dentro de Claude Code y automatizar las tareas repetitivas.',
    [
      ['Instalar', 'Los mods se publican en un marketplace propio y se instalan uno a uno.'],
      ['Ver la sesión', 'Paneles y barras muestran agentes, uso y contexto.'],
      ['Automatizar', 'Se limpia la conversación cuando toca, se elige modelo por subagente y se mejoran prompts.'],
    ],
    [
      ['Siete mods', 'Plugins', 'Cada mod es independiente, así que se puede instalar solo el que hace falta.'],
      ['Límite de uso', 'Skill', 'Con una skill opcional se fija un tope de uso y se ve junto al consumo.'],
    ],
    [
      'Tener los límites a la vista ayuda a decidir qué modelo usar y cuándo parar.',
      'Solo sirven para Claude Code. El resumen al limpiar depende de tener el harness en el proyecto.',
      'Sin definir. Una opción es reducir las dependencias entre mods y skills.',
    ],
  ),

  'scouttech-ecosistema': page(
    'La gestión de un grupo scout se reparte entre hojas de cálculo, mensajes y herramientas sueltas.',
    'Una cuenta central para varias aplicaciones: gestión de socios, actividades, mapa, analítica y transporte.',
    [
      ['Una sola cuenta', 'La persona se identifica una vez y gestiona su familia y sus organizaciones.'],
      ['Productos especializados', 'Cada aplicación cubre una necesidad y comparte identidad y permisos.'],
      ['Una API común', 'Una API modular atiende a las aplicaciones, separada por áreas.'],
    ],
    [
      ['Primero con datos simulados', 'Método', 'Varios frontends empezaron con datos simulados y se conectan a la API por fases.'],
      ['Interfaz compartida', 'React', 'Las aplicaciones usan una librería propia de componentes.'],
      ['API modular', 'Express', 'TypeScript y Express, preparada para separar módulos más adelante.'],
      ['Entrega', 'DevOps', 'Pipelines de Jenkins y despliegue propio con Dokploy.'],
    ],
    [
      'Compartir identidad y componentes desde el principio evita rehacerlos en cada producto.',
      'Está en desarrollo y no todos los productos tienen el mismo grado de avance.',
      'Completar la conexión de los productos con la API.',
    ],
  ),

  'scoutconnect-mobile': page(
    'Familias y monitores necesitan confirmar asistencia y pasar lista desde el móvil, a veces sin cobertura.',
    'Una aplicación Android ligera para la actividad del día a día. La administración pesada se queda en la web.',
    [
      ['Las familias responden', 'Ven los eventos de sus hijos e hijas y confirman la asistencia.'],
      ['Los monitores pasan lista', 'Crean eventos de su sección y marcan la asistencia, también sin conexión.'],
      ['Se comunican', 'Mensajes directos, comentarios en anuncios y avisos en el móvil.'],
    ],
    [
      ['Interfaz', 'Compose', 'Toda la interfaz está en Jetpack Compose, con varios idiomas.'],
      ['Arquitectura', 'Kotlin', 'Capas separadas y módulos, con una prueba que vigila las dependencias.'],
      ['Sin conexión', 'Room', 'La asistencia se guarda en el móvil y se envía cuando vuelve la red.'],
    ],
    [
      'Guardar primero en el móvil hace que pasar lista no dependa de la cobertura.',
      'Solo Android. Las aprobaciones y la administración se hacen desde la web.',
      'Sin definir. Una opción es ampliar las pruebas en dispositivo.',
    ],
  ),

  'scouttech-testing-fw': page(
    'Con varias aplicaciones, las pruebas de interfaz repartidas son difíciles de ejecutar y de limpiar.',
    'Reunir las pruebas de interfaz de todos los productos en un framework, con escenarios en español.',
    [
      ['Escribir el escenario', 'El comportamiento se describe en Gherkin en español.'],
      ['Ejecutar por producto', 'Las etiquetas deciden qué driver arranca y se puede lanzar un solo producto.'],
      ['Revisar y limpiar', 'Se generan informes y se borran los datos creados por las pruebas.'],
    ],
    [
      ['Dos drivers, un runner', 'Cucumber', 'Cucumber maneja Playwright para web y Appium para Android.'],
      ['Capas', 'Page Object', 'Los pasos solo orquestan. La lógica de interfaz vive en páginas y componentes.'],
      ['Herramientas propias', 'Tooling', 'Un visor de pasos y un mapeador de pantallas ayudan a escribir pruebas.'],
      ['Ejecución programada', 'Jenkins', 'Pipelines lanzan las pruebas contra el entorno de preproducción.'],
    ],
    [
      'En un entorno compartido, las pruebas deben leer por defecto y borrar solo lo que han creado.',
      'La parte Android está preparada, pero los escenarios actuales son de web.',
      'Escribir los primeros escenarios para Android.',
    ],
  ),

  'scouttech-api-testing': page(
    'Un cambio en la API puede romper a las aplicaciones que la usan sin que nadie lo note.',
    'Probar la API desde fuera, con una colección que se pueda ejecutar en local y en integración continua.',
    [
      ['Elegir entorno', 'La misma colección apunta a local, preproducción o integración continua.'],
      ['Lanzar la colección', 'Se prueban casos correctos, errores esperados y flujos completos.'],
      ['Revisar el informe', 'La ejecución genera informes legibles por personas y por la pipeline.'],
    ],
    [
      ['Caja negra', 'Bruno', 'Las pruebas viven separadas del código de la API.'],
      ['Sin residuos', 'Datos', 'Cada ejecución limpia lo que crea y no depende de la anterior.'],
      ['Programada', 'Jenkins', 'Una pipeline la ejecuta contra preproducción.'],
    ],
    [
      'Las pruebas que no dejan datos se pueden repetir en un entorno compartido.',
      'Necesita una API en marcha y solo comprueba lo que la colección cubre.',
      'Añadir casos a la vez que se añaden endpoints.',
    ],
  ),

  keyflow: page(
    'Las inmobiliarias necesitan automatizar procesos y dejar registro fiable de sus ventas.',
    'Una plataforma para inmobiliarias con web, API central y componentes propios, más plantillas para arrancar nuevas aplicaciones.',
    [
      ['La agencia entra', 'Desde su área privada gestiona perfil, licencia y automatizaciones.'],
      ['Se registran las ventas', 'La API central guarda los eventos y mantiene una auditoría.'],
      ['Se factura y se consulta', 'El panel muestra ventas, facturas e historial de cambios.'],
    ],
    [
      ['API central', 'Express', 'TypeScript, Express y MySQL, con licencias, auditoría, disputas y facturas.'],
      ['Librería de UI', 'React', 'Componentes propios sin lógica de negocio.'],
      ['Plantillas', 'Scaffold', 'Frontend y backend inmobiliarios genéricos, con datos ficticios.'],
      ['Calidad', 'Testing', 'Repositorios de pruebas aparte y pipelines de Jenkins.'],
    ],
    [
      'En un registro de ventas es mejor corregir con un apunte nuevo que sobrescribir el anterior.',
      'No hay integración con una pasarela de pago concreta.',
      'Elegir la pasarela de pago y desarrollar las automatizaciones.',
    ],
  ),

  auraestates: page(
    'Una inmobiliaria necesita enseñar sus viviendas y gestionar contactos y anuncios en un mismo sitio.',
    'Una web pública con catálogo y mapa, un área privada y una API propia.',
    [
      ['Buscar', 'La persona visitante filtra viviendas en venta o alquiler y las ve en el mapa.'],
      ['Contactar y guardar', 'Con su cuenta guarda inmuebles, crea avisos y habla con un asesor.'],
      ['Gestionar', 'El equipo atiende contactos y revisa anuncios desde un panel según su rol.'],
    ],
    [
      ['Frontend', 'React', 'Web en español e inglés, prerenderizada para buscadores, con mapas.'],
      ['API', 'Express', 'TypeScript, Express y MySQL, con cuentas, favoritos, avisos y mensajería.'],
      ['Integración por fases', 'Método', 'La interfaz funciona con datos de demostración o contra la API.'],
      ['Pruebas', 'Testing', 'Playwright para la web y Bruno para la API.'],
    ],
    [
      'Poder cambiar entre datos simulados y reales permite avanzar el frontend sin esperar a la API.',
      'Parte del panel todavía funciona con datos de demostración.',
      'Conectar el resto de secciones con la API.',
    ],
  ),

  'mambo-bot-v2': page(
    'Poner música en un canal de voz de Discord debería ser cosa de un comando.',
    'Un bot propio con cola, listas y control de quién puede usarlo.',
    [
      ['Pedir una canción', 'Se escribe un comando con un enlace o una búsqueda de YouTube o Spotify.'],
      ['Gestionar la cola', 'Se puede pausar, saltar, repetir, mezclar y reordenar con comandos y botones.'],
      ['Controlar y consultar', 'Un rol de DJ limita los comandos y un panel web muestra el uso.'],
    ],
    [
      ['Bot', 'discord.js', 'TypeScript y discord.js con comandos de barra.'],
      ['Audio', 'yt-dlp', 'yt-dlp y ffmpeg obtienen y reproducen el audio.'],
      ['Despliegue', 'Docker', 'Se ejecuta en un servidor propio con Docker.'],
    ],
    [
      'Depender de una fuente externa obliga a mantener al día la herramienta de descarga.',
      'La cola y el rol de DJ se guardan en memoria y se pierden al reiniciar.',
      'Guardar la configuración de cada servidor de forma persistente.',
    ],
  ),

  'jarvis-agent': page(
    'Un agente de IA necesita una forma controlada de guardar notas y recordatorios personales.',
    'Una API propia que el agente usa para trabajar con notas, recordatorios y bóvedas de notas.',
    [
      ['Pedir en lenguaje natural', 'La persona habla con el agente.'],
      ['El agente usa su skill', 'La skill traduce la petición a llamadas a la API.'],
      ['La API guarda y sincroniza', 'Se guardan notas y recordatorios, y se leen o escriben las bóvedas.'],
    ],
    [
      ['API por módulos', 'Express', 'TypeScript, Express y MySQL, con un módulo por área.'],
      ['Skill generada', 'Tooling', 'La skill del agente se mantiene a la par que la API.'],
      ['Bóvedas', 'Sync', 'Las notas en archivos se sincronizan entre dispositivos.'],
    ],
    [
      'Dar al agente una API acotada es más fácil de controlar que dejarle tocar los datos directamente.',
      'El acceso al calendario todavía no está hecho.',
      'Añadir lectura y escritura del calendario.',
    ],
  ),

  'mc-nazaret': page(
    'En un servidor de Minecraft compartido hay que repartir el tiempo de juego y saber quién está y qué pasa.',
    'Una web para consultar jugadores, tiempos y eventos, y una API que aplica las reglas del servidor.',
    [
      ['Consultar', 'La web muestra quién está conectado, el tiempo restante, los eventos y un mapa.'],
      ['Aplicar reglas', 'La API avisa al acercarse el límite diario y desconecta al agotarlo.'],
      ['Encender y apagar', 'El servidor se puede encender desde la web y se apaga solo si no hay nadie.'],
    ],
    [
      ['API', 'Express', 'TypeScript, Express y MySQL, conectada con el servidor de juego.'],
      ['Web', 'React', 'Jugadores, eventos, misiones, tienda, mapa y mods.'],
      ['Mods bajo control', 'Scripts', 'Los mods se actualizan y se prueban sobre una copia antes de aplicarlos.'],
      ['Pruebas', 'Testing', 'Bruno para la API y escenarios Gherkin con Playwright para la web.'],
    ],
    [
      'Con un mundo compartido, hacer copia y probar los cambios aparte evita disgustos.',
      'Está pensado para un único servidor y un grupo concreto.',
      'Sin definir. Una opción es añadir más misiones y eventos.',
    ],
  ),

  nazaret336: page(
    'La información del grupo estaba sobre todo en redes sociales y costaba encontrarla de un vistazo.',
    'Una web informativa que presente el grupo, sus secciones, sus actividades y cómo unirse.',
    [
      ['Conocer el grupo', 'Páginas sobre quiénes son, cómo se organizan y sus secciones por edad.'],
      ['Ver las actividades', 'Reuniones, acampadas, campamento de verano y servicio a la comunidad.'],
      ['Unirse', 'Un formulario externo de Google y enlaces de contacto.'],
    ],
    [
      ['Sin backend', 'Estático', 'La web no recoge datos propios, así que es sencilla de mantener.'],
      ['Frontend', 'React', 'React, TypeScript, Vite y Tailwind.'],
      ['Contenido', 'Redacción', 'Los textos parten de publicaciones públicas del grupo en Instagram.'],
    ],
    [
      'Para una web informativa, un formulario externo evita gestionar datos personales.',
      'El contenido se actualiza cambiando el código. No hay gestor de contenidos.',
      'Validar los textos con el grupo y publicar la versión definitiva.',
    ],
  ),

  nexo: page(
    'La información sobre la gestión pública suele ser difícil de entender y de comprobar.',
    'Una propuesta de portal ciudadano: programa por tareas medibles, transparencia y currículum ciego.',
    [
      ['Explorar el programa', 'Cada tarea plantea un problema, una propuesta y una métrica. Se puede filtrar y buscar.'],
      ['Ver la transparencia', 'Paneles y consultas ciudadanas muestran cómo se presentarían las cuentas y los resultados.'],
      ['Participar', 'Los formularios de talento y donación están visibles, pero marcados como no disponibles.'],
    ],
    [
      ['Frontend', 'React', 'React, TypeScript, Vite, Tailwind y Zustand.'],
      ['Programa desde API', 'Datos', 'Las tareas del programa se cargan desde una API propia.'],
      ['Simulaciones marcadas', 'Honestidad', 'Las funciones que aún no son reales llevan aviso de simulación o de próximamente.'],
      ['Lenguaje llano', 'Contenido', 'Se reescribieron los textos y se añadió un glosario.'],
    ],
    [
      'Marcar lo simulado es necesario en una web que habla de transparencia.',
      'Las cuentas, las consultas y los elementos criptográficos son de ejemplo. No hay voto ni verificación real.',
      'Habilitar los formularios y sustituir los datos de ejemplo por datos reales.',
    ],
  ),

  'custom-wallpaper': page(
    'Quería ver la carga y la temperatura del PC sin abrir ventanas encima del trabajo.',
    'Usar un monitor pequeño como panel en vivo, con un fondo animado.',
    [
      ['Leer el equipo', 'Un agente en Rust recoge CPU, GPU, RAM, red, discos y música.'],
      ['Enviar en local', 'El agente publica los datos por WebSocket solo dentro del propio PC.'],
      ['Pintar el fondo', 'Una web cargada en Wallpaper Engine dibuja las métricas.'],
    ],
    [
      ['Agente', 'Rust', 'Arranca con la sesión, sin ventana, y tiene un modo de datos simulados.'],
      ['Fondo', 'JavaScript', 'HTML, CSS y JavaScript sin dependencias, adaptado a la pantalla.'],
      ['Pruebas', 'Testing', 'Pruebas en Rust para el agente y con Node para el fondo.'],
    ],
    [
      'Acordar antes el formato de los datos permite desarrollar agente y fondo por separado.',
      'Solo Windows. La temperatura de CPU y los ventiladores dependen de una herramienta externa.',
      'Sin definir. Una opción es añadir más paneles.',
    ],
  ),
};
