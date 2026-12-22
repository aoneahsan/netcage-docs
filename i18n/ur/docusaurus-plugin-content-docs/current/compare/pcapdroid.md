---
title: "PCAPdroid سے NetCage پر آنا"
description: "PCAPdroid ایپس کی ٹریفک پکڑتی اور ڈی کرپٹ کرتی ہے۔ NetCage کچھ ریکارڈ نہیں کرتی، صرف انکار کرتی ہے۔ ایک سے تفتیش کیسے کریں، پھر دوسری سے کیسے روکیں۔"
sidebar_label: "PCAPdroid سے"
sidebar_position: 11
tags: [comparison]
last_update:
  date: 2026-12-20
---

پیکٹ دیکھنے ہوں تو PCAPdroid وہ اوزار ہے: ٹریفک پکڑنا، TLS ڈی کرپٹ کرنا اور PCAP ایکسپورٹ، اور اوپر سے ادا شدہ اضافے کے طور پر ایپس روکنا۔ NetCage اُن لوگوں کے لیے ہے جنہیں کچھ جانچنا ہی نہیں۔ یہ صرف وہ ہیڈر پڑھتی ہے جو انکار بھیجنے کے لیے چاہیے، اور آپ کی ٹریفک کبھی ریکارڈ نہیں کرتی۔

## PCAPdroid کے مقابلے میں NetCage کیا دیکھتی ہے؟ {/* #what-does-netcage-look-at-compared-with-pcapdroid */}

تقریباً کچھ نہیں۔ یہ انکار کو صحیح جگہ بھیجنے کے لیے صرف ضروری ہیڈر کے خانے میموری میں پڑھتی ہے، اور ٹریفک نہ پکڑتی ہے، نہ اس کا لاگ رکھتی ہے، نہ اسے ایکسپورٹ کرتی ہے۔ اگر PCAPdroid یہ سمجھنے کے لیے کھولی جاتی ہے کہ کوئی ایپ کیا کر رہی ہے، تو NetCage یہ نہیں بتائے گی۔

Android میں VPN کی جگہ ایک ہی ہے۔ وہ PCAPdroid کے پاس ہو تو NetCage بند رہتی ہے۔

## تفتیش جاری ہے یا ختم؟ {/* #are-you-investigating-or-finished */}

PCAPdroid اس سوال کا جواب دیتی ہے: “یہ ایپ کیا بھیج رہی ہے، اور کہاں؟” یہ پیکٹ پکڑتی ہے، TLS ڈی کرپٹ کرتی ہے اور PCAP فائلیں ایکسپورٹ کرتی ہے، اور اس کی ادا شدہ فائر وال ایپ، ڈومین یا IP پتے کے حساب سے روک سکتی ہے۔ ڈیویلپرز، ٹیسٹرز اور جاننے کے شوقین اسی پر رہیں۔

NetCage کسی سوال کا جواب نہیں دیتی۔ یہ تفتیش کے بعد کے لیے ہے، جب جو دیکھنا تھا دیکھ لیا اور اب ایپ کا انٹرنیٹ بند کرنا ہے، کوئی ایک اور اوزار سنبھالے بغیر۔

## کیا دونوں باری باری استعمال ہو سکتی ہیں؟ {/* #can-i-use-both-one-after-the-other */}

جی ہاں، اور یہی سمجھداری کی ترتیب ہے۔ دونوں VPN کی شکل میں چلتی ہیں، اس لیے باری باری چلتی ہیں۔

1. PCAPdroid میں ٹریفک پکڑیں جب تک معلوم نہ ہو جائے کہ مسئلہ کس ایپ میں ہے۔ فائل بعد میں چاہیے ہو تو اسے ایکسپورٹ کر لیں۔
2. ٹریفک پکڑنا روکیں، پھر NetCage میں بندش شروع کریں اور [اُس ایپ کا انٹرنیٹ بند کریں](../caging-apps.md#how-do-i-cage-one-app)۔
3. دوبارہ ٹریفک پکڑنی ہو تو یاد رہے کہ بندشیں ختم ہو جائیں گی۔ PCAPdroid چلتے ہی وہ جگہ لے لیتی ہے، [NetCage رک جاتی ہے اور یہ بتا دیتی ہے](../limitations.md#why-can-only-one-vpn-run)، اور جب تک آپ واپس نہ آئیں بند ایپس آن لائن رہتی ہیں۔

اسی تیسرے قدم کی وجہ سے ایک تجربہ ممکن نہیں: ایک ہی فون پر PCAPdroid سے یہ نہیں دیکھا جا سکتا کہ بند ایپ سے انکار کیسے ہوتا ہے۔ ایپ کو بدلے میں کیا ملتا ہے، یہ NetCage کی [ٹنل کی وضاحت](../how-it-works.md#how-does-the-local-tunnel-refuse-a-connection) میں ہے: TCP reset یا ICMP “port unreachable” کا جواب۔

## PCAPdroid سے آنے پر کون سے صفحے کام کے ہیں؟ {/* #which-pages-matter-to-a-pcapdroid-user */}

ٹریفک پکڑنے کی کوئی ترتیب ساتھ نہیں آتی؛ NetCage،‏ PCAPdroid سے کچھ امپورٹ نہیں کرتی۔ پہلے ٹھیک ٹھیک جواب دیکھ لیں:

- [یہ کیسے کام کرتی ہے](../how-it-works.md): ٹنل ہیڈر کے کون کون سے خانے پڑھتی ہے۔
- [حدیں](../limitations.md): سسٹم کے نیٹ ورک اور مشترکہ یوزر ID کی صورتیں۔
- [ایپس کا انٹرنیٹ بند کرنا](../caging-apps.md): خود سوئچ۔

## دونوں اپنے بارے میں کیا بتاتی ہیں؟ {/* #what-does-each-one-state */}

PCAPdroid کا کالم 20 دسمبر 2026 کو GitHub،‏ F-Droid اور Google Play پر پڑھا گیا۔ پہلی سطر میں “جزوی” اس لیے ہے کہ اس میں ایپ روکنا ادا شدہ فیچر ہے۔

| فیچر | PCAPdroid | NetCage |
|---|---|---|
| کسی ایک چنی ہوئی ایپ کا انٹرنیٹ روکتی ہے | جزوی ([github.com](https://github.com/emanuele-f/PCAPdroid)) | ہاں |
| ایپ پس منظر میں ہو تب بھی روکتی رہتی ہے | جو صفحے ہم نے دیکھے ان پر ذکر نہیں | ہاں |
| روٹ نہیں چاہیے | ہاں ([github.com](https://github.com/emanuele-f/PCAPdroid)) | ہاں |
| اوپن سورس | ہاں ([f-droid.org](https://f-droid.org/en/packages/com.emanuelef.remote_capture/)) | نہیں |
| اشتہار دکھاتی ہے | نہیں ([play.google.com](https://play.google.com/store/apps/details?id=com.emanuelef.remote_capture)) | جزوی۔ صرف ڈیویلپر کی اپنی ایپس کی پروموشن، کوئی اشتہاری نیٹ ورک نہیں |
| ایپ کے اندر خریداری | ہاں ([play.google.com](https://play.google.com/store/apps/details?id=com.emanuelef.remote_capture)) | نہیں |

## PCAPdroid کی قیمت کیا ہے؟ {/* #what-does-pcapdroid-cost */}

| پلان | قیمت | وہاں کیا لکھا ہے | ماخذ | دیکھا گیا |
|---|---|---|---|---|
| ایپ | مفت | Google Play پر مفت انسٹال؛ موجودہ قابلِ رسائی لسٹنگ ایپ کے اندر خریداری بتاتی ہے مگر چیزوں کی قیمتیں نہیں دکھاتی۔ فائر وال ادا شدہ فیچر کے طور پر درج ہے | [play.google.com](https://play.google.com/store/apps/details?id=com.emanuelef.remote_capture) | 20 دسمبر 2026 |

NetCage میں ترتیب الٹی ہے: روکنا مفت حصہ ہے، اور [ادا شدہ حصہ](../plans-and-family.md) آن لائن جگہ ہے۔

## یہ سب کہاں جانچا جا سکتا ہے؟ {/* #where-can-i-check-this */}

- [PCAPdroid کا اپنا صفحہ](https://github.com/emanuele-f/PCAPdroid)
- [F-Droid پر PCAPdroid](https://f-droid.org/en/packages/com.emanuelef.remote_capture/)
- [Google Play پر PCAPdroid](https://play.google.com/store/apps/details?id=com.emanuelef.remote_capture)
- [NetCage کی ویب سائٹ پر یہی موازنہ](https://netcage.aoneahsan.com/compare/pcapdroid)
- [تمام موازنے](./index.md)
