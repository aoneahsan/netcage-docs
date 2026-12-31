---
title: "Inicio de sesión en dos pasos en NetCage"
sidebar_label: Inicio de sesión en dos pasos
description: Añade un código después de iniciar sesión con Google, guarda los códigos de recuperación, recuerda un dispositivo y consigue ayuda cuando ya no los tienes.
sidebar_position: 8.1
tags: [account, privacy]
---

El inicio de sesión en dos pasos añade un código de autenticación después de iniciar sesión con Google. Protege la cuenta de NetCage, donde están tu copia de seguridad, tus
solicitudes de ayuda, los Cage Packs publicados y tu plan. El firewall de tu teléfono nunca lo necesita, con la sesión iniciada o sin ella.

## ¿Cómo lo activo? {/* #how-do-i-turn-it-on */}

Abre **Ajustes › Cuenta › Seguridad** en la app, o la pestaña Seguridad de tu cuenta en el sitio web, y elige **Añadir un código**. Escanea el código QR con una app de
autenticación, o escribe en ella la clave de configuración a mano, y termina con el código de seis dígitos que muestra esa app.

NetCage muestra entonces diez códigos de recuperación. Se ven una sola vez. Cópialos o descárgalos y guárdalos en un lugar al que puedas llegar sin este teléfono. Cada uno
sirve una vez.

## ¿Qué pasa cuando inicio sesión? {/* #what-happens-when-i-sign-in */}

Después de iniciar sesión con Google, **Mira tu app de autenticación** pide el código actual. Cinco códigos incorrectos seguidos inician una espera de cinco minutos.

En la app para Android puedes marcar **Recordar este dispositivo durante 7 días**. Viene sin marcar. Un dispositivo recordado se salta el código durante un máximo de siete
días, pero nunca abre la administración; en el sitio web, **Recordar este navegador durante 30 días** hace lo mismo, salvo en Safari y en un iPhone o iPad, donde se pide un código después de cada inicio de sesión con Google.

## ¿Qué puedo ver en Seguridad? {/* #what-can-i-see-under-security */}

**Inicios de sesión recientes** muestra los diez últimos, con el navegador o la app, su sistema, la hora y cómo se cumplió el segundo paso, para que resalte uno que no hiciste
tú. Nunca muestra un lugar. **Cerrar sesión en todos los demás** termina las demás sesiones, mientras que los dispositivos recordados lo siguen siendo hasta que elijas
**Olvidar este** u **Olvidar todos**. **Crear códigos nuevos** reemplaza tus códigos de recuperación. El juego anterior deja de funcionar.

## ¿Y si pierdo el teléfono? {/* #what-if-i-lose-my-phone */}

Inicia sesión con Google, elige **Usar un código de recuperación** y escribe uno que no hayas usado. Luego elige **Configurar un teléfono nuevo** antes de que pasen diez
minutos; después de ese tiempo pide otro código.

## ¿Y si tampoco tengo los códigos? {/* #what-if-the-codes-are-gone-too */}

El inicio de sesión en dos pasos queda activado una vez configurado. Solo el soporte de NetCage lo desactiva. Escribe desde la página pública de contacto con la dirección de
correo de la cuenta. El desarrollador comprueba que eres tú, quita la app de autenticación, los códigos de recuperación y los dispositivos recordados, y cierra tu sesión en
todas partes; cuando termina, NetCage escribe a la dirección de la cuenta.

## ¿Qué guarda NetCage? {/* #what-does-netcage-keep */}

La clave de configuración está en Supabase Auth para poder comprobar tus códigos. NetCage guarda solo hashes con clave de los códigos de recuperación y un registro de cuándo se
probaron o se usaron. La [página de privacidad](./privacy.md#what-happens-when-i-turn-on-two-step-sign-in) enumera cada registro y cuánto tiempo permanece.
