---
title: "الانتقال من Firewall No Root"
description: "يوقف Firewall No Root وNetCage التطبيقات بحسب الشبكة ومن دون روت. يضيف الأول قواعد للمضيفين وDNS، ويضيف الثاني الجداول والحزم المشتركة. كيف تختار بينهما."
sidebar_label: "من Firewall No Root"
sidebar_position: 12
tags: [comparison]
last_update:
  date: 2027-01-02
---

الخيار هو Firewall No Root إن أردت قواعد للمضيفين والنطاقات وقوائم ترشيح ومبدّل DNS إلى جانب مفتاح كل تطبيق، وهو متاح اليوم على Google Play. أما NetCage فهو المفتاح، وليس فيه غيره إلا القليل مما يُدار: لا قوائم تحتاج إلى تحديث. وعندما يريد أحد الأصدقاء إعدادك، يمكنك مشاركة حزمة Cage Pack.

## ما الفرق غير المفتاح؟ {/* #whats-different-beyond-the-switch */}

تذهب الإضافات في اتجاهين مختلفين. يعطيك كلاهما مفتاحًا لكل تطبيق على Wi-Fi وبيانات الهاتف من دون روت. ويضيف Firewall No Root قواعد للمضيفين والنطاقات وقوائم ترشيح، ولا يوجد أي منها في NetCage، ومعها مبدّل DNS. ويضيف NetCage ملفات الإعدادات والجداول مع السماح المؤقت وحزم Cage Packs.

إن كان Firewall No Root يشغل خانة VPN في Android، فلا يستطيع NetCage أن يشغلها أيضًا، إذ لا توجد إلا واحدة.

## المفتاح هو نفسه. فماذا تريد غيره؟ {/* #the-switch-is-the-same-what-else-do-you-want */}

هذان أقرب تطبيقين أحدهما إلى الآخر في هذا القسم، لذا تحسم الإضافات الأمر.

| إن أردت | الأنسب |
|---|---|
| قواعد لمضيف أو نطاق، أو قوائم ترشيح، أو مبدّل DNS | Firewall No Root |
| التثبيت والتحديث من Google Play | Firewall No Root |
| حظرًا يبدأ ويتوقف بحسب اليوم والوقت | NetCage |
| السماح لتطبيق واحد عشر دقائق ثم عودة حظره وحده | NetCage |
| إرسال قائمة تطبيقاتك إلى شخص ما في رابط | NetCage |

## كيف تنتقل قواعدي؟ {/* #how-do-my-rules-map-across */}

أفضل من أي تطبيق آخر هنا، ما دامت قواعد لكل تطبيق.

1. محظور على Wi-Fi وبيانات الهاتف: يكفي تبديل المفتاح في NetCage.
2. محظور على واحدة منهما: يُحظر التطبيق، ثم يُضبط [الحظر على](../caging-apps.md#how-do-i-change-one-apps-rule) بما يطابق ذلك.
3. قواعد المضيفين والنطاقات: لا مكان لها. إما حظر التطبيق كله وإما البقاء حيث أنت.
4. خادم DNS غيّرته: لا يضبط NetCage خادمًا، لذا يحسن التحقق مما يستخدمه هاتفك بعد الانتقال. ابتداءً من الإصدار 1.14.0 يستطيع [إعلانات أقل](../fewer-ads-and-no-new-apps.md) أن يجعل Android يسأل AdGuard DNS.

وتتغير التحديثات أيضًا. لن يجريها Google Play عنك بعد ذلك. [يخبرك NetCage بصدور نسخة جديدة](../app-updates.md) وتثبّت أنت ملف APK فوق القديم.

## ماذا ينبغي أن تقرأ أولًا؟ {/* #what-should-you-read-first */}

لا مكان لقواعد المضيفين لديك، فلا يستورد NetCage شيئًا من Firewall No Root. وتبيّن هذه الصفحات ما يقدّمه بدلًا منها:

- [حظر الإنترنت عن التطبيقات](../caging-apps.md): المفتاح، وقواعد Wi-Fi وبيانات الهاتف.
- [الجداول والسماح المؤقت](../schedules-and-day-passes.md): ما يفعله NetCage بدل قواعد المضيفين.
- [حزم Cage Packs](../cage-packs.md): نقل إعدادك إلى شخص آخر.

## ماذا يعلن كل منهما؟ {/* #what-does-each-one-state */}

قُرئ جانب Firewall No Root في صفحته على Google Play، وهي الصفحة الوحيدة التي وجدناها له، في 2 يناير 2027.

| الميزة | Firewall No Root: App Firewall | NetCage |
|---|---|---|
| يحظر الإنترنت عن تطبيق واحد مختار | نعم ([play.google.com](https://play.google.com/store/apps/details?id=com.cbinnovations.firewall)) | نعم |
| يستمر الحظر والتطبيق في الخلفية | غير مذكور في الصفحات التي راجعناها | نعم |
| لا يحتاج إلى الروت | نعم ([play.google.com](https://play.google.com/store/apps/details?id=com.cbinnovations.firewall)) | نعم |
| مفتوح المصدر | غير مذكور في الصفحات التي راجعناها | لا |
| يعرض إعلانات | لا ([play.google.com](https://play.google.com/store/apps/details?id=com.cbinnovations.firewall)) | جزئيًا. ترويج لتطبيقات المطوّر نفسه فقط، من دون شبكة إعلانات |
| مشتريات داخل التطبيق | نعم ([play.google.com](https://play.google.com/store/apps/details?id=com.cbinnovations.firewall)) | لا |

## كم يكلّف Firewall No Root؟ {/* #what-does-firewall-no-root-cost */}

| الخطة | السعر | كما هو معلن | المصدر | تاريخ المراجعة |
|---|---|---|---|---|
| التطبيق | مجاني | تثبيت مجاني على Google Play، وتشير الصفحة المتاحة حاليًا إلى مشتريات داخل التطبيق من دون إظهار أسعارها | [play.google.com](https://play.google.com/store/apps/details?id=com.cbinnovations.firewall) | 2 يناير 2027 |

لا يبيع NetCage أي مزايا تُفتح داخل التطبيق. وتُشترى [خططه](../plans-and-family.md) من الموقع.

## أين يمكنني التحقق من هذا؟ {/* #where-can-i-check-this */}

- [صفحة Firewall No Root: App Firewall نفسها](https://play.google.com/store/apps/details?id=com.cbinnovations.firewall)
- [المقارنة على موقع NetCage](https://netcage.aoneahsan.com/compare/firewall-no-root)
- [كل المقارنات](./index.md)
