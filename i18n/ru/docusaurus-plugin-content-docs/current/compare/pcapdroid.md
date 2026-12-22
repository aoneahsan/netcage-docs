---
title: "Переход с PCAPdroid"
description: "PCAPdroid записывает и расшифровывает трафик приложений. NetCage ничего не записывает, только отказывает. Как изучить приложение одним и закрыть ему сеть другим."
sidebar_label: "С PCAPdroid"
sidebar_position: 11
tags: [comparison]
last_update:
  date: 2026-12-20
---

PCAPdroid — инструмент, чтобы видеть пакеты: запись, расшифровка TLS и экспорт в PCAP, а блокировка приложений — за дополнительную плату. NetCage — для тех, кто ничего изучать не хочет. Он читает только заголовок, нужный для отказа, и никогда не записывает ваш трафик.

## Что видит NetCage по сравнению с PCAPdroid? {/* #what-does-netcage-look-at-compared-with-pcapdroid */}

Почти ничего. Он читает в памяти только те поля заголовка, которые нужны, чтобы отправить отказ по адресу; записи, журнала и экспорта трафика в нём нет. Если вы открываете PCAPdroid, чтобы понять, чем занято приложение, NetCage вам этого не расскажет.

Место VPN в Android одно. Пока его занимает PCAPdroid, NetCage выключен.

## Вы ещё разбираетесь или уже закончили? {/* #are-you-investigating-or-finished */}

PCAPdroid отвечает на вопрос «что и куда отправляет это приложение?». Он записывает пакеты, расшифровывает TLS и экспортирует файлы PCAP, а его платный файрвол умеет блокировать по приложению, домену или IP-адресу. Разработчикам, тестировщикам и любопытным лучше остаться с ним.

NetCage ни на что не отвечает. Он нужен после, когда вы увидели достаточно и хотите отключить приложение, не заводя ещё один инструмент, за которым надо следить.

## Можно ли пользоваться обоими по очереди? {/* #can-i-use-both-one-after-the-other */}

Да, и это разумный порядок. Оба изображают VPN, поэтому работают по очереди.

1. Записывайте трафик в PCAPdroid, пока не поймёте, в каком приложении дело. Если файл понадобится позже, экспортируйте его.
2. Остановите запись, запустите файрвол в NetCage и [закройте интернет этому приложению](../caging-apps.md#how-do-i-cage-one-app).
3. Когда снова захотите записывать, учтите, что запреты перестанут действовать. Запущенный PCAPdroid займёт место VPN, [NetCage остановится и скажет об этом](../limitations.md#why-can-only-one-vpn-run), и закрытые приложения будут в сети, пока вы не вернётесь.

Из-за третьего шага не получится и один опыт: посмотреть из PCAPdroid на том же телефоне, как закрытому приложению отказывают. Что оно получает взамен, сказано в [объяснении туннеля NetCage](../how-it-works.md#how-does-the-local-tunnel-refuse-a-connection): TCP reset или ответ ICMP port-unreachable.

## Какие страницы важны после PCAPdroid? {/* #which-pages-matter-to-a-pcapdroid-user */}

Настройки записи не переносятся: из PCAPdroid NetCage ничего не импортирует. Сначала вам понадобятся точные ответы:

- [Как это работает](../how-it-works.md): какие именно поля заголовка читает туннель.
- [Ограничения](../limitations.md): системная сеть и общий ID пользователя.
- [Как закрыть интернет приложениям](../caging-apps.md): сам переключатель.

## Что о каждом из них указано? {/* #what-does-each-one-state */}

Столбец PCAPdroid прочитан 20 декабря 2026 года на GitHub, F-Droid и в Google Play. В первой строке стоит «Частично», потому что блокировка приложений в нём платная.

| Функция | PCAPdroid | NetCage |
|---|---|---|
| Закрывает интернет одному выбранному приложению | Частично ([github.com](https://github.com/emanuele-f/PCAPdroid)) | Да |
| Продолжает блокировать, когда приложение в фоне | Не указано на проверенных страницах | Да |
| Не требует root | Да ([github.com](https://github.com/emanuele-f/PCAPdroid)) | Да |
| Открытый код | Да ([f-droid.org](https://f-droid.org/en/packages/com.emanuelef.remote_capture/)) | Нет |
| Показывает рекламу | Нет ([play.google.com](https://play.google.com/store/apps/details?id=com.emanuelef.remote_capture)) | Частично. Промо только собственных приложений разработчика, рекламной сети нет |
| Покупки в приложении | Да ([play.google.com](https://play.google.com/store/apps/details?id=com.emanuelef.remote_capture)) | Нет |

## Сколько стоит PCAPdroid? {/* #what-does-pcapdroid-cost */}

| Тариф | Цена | Как указано | Источник | Проверено |
|---|---|---|---|---|
| Приложение | Бесплатно | Бесплатная установка из Google Play; на доступной сейчас странице отмечены покупки в приложении, но их цены не показаны. Файрвол указан как платная функция | [play.google.com](https://play.google.com/store/apps/details?id=com.emanuelef.remote_capture) | 20 декабря 2026 года |

В NetCage всё наоборот: блокировка бесплатна, а [платная часть](../plans-and-family.md) — это хранение онлайн.

## Где это проверить? {/* #where-can-i-check-this */}

- [Собственная страница PCAPdroid](https://github.com/emanuele-f/PCAPdroid)
- [PCAPdroid на F-Droid](https://f-droid.org/en/packages/com.emanuelef.remote_capture/)
- [PCAPdroid в Google Play](https://play.google.com/store/apps/details?id=com.emanuelef.remote_capture)
- [Сравнение на сайте NetCage](https://netcage.aoneahsan.com/compare/pcapdroid)
- [Все сравнения](./index.md)
