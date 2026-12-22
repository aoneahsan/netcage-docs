---
title: "Переход с InviZible Pro"
description: "InviZible Pro ведёт трафик через Tor, DNSCrypt и I2P. NetCage никуда его не направляет. Прочитайте до перехода: трафик, который шёл через Tor, пойдёт напрямую."
sidebar_label: "С InviZible Pro"
sidebar_position: 5
tags: [comparison]
last_update:
  date: 2026-12-20
---

Если нужны Tor, шифрованный DNS и маршрутизация через I2P, а файрвол — лишь часть этого, для вас сделан InviZible Pro. NetCage нужен, чтобы никуда не направлять свой трафик: соединения закрытых приложений заканчиваются на этом телефоне, а всё остальное идёт обычным путём.

## Умеет ли NetCage направлять трафик, как InviZible Pro? {/* #does-netcage-do-any-of-invizible-pros-routing */}

Совсем нет. InviZible Pro отправляет трафик через Tor, DNSCrypt и I2P; NetCage ничего никуда не направляет. Соединение закрытого приложения заканчивается на телефоне, а остальные приложения выходят в сеть как обычно, поэтому ни анонимности, ни шифрованного DNS NetCage не даёт.

А если место VPN в Android занимает InviZible Pro, NetCage занять его уже не может: Android разрешает только одну VPN одновременно.

## Кому нужен InviZible Pro, а не NetCage? {/* #who-needs-invizible-pro-and-not-netcage */}

Всем, кто с его помощью скрывает, откуда подключается. Заменить Tor, DNSCrypt или I2P NetCage не может, и ничто в этой документации не стоит понимать как описание сети для анонимности.

NetCage подходит для обратного желания: чтобы приложение не подключалось вовсе. Игре, которой достаточно работать без сети, или клавиатуре, которой незачем выходить в интернет, путь через Tor не нужен. Им не нужен никакой путь.

## Что изменится сразу после перехода? {/* #what-changes-the-moment-i-switch */}

Прочитайте это, прежде чем что-либо нажимать. Если InviZible Pro работает на телефоне как VPN Android, он остановится, как только вы отдадите это место NetCage. Каждое приложение, которому вы не закрыли интернет, начнёт подключаться напрямую, через обычное соединение, включая те, что минуту назад шли через Tor.

1. Закройте приложения, которыми вы пользуетесь только через Tor.
2. Отдайте место VPN приложению NetCage и закройте интернет всем, кому нечего делать в сети.
3. Закройте интернет и приложениям, которые шли только через Tor, пока не решите, что с ними делать. Без интернета безопаснее, чем напрямую.

InviZible Pro может работать и через root, а не через место VPN. NetCage рядом с ним в этом режиме мы не проверяли, поэтому сказать, что они уживаются, не можем.

## Что здесь прочитать после InviZible Pro? {/* #what-should-an-invizible-pro-user-read-here */}

Из InviZible Pro ничего не переносится, поэтому приложения придётся выбрать заново. Читая эти страницы, помните о маршрутизации:

- [Как это работает](../how-it-works.md): почему через NetCage никакой трафик не уходит.
- [Как закрыть интернет приложениям](../caging-apps.md): переключатель и как быстро найти приложение.
- [Ограничения](../limitations.md): чего NetCage не сделает с трафиком остальных приложений.

## Что о каждом из них указано? {/* #what-does-each-one-state */}

Прочитано 20 декабря 2026 года: об InviZible Pro — на F-Droid и в Google Play, о NetCage — в коде самого приложения. Таблица только о файрволе; строки о маршрутизации нет, потому что в NetCage её нет.

| Функция | InviZible Pro | NetCage |
|---|---|---|
| Закрывает интернет одному выбранному приложению | Да ([f-droid.org](https://f-droid.org/en/packages/pan.alexander.tordnscrypt.stable/)) | Да |
| Продолжает блокировать, когда приложение в фоне | Не указано на проверенных страницах | Да |
| Не требует root | Да ([f-droid.org](https://f-droid.org/en/packages/pan.alexander.tordnscrypt.stable/)) | Да |
| Открытый код | Да ([f-droid.org](https://f-droid.org/en/packages/pan.alexander.tordnscrypt.stable/)) | Нет |
| Показывает рекламу | Нет ([play.google.com](https://play.google.com/store/apps/details?id=pan.alexander.tordnscrypt.gp)) | Частично. Промо только собственных приложений разработчика, рекламной сети нет |
| Покупки в приложении | Да ([play.google.com](https://play.google.com/store/apps/details?id=pan.alexander.tordnscrypt.gp)) | Нет |

## Сколько стоит InviZible Pro? {/* #what-does-invizible-pro-cost */}

| Тариф | Цена | Как указано | Источник | Проверено |
|---|---|---|---|---|
| Приложение | Бесплатно | Бесплатная установка из Google Play; на доступной сейчас странице отмечены покупки в приложении, но их цены не показаны | [play.google.com](https://play.google.com/store/apps/details?id=pan.alexander.tordnscrypt.gp) | 20 декабря 2026 года |

NetCage не продаёт ни маршрутизацию, ни улучшенный файрвол; [его тарифы добавляют](../plans-and-family.md#what-do-plus-and-family-add) место для резервных копий, иконок и общих наборов.

## Где это проверить? {/* #where-can-i-check-this */}

- [Собственная страница InviZible Pro](https://invizible.net/en/)
- [InviZible Pro на F-Droid](https://f-droid.org/en/packages/pan.alexander.tordnscrypt.stable/)
- [InviZible Pro в Google Play](https://play.google.com/store/apps/details?id=pan.alexander.tordnscrypt.gp)
- [Сравнение на сайте NetCage](https://netcage.aoneahsan.com/compare/invizible-pro)
- [Все сравнения](./index.md)
