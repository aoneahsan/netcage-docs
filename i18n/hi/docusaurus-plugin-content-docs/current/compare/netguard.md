---
title: "NetGuard से NetCage पर आना"
description: "NetGuard पते के हिसाब से फ़िल्टर करता है और ट्रैफ़िक का लॉग रखता है; NetCage पूरे ऐप का इंटरनेट बंद करता है। किसे वहीं रहना चाहिए, और नियम हाथ से कैसे लाएँ।"
sidebar_label: "NetGuard से"
sidebar_position: 2
tags: [comparison]
last_update:
  date: 2026-12-20
---

NetGuard को रखें अगर आपको ऐसा ओपन-सोर्स फ़ायरवॉल चाहिए जो आज Google Play या F-Droid पर मिलता है, और जिसमें चाहें तो पते के हिसाब से फ़िल्टर और ट्रैफ़िक के लॉग भी हों। NetCage का दायरा छोटा है: हर ऐप का एक स्विच, और उसके आगे कुछ सेट नहीं करना पड़ता। इंटरनेट बंद वाला ऐप इसी फ़ोन पर ठुकराया जाता है, सामने खुला हो या पीछे चल रहा हो, और बाकी फ़ोन ऑनलाइन रहता है।

## NetGuard कहाँ आगे है? {/* #where-does-netguard-go-further */}

ऐप के भीतर। दोनों बिना रूट के, एक-एक ऐप के लिए इंटरनेट तय करते हैं, पर NetGuard की पेड सुविधाओं में पते के हिसाब से फ़िल्टर भी है, और वह ट्रैफ़िक के लॉग रख सकता है। NetCage में पते के नियम नहीं हैं और वह ट्रैफ़िक का लॉग नहीं रखता: इंटरनेट बंद वाला ऐप पूरा ठुकराया जाता है, और इंटरनेट चालू वाले ऐप को छुआ नहीं जाता।

Android अपना VPN स्लॉट एक बार में एक ही ऐप को देता है। वह NetGuard के पास हो, तो NetCage उसके साथ नहीं चल सकता।

## किसे NetGuard पर ही रहना चाहिए? {/* #who-should-stay-with-netguard */}

- **किसी ऐप को कुछ पतों तक जाने देना है और कुछ तक नहीं।** ऐसा नियम यहाँ नहीं है। NetCage में ऐप या तो ऑनलाइन है या उसका इंटरनेट बंद है।
- **ट्रैफ़िक का लॉग आपके काम आता है।** NetCage का [इवेंट लॉग](../settings-and-data.md#how-do-i-read-the-event-log) यह दर्ज करता है कि फ़ायरवॉल ने क्या किया, जैसे किसी समय-सारणी का शुरू होना, पर यह कभी नहीं कि किसी ऐप ने कहाँ पहुँचना चाहा।
- **आपको सोर्स कोड पढ़ना है, या स्टोर से अपडेट चाहिए।** NetGuard F-Droid और Google Play पर है। NetCage का कोड बंद है और वह अपनी वेबसाइट से APK के रूप में आता है।

बदलें, अगर आपके NetGuard में ब्लॉक किए हुए ऐप की सूची के सिवा कुछ नहीं है। तब NetCage में जो अलग से मिलता है, जैसे [प्रोफ़ाइल](../profiles.md) और [समय-सारणी](../schedules-and-day-passes.md), वही इस मेहनत की वजह है।

## अपने NetGuard के नियम यहाँ कैसे लाएँ? {/* #how-do-i-carry-my-netguard-rules-over */}

1. NetGuard में देखकर लिख लें कि कौन से ऐप सिर्फ़ Wi-Fi पर ब्लॉक थे और कौन से सिर्फ़ मोबाइल पर। इन्हें हाथ से दोबारा सेट करना होगा।
2. [NetCage इंस्टॉल करें](../install-and-setup.md#how-do-i-install-netcage) और Android का VPN अनुरोध मंज़ूर करें। Android स्लॉट NetCage को देता है, और उसी पल NetGuard फ़िल्टर करना बंद कर देता है।
3. उन्हीं ऐप का इंटरनेट बंद करें। नई रोक दोनों नेटवर्क पर लगती है, इसलिए लिखे हुए ऐप खोलें और [“इन पर इंटरनेट बंद रखें”](../caging-apps.md#how-do-i-change-one-apps-rule) बदलें।
4. NetGuard स्क्रीन चालू रहने पर किसी ऐप को जाने दे सकता है। NetCage में ऐसी छूट नहीं है। कुछ मिनट की [अस्थायी छूट](../schedules-and-day-passes.md#how-do-i-grant-a-day-pass) इसके सबसे क़रीब है।

## NetGuard के हिसाब से यहाँ कौन से पेज देखें? {/* #which-pages-here-map-to-netguard */}

NetCage, NetGuard की कोई सेटिंग इंपोर्ट नहीं करता, इसलिए ऐप फिर से चुनने होंगे। जो बदलता है, वह इन तीन पेज पर है:

- [यह कैसे काम करता है](../how-it-works.md): बंद रास्ते वाली टनल, जो NetGuard के आपके अनुभव से सबसे ज़्यादा मिलती है।
- [ऐप का इंटरनेट बंद करना](../caging-apps.md): सूची और स्विच, और NetGuard की तरह साथ में Wi-Fi और मोबाइल के नियम।
- [सीमाएँ](../limitations.md): पते के नियम न होने से क्या छूटता है।

## दोनों अपने बारे में क्या बताते हैं? {/* #what-does-each-one-state */}

NetGuard वाला कॉलम 20 दिसंबर 2026 को उसकी अपनी साइट, F-Droid और Google Play पर पढ़ा गया। NetCage वाला उसके कोड से है।

| सुविधा | NetGuard | NetCage |
|---|---|---|
| चुने हुए एक ऐप का इंटरनेट ब्लॉक करता है | हाँ ([netguard.me](https://netguard.me/)) | हाँ |
| ऐप के पीछे चलते रहने पर भी ब्लॉक रखता है | हाँ ([netguard.me](https://netguard.me/)) | हाँ |
| रूट की ज़रूरत नहीं | हाँ ([netguard.me](https://netguard.me/)) | हाँ |
| ओपन सोर्स | हाँ ([f-droid.org](https://f-droid.org/en/packages/eu.faircode.netguard/)) | नहीं |
| विज्ञापन दिखाता है | नहीं ([netguard.me](https://netguard.me/)) | कुछ हद तक। सिर्फ़ डेवलपर के अपने ऐप का प्रचार। कोई विज्ञापन नेटवर्क नहीं। |
| ऐप के भीतर ख़रीदारी | हाँ ([play.google.com](https://play.google.com/store/apps/details?id=eu.faircode.netguard)) | नहीं |

## NetGuard की क़ीमत क्या है? {/* #what-does-netguard-cost */}

| प्लान | क़ीमत | स्रोत में क्या लिखा है | स्रोत | जाँच की तारीख़ |
|---|---|---|---|---|
| ऐप | मुफ़्त | Google Play पर मुफ़्त इंस्टॉल; इस समय दिखने वाली लिस्टिंग ऐप के भीतर ख़रीदारी बताती है, पर उनकी क़ीमत नहीं दिखाती | [play.google.com](https://play.google.com/store/apps/details?id=eu.faircode.netguard) | 20 दिसंबर 2026 |
| Google Play के बाहर प्रो सुविधाएँ | €0.10 एक बार | EUR 0.10 या ज़्यादा का एक बार का दान प्रो सुविधाएँ एक बार खोलता है; EUR 7 या ज़्यादा उन्हें आपके हर डिवाइस पर खोलता है | [netguard.me](https://netguard.me/) | 20 दिसंबर 2026 |

NetCage का फ़ायरवॉल भी मुफ़्त है। उसके [पेड प्लान](../plans-and-family.md#what-do-plus-and-family-add) बैकअप के इतिहास और बाकी ऑनलाइन जगह के लिए हैं।

## यह सब कहाँ जाँचा जा सकता है? {/* #where-can-i-check-this */}

- [NetGuard का अपना पेज](https://netguard.me/)
- [F-Droid पर NetGuard](https://f-droid.org/en/packages/eu.faircode.netguard/)
- [Google Play पर NetGuard](https://play.google.com/store/apps/details?id=eu.faircode.netguard)
- [NetCage की वेबसाइट पर यह तुलना](https://netcage.aoneahsan.com/compare/netguard)
- [सभी तुलनाएँ](./index.md)
