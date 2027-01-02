---
title: Ajustes y tus datos
description: "Los ajustes de NetCage para el corte y la apariencia, exportar e importar tu configuración, leer el registro de eventos, las apps ocultas y lo que no se sincroniza."
sidebar_position: 9
tags: [settings, backup, export, import, event-log, appearance]
---

Todo lo de esta página está en **Ajustes**, que se abre con el icono de la barra superior de la lista de apps. Los grupos de abajo coinciden con los títulos de grupo de la app.

## ¿Cómo ajusto el comportamiento del corte? {/* #how-do-i-set-cage-behaviour */}

| Ajuste | Qué hace |
| --- | --- |
| **Inicio automático al encender** | Recupera el corte después de un reinicio. Combínalo con VPN siempre activada para que las apps sin internet no tengan ni un momento de conexión antes de que desbloquees; mira [Instalación y configuración](/install-and-setup). |
| **Mostrar el número de apps en la notificación** | Pone el número de apps sin internet en la notificación permanente de la VPN. La notificación en sí la exige Android y no se puede ocultar. |
| **Duración predeterminada del pase temporal** | La duración con la que se abre **Otra duración** en un pase temporal: 5, 15, 30 o 60 minutos. |

## ¿Cómo elijo la apariencia? {/* #how-do-i-choose-the-appearance */}

**Tema** (Sistema, Claro, Oscuro), **Color dinámico** (en Android 12 y posteriores toma el color de tu fondo de pantalla), **Negro AMOLED** (un tema oscuro de negro puro que ahorra energía en
pantallas OLED) y **Vibración al tocar** (la vibración breve al cortar o devolver internet).

Estas preferencias forman parte de la configuración. Se exportan y se importan con ella, y la copia de seguridad opcional de la cuenta puede recuperarlas en otro teléfono.

**Idioma**, desde la versión 1.7.0, elige uno de los diez idiomas que habla NetCage: inglés, chino simplificado, hindi, español, árabe, francés, portugués de Brasil, ruso, japonés y urdu. El
globo de la parte superior de cada pantalla abre la misma lista. Mientras no elijas uno, NetCage sigue al teléfono. Las versiones anteriores están en inglés. La elección no va en el archivo
exportado; con la sesión iniciada, se guarda en tu cuenta.

## ¿Cómo gestiono mis datos? {/* #how-do-i-manage-my-data */}

### ¿Cómo exporto una configuración? {/* #how-do-i-export-a-configuration */}

Escribe toda tu configuración en un solo archivo JSON: cada regla con sus redes, tus perfiles y sus apps, tus horarios, tus apps ocultas, las fijadas en el widget y tus preferencias. Eliges dónde
va con el selector de archivos del sistema, así que puede acabar en Drive, en el dispositivo o en cualquier otro lugar donde tu teléfono pueda guardar.

En el archivo no hay nada personal aparte de tu propia configuración. Contiene nombres de paquetes, es decir, la lista de apps a las que les cortaste internet, así que cuídalo como cuidarías esa
lista.

### ¿Cómo importo una configuración? {/* #how-do-i-import-a-configuration */}

Lee un archivo creado con **Exportar configuración** y **reemplaza** con él tu configuración actual. No combina las dos: importar es la manera de pasar una configuración a un teléfono nuevo o de
volver a una que funcionaba.

Conviene saber dos cosas:

- **Primero se valida.** Un archivo de una versión más nueva de NetCage, o uno que quedó mal formado al editarlo, se rechaza entero. Nunca hay una importación parcial.
- **Se puede interrumpir sin riesgo.** Si la app se cierra a mitad de la importación, NetCage lo detecta la próxima vez que se abre y termina el trabajo antes de que nada más lea tus reglas. Es posible
  que veas un momento una pantalla de recuperación; se resuelve por sí sola.

### ¿Cómo quito todos los cortes? {/* #how-do-i-clear-every-cage */}

Les devuelve internet a todas las apps de una vez. Borra las **reglas**, no tus perfiles ni horarios, así que un horario que corta internet esta tarde lo seguirá haciendo. Úsalo cuando quieras empezar
la lista otra vez desde cero.

### ¿Cómo leo el registro de eventos? {/* #how-do-i-read-the-event-log */}

Es un registro local, en lenguaje sencillo, de lo que hizo el motor: apps sin internet, apps con internet, pases temporales, horarios que empiezan o terminan, recuperación al encender, apps
desinstaladas, errores del motor. Responde “¿por qué esa app volvió a tener internet?” sin adivinar.

El registro está solo en el dispositivo. Nunca se sincroniza y nunca se envía: ni a una cuenta, ni a los informes de fallos, ni a ningún otro lugar. **Vaciar el registro de eventos** lo borra. Desde la versión 1.14.0 pregunta antes.

### ¿Cómo recupero apps ocultas o quito reglas de apps que faltan? {/* #how-do-i-restore-hidden-apps-or-remove-missing-app-rules */}

**Apps ocultas** muestra todo lo que ocultaste de la lista principal, para que puedas recuperarlo. **Reglas de apps que no están en este dispositivo** muestra las reglas que llegaron con una copia de
seguridad o una configuración importada para apps que este teléfono no tiene. Se conservan en lugar de borrarse porque la misma copia puede servirle a otro teléfono. Las dos se explican en
[Cortar internet a las apps](/caging-apps).

### Publicadores de Cage Packs bloqueados {/* #blocked-cage-pack-publishers */}

**Publicadores bloqueados** muestra los ID opacos de publicador guardados en este teléfono. **Desbloquear** quita esa decisión local. No recupera un pack que retiró su autor o que la moderación dejó
fuera.

## ¿Dónde están los controles avanzados? {/* #how-do-i-choose-advanced-controls */}

El **motor root** tiene su propia sección, justo debajo de **Avanzado**. Es opcional y está claramente etiquetado como experimental. Nunca ha funcionado en un equipo con root; mira [Limitaciones](/limitations) para saber exactamente qué significa eso.

## ¿Cómo elijo los controles de privacidad? {/* #how-do-i-choose-privacy-controls */}

**Avisos** es el único interruptor de privacidad de Ajustes, y empieza apagado. Las estadísticas de uso y los informes de fallos están activados desde la primera apertura, sin interruptor para apagarlos.

La pantalla principal lo dice una vez, la primera vez que se abre la app, antes de que llegues a Ajustes, en un aviso titulado **NetCage cuenta cómo se usa**. Nombra a Google Analytics for Firebase,
Amplitude, Microsoft Clarity y Sentry, y luego explica qué pantallas son aptas para la reproducción. **Entendido** lo cierra.

Avisos le da el consentimiento a OneSignal y registra esta instalación solo después de que enciendes el interruptor. Al apagarlo, se cancela el registro y se retira el consentimiento del SDK. Lee
[Privacidad](./privacy.md) para conocer los datos exactos y los límites de cada proveedor.

El firewall funciona sin iniciar sesión. Iniciar sesión con Google corresponde a las funciones que necesitan un registro privado: la copia de seguridad en la nube, las respuestas del soporte en la app y la
publicación de Cage Packs. Importar y denunciar un Cage Pack sigue disponible sin iniciar sesión. **Eliminar cuenta** quita los registros en la nube solo después de confirmar que cada icono personalizado
con referencia se eliminó o ya no existía; un fallo del almacenamiento conserva la cuenta y te deja volver a intentarlo.

## ¿Dónde están la versión y los enlaces públicos? {/* #where-do-i-find-the-version-and-public-links */}

En **Acerca de**: la versión, los enlaces al sitio web y a esta documentación, la política de privacidad y las condiciones, y **Más de Zaions**.
