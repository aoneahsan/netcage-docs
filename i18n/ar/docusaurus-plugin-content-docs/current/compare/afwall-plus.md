---
title: "الانتقال من AFWall+ إلى حظر بلا روت"
description: "يحتاج AFWall+ إلى الروت ويترك خانة VPN حرة. ولا يحتاج NetCage إلى الروت ويشغل الخانة. متى تكون كل مقايضة منطقية، وكيف تنتقل من iptables."
sidebar_label: "من AFWall+"
sidebar_position: 4
tags: [comparison]
last_update:
  date: 2027-01-02
---

الأداة المناسبة على هاتف بصلاحيات الروت هي AFWall+: قواعد iptables وملفات إعدادات وربط مع Tasker، من دون شغل خانة VPN في Android. أما NetCage فلهاتف بلا روت. يستخدم محرّكه المدعوم خانة VPN ولا يطلب أكثر من ذلك.

## ما الذي تتخلى عنه بترك iptables؟ {/* #what-do-you-give-up-by-leaving-iptables */}

خانة VPN الحرة. يكتب AFWall+ قواعد iptables على هاتف بصلاحيات الروت ويترك تلك الخانة وشأنها، أما محرّك NetCage المدعوم فيشغلها ولا يحتاج إلى الروت. ومع عمل NetCage لا يمكنك تشغيل أي VPN أخرى، ولم يطلب منك AFWall+ يومًا هذا الاختيار.

يحمل NetCage محرّك روت، لكنه اختياري وتجريبي ولم يعمل قط على أجهزة بصلاحيات الروت. ولا ينبغي بناء خطة الانتقال عليه.

## هل ما زال هاتفك بصلاحيات الروت؟ {/* #is-your-phone-still-rooted */}

هذا يحسم معظم الأمر.

- **بصلاحيات الروت وتستخدم VPN:** الأنسب البقاء مع AFWall+. فهو يعمل تحت مستوى خانة VPN، فتظل VPN لديك تعمل. ومع NetCage سيلزمك اختيار أحدهما.
- **بصلاحيات الروت ولديك قواعد للتجوال أو الشبكة المحلية أو بيانات VPN:** الأنسب البقاء أيضًا. يعرف NetCage شبكتين: Wi-Fi وبيانات الهاتف.
- **لم يعد بصلاحيات الروت،** لأن الهاتف جديد أو لأن تحديثًا أزال الروت: لا يستطيع AFWall+ العمل هناك. ويستطيع NetCage ذلك، على Android 8.0 أو أحدث.

## كيف أنتقل من iptables إلى خانة VPN؟ {/* #how-do-i-move-from-iptables-to-the-vpn-slot */}

1. إيقاف جدار الحماية من داخل AFWall+ ما دام الهاتف بصلاحيات الروت. فمجموعتان من القواعد على تطبيق واحد تصعّبان معرفة أيهما رفض الاتصال.
2. قطع اتصال VPN إن كنت تستخدم واحدة، وتقرير ما إذا كان يمكنك الاستغناء عنها. يحتاج NetCage إلى تلك الخانة.
3. حظر الإنترنت عن التطبيقات، ثم إعادة بناء كل ملف إعدادات من AFWall+ في [ملف إعدادات في NetCage](../profiles.md#how-do-i-create-a-profile).
4. حيث كانت مهمة في Tasker تبدّل ملفات إعدادات AFWall+، يحل محلها [جدول](../schedules-and-day-passes.md#how-do-i-create-a-repeating-schedule). تعمل
   الجداول بحسب اليوم والوقت فقط. ولا يوجد في NetCage ربط مع Tasker.

## أين تجد ما اعتدته في AFWall+؟ {/* #where-do-your-afwall-habits-land */}

تبقى قواعدك في AFWall+، إذ لا توجد في NetCage أداة لاستيرادها. وتبيّن هذه الصفحات ما ستُعدّه مكانها:

- [لماذا لا يمكن تشغيل أكثر من VPN واحدة؟](../limitations.md#why-can-only-one-vpn-run): المقايضة مقابل عدم الحاجة إلى الروت.
- [كيف يعمل](../how-it-works.md): ما الذي يحل محل iptables هنا.
- [الجداول والسماح المؤقت](../schedules-and-day-passes.md): أقرب ما في NetCage إلى ملفات إعدادات AFWall+ وربط Tasker.

## ماذا يعلن كل منهما؟ {/* #what-does-each-one-state */}

إجابات AFWall+ مأخوذة من صفحتيه على F-Droid وGoogle Play، كما قُرئتا في 2 يناير 2027، وإجابات NetCage من شيفرته. وصف الروت هو الأجدر بالقراءة أولًا.

| الميزة | AFWall+ | NetCage |
|---|---|---|
| يحظر الإنترنت عن تطبيق واحد مختار | نعم ([play.google.com](https://play.google.com/store/apps/details?id=dev.ukanth.ufirewall)) | نعم |
| يستمر الحظر والتطبيق في الخلفية | غير مذكور في الصفحات التي راجعناها | نعم |
| لا يحتاج إلى الروت | لا ([f-droid.org](https://f-droid.org/en/packages/dev.ukanth.ufirewall/)) | نعم |
| مفتوح المصدر | نعم ([f-droid.org](https://f-droid.org/en/packages/dev.ukanth.ufirewall/)) | لا |
| يعرض إعلانات | لا ([play.google.com](https://play.google.com/store/apps/details?id=dev.ukanth.ufirewall)) | جزئيًا. ترويج لتطبيقات المطوّر نفسه فقط، من دون شبكة إعلانات |
| مشتريات داخل التطبيق | لا ([play.google.com](https://play.google.com/store/apps/details?id=dev.ukanth.ufirewall)) | لا |

## كم يكلّف AFWall+؟ {/* #what-does-afwall-cost */}

| الخطة | السعر | كما هو معلن | المصدر | تاريخ المراجعة |
|---|---|---|---|---|
| التطبيق | مجاني | تثبيت مجاني على Google Play بلا وسم إعلانات أو مشتريات داخل التطبيق | [play.google.com](https://play.google.com/store/apps/details?id=dev.ukanth.ufirewall) | 2 يناير 2027 |
| AFWall+ (Donate) | US$9.99 مرة واحدة | النسخة المدفوعة على Google Play في الولايات المتحدة. يربط بها ملف README على GitHub بوصفها مفتاح الفتح، وتضيف استيراد تفضيلات AFWall+ وإحصاءات السجل | [play.google.com](https://play.google.com/store/apps/details?id=dev.ukanth.ufirewall.donate) | 2 يناير 2027 |

أما NetCage فلا مفتاح فتح فيه. كل ميزة في جدار الحماية موجودة في التطبيق المجاني، وخطتا [Plus وFamily](../plans-and-family.md) للحساب على الإنترنت.

## أين يمكنني التحقق من هذا؟ {/* #where-can-i-check-this */}

- [صفحة AFWall+ نفسها](https://github.com/ukanth/afwall)
- [صفحة AFWall+ على F-Droid](https://f-droid.org/en/packages/dev.ukanth.ufirewall/)
- [صفحة AFWall+ على Google Play](https://play.google.com/store/apps/details?id=dev.ukanth.ufirewall)
- [المقارنة على موقع NetCage](https://netcage.aoneahsan.com/compare/afwall-plus)
- [كل المقارنات](./index.md)
