import { page, type ProjectPageContent } from './types';

/** Proyectos con repositorio público. */
export const PUBLIC_CONTENT: Record<string, ProjectPageContent> = {
  portfolio: page(
    'Quería enseñar mis proyectos en un solo sitio, con contenido verificable y accesible.',
    'Un portfolio en español, con tema claro y oscuro, que crece feature a feature y se comprueba con pruebas.',
    [
      ['Escribir la feature', 'Cada cambio se describe antes de programarlo. Esa descripción no se edita después.'],
      ['Construir y probar', 'La feature se implementa junto con sus pruebas end-to-end.'],
      ['Cerrar con un commit', 'Solo se da por terminada cuando las pruebas pasan. Queda un commit por feature.'],
    ],
    [
      ['Sitio estático', 'React', 'React, Vite, React Router y Tailwind. Los datos viven en el propio código.'],
      ['Historial de commits', 'Datos', 'Un script genera los datos de cada gráfica. En los proyectos privados solo publica cifras agregadas.'],
      ['Pruebas', 'Playwright', 'Los recorridos principales se prueban en el navegador.'],
    ],
    [
      'Describir cada cambio antes de programarlo deja un historial fácil de seguir.',
      'El contenido se actualiza a mano en el código. El historial de commits no se refresca solo.',
      'Revisar el contenido de las subpáginas y publicar las conclusiones aprobadas.',
    ],
  ),

  'scouttech-ui': page(
    'Varias aplicaciones repetían botones, campos y selector de tema, y cada copia se desviaba un poco.',
    'Compartir los controles base con la misma estructura y accesibilidad, dejando que cada aplicación use sus colores.',
    [
      ['Instalar una versión', 'Cada aplicación instala la librería desde GitHub, fijada a una etiqueta.'],
      ['Asignar los colores', 'La aplicación conecta los tokens de diseño ui-* con su propia paleta.'],
      ['Usar los componentes', 'Botones, campos, selectores y tema claro u oscuro salen de la librería.'],
    ],
    [
      ['Contrato de tokens', 'Diseño', 'Los componentes solo usan tokens ui-*, nunca colores fijos.'],
      ['Sin CSS compilado', 'Tailwind', 'La librería no publica estilos compilados. Cada aplicación genera las clases.'],
      ['Pruebas', 'Vitest', 'Pruebas de componentes con Vitest y pruebas de contraste con Playwright sobre una demo.'],
    ],
    [
      'Separar estructura y color permite compartir componentes sin igualar la marca de cada aplicación.',
      'No está publicada en el registro de npm. Cada aplicación decide cuándo sube de versión.',
      'Añadir componentes nuevos cuando una aplicación los necesite.',
    ],
  ),

  sonarqube_checker: page(
    'Con muchos repositorios, ver qué Quality Gates fallan obligaba a revisarlos uno a uno.',
    'Reunir en una pantalla el estado de los Quality Gates a partir de los datos que ya genera Jenkins.',
    [
      ['Elegir la ejecución', 'El panel lista las últimas ejecuciones de la pipeline de Jenkins.'],
      ['Leer el resultado', 'Un servidor Express descarga el artifact con el estado de cada repositorio.'],
      ['Ver el resumen', 'Gráficas y tabla muestran qué repositorios pasan y cuáles fallan.'],
    ],
    [
      ['Panel y servidor', 'Express', 'Interfaz con React y Vite. Express hace de intermediario con Jenkins.'],
      ['Modo demo', 'Demo', 'Sin Jenkins configurado, el panel funciona con un archivo de ejemplo.'],
      ['Arranque en Windows', 'Scripts', 'Un script instala, compila, arranca y abre el navegador.'],
    ],
    [
      'Reutilizar los artifacts de la pipeline evita consultar cada proyecto por separado.',
      'Muestra lo que generó la pipeline, no el estado en vivo de SonarQube.',
      'Sin definir. Una opción es añadir la evolución entre ejecuciones.',
    ],
  ),

  edugreen: page(
    'Explicar sostenibilidad en clase suele quedarse en teoría, sin actividades que el alumnado pueda seguir.',
    'Combinar aprendizaje y juego: retos ecológicos, puntos y ranking de clase. Es mi proyecto de fin de ciclo de DAW.',
    [
      ['El profesorado crea el aula', 'Prepara un aula virtual y propone retos ecológicos.'],
      ['El alumnado completa retos', 'Entra con un código de clase y cada reto completado suma puntos.'],
      ['Se sigue el progreso', 'El ranking compara los puntos de la clase y el profesorado ve quién participa.'],
    ],
    [
      ['Repositorios separados', 'Organización', 'Documentación y diseño, frontend, API y pruebas van cada uno por su lado.'],
      ['Frontend', 'React', 'React, TypeScript, Vite y Tailwind, con servicios separados de la interfaz.'],
      ['API', 'Express', 'API REST en Express y TypeScript con usuarios, roles, clases y retos.'],
      ['Infraestructura', 'DevOps', 'Contenedores Docker, Jenkins y SonarQube en servidor propio.'],
    ],
    [
      'Construir un proyecto completo obliga a cuidar tanto la interfaz como la API y su despliegue.',
      'Es un proyecto académico. No hay datos de uso en centros.',
      'Ampliar los retos y los recursos educativos.',
    ],
  ),

  'my-local-ai-implementation': page(
    'Usar modelos de IA en el propio equipo exige recordar varios comandos de Docker y de Ollama.',
    'Levantar un entorno de IA local y manejarlo con scripts sencillos.',
    [
      ['Configurar', 'Un script añade la carpeta al PATH para usar los comandos desde cualquier terminal.'],
      ['Arrancar', 'Docker Compose levanta Ollama y Open WebUI.'],
      ['Gestionar modelos', 'Otros scripts instalan, listan y borran modelos.'],
    ],
    [
      ['Servicios', 'Docker', 'Ollama ejecuta los modelos con la GPU NVIDIA y Open WebUI da la interfaz web.'],
      ['Comandos', 'Batch', 'Scripts de Windows para arrancar, parar, reiniciar y limpiar.'],
    ],
    [
      'Unos pocos scripts bastan para que un entorno local sea cómodo de usar.',
      'Los scripts son para Windows y la configuración espera una GPU NVIDIA.',
      'Documentar la instalación en un README.',
    ],
  ),

  'dragon-tui': page(
    'Trabajar con varios agentes de IA significa saltar entre terminales y perder de vista qué hace cada uno.',
    'Manejar varias conversaciones con distintos agentes desde una sola pantalla de terminal.',
    [
      ['Abrir una conversación', 'Se elige agente, modelo y carpeta de trabajo. La sesión se guarda y se puede reanudar.'],
      ['Seguir en vivo', 'Se ve el razonamiento, las herramientas, los subagentes y el consumo.'],
      ['Orquestar', 'En el modo Enrage, un pipeline de features y un panel por rol coordinan varias instancias.'],
    ],
    [
      ['Interfaz', 'Ratatui', 'Aplicación en Rust con tres columnas: conversaciones, chat y agentes.'],
      ['Adaptadores', 'Rust', 'Strata, Claude Code, Codex, Pi y Opencode se traducen a los mismos eventos.'],
      ['Sesiones', 'JSONL', 'Las conversaciones se guardan en archivos JSONL.'],
    ],
    [
      'Normalizar los eventos permite que la interfaz no dependa de ningún agente concreto.',
      'Está en fase alfa y solo funciona en Windows 11. La interfaz puede cambiar sin aviso.',
      'Dar datos a la etapa Kanban de cada tarjeta y descargar las imágenes de Stitch.',
    ],
  ),

  'home-control': page(
    'Quería un panel propio para la casa, con una vista y un historial pensados a mi manera sobre Home Assistant.',
    'Controlar la casa y ver su estado en tiempo real desde una web o una aplicación de escritorio.',
    [
      ['La API habla con Home Assistant', 'Una API propia expone entidades y áreas, y valida las acciones.'],
      ['Los cambios llegan en vivo', 'La API envía los cambios de estado al panel según ocurren.'],
      ['Ver y actuar', 'El panel muestra la casa en 3D, controla dispositivos y enseña telemetría y alertas.'],
    ],
    [
      ['Backend', 'Express', 'TypeScript, Express y PostgreSQL, con copia de seguridad nocturna.'],
      ['Panel', 'React', 'React con three.js para la casa en 3D, Recharts para gráficas y Electron para escritorio.'],
      ['Modo simulado', 'Mock', 'Una API simulada con escenarios permite desarrollar y probar sin la casa.'],
      ['Pruebas', 'Testing', 'Vitest, colecciones de Bruno para la API y Playwright en un repositorio aparte.'],
    ],
    [
      'Simular el backend permite probar errores y casos sin conexión sin tocar dispositivos reales.',
      'Depende de Home Assistant y el panel está pensado para uso privado.',
      'Sin definir. Una opción es ampliar los dispositivos y las alertas.',
    ],
  ),
};
