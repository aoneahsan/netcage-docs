---
title: "الانتقال من Rethink DNS + Firewall"
description: "يجمع Rethink محلّل DNS وجدار حماية وعميل WireGuard في تطبيق واحد. ولا يحل NetCage إلا محل جدار الحماية. ماذا يحدث لإعداد DNS والأنفاق لديك عند الانتقال."
sidebar_label: "من Rethink"
sidebar_position: 3
tags: [comparison]
last_update:
  date: 2026-12-20
---

الأنسب هو Rethink إن أردت DNS مشفّرًا وقوائم حظر وWireGuard في التطبيق نفسه، ولم يكن ضبطها عبئًا عليك. والأنسب هو NetCage إن كان المطلوب مجرد قطع الإنترنت عن تطبيقات مختارة، من دون التدخل في DNS أو خوادم VPN أو قوائم الحظر.

## ما الذي يحل NetCage محله في Rethink؟ {/* #what-would-netcage-replace-in-rethink */}

واحد من أجزائه الثلاثة. يجمع Rethink محلّل DNS مشفّرًا وجدار حماية واتصالات WireGuard، أما NetCage فجدار حماية لكل تطبيق فقط، وأضيق نطاقًا من جدار Rethink. لا يضبط خادم DNS، ولا يتصل بخادم VPN، ولا قوائم حظر فيه. فإن كنت تستخدم Rethink من أجل DNS أو WireGuard، فلا شيء هنا يتولى ذلك.

وقد لا ينجح تشغيلهما معًا أيضًا. لا يسمح Android إلا بشبكة VPN واحدة في كل مرة، فما دام Rethink يشغل تلك الخانة لا يستطيع NetCage أن يشغلها.

## أي أجزاء Rethink ستفتقد؟ {/* #which-parts-of-rethink-would-you-miss */}

- **DNS المشفّر وقوائم الحظر.** إن اخترت محلّلًا في Rethink، فالأنسب الاحتفاظ به. لا يضبط NetCage خادم DNS، لذا تعود تطبيقاتك المتصلة إلى ما تعطيها
  إياه شبكتك.
- **اتصالات WireGuard.** لا يتصل NetCage بأي خادم. ومن ينتقل وهو يستخدم WireGuard يفقد النفق.
- **قاعدة للاستخدام في الخلفية فقط.** تقول صفحة Rethink على F-Droid إنه يستخدم خدمة «تسهيل الاستخدام» في Android لمعرفة التطبيقات العاملة في
  الخلفية. أما NetCage فلا ينظر في ذلك: تُرفض اتصالات التطبيق المحظور سواء كان على الشاشة أم لا.

أما الرابح فهو من فتح إعدادات Rethink مرة واحدة، وحظر ثلاثة تطبيقات، ولم يعد إليها أبدًا.

## ماذا يحدث عندما يتولى NetCage الأمر؟ {/* #what-happens-when-netcage-takes-over */}

1. تدوين التطبيقات التي يحظرها Rethink، ثم قطع أي نفق WireGuard ما زلت تحتاج إليه في مكان آخر.
2. قبول طلب VPN من Android في NetCage. يفقد Rethink الخانة، وتتوقف معها مهامه الثلاث كلها لا جدار الحماية وحده. وهذه هي الخطوة التي تستحق التفكير
   أولًا.
3. فتح متصفح والتأكد من أن الويب ما زال يعمل. أنت الآن على DNS الخاص بشبكتك نفسها.
4. [حظر الإنترنت عن تطبيقاتك](../caging-apps.md#how-do-i-cage-one-app). استعلامات DNS الخاصة بها
   [تُرفض مع كل شيء آخر](../limitations.md#what-happens-to-dns)، فلا يوجد ما يُضبط.

وإن أردت العودة إلى Rethink، يكفي الاتصال به من جديد. يذكر NetCage أن شبكة VPN أخرى حلّت محله، ويحتفظ باختيارك.

## أي الصفحات تجيب عن أسئلة مستخدم Rethink؟ {/* #which-pages-answer-a-rethink-users-questions */}

لا تنتقل إعدادات Rethink، لذا ستختار تطبيقاتك من جديد. والبداية الأنسب هي DNS، لأنها العادة التي تتغير أكثر من غيرها:

- [ماذا يحدث لاستعلامات DNS؟](../limitations.md#what-happens-to-dns): السؤال الأول لمن اعتاد اختيار محلّل.
- [حظر الإنترنت عن التطبيقات](../caging-apps.md): المفتاح لكل تطبيق، وهو كل ما في NetCage.
- [كيف يعمل](../how-it-works.md): لماذا لا يوجد شيء في الطرف البعيد من النفق.

## ماذا يعلن كل منهما؟ {/* #what-does-each-one-state */}

قُرئت إجابات Rethink على F-Droid وGoogle Play في 20 ديسمبر 2026، وإجابات NetCage في شيفرته. وهناك صف بلا إجابة من جانب Rethink لأن أيًا من الصفحتين لا تذكر ما إذا كان يحتاج إلى الروت.

| الميزة | Rethink: DNS + Firewall + VPN | NetCage |
|---|---|---|
| يحظر الإنترنت عن تطبيق واحد مختار | نعم ([f-droid.org](https://f-droid.org/en/packages/com.celzero.bravedns/)) | نعم |
| يستمر الحظر والتطبيق في الخلفية | نعم ([f-droid.org](https://f-droid.org/en/packages/com.celzero.bravedns/)) | نعم |
| لا يحتاج إلى الروت | غير مذكور في الصفحات التي راجعناها | نعم |
| مفتوح المصدر | نعم ([f-droid.org](https://f-droid.org/en/packages/com.celzero.bravedns/)) | لا |
| يعرض إعلانات | لا ([play.google.com](https://play.google.com/store/apps/details?id=com.celzero.bravedns)) | جزئيًا. ترويج لتطبيقات المطوّر نفسه فقط، من دون شبكة إعلانات |
| مشتريات داخل التطبيق | نعم ([play.google.com](https://play.google.com/store/apps/details?id=com.celzero.bravedns)) | لا |

## كم يكلّف Rethink؟ {/* #what-does-rethink-cost */}

| الخطة | السعر | كما هو معلن | المصدر | تاريخ المراجعة |
|---|---|---|---|---|
| التطبيق | مجاني | تثبيت مجاني على Google Play، وتشير الصفحة المتاحة حاليًا إلى مشتريات داخل التطبيق من دون إظهار أسعارها. ويصف الموقع الرسمي تطبيق Android بأنه مجاني ومفتوح المصدر | [play.google.com](https://play.google.com/store/apps/details?id=com.celzero.bravedns) | 20 ديسمبر 2026 |

يذكر موقع Rethink أيضًا مستوى مدفوعًا لخدمة DNS السحابية لديه، وهو منفصل عن التطبيق. ولدى NetCage [خططه هو](https://netcage.aoneahsan.com/pricing)، ولا تغيّر أي خطة ما يفعله جدار الحماية.

## أين يمكنني التحقق من هذا؟ {/* #where-can-i-check-this */}

- [صفحة Rethink: DNS + Firewall + VPN نفسها](https://rethinkdns.com/)
- [صفحة Rethink على F-Droid](https://f-droid.org/en/packages/com.celzero.bravedns/)
- [صفحة Rethink على Google Play](https://play.google.com/store/apps/details?id=com.celzero.bravedns)
- [المقارنة على موقع NetCage](https://netcage.aoneahsan.com/compare/rethinkdns)
- [كل المقارنات](./index.md)
