---
title: "الانتقال من PCAPdroid"
description: "يلتقط PCAPdroid حركة بيانات التطبيقات ويفك تشفيرها. ولا يسجّل NetCage شيئًا ولا يفعل سوى الرفض. كيف تفحص بالأول ثم تحظر بالثاني."
sidebar_label: "من PCAPdroid"
sidebar_position: 11
tags: [comparison]
last_update:
  date: 2026-12-20
---

أداة رؤية الحزم هي PCAPdroid: التقاط وفك تشفير TLS وتصدير ملفات PCAP، وحظر التطبيقات كإضافة مدفوعة فوق ذلك. أما NetCage فلمن لا يريد فحص أي شيء. لا يقرأ إلا الترويسة التي يحتاج إليها لإرسال الرفض، ولا يسجّل حركة بياناتك أبدًا.

## إلى ماذا ينظر NetCage مقارنة بـ PCAPdroid؟ {/* #what-does-netcage-look-at-compared-with-pcapdroid */}

إلى لا شيء تقريبًا. لا يقرأ إلا حقول الترويسة التي يحتاج إليها لتوجيه الرفض، في الذاكرة، ولا يلتقط حركة البيانات ولا يسجّلها ولا يصدّرها. وإن كنت تفتح PCAPdroid لتفهم ما يفعله تطبيق، فلن يخبرك NetCage بذلك.

في Android خانة VPN واحدة. وما دام PCAPdroid فيها، يبقى NetCage متوقفًا.

## هل ما زلت تتحرى أم انتهيت؟ {/* #are-you-investigating-or-finished */}

يجيب PCAPdroid عن سؤال «ماذا يرسل هذا التطبيق، وإلى أين؟». فهو يلتقط الحزم ويفك تشفير TLS ويصدّر ملفات PCAP، ويستطيع جدار الحماية المدفوع فيه الحظر بحسب
التطبيق أو النطاق أو عنوان IP. والأنسب للمطوّرين والمختبِرين ومحبي الاستكشاف البقاء معه.

ولا يجيب NetCage عن شيء. فهو لما بعد التحري، عندما ترى ما يكفي وتريد قطع الاتصال عن التطبيق من دون أداة أخرى تعتني بها.

## هل يمكنني استخدام الاثنين، أحدهما بعد الآخر؟ {/* #can-i-use-both-one-after-the-other */}

نعم، وهذا هو الترتيب المنطقي. يحاكي كلاهما VPN، لذا يتناوبان.

1. الالتقاط في PCAPdroid إلى أن تعرف التطبيق الذي فيه المشكلة، وتصدير الملف إن كنت ستحتاج إليه لاحقًا.
2. إيقاف الالتقاط، ثم تشغيل الحظر في NetCage و[حظر الإنترنت عن ذلك التطبيق](../caging-apps.md#how-do-i-cage-one-app).
3. عند الرغبة في الالتقاط من جديد، يُتوقع أن يسقط الحظر. فتشغيل PCAPdroid يأخذ الخانة، و[يتوقف NetCage ويخبرك بذلك](../limitations.md#why-can-only-one-vpn-run)،
   وتكون التطبيقات المحظورة متصلة إلى أن تعود.

وتُفسد تلك الخطوة الثالثة تجربة أيضًا: لا يمكنك أن تشاهد من PCAPdroid رفض اتصالات تطبيق محظور على الهاتف نفسه. ويذكر
[شرح النفق](../how-it-works.md#how-does-the-local-tunnel-refuse-a-connection) في NetCage ما يتلقاه التطبيق بدل ذلك: إعادة ضبط TCP أو رد ICMP «المنفذ غير
قابل للوصول».

## أي الصفحات تهم مستخدم PCAPdroid؟ {/* #which-pages-matter-to-a-pcapdroid-user */}

لا تنتقل أي إعدادات التقاط، فلا يستورد NetCage شيئًا من PCAPdroid. وستريد الإجابات الدقيقة أولًا:

- [كيف يعمل](../how-it-works.md): أي حقول الترويسة يقرؤها النفق بالضبط.
- [الحدود](../limitations.md): حالات اتصالات النظام ومعرّف المستخدم المشترك.
- [حظر الإنترنت عن التطبيقات](../caging-apps.md): المفتاح نفسه.

## ماذا يعلن كل منهما؟ {/* #what-does-each-one-state */}

قُرئ عمود PCAPdroid على GitHub وF-Droid وGoogle Play في 20 ديسمبر 2026. ويقول الصف الأول «جزئيًا» لأن حظر التطبيقات فيه ميزة مدفوعة.

| الميزة | PCAPdroid | NetCage |
|---|---|---|
| يحظر الإنترنت عن تطبيق واحد مختار | جزئيًا ([github.com](https://github.com/emanuele-f/PCAPdroid)) | نعم |
| يستمر الحظر والتطبيق في الخلفية | غير مذكور في الصفحات التي راجعناها | نعم |
| لا يحتاج إلى الروت | نعم ([github.com](https://github.com/emanuele-f/PCAPdroid)) | نعم |
| مفتوح المصدر | نعم ([f-droid.org](https://f-droid.org/en/packages/com.emanuelef.remote_capture/)) | لا |
| يعرض إعلانات | لا ([play.google.com](https://play.google.com/store/apps/details?id=com.emanuelef.remote_capture)) | جزئيًا. ترويج لتطبيقات المطوّر نفسه فقط، من دون شبكة إعلانات |
| مشتريات داخل التطبيق | نعم ([play.google.com](https://play.google.com/store/apps/details?id=com.emanuelef.remote_capture)) | لا |

## كم يكلّف PCAPdroid؟ {/* #what-does-pcapdroid-cost */}

| الخطة | السعر | كما هو معلن | المصدر | تاريخ المراجعة |
|---|---|---|---|---|
| التطبيق | مجاني | تثبيت مجاني على Google Play، وتشير الصفحة المتاحة حاليًا إلى مشتريات داخل التطبيق من دون إظهار أسعارها. وجدار الحماية مذكور كميزة مدفوعة | [play.google.com](https://play.google.com/store/apps/details?id=com.emanuelef.remote_capture) | 20 ديسمبر 2026 |

في NetCage الترتيب معكوس: الحظر هو الجزء المجاني، و[الجزء المدفوع](../plans-and-family.md) هو التخزين على الإنترنت.

## أين يمكنني التحقق من هذا؟ {/* #where-can-i-check-this */}

- [صفحة PCAPdroid نفسها](https://github.com/emanuele-f/PCAPdroid)
- [صفحة PCAPdroid على F-Droid](https://f-droid.org/en/packages/com.emanuelef.remote_capture/)
- [صفحة PCAPdroid على Google Play](https://play.google.com/store/apps/details?id=com.emanuelef.remote_capture)
- [المقارنة على موقع NetCage](https://netcage.aoneahsan.com/compare/pcapdroid)
- [كل المقارنات](./index.md)
