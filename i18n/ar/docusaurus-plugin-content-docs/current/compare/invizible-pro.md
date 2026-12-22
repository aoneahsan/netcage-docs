---
title: "الانتقال من InviZible Pro"
description: "يوجّه InviZible Pro حركة البيانات عبر Tor وDNSCrypt وI2P. ولا يوجّه NetCage شيئًا. تحسن قراءة هذا قبل الانتقال: ستذهب بيانات Tor لديك مباشرة."
sidebar_label: "من InviZible Pro"
sidebar_position: 5
tags: [comparison]
last_update:
  date: 2026-12-20
---

إن أردت Tor وDNS مشفّرًا والتوجيه عبر I2P، مع جدار حماية بوصفه جزءًا من ذلك، فقد بُني InviZible Pro لهذا. أما NetCage فلمن لا يريد توجيه بياناته إلى أي مكان: تنتهي الاتصالات المحظورة على هذا الهاتف، وكل ما عداها يسلك مساره المعتاد.

## هل يفعل NetCage شيئًا من توجيه InviZible Pro؟ {/* #does-netcage-do-any-of-invizible-pros-routing */}

لا شيء منه. يرسل InviZible Pro حركة البيانات عبر Tor وDNSCrypt وI2P، ولا يوجّه NetCage شيئًا إلى أي مكان. ينتهي اتصال التطبيق المحظور على الهاتف ويخرج كل تطبيق آخر كالمعتاد، لذا لا يعطيك NetCage إخفاء للهوية ولا DNS مشفّرًا.

وإن كان InviZible Pro يستخدم خانة VPN في Android، فلا يستطيع NetCage أن يشغلها أيضًا، إذ لا يسمح Android إلا بشبكة VPN واحدة في كل مرة.

## من يحتاج إلى InviZible Pro لا إلى NetCage؟ {/* #who-needs-invizible-pro-and-not-netcage */}

كل من يستخدمه لإخفاء المكان الذي يتصل منه. لا يستطيع NetCage أن يحل محل Tor أو DNSCrypt أو I2P، ولا ينبغي أن يُفهم أي شيء في هذا التوثيق على أنه شبكة
خصوصية.

يناسب NetCage الرغبة المعاكسة: تطبيق لا ينبغي أن يتصل إطلاقًا. فلعبة لا تحتاج إلا إلى العمل بلا اتصال، أو لوحة مفاتيح لا سبب لوصولها إلى الإنترنت، لا
تحتاج إلى مسار عبر Tor، بل إلى ألا يكون لها مسار.

## ما الذي يتغير لحظة الانتقال؟ {/* #what-changes-the-moment-i-switch */}

تلزم قراءة هذا قبل النقر على أي شيء. إن كان InviZible Pro يعمل على هاتفك بوصفه VPN في Android، فإن السماح لـ NetCage بشغل تلك الخانة ينهيه. وعندها يتصل
كل تطبيق لم تحظره مباشرة، عبر اتصالك العادي، ومنها أي تطبيق كان يمر عبر Tor قبل دقيقة.

1. إغلاق التطبيقات التي لا تستخدمها إلا عبر Tor.
2. منح NetCage خانة VPN وحظر كل ما ينبغي أن يبقى بلا اتصال.
3. حظر التطبيقات المقتصرة على Tor أيضًا، إلى أن تقرر ما ستفعله بها. فالحظر أسلم من الاتصال المباشر.

يستطيع InviZible Pro أيضًا العمل عبر الروت بدل خانة VPN. ولم نختبر NetCage إلى جانبه في ذلك الوضع، لذا لا يمكننا أن نقول إنهما يتوافقان.

## ماذا ينبغي أن يقرأ مستخدم InviZible Pro هنا؟ {/* #what-should-an-invizible-pro-user-read-here */}

لا ينتقل شيء من InviZible Pro، لذا ستختار تطبيقاتك من جديد. وتُقرأ هذه الصفحات وسؤال التوجيه في البال:

- [كيف يعمل](../how-it-works.md): لماذا لا تخرج أي بيانات عبر NetCage.
- [حظر الإنترنت عن التطبيقات](../caging-apps.md): المفتاح وكيفية العثور على تطبيق بسرعة.
- [الحدود](../limitations.md): ما لن يفعله NetCage لحركة بيانات تطبيقاتك الأخرى.

## ماذا يعلن كل منهما؟ {/* #what-does-each-one-state */}

قُرئت في 20 ديسمبر 2026: صفحتا F-Droid وGoogle Play في ما يخص InviZible Pro، وشيفرة التطبيق نفسه في ما يخص NetCage. ويغطي الجدول جدار الحماية وحده، ولا صف للتوجيه لأن NetCage بلا توجيه.

| الميزة | InviZible Pro | NetCage |
|---|---|---|
| يحظر الإنترنت عن تطبيق واحد مختار | نعم ([f-droid.org](https://f-droid.org/en/packages/pan.alexander.tordnscrypt.stable/)) | نعم |
| يستمر الحظر والتطبيق في الخلفية | غير مذكور في الصفحات التي راجعناها | نعم |
| لا يحتاج إلى الروت | نعم ([f-droid.org](https://f-droid.org/en/packages/pan.alexander.tordnscrypt.stable/)) | نعم |
| مفتوح المصدر | نعم ([f-droid.org](https://f-droid.org/en/packages/pan.alexander.tordnscrypt.stable/)) | لا |
| يعرض إعلانات | لا ([play.google.com](https://play.google.com/store/apps/details?id=pan.alexander.tordnscrypt.gp)) | جزئيًا. ترويج لتطبيقات المطوّر نفسه فقط، من دون شبكة إعلانات |
| مشتريات داخل التطبيق | نعم ([play.google.com](https://play.google.com/store/apps/details?id=pan.alexander.tordnscrypt.gp)) | لا |

## كم يكلّف InviZible Pro؟ {/* #what-does-invizible-pro-cost */}

| الخطة | السعر | كما هو معلن | المصدر | تاريخ المراجعة |
|---|---|---|---|---|
| التطبيق | مجاني | تثبيت مجاني على Google Play، وتشير الصفحة المتاحة حاليًا إلى مشتريات داخل التطبيق من دون إظهار أسعارها | [play.google.com](https://play.google.com/store/apps/details?id=pan.alexander.tordnscrypt.gp) | 20 ديسمبر 2026 |

لا يبيع NetCage توجيهًا ولا جدار حماية مميزًا، و[ما تضيفه خططه](../plans-and-family.md#what-do-plus-and-family-add) هو مساحة للنسخ الاحتياطية والأيقونات والحزم المشتركة.

## أين يمكنني التحقق من هذا؟ {/* #where-can-i-check-this */}

- [صفحة InviZible Pro نفسها](https://invizible.net/en/)
- [صفحة InviZible Pro على F-Droid](https://f-droid.org/en/packages/pan.alexander.tordnscrypt.stable/)
- [صفحة InviZible Pro على Google Play](https://play.google.com/store/apps/details?id=pan.alexander.tordnscrypt.gp)
- [المقارنة على موقع NetCage](https://netcage.aoneahsan.com/compare/invizible-pro)
- [كل المقارنات](./index.md)
