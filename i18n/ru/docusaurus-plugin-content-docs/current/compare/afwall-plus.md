---
title: "Переход с AFWall+ на файрвол без root"
description: "AFWall+ нужен root, зато место VPN свободно. NetCage root не нужен, но это место он занимает. Когда что выгоднее и как перейти с правил iptables."
sidebar_label: "С AFWall+"
sidebar_position: 4
tags: [comparison]
last_update:
  date: 2027-01-02
---

AFWall+ — правильный инструмент для телефона с root: правила iptables, профили и связка с Tasker, а место VPN в Android остаётся свободным. NetCage — для телефона, на котором root нет. Его поддерживаемый механизм использует место VPN и больше ничего не просит.

## Что вы теряете, уходя с iptables? {/* #what-do-you-give-up-by-leaving-iptables */}

Свободное место VPN. AFWall+ записывает правила iptables на телефоне с root и это место не трогает; поддерживаемый механизм NetCage его занимает, зато обходится без root. Пока NetCage включён, никакая другая VPN работать не может, а AFWall+ такого выбора перед вами никогда не ставил.

Режим root в NetCage есть, но он включается отдельно, экспериментальный и на устройствах с root никогда не запускался. Не стройте переезд в расчёте на него.

## На телефоне ещё есть root? {/* #is-your-phone-still-rooted */}

Это решает почти всё.

- **Root есть, и вы пользуетесь VPN:** оставайтесь с AFWall+. Он работает ниже места VPN, поэтому ваша VPN продолжает действовать. С NetCage пришлось бы выбирать что-то одно.
- **Root есть, и у вас правила для роуминга, локальной сети или трафика VPN:** тоже оставайтесь. NetCage знает две сети: Wi-Fi и мобильную.
- **Root больше нет,** потому что телефон новый или root пропал после обновления: AFWall+ там работать не может. NetCage может, на Android 8.0 и новее.

## Как перейти с iptables на место VPN? {/* #how-do-i-move-from-iptables-to-the-vpn-slot */}

1. Выключите файрвол в самом AFWall+, пока на телефоне ещё есть root. Когда у одного приложения два набора правил, трудно понять, какой из них отказал в соединении.
2. Отключите свою VPN, если она есть, и решите, сможете ли вы без неё обойтись. Это место нужно NetCage.
3. Закройте интернет приложениям, а потом соберите каждый профиль AFWall+ заново как [профиль NetCage](../profiles.md#how-do-i-create-a-profile).
4. Там, где профили AFWall+ переключала задача Tasker, используйте [расписание](../schedules-and-day-passes.md#how-do-i-create-a-repeating-schedule). Расписания учитывают только день и время. Связки с Tasker у NetCage нет.

## Что заменит привычное из AFWall+? {/* #where-do-your-afwall-habits-land */}

Правила останутся в AFWall+: импортировать их NetCage не умеет. На этих страницах видно, что настроить вместо них:

- [Почему может работать только одна VPN?](../limitations.md#why-can-only-one-vpn-run): чем вы платите за то, что root не нужен.
- [Как это работает](../how-it-works.md): что здесь вместо iptables.
- [Расписания и временный доступ](../schedules-and-day-passes.md): ближайшее, что есть в NetCage к профилям AFWall+ и связке с Tasker.

## Что о каждом из них указано? {/* #what-does-each-one-state */}

Ответы об AFWall+ взяты с его страниц на F-Droid и в Google Play, прочитанных 2 января 2027 года, а о NetCage — из его кода. Сначала прочитайте строку о root.

| Функция | AFWall+ | NetCage |
|---|---|---|
| Закрывает интернет одному выбранному приложению | Да ([play.google.com](https://play.google.com/store/apps/details?id=dev.ukanth.ufirewall)) | Да |
| Продолжает блокировать, когда приложение в фоне | Не указано на проверенных страницах | Да |
| Не требует root | Нет ([f-droid.org](https://f-droid.org/en/packages/dev.ukanth.ufirewall/)) | Да |
| Открытый код | Да ([f-droid.org](https://f-droid.org/en/packages/dev.ukanth.ufirewall/)) | Нет |
| Показывает рекламу | Нет ([play.google.com](https://play.google.com/store/apps/details?id=dev.ukanth.ufirewall)) | Частично. Промо только собственных приложений разработчика, рекламной сети нет |
| Покупки в приложении | Нет ([play.google.com](https://play.google.com/store/apps/details?id=dev.ukanth.ufirewall)) | Нет |

## Сколько стоит AFWall+? {/* #what-does-afwall-cost */}

| Тариф | Цена | Как указано | Источник | Проверено |
|---|---|---|---|---|
| Приложение | Бесплатно | Бесплатная установка из Google Play, пометок о рекламе и покупках в приложении нет | [play.google.com](https://play.google.com/store/apps/details?id=dev.ukanth.ufirewall) | 2 января 2027 года |
| AFWall+ (Donate) | 9,99 $ один раз | Платная версия в Google Play для США. README на GitHub ссылается на неё как на ключ разблокировки; она добавляет импорт настроек AFWall+ и статистику журнала | [play.google.com](https://play.google.com/store/apps/details?id=dev.ukanth.ufirewall.donate) | 2 января 2027 года |

У NetCage ключа разблокировки нет. Все функции файрвола есть в бесплатном приложении, а [Plus и Family](../plans-and-family.md) нужны для онлайн-аккаунта.

## Где это проверить? {/* #where-can-i-check-this */}

- [Собственная страница AFWall+](https://github.com/ukanth/afwall)
- [AFWall+ на F-Droid](https://f-droid.org/en/packages/dev.ukanth.ufirewall/)
- [AFWall+ в Google Play](https://play.google.com/store/apps/details?id=dev.ukanth.ufirewall)
- [Сравнение на сайте NetCage](https://netcage.aoneahsan.com/compare/afwall-plus)
- [Все сравнения](./index.md)
