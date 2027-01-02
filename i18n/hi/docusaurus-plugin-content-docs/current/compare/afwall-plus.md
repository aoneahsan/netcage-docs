---
title: "AFWall+ से बिना रूट वाले फ़ायरवॉल पर आना"
description: "AFWall+ को रूट चाहिए और वह VPN स्लॉट ख़ाली छोड़ता है। NetCage को रूट नहीं चाहिए, पर वह स्लॉट लेता है। कब कौन सा ठीक है, और iptables से कैसे निकलें।"
sidebar_label: "AFWall+ से"
sidebar_position: 4
tags: [comparison]
last_update:
  date: 2027-01-02
---

रूट किए हुए फ़ोन पर AFWall+ सही औज़ार है: iptables के नियम, प्रोफ़ाइल और Tasker से जुड़ाव, और Android का VPN स्लॉट ख़ाली। NetCage उस फ़ोन के लिए है जो रूट नहीं है। जिस इंजन के लिए हम सहायता देते हैं, वह VPN स्लॉट इस्तेमाल करता है और उससे ज़्यादा कुछ नहीं माँगता।

## iptables छोड़ने पर क्या जाता है? {/* #what-do-you-give-up-by-leaving-iptables */}

ख़ाली VPN स्लॉट। AFWall+ रूट किए हुए फ़ोन पर iptables के नियम लिखता है और उस स्लॉट को नहीं छूता; NetCage का इंजन, जिसके लिए हम सहायता देते हैं, स्लॉट लेता है और रूट नहीं माँगता। NetCage का फ़ायरवॉल चालू रहने पर कोई दूसरा VPN नहीं चल सकता, जबकि AFWall+ में यह चुनना ही नहीं पड़ता था।

NetCage में एक रूट इंजन भी है, पर वह वैकल्पिक और प्रायोगिक है और रूट किए गए असली फ़ोन पर कभी नहीं चला। उसके भरोसे बदलने की योजना न बनाएँ।

## क्या आपका फ़ोन अब भी रूट है? {/* #is-your-phone-still-rooted */}

ज़्यादातर बात इसी से तय होती है।

- **रूट है, और VPN भी चलता है:** AFWall+ पर रहें। वह VPN स्लॉट से नीचे काम करता है, इसलिए आपका VPN चलता रहता है। NetCage के साथ दोनों में से एक चुनना पड़ेगा।
- **रूट है, और रोमिंग, LAN या VPN के ट्रैफ़िक के नियम हैं:** तब भी वहीं रहें। NetCage सिर्फ़ दो नेटवर्क पहचानता है, Wi-Fi और मोबाइल डेटा।
- **अब रूट नहीं है,** क्योंकि फ़ोन नया है या किसी अपडेट ने रूट हटा दिया: वहाँ AFWall+ नहीं चल सकता। NetCage चल सकता है, Android 8.0 या उससे नए पर।

## iptables से VPN स्लॉट पर कैसे आएँ? {/* #how-do-i-move-from-iptables-to-the-vpn-slot */}

1. जब तक फ़ोन में रूट है, AFWall+ के भीतर उसका फ़ायरवॉल बंद करें। एक ही ऐप पर नियमों के दो सेट हों, तो यह पता लगाना मुश्किल होता है कि कनेक्शन किसने ठुकराया।
2. VPN इस्तेमाल करते हों, तो उसे डिस्कनेक्ट करें और तय करें कि उसके बिना काम चलेगा या नहीं। NetCage को वही स्लॉट चाहिए।
3. ऐप का इंटरनेट बंद करें, फिर AFWall+ की हर प्रोफ़ाइल को [NetCage की प्रोफ़ाइल](../profiles.md#how-do-i-create-a-profile) के रूप में दोबारा बनाएँ।
4. जहाँ Tasker का कोई काम AFWall+ की प्रोफ़ाइल बदलता था, वहाँ [समय-सारणी](../schedules-and-day-passes.md#how-do-i-create-a-repeating-schedule) इस्तेमाल करें। समय-सारणी सिर्फ़ दिन और समय से चलती है। NetCage, Tasker से नहीं जुड़ता।

## AFWall+ की आदतें यहाँ कहाँ मिलेंगी? {/* #where-do-your-afwall-habits-land */}

आपके नियम AFWall+ में ही रह जाते हैं, क्योंकि NetCage उन्हें इंपोर्ट नहीं कर सकता। उनकी जगह क्या सेट करना है, यह इन पेज पर है:

- [एक समय में एक ही VPN क्यों चल सकता है?](../limitations.md#why-can-only-one-vpn-run): रूट की ज़रूरत न होने के बदले क्या देना पड़ता है।
- [यह कैसे काम करता है](../how-it-works.md): यहाँ iptables की जगह क्या है।
- [समय-सारणी और अस्थायी छूट](../schedules-and-day-passes.md): AFWall+ की प्रोफ़ाइल और Tasker के जुड़ाव के सबसे क़रीब NetCage में यही है।

## दोनों अपने बारे में क्या बताते हैं? {/* #what-does-each-one-state */}

AFWall+ के जवाब 2 जनवरी 2027 को उसके F-Droid और Google Play पेज पर पढ़े गए; NetCage के उसके कोड से हैं। सबसे पहले रूट वाली पंक्ति देखें।

| सुविधा | AFWall+ | NetCage |
|---|---|---|
| चुने हुए एक ऐप का इंटरनेट ब्लॉक करता है | हाँ ([play.google.com](https://play.google.com/store/apps/details?id=dev.ukanth.ufirewall)) | हाँ |
| ऐप के पीछे चलते रहने पर भी ब्लॉक रखता है | हमारे जाँचे हुए पेज पर नहीं बताया गया | हाँ |
| रूट की ज़रूरत नहीं | नहीं ([f-droid.org](https://f-droid.org/en/packages/dev.ukanth.ufirewall/)) | हाँ |
| ओपन सोर्स | हाँ ([f-droid.org](https://f-droid.org/en/packages/dev.ukanth.ufirewall/)) | नहीं |
| विज्ञापन दिखाता है | नहीं ([play.google.com](https://play.google.com/store/apps/details?id=dev.ukanth.ufirewall)) | कुछ हद तक। सिर्फ़ डेवलपर के अपने ऐप का प्रचार। कोई विज्ञापन नेटवर्क नहीं। |
| ऐप के भीतर ख़रीदारी | नहीं ([play.google.com](https://play.google.com/store/apps/details?id=dev.ukanth.ufirewall)) | नहीं |

## AFWall+ की क़ीमत क्या है? {/* #what-does-afwall-cost */}

| प्लान | क़ीमत | स्रोत में क्या लिखा है | स्रोत | जाँच की तारीख़ |
|---|---|---|---|---|
| ऐप | मुफ़्त | Google Play पर मुफ़्त इंस्टॉल, विज्ञापन या ऐप के भीतर ख़रीदारी का लेबल नहीं | [play.google.com](https://play.google.com/store/apps/details?id=dev.ukanth.ufirewall) | 2 जनवरी 2027 |
| AFWall+ (Donate) | US$9.99 एक बार | अमेरिका के Google Play पर पेड संस्करण। GitHub का README इसे अनलॉक कुंजी के रूप में लिंक करता है; AFWall+ की प्राथमिकताएँ इंपोर्ट करना और लॉग के आँकड़े इसकी अतिरिक्त सुविधाएँ हैं | [play.google.com](https://play.google.com/store/apps/details?id=dev.ukanth.ufirewall.donate) | 2 जनवरी 2027 |

NetCage में अनलॉक करने वाला कोई अलग ऐप नहीं है। फ़ायरवॉल की हर सुविधा मुफ़्त ऐप में है, और [Plus और Family](../plans-and-family.md) ऑनलाइन खाते के लिए हैं।

## यह सब कहाँ जाँचा जा सकता है? {/* #where-can-i-check-this */}

- [AFWall+ का अपना पेज](https://github.com/ukanth/afwall)
- [F-Droid पर AFWall+](https://f-droid.org/en/packages/dev.ukanth.ufirewall/)
- [Google Play पर AFWall+](https://play.google.com/store/apps/details?id=dev.ukanth.ufirewall)
- [NetCage की वेबसाइट पर यह तुलना](https://netcage.aoneahsan.com/compare/afwall-plus)
- [सभी तुलनाएँ](./index.md)
