---
title: "الانتقال من NetGuard"
description: "يرشّح NetGuard بحسب العنوان ويحتفظ بسجل لحركة البيانات، ولا يفعل NetCage سوى قطع الاتصال عن تطبيق كامل. من ينبغي أن يبقى، وكيف تنقل قواعدك يدويًا."
sidebar_label: "من NetGuard"
sidebar_position: 2
tags: [comparison]
last_update:
  date: 2026-12-20
---

الأنسب الاحتفاظ بـ NetGuard إن أردت جدار حماية مفتوح المصدر ومتاحًا اليوم على Google Play أو F-Droid، مع ترشيح اختياري لكل عنوان وسجلات لحركة البيانات. أما NetCage فأضيق نطاقًا: مفتاح واحد لكل تطبيق بلا ضبط إضافي. تُرفض اتصالات التطبيق المحظور على هذا الهاتف، في الواجهة وفي الخلفية، ويبقى باقي الهاتف متصلًا.

## أين يذهب NetGuard أبعد؟ {/* #where-does-netguard-go-further */}

داخل التطبيق. يحدد كلاهما الوصول إلى الإنترنت لكل تطبيق من دون روت، لكن مزايا NetGuard المدفوعة تضيف الترشيح بحسب العنوان، ويستطيع الاحتفاظ بسجلات لحركة البيانات. ولا قواعد عناوين في NetCage ولا سجل لحركة البيانات: تُرفض اتصالات التطبيق المحظور تمامًا، ولا يُمس التطبيق المسموح له.

يعطي Android خانة VPN لتطبيق واحد في كل مرة. فإن كان NetGuard يشغلها على هاتفك، لا يستطيع NetCage العمل إلى جانبه.

## من ينبغي أن يبقى مع NetGuard؟ {/* #who-should-stay-with-netguard */}

- **تسمح لتطبيق بالوصول إلى عناوين دون أخرى.** لا مقابل لتلك القاعدة هنا. في NetCage إما أن يكون التطبيق متصلًا وإما أن يكون محظورًا.
- **تقرأ سجل حركة البيانات.** يسجّل [سجل الأحداث](../settings-and-data.md#how-do-i-read-the-event-log) في NetCage ما فعله الحظر، مثل بدء جدول، ولا يسجّل
  أبدًا ما حاول التطبيق الوصول إليه.
- **تريد قراءة الشيفرة المصدرية أو التحديث من متجر.** يتوفر NetGuard على F-Droid وGoogle Play. أما NetCage فمغلق المصدر ويأتي ملف APK من موقعه نفسه.

الانتقال مناسب إن كان إعدادك في NetGuard قائمة تطبيقات محظورة لا أكثر. وعندها يكون ما يضيفه NetCage، مثل [ملفات الإعدادات](../profiles.md)
و[الجداول](../schedules-and-day-passes.md)، هو ما يستحق العناء.

## كيف أنقل قواعدي من NetGuard؟ {/* #how-do-i-carry-my-netguard-rules-over */}

1. في NetGuard، تدوين التطبيقات المحظورة على Wi-Fi فقط والمحظورة على بيانات الهاتف فقط. ستضبط هذه من جديد يدويًا.
2. [تثبيت NetCage](../install-and-setup.md#how-do-i-install-netcage) وقبول طلب VPN من Android. يعطي Android الخانة إلى NetCage، ويتوقف NetGuard عن
   الترشيح في تلك اللحظة.
3. حظر الإنترنت عن التطبيقات نفسها. يشمل الحظر الجديد الشبكتين كلتيهما، لذا يلزم فتح التطبيقات التي دوّنتها وتغيير
   [الحظر على](../caging-apps.md#how-do-i-change-one-apps-rule).
4. يستطيع NetGuard السماح لتطبيق ما دامت الشاشة مضاءة. ولا استثناء كهذا في NetCage. وأقرب شيء إليه
   [سماح مؤقت](../schedules-and-day-passes.md#how-do-i-grant-a-day-pass) لبضع دقائق.

## أي الصفحات هنا تقابل NetGuard؟ {/* #which-pages-here-map-to-netguard */}

لا يستورد NetCage أيًا من إعدادات NetGuard، لذا ستختار تطبيقاتك من جديد. وتغطي هذه الصفحات الثلاث ما يتغير:

- [كيف يعمل](../how-it-works.md): النفق الذي لا يؤدي إلى أي مكان، وهو أقرب جزء إلى ما تعرفه من NetGuard.
- [حظر الإنترنت عن التطبيقات](../caging-apps.md): القائمة والمفتاح، ومعهما قواعد Wi-Fi وبيانات الهاتف كما في NetGuard.
- [الحدود](../limitations.md): ما تتخلى عنه من دون قواعد عناوين.

## ماذا يعلن كل منهما؟ {/* #what-does-each-one-state */}

قُرئ عمود NetGuard على موقعه نفسه وعلى F-Droid وGoogle Play في 20 ديسمبر 2026. وعمود NetCage مأخوذ من شيفرته.

| الميزة | NetGuard | NetCage |
|---|---|---|
| يحظر الإنترنت عن تطبيق واحد مختار | نعم ([netguard.me](https://netguard.me/)) | نعم |
| يستمر الحظر والتطبيق في الخلفية | نعم ([netguard.me](https://netguard.me/)) | نعم |
| لا يحتاج إلى الروت | نعم ([netguard.me](https://netguard.me/)) | نعم |
| مفتوح المصدر | نعم ([f-droid.org](https://f-droid.org/en/packages/eu.faircode.netguard/)) | لا |
| يعرض إعلانات | لا ([netguard.me](https://netguard.me/)) | جزئيًا. ترويج لتطبيقات المطوّر نفسه فقط، من دون شبكة إعلانات |
| مشتريات داخل التطبيق | نعم ([play.google.com](https://play.google.com/store/apps/details?id=eu.faircode.netguard)) | لا |

## كم يكلّف NetGuard؟ {/* #what-does-netguard-cost */}

| الخطة | السعر | كما هو معلن | المصدر | تاريخ المراجعة |
|---|---|---|---|---|
| التطبيق | مجاني | تثبيت مجاني على Google Play، وتشير الصفحة المتاحة حاليًا إلى مشتريات داخل التطبيق من دون إظهار أسعارها | [play.google.com](https://play.google.com/store/apps/details?id=eu.faircode.netguard) | 20 ديسمبر 2026 |
| المزايا الاحترافية خارج Google Play | €0.10 مرة واحدة | تبرع لمرة واحدة قدره 0.10 يورو أو أكثر يفتح المزايا الاحترافية مرة واحدة، و7 يورو أو أكثر يفتحها على كل جهاز تملكه | [netguard.me](https://netguard.me/) | 20 ديسمبر 2026 |

جدار الحماية في NetCage مجاني أيضًا. و[خططه المدفوعة](../plans-and-family.md#what-do-plus-and-family-add) لسجل النسخ الاحتياطية وغيره من المساحة على الإنترنت.

## أين يمكنني التحقق من هذا؟ {/* #where-can-i-check-this */}

- [صفحة NetGuard نفسها](https://netguard.me/)
- [صفحة NetGuard على F-Droid](https://f-droid.org/en/packages/eu.faircode.netguard/)
- [صفحة NetGuard على Google Play](https://play.google.com/store/apps/details?id=eu.faircode.netguard)
- [المقارنة على موقع NetCage](https://netcage.aoneahsan.com/compare/netguard)
- [كل المقارنات](./index.md)
