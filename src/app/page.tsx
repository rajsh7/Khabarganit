"use client";

import Image from "next/image";
import { useState, useEffect, useMemo } from "react";
import { ChevronUp, Menu, X, Search, Share2, Copy, Check, BookOpen } from "lucide-react";

interface StoryItem {
  id: string;
  category: string;
  headline: string;
  subhead?: string;
  image: string;
  author: string;
  date: string;
  paragraphs?: string[];
  publishedAt?: string;
}

interface CategorySection {
  key: string;
  title: string;
  leadStory: StoryItem;
  subStories: StoryItem[];
}

// ── 1. HERO LEAD STORY: PM MODI PRAGUE VISIT & INDIA-CZECH STRATEGIC PARTNERSHIP (11 Dec 2026) ──
const HERO_STORY: StoryItem = {
  id: "hero-pm-modi-czech-strategic-partnership-dec11",
  category: "देश / कूटनीति एवं सुरक्षा",
  headline: "भारत और चेक गणराज्य के बीच ऐतिहासिक 'रणनीतिक साझेदारी': पीएम मोदी की प्राग यात्रा में क्वांटम, एआई, अंतरिक्ष और रक्षा निर्माण पर बड़े समझौते",
  subhead: "यूरोप दौरे के बीच प्रधानमंत्री मोदी ने इजरायल के नवनियुक्त पीएम गादी आइसेनकोट को दी बधाई; प्राग में 45 सदस्यीय ऑर्केस्ट्रा ने 'ये दोस्ती हम नहीं तोड़ेंगे' की धुन बजाकर किया भव्य स्वागत।",
  image: "/images/pm_modi_prague_czech.jpg",
  author: "कूटनीतिक ब्यूरो / प्राग-नई दिल्ली (पीआईबी/एएनआई)",
  date: "11 Dec 2026",
  paragraphs: [
    "प्राग/नई दिल्ली — प्रधानमंत्री नरेंद्र मोदी की यूरोप यात्रा के दौरान शुक्रवार 11 दिसंबर को भारत और चेक गणराज्य ने अपने द्विपक्षीय संबंधों को नई ऊंचाई देते हुए इसे 'रणनीतिक साझेदारी' (Strategic Partnership) के स्तर पर अपग्रेड कर दिया है। प्राग में हुई उच्चस्तरीय वार्ता के बाद दोनों देशों ने क्वांटम-रोधी साइबर सुरक्षा, संयुक्त उच्च-तकनीकी रक्षा विनिर्माण, आर्टिफिशियल इंटेलिजेंस (AI) और अंतरिक्ष तकनीक में सहयोग के कई महत्वपूर्ण समझौतों पर हस्ताक्षर किए।",
    "विदेश मंत्रालय और पीआईबी के अनुसार, इस साझेदारी का मुख्य उद्देश्य यूरोपीय संघ के भीतर भारत की तकनीकी और औद्योगिक पहुंच को मजबूत करना है। चेक गणराज्य की उन्नत इंजीनियरिंग और भारत के डिजिटल व अंतरिक्ष कौशल के मेल से रक्षा उपकरणों के सह-उत्पादन और सुरक्षित सप्लाई चेन को नया बल मिलेगा।",
    "प्राग पहुंचने पर पीएम मोदी का सांस्कृतिक स्वागत भी सुर्खियों में रहा। भारतीय मूल के प्रसिद्ध कंडक्टर देबाशीष चौधरी के नेतृत्व में 45 सदस्यीय चेक फिलहार्मोनिक ऑर्केस्ट्रा ने होटल के बाहर बॉलीवुड के प्रसिद्ध गीत 'ये दोस्ती हम नहीं तोड़ेंगे' की सिम्फनी धुन बजाकर प्रधानमंत्री का अभिनंदन किया, जिसका वीडियो सोशल मीडिया पर वायरल हो रहा है।",
    "यूरोप दौरे के बीच ही पीएम मोदी और विदेश मंत्री एस. जयशंकर ने इजरायल के नवनियुक्त प्रधानमंत्री गादी आइसेनकोट और विदेश मंत्री यायर लापिद को पदभार संभालने पर आधिकारिक बधाई संदेश भेजे। इजरायल की संसद नेसेट द्वारा बेंजामिन नेतन्याहू के स्थान पर आइसेनकोट के नेतृत्व वाली नई सरकार को मंजूरी दिए जाने के बाद भारत ने पश्चिम एशिया में स्थिरता और द्विपक्षीय सहयोग की प्रतिबद्धता दोहराई।",
    "रणनीतिक विश्लेषकों का मानना है कि पीएम मोदी की प्राग यात्रा ऐसे समय में हुई है जब वैश्विक भू-राजनीति और तकनीकी संप्रभुता तेजी से बदल रही है। यूरोपीय दौरे के अगले चरणों में भी स्वच्छ ऊर्जा, सेमीकंडक्टर और व्यापारिक निवेश पर बड़े ऐलान होने की उम्मीद है।"
  ]
};

// ── 2. TOP STORIES GRID: 6 HIGH-IMPACT STORIES (11 Dec 2026) ──
const TOP_STORIES: StoryItem[] = [
  {
    id: "top-cyclone-kaani-imd-alert-dec11",
    category: "देश / मौसम एवं आपदा",
    headline: "भीषण चक्रवाती तूफान 'कानी' का खतरा: आईएमडी ने दक्षिण तमिलनाडु, केरल और लक्षद्वीप के लिए जारी किया तेज हवाओं व भारी बारिश का अलर्ट",
    subhead: "दक्षिण-पश्चिम हिंद महासागर और अरब सागर में सक्रिय हुआ तूफान; मछुआरों को समुद्र में न जाने की सख्त हिदायत, तटीय प्रशासन मुस्तैद।",
    image: "/images/cyclone_kaani_imd.jpg",
    author: "मौसम डेस्क / चेन्नई-तिरुवनंतपुरम (आईएमडी)",
    date: "11 Dec 2026",
    paragraphs: [
      "नई दिल्ली/चेन्नई — भारत मौसम विज्ञान विभाग (IMD) ने शुक्रवार 11 दिसंबर को भीषण चक्रवाती तूफान 'कानी' (Severe Cyclonic Storm Kaani) के मद्देनजर दक्षिण तमिलनाडु, दक्षिण केरल और लक्षद्वीप द्वीपसमूह के तटीय इलाकों के लिए चेतावनी जारी की है। मौसम विभाग के मुताबिक यह चक्रवात दक्षिण-पश्चिम विषुवतीय हिंद महासागर और उससे सटे दक्षिण-पूर्व अरब सागर के ऊपर तेजी से आगे बढ़ रहा है।",
      "आईएमडी के ताजा बुलेटिन के अनुसार, तूफान के प्रभाव से अगले 48 घंटों में तटीय क्षेत्रों में 60 से 80 किलोमीटर प्रति घंटे की रफ्तार से तेज हवाएं चलने और मूसलाधार बारिश होने की आशंका है। समुद्र में ऊंची लहरें उठने के कारण बंदरगाहों पर चेतावनी संकेत जारी कर दिए गए हैं और मछुआरों को गहरे समुद्र में न जाने की सलाह दी गई है।",
      "तटीय जिलों में राष्ट्रीय आपदा मोचन बल (NDRF) और राज्य आपदा टीमों को अलर्ट मोड पर रखा गया है। स्थानीय प्रशासन ने निचले इलाकों से जल निकासी और बिजली आपूर्ति की वैकल्पिक व्यवस्था की समीक्षा शुरू कर दी है।",
      "दूसरी ओर, उत्तर भारत में मौसम का मिजाज तेजी से बदल रहा है। दिल्ली-एनसीआर और उत्तर प्रदेश के कई हिस्सों में सुबह हल्का कोहरा और धुंध छाई रही, जबकि मौसम विभाग ने हल्की बूंदाबांदी की संभावना जताई है। जम्मू-कश्मीर के ऊपरी पहाड़ी इलाकों में बर्फबारी का दौर जारी है।"
    ]
  },
  {
    id: "top-israel-gadi-eisenkot-unseats-netanyahu-dec11",
    category: "अंतर्राष्ट्रीय / पश्चिम एशिया",
    headline: "इजरायल में बड़ा सत्ता परिवर्तन: बेंजामिन नेतन्याहू का युग समाप्त, गादी आइसेनकोट बने नए प्रधानमंत्री; पीएम मोदी और जयशंकर ने दी बधाई",
    subhead: "नेसेट में निर्णायक मतदान के बाद नए गठबंधन ने संभाली कमान; यायर लापिद बने विदेश मंत्री; पश्चिम एशिया में नई कूटनीति की उम्मीद।",
    image: "/images/gadi_eisenkot_israel.jpg",
    author: "यरूशलम ब्यूरो / एनडीटीवी-द हिंदू",
    date: "11 Dec 2026",
    paragraphs: [
      "यरूशलम — इजरायल की राजनीति में शुक्रवार 11 दिसंबर को एक ऐतिहासिक मोड़ आया है। इजरायली संसद 'नेसेट' ने पूर्व सेना प्रमुख और विपक्षी नेता गादी आइसेनकोट के नेतृत्व वाली नई सरकार को मंजूरी दे दी है, जिससे लंबे समय तक प्रधानमंत्री रहे बेंजामिन नेतन्याहू का कार्यकाल आधिकारिक रूप से समाप्त हो गया है।",
      "संसद में विश्वास मत हासिल करने के बाद गादी आइसेनकोट ने प्रधानमंत्री पद की शपथ ली, जबकि उनके प्रमुख सहयोगी यायर लापिद को विदेश मंत्रालय की कमान सौंपी गई है। एकता सरकार की पिछली वार्ताएं टूटने के बाद आइसेनकोट ने विपक्षी दलों का नया बहुमत गठबंधन तैयार किया था।",
      "इजरायल में इस सत्ता परिवर्तन पर भारत ने तुरंत सकारात्मक प्रतिक्रिया दी है। प्रधानमंत्री नरेंद्र मोदी ने गादी आइसेनकोट को बधाई देते हुए कहा कि भारत और इजरायल की रणनीतिक साझेदारी आने वाले वर्षों में रक्षा, कृषि और तकनीक के क्षेत्र में और मजबूत होगी। विदेश मंत्री एस. जयशंकर ने भी यायर लापिद को शुभकामनाएं प्रेषित कीं।",
      "राजनीतिक विश्लेषकों का कहना है कि आइसेनकोट की नई सरकार के सामने गाज़ा में मानवीय संकट, बंधकों की रिहाई, क्षेत्रीय युद्धविराम और आंतरिक न्यायिक सुधारों को संतुलित करने की बड़ी चुनौतियां होंगी।"
    ]
  },
  {
    id: "top-harmanpreet-kaur-test-century-south-africa-dec11",
    category: "खेल / महिला क्रिकेट",
    headline: "हरमनप्रीत कौर का ऐतिहासिक टेस्ट शतक: तीनों फॉर्मेट में शतक जड़ने वाली दूसरी भारतीय महिला बनीं; ऋचा घोष संग 160 रनों की रिकॉर्ड साझेदारी",
    subhead: "दक्षिण अफ्रीका के खिलाफ एकमात्र टेस्ट के दूसरे दिन भारत ने बनाए 388/6, 112 रनों की मजबूत बढ़त; स्मृति मंधाना ने खेली 95 रनों की पारी।",
    image: "/images/harmanpreet_kaur_century.jpg",
    author: "खेल ब्यूरो / ग्केबेर्हा (टाइम्स ऑफ इंडिया)",
    date: "11 Dec 2026",
    paragraphs: [
      "ग्केबेर्हा (दक्षिण अफ्रीका) — भारतीय महिला क्रिकेट टीम ने दक्षिण अफ्रीका के खिलाफ खेले जा रहे एकमात्र टेस्ट मैच के दूसरे दिन शुक्रवार 11 दिसंबर को शानदार प्रदर्शन करते हुए मैच पर अपनी पकड़ मजबूत कर ली है। हरमनप्रीत कौर ने अपने टेस्ट करियर का पहला और ऐतिहासिक शतक जड़ते हुए नाबाद 122 रन (190 गेंद) बना लिए हैं।",
      "इस शतक के साथ ही हरमनप्रीत कौर अंतरराष्ट्रीय क्रिकेट के तीनों प्रारूपों (टेस्ट, वनडे और टी20) में शतक लगाने वाली स्मृति मंधाना के बाद भारत की दूसरी और विश्व की छठी महिला क्रिकेटर बन गई हैं। उनकी इस धैर्यपूर्ण और आक्रामक पारी ने दक्षिण अफ्रीकी गेंदबाजों के पसीने छुड़ा दिए।",
      "हरमनप्रीत को विकेटकीपर-बल्लेबाज ऋचा घोष का बेहतरीन साथ मिला, जिन्होंने 110 गेंदों पर 88 रनों की शानदार पारी खेली। दोनों ने छठे विकेट के लिए 160 रनों की रिकॉर्ड साझेदारी की, जो महिला टेस्ट क्रिकेट के इतिहास में भारत की ओर से किसी भी विकेट के लिए सबसे बड़ी साझेदारी है।",
      "इससे पहले उपकप्तान स्मृति मंधाना ने भी 95 रनों की बेहतरीन पारी खेली। दूसरे दिन का खेल समाप्त होने तक भारत ने दक्षिण अफ्रीका के पहली पारी के 276 रनों के जवाब में 6 विकेट पर 388 रन बना लिए हैं और मेहमान टीम को 112 रनों की मजबूत बढ़त हासिल हो चुकी है।"
    ]
  },
  {
    id: "top-sensex-nifty-us-fed-rate-hike-ipo-dec11",
    category: "व्यापार / शेयर बाजार",
    headline: "अमेरिकी फेड के ब्याज दर बढ़ाने से शेयर बाजार में भारी उतार-चढ़ाव: शुरुआती गिरावट के बाद संभले सेंसेक्स-निफ्टी; एटमबर्ग और ओयो के IPO खुले",
    subhead: "शुरुआत में 600 अंक लुढ़कने के बाद सेंसेक्स 83,930 और निफ्टी 25,700 के करीब स्थिर; रुपया 92.76 पर, फार्मा-FMCG में खरीदारी।",
    image: "/images/sensex_nifty_bse.jpg",
    author: "मार्केट ब्यूरो / मुंबई (बिजनेस स्टैंडर्ड/मिंट)",
    date: "11 Dec 2026",
    paragraphs: [
      "मुंबई — अमेरिकी फेडरल रिजर्व द्वारा राजनीतिक दबाव के बावजूद ब्याज दरों में 25 बेसिस प्वाइंट की बढ़ोतरी करने और सख्त मौद्रिक रुख अपनाने के बाद शुक्रवार 11 दिसंबर को भारतीय शेयर बाजार में जोरदार उतार-चढ़ाव देखने को मिला। वॉल स्ट्रीट और एशियाई बाजारों की कमजोरी के चलते सेंसेक्स और निफ्टी भारी गिरावट के साथ खुले।",
      "कारोबार की शुरुआत में बीएसई सेंसेक्स 500 से 600 अंकों तक लुढ़क गया था, लेकिन निचले स्तरों पर घरेलू संस्थागत निवेशकों (DII) और फार्मा-एफएमसीजी शेयरों में आई खरीदारी से बाजार ने शानदार रिकवरी की। दोपहर तक सेंसेक्स 83,930 के आसपास और निफ्टी 50 करीब 25,700 के स्तर पर कारोबार करता दिखा।",
      "सेक्टोरल इंडेक्स की बात करें तो निफ्टी आईटी, मेटल और कंज्यूमर ड्यूरेबल्स में वैश्विक टेक बिकवाली का दबाव रहा, जबकि निफ्टी फार्मा, हेल्थकेयर और एफएमसीजी सेक्टर हरे निशान में रहे। मुद्रा बाजार में भारतीय रुपया डॉलर के मुकाबले 92.76 के स्तर पर स्थिर रहा और ब्रेंट क्रूड 88-89 डॉलर प्रति बैरल के करीब नरम बना रहा।",
      "प्राइमरी मार्केट (IPO) में भी आज खासी हलचल रही। निवेशकों के लिए एटमबर्ग टेक्नोलॉजीज (Atomberg) और ओरावल स्टेज़ (OYO) के बहुप्रतीक्षित आईपीओ आज सब्सक्रिप्शन के लिए खुल गए हैं, जिन पर बाजार की नजरें टिकी हैं।"
    ]
  },
  {
    id: "top-west-bengal-name-change-paschimbanga-dec11",
    category: "देश / राज्य एवं राजनीति",
    headline: "पश्चिम बंगाल विधानसभा में राज्य का नाम बदलकर 'पश्चिमबंगा' (Paschimbanga) करने का प्रस्ताव सर्वसम्मति से पारित",
    subhead: "सभी दलों के समर्थन से विधानसभा में लगी मुहर; अब केंद्रीय गृह मंत्रालय की अंतिम मंजूरी के लिए भेजा जाएगा प्रस्ताव।",
    image: "/images/west_bengal_paschimbanga.jpg",
    author: "कोलकाता ब्यूरो / आजतक-इंडियन एक्सप्रेस",
    date: "11 Dec 2026",
    paragraphs: [
      "कोलकाता — पश्चिम बंगाल विधानसभा ने शुक्रवार 11 दिसंबर को एक ऐतिहासिक प्रस्ताव को सर्वसम्मति से पारित कर दिया है, जिसमें राज्य का आधिकारिक नाम बदलकर 'पश्चिमबंगा' (Paschimbanga) करने की सिफारिश की गई है। विधानसभा में सत्ता पक्ष और विपक्ष के सभी विधायकों ने राज्य की सांस्कृतिक और भाषाई पहचान को दर्शाने वाले इस प्रस्ताव का समर्थन किया।",
      "राज्य सरकार का तर्क है कि 'वेस्ट बंगाल' नाम अंग्रेजी वर्णमाला में सबसे अंत में आता है, जिसके कारण राष्ट्रीय स्तर की बैठकों और प्रशासनिक सूचियों में राज्य का नंबर सबसे आखिर में आता है। 'पश्चिमबंगा' नाम अपनाने से यह क्रम सुधरेगा और राज्य की मूल बंगाली अस्मिता को सम्मान मिलेगा।",
      "संवैधानिक प्रक्रिया के तहत विधानसभा से पारित होने के बाद अब इस प्रस्ताव को केंद्रीय गृह मंत्रालय और संसद की मंजूरी के लिए भेजा जाएगा। केंद्र सरकार से स्वीकृति मिलने के बाद ही आधिकारिक गजट में नाम परिवर्तन लागू हो पाएगा।",
      "दूसरी ओर, चुनाव आयोग ने भी पश्चिम बंगाल में हटाई गई मतदाता सूचियों से जुड़ी अपीलों के निपटारे के लिए अपना रोडमैप प्रस्तुत कर दिया है, जिससे राज्य के राजनीतिक गलियारों में सरगर्मी तेज हो गई है।"
    ]
  },
  {
    id: "top-khelo-india-youth-games-hyderabad-dec11",
    category: "खेल / खेलो इंडिया",
    headline: "हैदराबाद में 'खेलो इंडिया यूथ गेम्स 2026' के 8वें संस्करण का भव्य आगाज: 6 शहरों में 5,900 से ज्यादा युवा खिलाड़ी दिखाएंगे दमखम",
    subhead: "केंद्रीय खेल मंत्री मनसुख मांडविया और सीएम ए. रेवंत रेड्डी ने किया उद्घाटन; 22 दिसंबर तक 29 खेल विधाओं में होंगी प्रतियोगिताएं।",
    image: "/images/khelo_india_hyderabad.jpg",
    author: "स्पोर्ट्स डेस्क / हैदराबाद (डीडी न्यूज़)",
    date: "11 Dec 2026",
    paragraphs: [
      "हैदराबाद — देश के सबसे बड़े युवा खेल महाकुंभ 'खेलो इंडिया यूथ गेम्स 2026' के आठवें संस्करण का शुक्रवार 11 दिसंबर को तेलंगाना की राजधानी हैदराबाद में भव्य शुभारंभ हो गया। केंद्रीय युवा मामले एवं खेल मंत्री डॉ. मनसुख मांडविया और तेलंगाना के मुख्यमंत्री ए. रेवंत रेड्डी ने संयुक्त रूप से इन खेलों का उद्घाटन किया।",
      "11 से 22 दिसंबर तक चलने वाले इस राष्ट्रीय आयोजन में देश के सभी राज्यों और केंद्र शासित प्रदेशों से 5,900 से अधिक युवा एथलीट हिस्सा ले रहे हैं। तेलंगाना के 6 अलग-अलग शहरों में कुल 29 खेल विधाओं (डिसिप्लिन) की प्रतियोगिताएं आयोजित की जा रही हैं।",
      "उद्घाटन समारोह में मनसुख मांडविया ने कहा कि खेलो इंडिया अभियान ने जमीनी स्तर पर भारत की खेल प्रतिभाओं को निखारने में क्रांतिकारी भूमिका निभाई है और यही युवा खिलाड़ी आगामी ओलंपिक व एशियाई खेलों में भारत का परचम लहराएंगे।",
      "इसके साथ ही हैदराबाद में ही अखिल भारतीय पुलिस टी20 क्रिकेट टूर्नामेंट का भी आगाज हुआ है, जिसमें देशभर की 32 पुलिस टीमें 21 दिसंबर तक खिताब के लिए भिड़ेंगी।"
    ]
  }
];

// ── 3. CATEGORY SECTIONS (देश, विदेश, खेल, व्यापार, वैचारिकी) ──
const CATEGORY_SECTIONS: CategorySection[] = [
  {
    key: "desh",
    title: "देश",
    leadStory: {
      id: "desh-pm-modi-czech-strategic-partnership-dec11",
      category: "देश / कूटनीति एवं विज्ञान",
      headline: "भारत-चेक गणराज्य के बीच रणनीतिक साझेदारी: क्वांटम साइबर सुरक्षा, रक्षा निर्माण और अंतरिक्ष में ऐतिहासिक समझौते",
      subhead: "पीएम मोदी की प्राग यात्रा में यूरोपीय सहयोग को मिली नई धार; द्विपक्षीय व्यापार और उच्च तकनीक हस्तांतरण पर सहमति।",
      image: "/images/pm_modi_prague_czech.jpg",
      author: "कूटनीतिक ब्यूरो / प्राग (पीआईबी)",
      date: "11 Dec 2026",
      paragraphs: [
        "प्राग/नई दिल्ली — प्रधानमंत्री नरेंद्र मोदी की चेक गणराज्य यात्रा के दौरान दोनों देशों ने अपने संबंधों को रणनीतिक साझेदारी के स्तर पर पहुंचा दिया है। क्वांटम-रोधी साइबर सुरक्षा और संयुक्त रक्षा विनिर्माण से भारत की आत्मनिर्भर रक्षा क्षमताओं को बड़ा प्रोत्साहन मिलेगा।",
        "पीएम मोदी ने प्राग में चेक नेतृत्व के साथ एआई और अंतरिक्ष अनुसंधान में युवा वैज्ञानिकों के आदान-प्रदान पर भी सहमति जताई।"
      ]
    },
    subStories: [
      {
        id: "desh-cyclone-kaani-imd-warning-dec11",
        category: "देश / मौसम एवं आपदा",
        headline: "चक्रवात 'कानी' की दस्तक: तमिलनाडु, केरल और लक्षद्वीप में तेज हवाओं व भारी बारिश का अलर्ट; एनडीआरएफ तैनात",
        subhead: "अरब सागर और हिंद महासागर में हलचल तेज; मछुआरों को तट पर लौटने के निर्देश, उत्तर भारत में कोहरे का असर।",
        image: "/images/cyclone_kaani_imd.jpg",
        author: "मौसम संवाददाता (आईएमडी)",
        date: "11 Dec 2026",
        paragraphs: [
          "चेन्नई — आईएमडी ने तटीय जिलों में 60-80 किमी/घंटा की रफ्तार से हवाएं चलने की चेतावनी दी है। तटीय बंदरगाहों पर सुरक्षा प्रोटोकॉल लागू कर दिए गए हैं।"
        ]
      },
      {
        id: "desh-cybercrime-49-arrested-8-states-dec11",
        category: "देश / कानून एवं सुरक्षा",
        headline: "फर्जी सरकारी ऐप्स से साइबर ठगी के खिलाफ 8 राज्यों में बड़ी कार्रवाई: 49 आरोपी गिरफ्तार; दिल्ली के शाहबाद डेयरी में मुठभेड़",
        subhead: "केंद्रीय एजेंसियों के समन्वित अभियान में बड़े साइबर सिंडिकेट का भंडाफोड़; टिल्लू गैंग के दो शार्प-शूटर भी दबोचे गए।",
        image: "/images/cybercrime_crackdown_india.jpg",
        author: "क्राइम ब्यूरो / नई दिल्ली (आजतक)",
        date: "11 Dec 2026",
        paragraphs: [
          "नई दिल्ली — देश के आठ राज्यों में फर्जी सरकारी वेबसाइट और मोबाइल ऐप बनाकर वित्तीय ठगी करने वाले गिरोह पर पुलिस ने शिकंजा कसते हुए 49 लोगों को गिरफ्तार किया है। वहीं दिल्ली के शाहबाद डेयरी में मुठभेड़ के बाद टिल्लू गैंग के दो शूटर पकड़े गए।"
        ]
      },
      {
        id: "desh-west-bengal-paschimbanga-resolution-dec11",
        category: "देश / राज्य समाचार",
        headline: "बंगाल विधानसभा में राज्य का नाम 'पश्चिमबंगा' करने का प्रस्ताव सर्वसम्मति से पास; केंद्र को भेजी जाएगी सिफारिश",
        subhead: "सांस्कृतिक अस्मिता और प्रशासनिक क्रम सुधारने के लिए सभी दलों ने किया समर्थन; ईसीआई ने वोटर लिस्ट अपील रोडमैप सौंपा।",
        image: "/images/west_bengal_paschimbanga.jpg",
        author: "कोलकाता ब्यूरो",
        date: "11 Dec 2026",
        paragraphs: [
          "कोलकाता — पश्चिम बंगाल विधानसभा से प्रस्ताव पारित होने के बाद अब अंतिम संवैधानिक स्वीकृति केंद्रीय गृह मंत्रालय और संसद के स्तर पर लंबित है।"
        ]
      }
    ]
  },
  {
    key: "videsh",
    title: "विदेश",
    leadStory: {
      id: "videsh-israel-gadi-eisenkot-pm-dec11",
      category: "विदेश / पश्चिम एशिया",
      headline: "इजरायल में बेंजामिन नेतन्याहू सत्ता से बाहर: नेसेट ने गादी आइसेनकोट के नेतृत्व वाली नई सरकार को दी मंजूरी",
      subhead: "यायर लापिद बने नए विदेश मंत्री; पीएम मोदी ने आइसेनकोट को बधाई देकर भारत-इजरायल संबंधों की मजबूती का दिया भरोसा।",
      image: "/images/gadi_eisenkot_israel.jpg",
      author: "यरूशलम डेस्क (द हिंदू)",
      date: "11 Dec 2026",
      paragraphs: [
        "यरूशलम — इजरायली संसद नेसेट में बहुमत परीक्षण के बाद पूर्व सेना प्रमुख गादी आइसेनकोट ने देश के नए प्रधानमंत्री के रूप में कार्यभार संभाल लिया है।",
        "इस बदलाव के साथ ही लंबे समय से चल रहे राजनीतिक गतिरोध का अंत हुआ है और नई सरकार से क्षेत्रीय शांति वार्ताओं को गति मिलने की उम्मीद है।"
      ]
    },
    subStories: [
      {
        id: "videsh-us-fed-rate-hike-trump-pressure-dec11",
        category: "विदेश / अमेरिकी अर्थव्यवस्था",
        headline: "ट्रंप प्रशासन के दबाव के बावजूद अमेरिकी फेडरल रिजर्व ने बढ़ाई ब्याज दरें: 25 बेसिस प्वाइंट की बढ़ोतरी से वैश्विक बाजारों में हलचल",
        subhead: "महंगाई पर काबू पाने के लिए फेड का सख्त रुख बरकरार; वॉल स्ट्रीट से लेकर एशिया तक शेयर बाजारों में दबाव।",
        image: "/images/us_fed_rate_hike.jpg",
        author: "वाशिंगटन ब्यूरो (इंडिया टुडे)",
        date: "11 Dec 2026",
        paragraphs: [
          "वाशिंगटन — अमेरिकी फेडरल रिजर्व ने मुद्रास्फीति के खतरों का हवाला देते हुए ब्याज दरों में 25 आधार अंकों की बढ़ोतरी की है, जिससे डॉलर मजबूत हुआ है।"
        ]
      },
      {
        id: "videsh-jensen-huang-nvidia-1-dollar-salary-dec11",
        category: "विदेश / कॉर्पोरेट एवं टेक",
        headline: "एनवीडिया प्रमुख जेनसन हुआंग का बड़ा फैसला: 189 मिलियन डॉलर के स्टॉक विकल्प छोड़े, लेंगे केवल 1 डॉलर का प्रतीकात्मक वेतन",
        subhead: "एआई इंफ्रास्ट्रक्चर खर्च पर वैश्विक बहस के बीच निवेशकों का भरोसा बढ़ाने के लिए सीईओ का बड़ा कदम।",
        image: "/images/jensen_huang_nvidia.jpg",
        author: "सैन फ्रांसिस्को ब्यूरो",
        date: "11 Dec 2026",
        paragraphs: [
          "सैन फ्रांसिस्को — एनवीडिया के सीईओ जेनसन हुआंग ने कंपनी के दीर्घकालिक विकास के प्रति प्रतिबद्धता दिखाते हुए 189 मिलियन डॉलर के स्टॉक ऑप्शन त्याग दिए हैं।"
        ]
      },
      {
        id: "videsh-australia-tiktok-fine-under16-ban-dec11",
        category: "विदेश / टेक नियम",
        headline: "ऑस्ट्रेलिया में टिकटॉक पर 3.64 लाख ऑस्ट्रेलियाई डॉलर का जुर्माना: 16 वर्ष से कम उम्र के बच्चों पर प्रतिबंध नियमों के उल्लंघन पर कार्रवाई",
        subhead: "दस्तावेज साझा न करने पर ई-सेफ्टी नियामक का सख्त कदम; चीन ने ट्रंप-शी बैठक से पहले संतुलित व्यापार का दिया भरोसा।",
        image: "/images/tiktok_australia_fine.jpg",
        author: "कैनबरा/बीजिंग डेस्क",
        date: "11 Dec 2026",
        paragraphs: [
          "कैनबरा — ऑस्ट्रेलियाई नियामकों ने 16 साल से कम उम्र के उपयोगकर्ताओं पर प्रतिबंध लागू करने से जुड़े दस्तावेज न देने पर टिकटॉक पर भारी जुर्माना लगाया है।"
        ]
      }
    ]
  },
  {
    key: "khel",
    title: "खेल",
    leadStory: {
      id: "khel-harmanpreet-kaur-maiden-test-century-dec11",
      category: "खेल / महिला टेस्ट क्रिकेट",
      headline: "हरमनप्रीत कौर का ऐतिहासिक टेस्ट शतक (122*): तीनों फॉर्मेट में शतक जड़ने वाली दूसरी भारतीय; भारत ने 112 रनों की बढ़त बनाई",
      subhead: "ऋचा घोष (88) के साथ 160 रनों की रिकॉर्ड साझेदारी और स्मृति मंधाना के 95 रनों की बदौलत भारत का स्कोर 388/6।",
      image: "/images/harmanpreet_kaur_century.jpg",
      author: "क्रिकेट डेस्क / ग्केबेर्हा",
      date: "11 Dec 2026",
      paragraphs: [
        "ग्केबेर्हा — दक्षिण अफ्रीका के खिलाफ एकमात्र टेस्ट मैच के दूसरे दिन भारतीय महिला टीम ने 388/6 का विशाल स्कोर खड़ा कर लिया है। हरमनप्रीत कौर 122 रन बनाकर नाबाद हैं।",
        "ऋचा घोष और हरमनप्रीत के बीच हुई 160 रनों की साझेदारी महिला टेस्ट में भारत की ओर से छठे विकेट की सर्वश्रेष्ठ साझेदारी बन गई है।"
      ]
    },
    subStories: [
      {
        id: "khel-kohli-gambhir-vizag-odi-practice-dec11",
        category: "खेल / वनडे सीरीज",
        headline: "श्रीलंका के खिलाफ वनडे सीरीज से पहले विशाखापत्तनम में दिखी कोहली और कोच गौतम गंभीर की औपचारिक मुलाकात; 13 दिसंबर को पहला मैच",
        subhead: "गंभीर की प्रेस कॉन्फ्रेंस के बाद पहली बार सार्वजनिक रूप से मिले दोनों दिग्गज; शुभमन गिल संभालेंगे कमान, अर्शदीप 200 विकेट के करीब।",
        image: "/images/kohli_gambhir_odi.jpg",
        author: "विशाखापत्तनम ब्यूरो (इंडिया टुडे)",
        date: "11 Dec 2026",
        paragraphs: [
          "विशाखापत्तनम — 13 दिसंबर से शुरू हो रही श्रीलंका वनडे सीरीज के अभ्यास सत्र के दौरान विराट कोहली और मुख्य कोच गौतम गंभीर ने हाथ मिलाकर अभ्यास शुरू किया।"
        ]
      },
      {
        id: "khel-khelo-india-youth-games-2026-dec11",
        category: "खेल / राष्ट्रीय आयोजन",
        headline: "हैदराबाद में खेलो इंडिया यूथ गेम्स 2026 शुरू: 5,900 से अधिक खिलाड़ी 29 खेलों में आजमाएंगे हाथ",
        subhead: "केंद्रीय खेल मंत्री मनसुख मांडविया और सीएम रेवंत रेड्डी ने किया उद्घाटन; 22 दिसंबर तक चलेगा खेल महाकुंभ।",
        image: "/images/khelo_india_hyderabad.jpg",
        author: "हैदराबाद स्पोर्ट्स डेस्क",
        date: "11 Dec 2026",
        paragraphs: [
          "हैदराबाद — छह शहरों में आयोजित हो रहे इस आठवें संस्करण से देश को भविष्य के ओलंपिक चैंपियन मिलने की उम्मीद है।"
        ]
      },
      {
        id: "khel-gukesh-sindarov-world-chess-praise-dec11",
        category: "खेल / शतरंज",
        headline: "विश्व शतरंज चैंपियन जावोखिर सिंदारोव ने की डी. गुकेश के मानसिक धैर्य की सराहना; कहा- मुकाबला बेहद कड़ा था",
        subhead: "चैंपियनशिप के बाद भारतीय ग्रैंडमास्टर गुकेश की रणनीति और जुझारूपन की वैश्विक शतरंज जगत में हो रही है तारीफ।",
        image: "/images/gukesh_world_chess.jpg",
        author: "चेस रिपोर्टर (द हिंदू)",
        date: "11 Dec 2026",
        paragraphs: [
          "नई दिल्ली — विश्व शतरंज चैंपियनशिप जीतने के बाद सिंदारोव ने स्वीकार किया कि 20 वर्षीय गुकेश ने पूरे मुकाबले में जबरदस्त मानसिक मजबूती दिखाई।"
        ]
      }
    ]
  },
  {
    key: "vyapar",
    title: "व्यापार",
    leadStory: {
      id: "vyapar-sensex-nifty-recovery-us-fed-ipo-dec11",
      category: "व्यापार / शेयर बाजार",
      headline: "फेड के झटके से उबरा भारतीय बाजार: 600 अंकों की गिरावट के बाद सेंसेक्स 83,930 के करीब; एटमबर्ग और ओयो के IPO खुले",
      subhead: "रुपया 92.76 पर स्थिर; फार्मा और एफएमसीजी में खरीदारी, जबकि आईटी व मेटल शेयरों में दबाव।",
      image: "/images/sensex_nifty_bse.jpg",
      author: "मार्केट ब्यूरो / मुंबई",
      date: "11 Dec 2026",
      paragraphs: [
        "मुंबई — अमेरिकी फेडरल रिजर्व की ब्याज दर बढ़ोतरी के बाद शुरुआती गिरावट से उबरते हुए सेंसेक्स और निफ्टी ने निचले स्तरों से शानदार वापसी की।",
        "घरेलू और विदेशी संस्थागत निवेशकों की सक्रियता तथा 88-89 डॉलर के करीब नरम कच्चे तेल ने बाजार को सहारा दिया।"
      ]
    },
    subStories: [
      {
        id: "vyapar-adani-green-au-bank-mtar-tata-sons-dec11",
        category: "व्यापार / कॉर्पोरेट",
        headline: "एयू स्मॉल फाइनेंस बैंक ने QIP से जुटाए ₹6,000 करोड़; अडानी ग्रीन ने किया 25 साल का सौर-पवन ऊर्जा समझौता",
        subhead: "एमटीएआर टेक तेलंगाना में ₹1,000 करोड़ का निवेश करेगी; टाटा संस ने आरबीआई को 180 दिन में लिस्टिंग का दिया आश्वासन।",
        image: "/images/adani_green_tata_market.jpg",
        author: "कॉर्पोरेट डेस्क",
        date: "11 Dec 2026",
        paragraphs: [
          "मुंबई/हैदराबाद — कॉर्पोरेट जगत में आज बड़े सौदों की झड़ी रही। टीवीएस मोटर ने सिंगापुर इकाई के जरिए REDS में 50% हिस्सेदारी खरीदने का ऐलान किया है।"
        ]
      },
      {
        id: "vyapar-jensen-huang-nvidia-stock-options-dec11",
        category: "व्यापार / ग्लोबल टेक",
        headline: "एनवीडिया सीईओ जेनसन हुआंग ने छोड़े $189 मिलियन के स्टॉक ऑप्शन; केवल $1 के सालाना वेतन पर करेंगे काम",
        subhead: "एआई डेटा सेंटर निवेश और टेक शेयरों में करेक्शन के बीच निवेशकों का भरोसा मजबूत करने की पहल।",
        image: "/images/jensen_huang_nvidia.jpg",
        author: "ग्लोबल मार्केट डेस्क",
        date: "11 Dec 2026",
        paragraphs: [
          "न्यूयॉर्क — वॉल स्ट्रीट पर एआई इंफ्रास्ट्रक्चर लागत की चिंताओं के बीच हुआंग के इस कदम को सकारात्मक संकेत के रूप में देखा जा रहा है।"
        ]
      },
      {
        id: "vyapar-deloitte-ceo-ai-india-sovereignty-dec11",
        category: "व्यापार / एआई एवं रोजगार",
        headline: "डेलॉइट रिपोर्ट: 71% भारतीय सीईओ के लिए 'टेक संप्रभुता' सर्वोच्च प्राथमिकता; देश में एआई नौकरियों में 20% का उछाल",
        subhead: "गुजरात स्टार्टअप कॉन्क्लेव में स्पेसटेक और डिफेंस स्टार्टअप्स ने जुटाए ₹77.2 करोड़; पारंपरिक आईटी से आगे बढ़ रहा भारत।",
        image: "/images/pm_modi_prague_czech.jpg",
        author: "टेक इकोनॉमी डेस्क",
        date: "11 Dec 2026",
        paragraphs: [
          "नई दिल्ली/गांधीनगर — भारतीय कंपनियां अब बेसिक एआई उपयोग से आगे बढ़कर अपने स्वयं के डेटा और स्वामित्व वाले एआई मॉडल पर काम कर रही हैं।"
        ]
      }
    ]
  },
  {
    key: "vaichariki",
    title: "वैचारिकी",
    leadStory: {
      id: "vaichariki-india-czech-tech-diplomacy-dec11",
      category: "वैचारिकी / कूटनीति एवं संस्कृति",
      headline: "प्राग में कूटनीति और संस्कृति का संगम: क्वांटम सुरक्षा से लेकर 'ये दोस्ती' की धुन तक भारत की सॉफ्ट व हार्ड पावर",
      subhead: "यूरोप के केंद्र में रणनीतिक साझेदारी और इजरायल में नए नेतृत्व के साथ संतुलित संवाद भारत की परिपक्व विदेश नीति का प्रमाण है।",
      image: "/images/prague_orchestra_bollywood.jpg",
      author: "संपादकीय / अंतरराष्ट्रीय मामले",
      date: "11 Dec 2026",
      paragraphs: [
        "प्रधानमंत्री नरेंद्र मोदी की चेक गणराज्य यात्रा ने यह स्पष्ट कर दिया है कि आज की भारतीय कूटनीति केवल पारंपरिक व्यापार तक सीमित नहीं है, बल्कि इसमें क्वांटम कंप्यूटिंग, साइबर सुरक्षा, अंतरिक्ष और रक्षा सह-उत्पादन जैसी भविष्य की तकनीकें केंद्र में हैं।",
        "दूसरी ओर, प्राग में 45 सदस्यीय ऑर्केस्ट्रा द्वारा भारतीय फिल्म संगीत की प्रस्तुति यह दर्शाती है कि भारत की सांस्कृतिक सॉफ्ट पावर और लोकतांत्रिक विश्वसनीयता दुनिया भर में सेतु का काम कर रही है।"
      ]
    },
    subStories: [
      {
        id: "vaichariki-indiajoy-december-box-office-dec11",
        category: "वैचारिकी / मनोरंजन एवं एनीमेशन",
        headline: "हैदराबाद में 'इंडियाजॉय 2026' का रंग: वीएफएक्स, गेमिंग और एंटरटेनमेंट एआई से बदलता भारतीय सिनेमा का भविष्य",
        subhead: "दिसंबर बॉक्स ऑफिस पर बड़ी फिल्मों की टक्कर के बीच क्रिएटिव इकोनॉमी में भारत बन रहा है वैश्विक केंद्र।",
        image: "/images/prague_orchestra_bollywood.jpg",
        author: "कल्चर एवं सिनेमा डेस्क",
        date: "11 Dec 2026",
        paragraphs: [
          "हैदराबाद — भारत फ्यूचर सिटी में 7 से 13 दिसंबर तक चल रहे इंडियाजॉय फेस्टिवल ने गेमिंग, कॉमिक्स और एआई आधारित फिल्म निर्माण को नया मंच दिया है।"
        ]
      },
      {
        id: "vaichariki-harmanpreet-womens-cricket-era-dec11",
        category: "वैचारिकी / खेल दर्शन",
        headline: "हरमनप्रीत और ऋचा घोष की साझेदारी: भारतीय महिला टेस्ट क्रिकेट के नए स्वर्णिम युग की घोषणा",
        subhead: "दक्षिण अफ्रीका की धरती पर 160 रनों की रिकॉर्ड साझेदारी और तीनों फॉर्मेट में शतक भारतीय महिला क्रिकेट की बढ़ती गहराई का प्रतीक है।",
        image: "/images/harmanpreet_kaur_century.jpg",
        author: "खेल विश्लेषक",
        date: "11 Dec 2026",
        paragraphs: [
          "टेस्ट क्रिकेट की सबसे कठिन परीक्षा में हरमनप्रीत कौर और युवा ऋचा घोष का प्रदर्शन साबित करता है कि भारतीय महिला टीम अब हर प्रारूप में विश्व चैंपियन बनने का दम रखती है।"
        ]
      },
      {
        id: "vaichariki-cyclone-climate-preparedness-dec11",
        category: "वैचारिकी / पर्यावरण एवं आपदा",
        headline: "दिसंबर में चक्रवात 'कानी' की चेतावनी: बदलते समुद्री तापमान और तटीय आपदा प्रबंधन की चुनौतियां",
        subhead: "हिंद महासागर और अरब सागर में देर से बनने वाले चक्रवातों के बीच आईएमडी की सटीक पूर्व-चेतावनी प्रणाली बना रही है जीवनरक्षक कवच।",
        image: "/images/cyclone_kaani_imd.jpg",
        author: "पर्यावरण विशेषज्ञ",
        date: "11 Dec 2026",
        paragraphs: [
          "दक्षिण भारत के तटीय राज्यों में समय रहते जारी अलर्ट और एनडीआरएफ की तैनाती आधुनिक मौसम विज्ञान और प्रशासनिक तत्परता का सकारात्मक उदाहरण है।"
        ]
      }
    ]
  }
];

// Navbar category tabs in pure Hindi
const NAVBAR_CATEGORIES = [
  { key: "all", label: "होम" },
  { key: "desh", label: "देश" },
  { key: "videsh", label: "विदेश" },
  { key: "khel", label: "खेल" },
  { key: "vyapar", label: "व्यापार" },
  { key: "vaichariki", label: "वैचारिकी" },
  { key: "sehat", label: "सेहत" },
  { key: "explainer", label: "एक्सप्लेनर" },
];

export default function HindiNewsPortal() {
  const [activeCategoryKey, setActiveCategoryKey] = useState<string>("all");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [showScrollTop, setShowScrollTop] = useState(false);

  // In-Page Article Reader state (NO popup modal! Displays inline on the same page)
  const [activeArticle, setActiveArticle] = useState<StoryItem | null>(null);
  const [readingMode, setReadingMode] = useState<"full" | "summary">("full");
  const [linkCopied, setLinkCopied] = useState(false);

  // Scroll to Top visibility tracker
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Filter category sections according to active tab
  const filteredCategorySections = useMemo(() => {
    if (activeCategoryKey === "all") {
      return CATEGORY_SECTIONS;
    }
    return CATEGORY_SECTIONS.filter(
      (sec) =>
        sec.key === activeCategoryKey ||
        (activeCategoryKey === "explainer" && sec.key === "desh") ||
        (activeCategoryKey === "sehat" && sec.key === "desh")
    );
  }, [activeCategoryKey]);

  // Open article directly on the SAME PAGE (no popup modal)
  const openArticle = (story: StoryItem) => {
    setActiveArticle(story);
    setReadingMode("full");
    setLinkCopied(false);
    setTimeout(() => {
      const readerElem = document.getElementById("in-page-article-reader");
      if (readerElem) {
        readerElem.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 40);
  };

  const closeReader = () => {
    setActiveArticle(null);
  };

  const handleCopyLink = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setLinkCopied(true);
      setTimeout(() => setLinkCopied(false), 2000);
    }
  };

  const handleShareWhatsApp = () => {
    if (typeof window !== "undefined" && activeArticle) {
      const text = encodeURIComponent(`${activeArticle.headline} - ख़बरगणित: `);
      const url = encodeURIComponent(window.location.href);
      window.open(`https://api.whatsapp.com/send?text=${text}${url}`, "_blank");
    }
  };

  const handleShareX = () => {
    if (typeof window !== "undefined" && activeArticle) {
      const text = encodeURIComponent(`${activeArticle.headline} | ख़बरगणित`);
      const url = encodeURIComponent(window.location.href);
      window.open(`https://x.com/intent/tweet?text=${text}&url=${url}`, "_blank");
    }
  };

  const handleSearchSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/search?q=${encodeURIComponent(searchQuery.trim())}`;
    }
  };

  const scrollToSection = (key: string) => {
    setActiveCategoryKey(key);
    setMobileMenuOpen(false);
    if (key === "all") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const elem = document.getElementById(`section-${key}`);
    if (elem) {
      elem.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="min-h-screen bg-white text-black font-sans antialiased selection:bg-red-100 selection:text-black">
      
      {/* ── TOP HEADER / NAVBAR: PROMINENT VISIBLE LOGO & CLEAN HINDI TYPOGRAPHY ── */}
      <header className="sticky top-0 z-40 bg-white border-b border-stone-200 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-18 sm:h-22 md:h-24 flex items-center justify-between">
          
          {/* Mobile Left: Hamburger Menu Button */}
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="p-2 text-black hover:text-[#C13A08] transition-colors cursor-pointer rounded-lg hover:bg-stone-100"
              aria-label="मेन्यू खोलें"
            >
              <Menu size={28} />
            </button>
          </div>

          {/* Logo (Desktop Left / Mobile Centered) - PROMINENT, CRISP & FULLY VISIBLE */}
          <div className="flex items-center">
            <div
              onClick={() => scrollToSection("all")}
              className="cursor-pointer flex items-center py-1 group"
              title="ख़बरगणित - मुख्य पृष्ठ"
            >
              <Image
                src="/logo-hindi-clean.png"
                alt="ख़बरगणित"
                width={380}
                height={125}
                priority
                className="h-11 sm:h-14 md:h-16 w-auto object-contain transition-transform group-hover:scale-[1.02] drop-shadow-xs"
              />
            </div>
          </div>

          {/* Desktop Center: Categories in Modern Hindi Font (Noto Sans Devanagari) */}
          <nav className="hidden md:flex items-center space-x-6 lg:space-x-8 select-none">
            {NAVBAR_CATEGORIES.filter((c) => c.key !== "all").map((cat) => {
              const isSelected = activeCategoryKey === cat.key;
              return (
                <button
                  key={cat.key}
                  onClick={() => scrollToSection(cat.key)}
                  className={`text-[16px] lg:text-[17px] font-sans font-bold transition-all cursor-pointer py-1.5 ${
                    isSelected
                      ? "text-[#C13A08] border-b-3 border-[#C13A08]"
                      : "text-stone-800 hover:text-[#C13A08]"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </nav>

          {/* Desktop & Mobile Right: Social Links + Search Icon */}
          <div className="flex items-center space-x-2 sm:space-x-3.5">
            {/* Social Links (Hidden on small mobile) */}
            <div className="hidden sm:flex items-center space-x-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-stone-700 hover:text-blue-600 transition-colors p-1 font-bold text-sm"
                title="Facebook"
              >
                f
              </a>
              <a
                href="https://x.com/khabarGanit"
                target="_blank"
                rel="noopener noreferrer"
                className="text-stone-700 hover:text-black transition-colors p-1 font-bold text-sm"
                title="X"
              >
                𝕏
              </a>
              <a
                href="https://www.instagram.com/khabarganit?exln=MXhjMW04dWV5OG0zcg%3D%3D"
                target="_blank"
                rel="noopener noreferrer"
                className="text-stone-700 hover:text-pink-600 transition-colors p-1"
                title="Instagram"
              >
                <Image src="/social/instagram.png" alt="Instagram" width={16} height={16} className="object-contain" />
              </a>
              <a
                href="https://www.youtube.com/@KhabarGanit"
                target="_blank"
                rel="noopener noreferrer"
                className="text-stone-700 hover:text-red-600 transition-colors p-1"
                title="YouTube"
              >
                <Image src="/social/youtube.png" alt="YouTube" width={17} height={17} className="object-contain" />
              </a>
            </div>

            {/* Search Icon */}
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="p-2 text-stone-800 hover:text-[#C13A08] transition-colors cursor-pointer rounded-lg hover:bg-stone-100"
              aria-label="खोजें"
              title="समाचार खोजें"
            >
              <Search size={20} />
            </button>
          </div>
        </div>

        {/* ── EXPANDABLE SEARCH BAR ── */}
        {searchOpen && (
          <div className="border-t border-stone-200 bg-stone-50 px-4 py-3 animate-fadeIn">
            <form onSubmit={handleSearchSubmit} className="max-w-2xl mx-auto flex items-center gap-2">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ताज़ा ख़बरें खोजें (जैसे: कुलगाम, धोनी, चक्रवात अकवन, जेनसन हुआंग, सैफ)..."
                autoFocus
                className="flex-1 bg-white border border-stone-300 rounded-lg px-4 py-2.5 text-sm font-sans text-black placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-[#C13A08]"
              />
              <button
                type="submit"
                className="bg-[#C13A08] text-white px-5 py-2.5 rounded-lg text-sm font-bold hover:bg-black transition-colors cursor-pointer font-sans"
              >
                खोजें
              </button>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="p-2 text-stone-500 hover:text-black cursor-pointer"
              >
                <X size={20} />
              </button>
            </form>
          </div>
        )}
      </header>

      {/* ── MOBILE SLIDE-OUT DRAWER ── */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-xs transition-opacity"
            onClick={() => setMobileMenuOpen(false)}
          />

          {/* Drawer Content */}
          <div className="relative w-80 max-w-[85vw] bg-white text-black h-full shadow-2xl z-10 flex flex-col justify-between p-6">
            <div>
              {/* Header inside drawer */}
              <div className="flex items-center justify-between pb-4 border-b border-stone-200 mb-5">
                <Image
                  src="/logo-hindi-clean.png"
                  alt="ख़बरगणित"
                  width={200}
                  height={66}
                  className="h-10 w-auto object-contain"
                />
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1.5 rounded-full hover:bg-stone-100 text-stone-700"
                  aria-label="बंद करें"
                >
                  <X size={22} />
                </button>
              </div>

              {/* Hindi Categories in Drawer */}
              <nav className="flex flex-col space-y-1.5">
                {NAVBAR_CATEGORIES.map((cat) => (
                  <button
                    key={cat.key}
                    onClick={() => scrollToSection(cat.key)}
                    className={`text-left px-3.5 py-3 rounded-lg text-[17px] font-sans font-bold transition-colors ${
                      activeCategoryKey === cat.key
                        ? "bg-[#C13A08] text-white"
                        : "text-stone-800 hover:bg-stone-100 hover:text-[#C13A08]"
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </nav>
            </div>

            {/* Social links inside drawer */}
            <div className="pt-5 border-t border-stone-200">
              <span className="text-xs font-bold font-sans text-stone-500 uppercase tracking-wider block mb-3">
                हमें फ़ॉलो करें
              </span>
              <div className="flex items-center space-x-4">
                <a
                  href="https://www.youtube.com/@KhabarGanit"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 bg-stone-100 rounded-full hover:bg-red-50"
                  title="YouTube"
                >
                  <Image src="/social/youtube.png" alt="YouTube" width={20} height={20} />
                </a>
                <a
                  href="https://x.com/khabarGanit"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 bg-stone-100 rounded-full hover:bg-stone-200"
                  title="X"
                >
                  <Image src="/social/x.png" alt="X" width={18} height={18} />
                </a>
                <a
                  href="https://www.instagram.com/khabarganit?exln=MXhjMW04dWV5OG0zcg%3D%3D"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 bg-stone-100 rounded-full hover:bg-pink-50"
                  title="Instagram"
                >
                  <Image src="/social/instagram.png" alt="Instagram" width={18} height={18} />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── BREAKING NEWS TICKER (Pure Hindi - 30 Nov 2026) ── */}
      <div className="bg-stone-100 border-b border-stone-200 py-2 sm:py-2.5 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex items-center gap-3 overflow-hidden text-xs sm:text-sm font-sans">
          <span className="inline-flex items-center gap-1.5 bg-[#C13A08] text-white px-2.5 py-0.5 rounded-sm font-bold tracking-wide shrink-0">
            <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
            ताज़ा अपडेट
          </span>
          <div className="truncate text-stone-800 font-semibold">
            संसद का 4 दिवसीय विशेष सत्र शुरू: 132वां संविधान संशोधन और परिसीमन विधेयक पेश, लोकसभा में 50% सीटें बढ़ाने और 2029 से 33% महिला आरक्षण का प्रस्ताव • लद्दाख में सुबह 8:18 बजे 5.5 तीव्रता का तेज भूकंप, लेह और सियाचिन में झटके • स्पेन आम चुनाव: 8 साल बाद समाजवादी शासन का अंत, अल्बर्टो नुनेज फेइजो की पीपुल्स पार्टी को बहुमत • परिसीमन बिल पर डीएमके का समर्थन, तमिलनाडु की सीटें 2051 तक सुरक्षित • सऊदी अरब में पाकिस्तानी सेना की तैनाती • कैलिफोर्निया में 5.0 तीव्रता का भूकंप, लॉस एंजेलिस में 90 से अधिक आफ्टरशॉक्स
          </div>
        </div>
      </div>

      {/* ── MAIN CONTENT CONTAINER ── */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-5 sm:py-7">

        {/* ══════════════════════════════════════════════════════════════
            ✦ IN-PAGE ARTICLE READER (NO POPUP MODAL OVERLAY)
            Opens directly within the page flow when any story is clicked!
            Includes Full vs Brief toggle ("the full not the full").
           ══════════════════════════════════════════════════════════════ */}
        {activeArticle && (
          <section
            id="in-page-article-reader"
            className="mb-10 sm:mb-14 scroll-mt-28 bg-white border-2 border-[#C13A08]/40 rounded-2xl md:rounded-3xl shadow-xl overflow-hidden animate-fadeIn select-text"
          >
            {/* Top Reader Action Bar */}
            <div className="bg-stone-50 border-b border-stone-200 px-4 sm:px-8 py-3.5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#C13A08] animate-pulse shrink-0" />
                <span className="bg-[#C13A08] text-white text-[11px] sm:text-xs font-sans font-bold uppercase tracking-wider px-2.5 py-1 rounded-sm shadow-xs">
                  {activeArticle.category}
                </span>
                <span className="text-xs sm:text-sm font-sans font-semibold text-stone-600 hidden sm:inline">
                  ✦ विस्तृत समाचार वाचन (ऑन-पेज)
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                {/* Full vs Brief Toggle: Directly addresses "the full not the full" */}
                <div className="inline-flex rounded-lg border border-stone-300 p-0.5 bg-white text-xs font-sans font-semibold shadow-2xs">
                  <button
                    onClick={() => setReadingMode("full")}
                    className={`px-3 py-1 rounded-md transition-colors cursor-pointer ${
                      readingMode === "full"
                        ? "bg-[#C13A08] text-white"
                        : "text-stone-700 hover:text-black"
                    }`}
                  >
                    विस्तृत (Full)
                  </button>
                  <button
                    onClick={() => setReadingMode("summary")}
                    className={`px-3 py-1 rounded-md transition-colors cursor-pointer ${
                      readingMode === "summary"
                        ? "bg-[#C13A08] text-white"
                        : "text-stone-700 hover:text-black"
                    }`}
                  >
                    संक्षिप्त (Brief)
                  </button>
                </div>

                {/* Close Reader Button */}
                <button
                  onClick={closeReader}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-stone-200 hover:bg-stone-900 hover:text-white rounded-lg text-xs font-sans font-bold text-stone-800 transition-colors cursor-pointer"
                  title="वाचन समाप्त करें (मुख्य सूची पर लौटें)"
                >
                  <X size={15} />
                  <span>बंद करें</span>
                </button>
              </div>
            </div>

            {/* Reader Content Body */}
            <div className="p-5 sm:p-8 md:p-11 max-w-4xl mx-auto">
              
              {/* Category & Status */}
              <div className="flex items-center gap-2 mb-2 select-none">
                <span className="text-xs font-sans font-bold uppercase tracking-wider text-[#C13A08]">
                  {activeArticle.category}
                </span>
                <span className="text-stone-400">•</span>
                <span className="text-xs font-sans text-stone-500 font-medium">ख़बरगणित विशेष बुलेटिन</span>
              </div>

              {/* Bold Hindi Headline */}
              <h1 className="font-sans font-black text-2xl sm:text-3xl md:text-4xl text-black leading-snug tracking-tight mb-4">
                {activeArticle.headline}
              </h1>

              {/* Subhead / Lead */}
              {activeArticle.subhead && (
                <p className="font-sans font-medium text-base sm:text-lg text-stone-700 leading-relaxed mb-6 border-l-4 border-[#C13A08] pl-4 py-1 bg-stone-50/70 rounded-r">
                  {activeArticle.subhead}
                </p>
              )}

              {/* Byline and Published Date */}
              <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-xs sm:text-sm font-sans text-stone-500 pb-5 mb-6 border-b border-stone-200">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-[#C13A08] text-white flex items-center justify-center font-bold text-xs">
                    {activeArticle.author[0]}
                  </span>
                  <span className="font-bold text-stone-900">By {activeArticle.author}</span>
                </div>
                <span>•</span>
                <span>⏱ {activeArticle.date}</span>
                <span>•</span>
                <span className="text-stone-600 font-medium">3 मिनट का वाचन</span>
              </div>

              {/* Real Editorial Image */}
              <div className="relative aspect-[16/9] w-full rounded-xl sm:rounded-2xl overflow-hidden mb-8 bg-stone-100 shadow-sm border border-stone-200">
                <Image
                  src={activeArticle.image}
                  alt={activeArticle.headline}
                  fill
                  unoptimized={true}
                  priority
                  className="object-cover"
                />
              </div>

              {/* Article Paragraphs in Modern Hindi Typography */}
              <div className="text-stone-900 font-sans space-y-5 text-base sm:text-[19px] leading-relaxed">
                {readingMode === "full" ? (
                  (activeArticle.paragraphs && activeArticle.paragraphs.length > 0
                    ? activeArticle.paragraphs
                    : [
                        activeArticle.subhead || activeArticle.headline,
                        "उच्च प्रशासनिक सूत्रों और संबंधित विभागों ने इस विषय पर विस्तृत दिशा-निर्देश जारी किए हैं।",
                        "जनहित एवं नीतिगत पारदर्शिता को सुनिश्चित करने के लिए सभी संबंधित एजेंसियां लगातार निगरानी बनाए हुए हैं।"
                      ]
                  ).map((para, idx) => (
                    <p
                      key={idx}
                      className={
                        idx === 0
                          ? "font-semibold text-stone-950 text-lg sm:text-xl leading-relaxed"
                          : "text-stone-800 leading-relaxed"
                      }
                    >
                      {para}
                    </p>
                  ))
                ) : (
                  <div className="bg-stone-50 p-5 rounded-xl border border-stone-200">
                    <span className="text-xs font-bold text-[#C13A08] uppercase tracking-wider block mb-2">
                      मुख्य अंश (Summary)
                    </span>
                    <p className="font-semibold text-stone-950 text-lg leading-relaxed">
                      {activeArticle.subhead || activeArticle.paragraphs?.[0] || activeArticle.headline}
                    </p>
                    {activeArticle.paragraphs?.[1] && (
                      <p className="mt-3 text-stone-700 text-base leading-relaxed">
                        {activeArticle.paragraphs[1]}
                      </p>
                    )}
                  </div>
                )}
              </div>

              {/* Share Bar & Bottom Close Action */}
              <div className="mt-10 pt-6 border-t border-stone-200 flex flex-wrap items-center justify-between gap-4 select-none">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-sans font-bold text-stone-600 uppercase tracking-wide mr-1">
                    शेयर करें:
                  </span>
                  
                  {/* WhatsApp */}
                  <button
                    onClick={handleShareWhatsApp}
                    className="flex items-center gap-1.5 bg-[#25D366] text-white text-xs font-bold px-3 py-1.5 rounded-lg hover:opacity-90 transition-opacity cursor-pointer shadow-2xs"
                  >
                    <Share2 size={13} /> WhatsApp
                  </button>

                  {/* 𝕏 / Twitter */}
                  <button
                    onClick={handleShareX}
                    className="flex items-center gap-1.5 bg-black text-white text-xs font-bold px-3 py-1.5 rounded-lg hover:opacity-90 transition-opacity cursor-pointer shadow-2xs"
                  >
                    𝕏 पोस्ट
                  </button>

                  {/* Copy Link */}
                  <button
                    onClick={handleCopyLink}
                    className="flex items-center gap-1.5 bg-stone-100 hover:bg-stone-200 text-stone-800 text-xs font-bold px-3 py-1.5 rounded-lg transition-colors cursor-pointer border border-stone-300"
                  >
                    {linkCopied ? (
                      <>
                        <Check size={13} className="text-green-600" /> कॉपी हो गया!
                      </>
                    ) : (
                      <>
                        <Copy size={13} /> लिंक कॉपी करें
                      </>
                    )}
                  </button>
                </div>

                {/* Bottom Close Button */}
                <button
                  onClick={closeReader}
                  className="px-5 py-2.5 bg-[#C13A08] hover:bg-black text-white text-xs sm:text-sm font-sans font-bold rounded-lg shadow-sm transition-colors cursor-pointer"
                >
                  ✕ वाचन समाप्त करें / मुख्य सूची पर जाएं
                </button>
              </div>

            </div>
          </section>
        )}

        {/* ══════════════════════════════════════════════════════════════
            1. HERO SECTION: LARGE 21:9 / 16:9 BANNER WITH FROSTED CARD
            (Special Parliament Session: Delimitation Bill - 30 Nov 2026)
           ══════════════════════════════════════════════════════════════ */}
        <section className="mb-8 sm:mb-12">
          <div
            onClick={() => openArticle(HERO_STORY)}
            className={`group relative w-full aspect-[16/10] sm:aspect-[16/9] md:aspect-[21/9] max-h-[480px] rounded-2xl md:rounded-3xl overflow-hidden shadow-lg bg-stone-100 cursor-pointer transition-all duration-300 ${
              activeArticle?.id === HERO_STORY.id ? "ring-3 ring-[#C13A08]" : ""
            }`}
          >
            {/* Real Editorial Photo */}
            <Image
              src={HERO_STORY.image}
              alt={HERO_STORY.headline}
              fill
              priority
              unoptimized={true}
              className="object-cover group-hover:scale-[1.02] transition-transform duration-700"
            />

            {/* Dark Frosted Glass Overlay Card at bottom-center */}
            <div className="absolute bottom-3 sm:bottom-6 left-1/2 -translate-x-1/2 w-[94%] sm:w-[85%] md:w-[72%] max-w-3xl bg-black/75 backdrop-blur-md rounded-xl sm:rounded-2xl p-4 sm:p-6 text-center border border-white/10 shadow-2xl transition-all duration-300 group-hover:bg-black/85">
              
              {/* Red Category Badge */}
              <span className="inline-block bg-[#C13A08] text-white text-[11px] sm:text-xs font-sans font-bold uppercase tracking-wide px-3 py-1 rounded-sm mb-2.5 shadow-xs">
                {HERO_STORY.category}
              </span>

              {/* Bold Hindi Headline in Modern Typography */}
              <h1 className="font-sans font-black text-lg sm:text-2xl md:text-[28px] text-white leading-snug sm:leading-tight mb-2.5 hover:text-red-400 transition-colors">
                {HERO_STORY.headline}
              </h1>

              {/* Byline */}
              <div className="text-[11px] sm:text-xs font-sans text-stone-300 flex items-center justify-center gap-2 tracking-wide">
                <span className="font-semibold">By {HERO_STORY.author}</span>
                <span>•</span>
                <span className="flex items-center gap-1 font-medium">⏱ {HERO_STORY.date}</span>
              </div>
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════════
            2. TOP STORIES GRID: 6 HIGH-IMPACT STORIES (30 Nov 2026)
           ══════════════════════════════════════════════════════════════ */}
        <section className="mb-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {TOP_STORIES.map((story) => (
              <article
                key={story.id}
                onClick={() => openArticle(story)}
                className={`flex flex-col cursor-pointer group transition-all duration-300 ${
                  activeArticle?.id === story.id
                    ? "ring-2 ring-[#C13A08] p-2 rounded-2xl bg-red-50/20"
                    : ""
                }`}
              >
                {/* Image Container with rounded corners & bottom-left red badge */}
                <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden bg-stone-100 shadow-sm group-hover:shadow-md transition-shadow">
                  <Image
                    src={story.image}
                    alt={story.headline}
                    fill
                    unoptimized={true}
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  />
                  {/* Category Badge Overlaid on bottom-left of image */}
                  <span className="absolute bottom-2.5 left-2.5 bg-[#C13A08] text-white text-[11px] font-sans font-bold px-2.5 py-0.5 rounded-sm uppercase tracking-wide shadow">
                    {story.category}
                  </span>
                </div>

                {/* Bold Hindi Headline in Crisp Font */}
                <h3 className="font-sans font-bold text-[17px] sm:text-[18px] text-stone-900 mt-3.5 leading-snug group-hover:text-[#C13A08] transition-colors line-clamp-3">
                  {story.headline}
                </h3>

                {/* Byline */}
                <div className="text-[12px] font-sans text-stone-500 mt-2 flex items-center gap-2">
                  <span className="font-semibold">By {story.author}</span>
                  <span>•</span>
                  <span>⏱ {story.date}</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════════
            3. CATEGORY SECTIONS (देश, विदेश, खेल, व्यापार, वैचारिकी)
           ══════════════════════════════════════════════════════════════ */}
        {filteredCategorySections.map((section) => (
          <section key={section.key} id={`section-${section.key}`} className="mb-14 sm:mb-16 scroll-mt-24">
            
            {/* Section Divider: ────── श्रेणी ────── */}
            <div className="flex items-center justify-center my-8 sm:my-12">
              <div className="flex-1 max-w-[120px] sm:max-w-[220px] h-[1.5px] bg-[#C13A08]/40" />
              <h2 className="px-6 text-2xl sm:text-3xl font-sans font-black text-[#C13A08] tracking-normal">
                {section.title}
              </h2>
              <div className="flex-1 max-w-[120px] sm:max-w-[220px] h-[1.5px] bg-[#C13A08]/40" />
            </div>

            {/* Featured Lead Banner for Category */}
            <div
              onClick={() => openArticle(section.leadStory)}
              className={`group relative w-full aspect-[16/10] sm:aspect-[16/9] md:aspect-[21/9] max-h-[440px] rounded-2xl md:rounded-3xl overflow-hidden shadow-lg bg-stone-100 cursor-pointer mb-8 transition-all duration-300 ${
                activeArticle?.id === section.leadStory.id ? "ring-3 ring-[#C13A08]" : ""
              }`}
            >
              <Image
                src={section.leadStory.image}
                alt={section.leadStory.headline}
                fill
                unoptimized={true}
                className="object-cover group-hover:scale-[1.02] transition-transform duration-700"
              />

              {/* Overlaid Dark Frosted Card at Bottom */}
              <div className="absolute bottom-3 sm:bottom-6 left-1/2 -translate-x-1/2 w-[94%] sm:w-[85%] md:w-[72%] max-w-3xl bg-black/75 backdrop-blur-md rounded-xl sm:rounded-2xl p-4 sm:p-6 text-center border border-white/10 shadow-2xl transition-all duration-300 group-hover:bg-black/85">
                <h3 className="font-sans font-black text-lg sm:text-2xl md:text-[24px] text-white leading-snug sm:leading-tight mb-2 hover:text-red-400 transition-colors">
                  {section.leadStory.headline}
                </h3>
                <div className="text-[11px] sm:text-xs font-sans text-stone-300 flex items-center justify-center gap-2 tracking-wide">
                  <span className="font-semibold">By {section.leadStory.author}</span>
                  <span>•</span>
                  <span>⏱ {section.leadStory.date}</span>
                </div>
              </div>
            </div>

            {/* 3-Column Sub-articles below Lead Banner */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {section.subStories.map((story) => (
                <article
                  key={story.id}
                  onClick={() => openArticle(story)}
                  className={`flex flex-col cursor-pointer group transition-all duration-300 ${
                    activeArticle?.id === story.id
                      ? "ring-2 ring-[#C13A08] p-2 rounded-2xl bg-red-50/20"
                      : ""
                  }`}
                >
                  {/* Rounded image with category badge */}
                  <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden bg-stone-100 shadow-sm group-hover:shadow-md transition-shadow">
                    <Image
                      src={story.image}
                      alt={story.headline}
                      fill
                      unoptimized={true}
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    />
                    <span className="absolute bottom-2.5 left-2.5 bg-[#C13A08] text-white text-[11px] font-sans font-bold px-2.5 py-0.5 rounded-sm uppercase tracking-wide shadow">
                      {story.category}
                    </span>
                  </div>

                  {/* Headline */}
                  <h4 className="font-sans font-bold text-[17px] sm:text-[18px] text-stone-900 mt-3.5 leading-snug group-hover:text-[#C13A08] transition-colors line-clamp-3">
                    {story.headline}
                  </h4>

                  {/* Byline */}
                  <div className="text-[12px] font-sans text-stone-500 mt-2 flex items-center gap-2">
                    <span className="font-semibold">By {story.author}</span>
                    <span>•</span>
                    <span>⏱ {story.date}</span>
                  </div>
                </article>
              ))}
            </div>
          </section>
        ))}

      </main>

      {/* ── FLOATING SCROLL TO TOP BUTTON ── */}
      {showScrollTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-6 right-6 z-50 bg-[#C13A08] text-white p-3.5 rounded-lg shadow-xl hover:bg-black transition-all hover:scale-105 active:scale-95 cursor-pointer"
          title="वापस ऊपर जाएं"
          aria-label="वापस ऊपर जाएं"
        >
          <ChevronUp size={24} />
        </button>
      )}

      {/* ── FOOTER: CLEAN BRANDED WITH PROMINENT LOGO & CRISP TYPOGRAPHY ── */}
      <footer className="mt-16 border-t border-stone-200 bg-stone-50 py-12 select-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col items-center text-center">
          
          {/* Prominent Footer Logo */}
          <div
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="cursor-pointer mb-4"
            title="ख़बरगणित"
          >
            <Image
              src="/logo-hindi-clean.png"
              alt="ख़बरगणित"
              width={340}
              height={112}
              className="h-12 sm:h-14 md:h-16 w-auto object-contain mx-auto"
            />
          </div>

          {/* Tagline in Clean Font */}
          <p className="text-sm sm:text-base font-sans text-stone-600 mb-6 font-medium">
            हर ख़बर की कहानी, आँकड़ों की ज़ुबानी — भारत का प्रमुख डेटा-संचालित डिजिटल समाचार मंच
          </p>

          {/* Social Links */}
          <div className="flex items-center justify-center space-x-7 mb-7">
            <a
              href="https://www.youtube.com/@KhabarGanit"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-stone-700 hover:text-red-600 text-sm font-sans font-bold"
            >
              <Image src="/social/youtube.png" alt="YouTube" width={20} height={20} />
              <span>YouTube</span>
            </a>
            <a
              href="https://x.com/khabarGanit"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-stone-700 hover:text-black text-sm font-sans font-bold"
            >
              <Image src="/social/x.png" alt="X" width={18} height={18} />
              <span>𝕏 (Twitter)</span>
            </a>
            <a
              href="https://www.instagram.com/khabarganit?exln=MXhjMW04dWV5OG0zcg%3D%3D"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-stone-700 hover:text-pink-600 text-sm font-sans font-bold"
            >
              <Image src="/social/instagram.png" alt="Instagram" width={18} height={18} />
              <span>Instagram</span>
            </a>
            <a
              href="https://khabarganit.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-stone-700 hover:text-blue-600 text-sm font-sans font-bold"
            >
              <Image src="/social/google.png" alt="Website" width={18} height={18} />
              <span>khabarganit.com</span>
            </a>
          </div>

          {/* Copyright */}
          <p className="text-xs sm:text-sm font-sans text-stone-500">
            © 2026 ख़बरगणित (KhabarGanit). सर्वाधिकार सुरक्षित।
          </p>
        </div>
      </footer>

    </div>
  );
}
