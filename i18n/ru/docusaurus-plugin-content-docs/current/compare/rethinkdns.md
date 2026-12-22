---
title: "Переход с Rethink DNS + Firewall"
description: "Rethink — это DNS-резолвер, файрвол и клиент WireGuard в одном приложении. NetCage заменяет только файрвол. Что станет с DNS и туннелями, если перейти."
sidebar_label: "С Rethink"
sidebar_position: 3
tags: [comparison]
last_update:
  date: 2026-12-20
---

Rethink подойдёт, если в том же приложении нужны ещё шифрованный DNS, списки блокировки и WireGuard и вы готовы их настраивать. NetCage подойдёт, если нужно только закрыть интернет выбранным приложениям, а DNS, VPN-серверы и списки блокировки не трогать.

## Что NetCage заменит в Rethink? {/* #what-would-netcage-replace-in-rethink */}

Одну из трёх частей. В Rethink собраны шифрованный DNS-резолвер, файрвол и подключения WireGuard; NetCage — только файрвол для каждого приложения, причём более узкий, чем в Rethink. Он не задаёт DNS-сервер, не подключается к VPN-серверам и не имеет списков блокировки. Если Rethink нужен вам ради DNS или WireGuard, взять это на себя здесь нечему.

Работать вместе они тоже могут не суметь. Android разрешает только одну VPN одновременно, поэтому, пока это место занимает Rethink, NetCage занять его не может.

## Чего из Rethink вам будет не хватать? {/* #which-parts-of-rethink-would-you-miss */}

- **Шифрованного DNS и списков блокировки.** Если вы выбирали резолвер в Rethink, оставайтесь с Rethink. NetCage не задаёт DNS-сервер, поэтому приложения, оставшиеся в сети, вернутся к тому, что даёт ваша сеть.
- **WireGuard.** NetCage не подключается ни к какому серверу. Перейдя с Rethink, вы лишитесь туннеля WireGuard.
- **Правила только для работы в фоне.** На странице Rethink на F-Droid сказано, что он определяет приложения в фоне с помощью службы специальных возможностей Android. NetCage на это не смотрит: закрытому приложению отказывают и на экране, и в фоне.

Выиграет тот, кто один раз открыл настройки Rethink, заблокировал три приложения и больше туда не возвращался.

## Что будет, когда NetCage займёт место VPN? {/* #what-happens-when-netcage-takes-over */}

1. Запишите приложения, которые блокирует Rethink, а потом отключите туннели WireGuard, которые ещё нужны вам в другом месте.
2. Примите в NetCage запрос Android на VPN. Rethink потеряет место, и вместе с ним остановятся все три его задачи, а не только файрвол. Об этом шаге подумайте заранее.
3. Откройте браузер и проверьте, что страницы загружаются. Теперь у вас DNS вашей сети.
4. [Закройте приложениям интернет](../caging-apps.md#how-do-i-cage-one-app). Их запросы DNS [отклоняются вместе со всем остальным](../limitations.md#what-happens-to-dns), поэтому настраивать нечего.

Если захотите вернуться к Rethink, подключите его снова. NetCage сообщит, что место заняла другая VPN, и сохранит ваш выбор.

## Какие страницы ответят на вопросы после Rethink? {/* #which-pages-answer-a-rethink-users-questions */}

Настройки Rethink не переносятся, поэтому приложения придётся выбрать заново. Начните с DNS: эта привычка изменится сильнее всего.

- [Что происходит с DNS?](../limitations.md#what-happens-to-dns): первый вопрос, если вы привыкли выбирать резолвер.
- [Как закрыть интернет приложениям](../caging-apps.md): переключатель для каждого приложения, и это всё, что есть в NetCage.
- [Как это работает](../how-it-works.md): почему на другом конце туннеля ничего нет.

## Что о каждом из них указано? {/* #what-does-each-one-state */}

Ответы о Rethink прочитаны 20 декабря 2026 года на F-Droid и в Google Play, а о NetCage — в его коде. В одной строке о Rethink ответа нет: ни на одной из страниц не сказано, нужен ли ему root.

| Функция | Rethink: DNS + Firewall + VPN | NetCage |
|---|---|---|
| Закрывает интернет одному выбранному приложению | Да ([f-droid.org](https://f-droid.org/en/packages/com.celzero.bravedns/)) | Да |
| Продолжает блокировать, когда приложение в фоне | Да ([f-droid.org](https://f-droid.org/en/packages/com.celzero.bravedns/)) | Да |
| Не требует root | Не указано на проверенных страницах | Да |
| Открытый код | Да ([f-droid.org](https://f-droid.org/en/packages/com.celzero.bravedns/)) | Нет |
| Показывает рекламу | Нет ([play.google.com](https://play.google.com/store/apps/details?id=com.celzero.bravedns)) | Частично. Промо только собственных приложений разработчика, рекламной сети нет |
| Покупки в приложении | Да ([play.google.com](https://play.google.com/store/apps/details?id=com.celzero.bravedns)) | Нет |

## Сколько стоит Rethink? {/* #what-does-rethink-cost */}

| Тариф | Цена | Как указано | Источник | Проверено |
|---|---|---|---|---|
| Приложение | Бесплатно | Бесплатная установка из Google Play; на доступной сейчас странице отмечены покупки в приложении, но их цены не показаны. На официальном сайте приложение для Android названо бесплатным и открытым | [play.google.com](https://play.google.com/store/apps/details?id=com.celzero.bravedns) | 20 декабря 2026 года |

На сайте Rethink упомянут и платный уровень облачного DNS, отдельный от приложения. У NetCage есть [свои тарифы](https://netcage.aoneahsan.com/pricing), и ни один из них не меняет того, что делает файрвол.

## Где это проверить? {/* #where-can-i-check-this */}

- [Собственная страница Rethink: DNS + Firewall + VPN](https://rethinkdns.com/)
- [Rethink на F-Droid](https://f-droid.org/en/packages/com.celzero.bravedns/)
- [Rethink в Google Play](https://play.google.com/store/apps/details?id=com.celzero.bravedns)
- [Сравнение на сайте NetCage](https://netcage.aoneahsan.com/compare/rethinkdns)
- [Все сравнения](./index.md)
