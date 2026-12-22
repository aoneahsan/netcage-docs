---
title: "الانتقال من TrackerControl"
description: "يحظر TrackerControl أدوات التتبع داخل تطبيق يبقى متصلًا. ويقطع NetCage الاتصال عن التطبيق كله. ولماذا هو اختيار للهاتف كله لا لكل تطبيق على حدة."
sidebar_label: "من TrackerControl"
sidebar_position: 6
tags: [comparison]
last_update:
  date: 2026-12-20
---

الغرض من TrackerControl هو معرفة الشركات التي يتواصل معها تطبيق وحظر أدوات التتبع مع بقاء التطبيق متصلًا. أما NetCage فلقطع الاتصال عن التطبيق كله بدل ذلك. ولا يرشّح داخل تطبيق تركته متصلًا.

## ما الذي ستتوقف عن رؤيته؟ {/* #what-would-you-stop-seeing */}

كل ما يعرضه لك TrackerControl. فهو ينظر داخل حركة بيانات التطبيق ليسمّي الشركات التي يتصل بها، أما NetCage فلا يستعلم عن اسم مضيف ولا يحتفظ بسجل لما حاول التطبيق الوصول إليه. إما أن يكون التطبيق محظورًا وبلا اتصال، وإما أن يُترك وشأنه.

يعمل TrackerControl أيضًا بوصفه VPN محلية، لذا يتنافس الاثنان على خانة VPN الوحيدة في Android.

## هل ما زلت تريد استخدام التطبيق متصلًا؟ {/* #do-you-still-want-to-use-the-app-online */}

هذا سؤال لكل تطبيق في قائمتك في TrackerControl.

- **نعم، لكن من دون أدوات التتبع.** صُنع TrackerControl لهذا، والحظر الكامل سيعطّل التطبيق. فتطبيق تسوق بلا إنترنت لا يعرض لك شيئًا.
- **لا، لم يحتج إلى الإنترنت يومًا.** الأنسب حظر الإنترنت عنه. لا قائمة شركات تراجعها ولا شيء تحدّثه.

ولا يمكن الجمع بين الطريقتين. يحتاج التطبيقان إلى خانة VPN الواحدة، فأيهما اخترت يسري على الهاتف كله. وإن كان معظم قائمتك «نعم»، فالأنسب البقاء حيث أنت.

## كيف أنتقل من دون أن يفوتني شيء؟ {/* #how-do-i-change-over-without-losing-track */}

1. مراجعة TrackerControl مرة أخيرة وتدوين التطبيقات التي أقلقتك جهات اتصالها. لن يعرض لك NetCage تلك القائمة أبدًا.
2. تثبيت NetCage والسماح له بشغل خانة VPN. ينتهي حظر أدوات التتبع لكل تطبيق على الهاتف.
3. حظر الإنترنت عن التطبيقات التي دوّنتها. أما التطبيق الذي تحتاج إليه متصلًا من حين إلى آخر، مثل تطبيق سفر، فيناسبه
   [سماح مؤقت](../schedules-and-day-passes.md#how-do-i-grant-a-day-pass) يعود الحظر بعده وحده.
4. توقّع بقاء المحتوى القديم ظاهرًا. فالتطبيق المحظور يستطيع أن يظل يعرض [ما نزّله من قبل](../limitations.md#why-does-cached-content-remain).

## أي الصفحات تشرح الفرق؟ {/* #which-pages-explain-the-difference */}

لا قائمة لأدوات التتبع تُنقل، فلا يستورد NetCage شيئًا من TrackerControl، وستختار تطبيقات كاملة من جديد. وترتيب القراءة المناسب:

- [كيف يعمل](../how-it-works.md): ما يقرؤه النفق، وهو أقل كثيرًا مما قد تكون اعتدته.
- [حظر الإنترنت عن التطبيقات](../caging-apps.md): اختيار تطبيق وإغلاق بابه.
- [الحدود](../limitations.md): لماذا يستطيع التطبيق المحظور أن يعرض محتوى جلبه سابقًا.

## ماذا يعلن كل منهما؟ {/* #what-does-each-one-state */}

قُرئ جانب TrackerControl على موقعه وعلى F-Droid وGoogle Play في 20 ديسمبر 2026. تصف صفحاته حظر أدوات التتبع ولا تصف أبدًا مفتاحًا لتطبيق كامل، ولهذا يذكر صفان ذلك.

| الميزة | TrackerControl | NetCage |
|---|---|---|
| يحظر الإنترنت عن تطبيق واحد مختار | غير مذكور في الصفحات التي راجعناها | نعم |
| يستمر الحظر والتطبيق في الخلفية | غير مذكور في الصفحات التي راجعناها | نعم |
| لا يحتاج إلى الروت | نعم ([trackercontrol.org](https://trackercontrol.org/)) | نعم |
| مفتوح المصدر | نعم ([f-droid.org](https://f-droid.org/en/packages/net.kollnig.missioncontrol.fdroid/)) | لا |
| يعرض إعلانات | لا ([play.google.com](https://play.google.com/store/apps/details?id=net.kollnig.missioncontrol.play)) | جزئيًا. ترويج لتطبيقات المطوّر نفسه فقط، من دون شبكة إعلانات |
| مشتريات داخل التطبيق | لا ([play.google.com](https://play.google.com/store/apps/details?id=net.kollnig.missioncontrol.play)) | لا |

## كم يكلّف TrackerControl؟ {/* #what-does-trackercontrol-cost */}

| الخطة | السعر | كما هو معلن | المصدر | تاريخ المراجعة |
|---|---|---|---|---|
| التطبيق | مجاني | يقول F-Droid إنه سيبقى دائمًا مجانيًا ومفتوح المصدر، ونسخة Google Play هي TrackerControl Slim، بتثبيت مجاني وبلا وسم إعلانات أو مشتريات داخل التطبيق | [f-droid.org](https://f-droid.org/en/packages/net.kollnig.missioncontrol.fdroid/) | 20 ديسمبر 2026 |

جدار الحماية في NetCage بلا تكلفة أيضًا. لكنه ليس مفتوح المصدر، ويعرض ترويجًا لتطبيقات مطوّره نفسه.

## أين يمكنني التحقق من هذا؟ {/* #where-can-i-check-this */}

- [صفحة TrackerControl نفسها](https://trackercontrol.org/)
- [صفحة TrackerControl على F-Droid](https://f-droid.org/en/packages/net.kollnig.missioncontrol.fdroid/)
- [صفحة TrackerControl على Google Play](https://play.google.com/store/apps/details?id=net.kollnig.missioncontrol.play)
- [المقارنة على موقع NetCage](https://netcage.aoneahsan.com/compare/trackercontrol)
- [كل المقارنات](./index.md)
