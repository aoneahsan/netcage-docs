---
title: "AFWall+ سے روٹ کے بغیر بندش پر آنا"
description: "AFWall+ کو روٹ چاہیے اور وہ VPN کی جگہ خالی چھوڑتی ہے۔ NetCage کو روٹ نہیں چاہیے مگر وہ یہ جگہ لیتی ہے۔ کون سا سودا کب ٹھیک ہے، اور iptables سے کیسے آئیں۔"
sidebar_label: "AFWall+ سے"
sidebar_position: 4
tags: [comparison]
last_update:
  date: 2027-01-02
---

روٹ کیے ہوئے فون پر AFWall+ ہی صحیح اوزار ہے: iptables کے اصول، پروفائل اور Tasker کے ساتھ جوڑ، اور وہ بھی Android میں VPN کی جگہ لیے بغیر۔ NetCage اُس فون کے لیے ہے جو روٹ نہیں کیا گیا۔ اس کا تعاون یافتہ انجن VPN کی جگہ استعمال کرتا ہے اور اس سے زیادہ کچھ نہیں مانگتا۔

## iptables چھوڑنے سے کیا ہاتھ سے جاتا ہے؟ {/* #what-do-you-give-up-by-leaving-iptables */}

VPN کی خالی جگہ۔ AFWall+ روٹ کیے ہوئے فون پر iptables کے اصول لکھتی ہے اور اُس جگہ کو نہیں چھیڑتی؛ NetCage کا تعاون یافتہ انجن وہ جگہ لے لیتا ہے اور اسے روٹ نہیں چاہیے۔ NetCage چل رہی ہو تو کوئی دوسرا VPN نہیں چل سکتا، اور AFWall+ نے کبھی یہ انتخاب آپ کے سامنے نہیں رکھا۔

NetCage میں ایک روٹ انجن بھی ہے، مگر وہ آپ کی مرضی سے آن ہوتا ہے، تجرباتی ہے اور روٹ کیے ہوئے فون پر کبھی نہیں چلا۔ منتقل ہونے کا منصوبہ اس کے بھروسے پر نہ بنائیں۔

## کیا آپ کا فون اب بھی روٹ کیا ہوا ہے؟ {/* #is-your-phone-still-rooted */}

زیادہ تر فیصلہ اسی سے ہو جاتا ہے۔

- **روٹ کیا ہوا ہے، اور VPN بھی استعمال میں ہے:** AFWall+ پر ہی رہیں۔ یہ VPN کی جگہ سے نیچے کام کرتی ہے، اس لیے آپ کا VPN چلتا رہتا ہے۔ NetCage کے ساتھ دونوں میں سے ایک چننا پڑے گا۔
- **روٹ کیا ہوا ہے، اور رومنگ، LAN یا VPN ٹریفک کے اصول ہیں:** تب بھی وہیں رہیں۔ NetCage دو ہی نیٹ ورک جانتی ہے، Wi-Fi اور موبائل ڈیٹا۔
- **اب روٹ نہیں رہا،** کیونکہ فون نیا ہے یا کسی اپ ڈیٹ سے روٹ چلا گیا: وہاں AFWall+ نہیں چل سکتی۔ NetCage چل سکتی ہے، Android 8.0 یا اس سے نئے ورژن پر۔

## iptables سے VPN کی جگہ پر کیسے آؤں؟ {/* #how-do-i-move-from-iptables-to-the-vpn-slot */}

1. جب تک فون پر روٹ موجود ہے، AFWall+ کے اندر فائر وال آف کریں۔ ایک ایپ پر اصولوں کے دو سیٹ ہوں تو یہ پہچاننا مشکل ہو جاتا ہے کہ کنکشن سے انکار کس نے کیا۔
2. اگر کوئی VPN استعمال میں ہے تو اسے ڈسکنیکٹ کریں، اور طے کریں کہ کیا اس کے بغیر گزارا ہو سکتا ہے۔ NetCage کو وہی جگہ چاہیے۔
3. ایپس کا انٹرنیٹ بند کریں، پھر AFWall+ کا ہر پروفائل [NetCage کے پروفائل](../profiles.md#how-do-i-create-a-profile) کی صورت میں دوبارہ بنائیں۔
4. جہاں کوئی Tasker ٹاسک AFWall+ کے پروفائل بدلتا تھا، وہاں [شیڈول](../schedules-and-day-passes.md#how-do-i-create-a-repeating-schedule) استعمال کریں۔ شیڈول صرف دن اور وقت سے چلتے ہیں۔ NetCage کا Tasker سے کوئی جوڑ نہیں۔

## AFWall+ کی عادتیں یہاں کہاں بیٹھتی ہیں؟ {/* #where-do-your-afwall-habits-land */}

آپ کے اصول AFWall+ ہی میں رہتے ہیں، کیونکہ NetCage انہیں امپورٹ نہیں کر سکتی۔ ان کی جگہ کیا سیٹ کرنا ہوگا، یہ ان صفحوں پر ہے:

- [ایک وقت میں ایک ہی VPN کیوں چل سکتا ہے؟](../limitations.md#why-can-only-one-vpn-run): روٹ کی ضرورت نہ ہونے کے بدلے کیا دینا پڑتا ہے۔
- [یہ کیسے کام کرتی ہے](../how-it-works.md): یہاں iptables کی جگہ کیا ہے۔
- [شیڈول اور عارضی اجازت](../schedules-and-day-passes.md): AFWall+ کے پروفائل اور Tasker کے جوڑ کے سب سے قریب NetCage میں یہی ہے۔

## دونوں اپنے بارے میں کیا بتاتی ہیں؟ {/* #what-does-each-one-state */}

AFWall+ کے جواب اس کے F-Droid اور Google Play کے صفحوں سے ہیں، جو 2 جنوری 2027 کو پڑھے گئے؛ NetCage کے جواب اس کے کوڈ سے ہیں۔ سب سے پہلے روٹ والی سطر پڑھیں۔

| فیچر | AFWall+ | NetCage |
|---|---|---|
| کسی ایک چنی ہوئی ایپ کا انٹرنیٹ روکتی ہے | ہاں ([play.google.com](https://play.google.com/store/apps/details?id=dev.ukanth.ufirewall)) | ہاں |
| ایپ پس منظر میں ہو تب بھی روکتی رہتی ہے | جو صفحے ہم نے دیکھے ان پر ذکر نہیں | ہاں |
| روٹ نہیں چاہیے | نہیں ([f-droid.org](https://f-droid.org/en/packages/dev.ukanth.ufirewall/)) | ہاں |
| اوپن سورس | ہاں ([f-droid.org](https://f-droid.org/en/packages/dev.ukanth.ufirewall/)) | نہیں |
| اشتہار دکھاتی ہے | نہیں ([play.google.com](https://play.google.com/store/apps/details?id=dev.ukanth.ufirewall)) | جزوی۔ صرف ڈیویلپر کی اپنی ایپس کی پروموشن، کوئی اشتہاری نیٹ ورک نہیں |
| ایپ کے اندر خریداری | نہیں ([play.google.com](https://play.google.com/store/apps/details?id=dev.ukanth.ufirewall)) | نہیں |

## AFWall+ کی قیمت کیا ہے؟ {/* #what-does-afwall-cost */}

| پلان | قیمت | وہاں کیا لکھا ہے | ماخذ | دیکھا گیا |
|---|---|---|---|---|
| ایپ | مفت | Google Play پر مفت انسٹال، اشتہار یا ایپ کے اندر خریداری کے لیبل کے بغیر | [play.google.com](https://play.google.com/store/apps/details?id=dev.ukanth.ufirewall) | 2 جنوری 2027 |
| AFWall+ (Donate) | US$9.99 ایک بار | امریکہ کے Google Play پر ادا شدہ ایڈیشن۔ GitHub کا README اسے ان لاکر کلید کے طور پر لنک کرتا ہے؛ AFWall+ کی ترجیحات امپورٹ کرنا اور لاگ کے اعداد و شمار اس کی اضافی سہولتیں ہیں | [play.google.com](https://play.google.com/store/apps/details?id=dev.ukanth.ufirewall.donate) | 2 جنوری 2027 |

NetCage میں کوئی ان لاکر نہیں۔ فائر وال کا ہر فیچر مفت ایپ میں ہے، اور [Plus اور Family](../plans-and-family.md) آن لائن اکاؤنٹ کے لیے ہیں۔

## یہ سب کہاں جانچا جا سکتا ہے؟ {/* #where-can-i-check-this */}

- [AFWall+ کا اپنا صفحہ](https://github.com/ukanth/afwall)
- [F-Droid پر AFWall+](https://f-droid.org/en/packages/dev.ukanth.ufirewall/)
- [Google Play پر AFWall+](https://play.google.com/store/apps/details?id=dev.ukanth.ufirewall)
- [NetCage کی ویب سائٹ پر یہی موازنہ](https://netcage.aoneahsan.com/compare/afwall-plus)
- [تمام موازنے](./index.md)
