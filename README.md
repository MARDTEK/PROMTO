# Generador de Prompts para Gemini

## Descripción

Esta es una aplicación web simple para construir prompts efectivos para Gemini, basada en el framework descrito en el documento `Framework.pdf`. La aplicación guía al usuario a través de 6 pasos para crear un prompt bien estructurado, con control y observación de cada etapa.

## Características

- **Generación de Prompts Paso a Paso:** La aplicación se divide en 6 secciones, cada una correspondiendo a una parte clave del framework de prompts:
    1.  **Objetivo:** ¿Qué se quiere lograr?
    2.  **Persona:** ¿Quién es Gemini o quién eres tú?
    3.  **Contexto:** Información de fondo.
    4.  **Tarea:** La acción específica que Gemini debe realizar.
    5.  **Constraints:** Reglas y limitaciones.
    6.  **Ejemplo:** Un ejemplo opcional del resultado deseado.
- **Vista Previa en Tiempo Real:** El prompt generado se actualiza a medida que el usuario escribe en cada sección.
- **Tema Claro/Obscuro:** Un interruptor para cambiar entre un tema de colores claros y oscuros, con una paleta en la gama de los azules.
- **Abrir:** Permite abrir un archivo de prompt (`.txt`) previamente guardado para editarlo.
- **Copiar al Portapapeles:** Un botón para copiar fácilmente el prompt generado.
- **Guardar Como...:** Un botón para guardar el prompt generado en un archivo de texto. En navegadores modernos (Chrome, Edge), esto abrirá un selector de archivos nativo para elegir la ubicación y el nombre del archivo. En otros navegadores, descargará un archivo `prompt.txt` con un nombre sugerido.
- **Reiniciar:** Un botón para limpiar todos los campos y empezar de nuevo.

## Cómo Usar

1.  Abra el archivo `index.html` en cualquier navegador web moderno.
2.  Rellene las secciones del generador de prompts según sus necesidades.
3.  El prompt final aparecerá en el área de "Prompt Generado".
4.  Use los botones para copiar, guardar o reiniciar el prompt.

## Estructura del Proyecto

- **`index.html`:** La estructura principal de la aplicación web.
- **`style.css`:** Los estilos para la aplicación, incluyendo el tema de colores y el modo claro/obscuro.
- **`script.js`:** La lógica de la aplicación, incluyendo la actualización del prompt, el cambio de tema y la funcionalidad de los botones.
- **`Framework.pdf`:** El documento original que describe el marco para la creación de prompts.
