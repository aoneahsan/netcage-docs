---
title: "Preparar una copia con licencia"
description: "En qué orden se prepara una copia con licencia de NetCage, desde el correo con la licencia hasta la primera compilación publicada, paso a paso y quién hace cada uno."
sidebar_position: 3
tags: [white-label, setup]
last_update:
  date: 2026-12-20
---

Casi toda la espera de una preparación es por cosas que solo tiene quien compra. Reúne esto primero y lo demás sale de una vez:

| Qué necesitamos de ti | Por qué importa |
|---|---|
| El nombre y el icono de la app | Aparecen en la pantalla de inicio del teléfono, en los ajustes de VPN de Android y en la notificación permanente |
| Un nombre de paquete, como `com.yourcompany.firewall` | Android y Google Play identifican la app por él. No se puede cambiar una vez publicada. La licencia también se emite para ese nombre, y la app lo envía cuando comprueba su licencia, así que mándalo con tu pedido |
| Tus colores | Reemplazan el verde azulado de NetCage en toda la app |
| Un dominio o subdominio que controles | Ahí van la política de privacidad, los enlaces de la app y el archivo de licencia |
| Una cuenta de desarrollador de Google Play, si quieres una ficha en Play | La ficha tiene que ser tuya. Un APK en tu propio sitio no necesita cuenta |

## ¿En qué orden van los pasos? {/* #what-order-do-the-steps-happen-in */}

1. **La licencia.** Quien compra paga por transferencia bancaria a nuestra cuenta de Wise y nos envía la referencia. Cuando confirmamos la transferencia, recibe por correo electrónico una clave de licencia y un certificado.
2. **La marca.** Quien compra envía el nombre de la app, el icono, los colores y el nombre de paquete, y los datos de la cuenta de desarrollador en la que se publicará la app.
3. **El dominio.** Conectamos el dominio de quien compra. Sirve la política de privacidad, el archivo que lee Android para abrir en la app los enlaces de NetCage (`/.well-known/assetlinks.json`) y el archivo de licencia que se describe en
   [Comprobar una licencia](./verify-a-licence.md).
4. **La compilación.** Compilamos y firmamos la app con el nombre de quien compra, y luego la enviamos a su ficha de Google Play, sujeta a la revisión de Google, o publicamos un APK firmado en su sitio.
5. **Las actualizaciones.** Cada versión nueva de NetCage se compila de nuevo con su nombre durante los seis meses que vienen con la licencia, y después mientras dure una renovación. Mira [Actualizaciones y renovaciones](./updates-and-renewals.md).

## ¿Cómo sé que la preparación terminó? {/* #how-do-i-know-the-setup-is-finished */}

Pruébala en un teléfono que nunca haya tenido NetCage.

- Instala la copia, córtale internet a un navegador e intenta cargar una página. El navegador debería decir enseguida que no tiene internet, mientras las demás apps siguen como siempre.
- Reinicia el teléfono con **Inicio automático al encender** activado y comprueba que el navegador sigue sin internet.
- Toca uno de tus propios enlaces. Debería abrirse en la app y no en un navegador. Si no es así, el archivo `assetlinks.json` es lo primero que hay que mirar.
- [Comprueba la licencia por dominio](./verify-a-licence.md#by-domain). La respuesta debería nombrar a tu empresa.
