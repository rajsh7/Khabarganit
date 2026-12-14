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

// ── 1. HERO LEAD STORY: PM MODI AT G20 SUMMIT IN MIAMI (14 Dec 2026) ──
const HERO_STORY: StoryItem = {
  id: "hero-pm-modi-g20-miami-summit-dec14",
  category: "देश / जी20 शिखर सम्मेलन",
  headline: "मियामी में जी20 शिखर सम्मेलन का आगाज: पीएम मोदी ने जर्मन चांसलर मर्ज़, यूके पीएम बर्नहम, सुंदर पिचाई और टिम कुक से की बड़ी मुलाकातें",
  subhead: "किफायती वित्त, एआई तकनीक, खाद्य व ऊर्जा सुरक्षा पर भारत का जोर; भारत-अमेरिका व्यापार समझौते की उम्मीदों के बीच जर्मनी के साथ 10 साल का रणनीतिक रोडमैप।",
  image: "/images/pm_modi_g20_miami.jpg",
  author: "कूटनीतिक ब्यूरो / मियामी-नई दिल्ली (द हिंदू/पीआईबी)",
  date: "14 Dec 2026",
  paragraphs: [
    "मियामी/नई दिल्ली — प्रधानमंत्री नरेंद्र मोदी सोमवार 14 दिसंबर को अमेरिका के मियामी (ट्रंप नेशनल डोराल) में आयोजित दो दिवसीय जी20 लीडर्स समिट में भाग लेने पहुंचे। सम्मेलन के पहले दिन पीएम मोदी ने ग्लोबल साउथ के हितों को केंद्र में रखते हुए किफायती जलवायु वित्त, तकनीक तक समान पहुंच, खाद्य सुरक्षा और वैश्विक ऊर्जा सहयोग पर भारत का पक्ष मजबूती से रखा।",
    "शिखर सम्मेलन से इतर पीएम मोदी ने जर्मनी के चांसलर फ्रेडरिक मर्ज़ के साथ महत्वपूर्ण द्विपक्षीय बैठक की। दोनों नेताओं ने भारत-जर्मनी रणनीतिक साझेदारी के अगले दशक के लिए एक महत्वाकांक्षी रोडमैप पर चर्चा की, जिसमें स्वच्छ ऊर्जा, कौशल विकास और रक्षा सहयोग शामिल हैं। इसके साथ ही पीएम मोदी ने ब्रिटेन के प्रधानमंत्री एंडी बर्नहम से भी मुलाकात कर व्यापारिक रिश्तों को गति देने पर बात की।",
    "प्रौद्योगिकी और निवेश के मोर्चे पर प्रधानमंत्री मोदी ने एप्पल के एग्जीक्यूटिव चेयरमैन टिम कुक और गूगल के सीईओ सुंदर पिचाई से अलग-अलग मुलाकात की। सुंदर पिचाई के साथ बातचीत में भारत में एआई इंफ्रास्ट्रक्चर निवेश बढ़ाने, स्थानीय हार्डवेयर निर्माण तथा कृषि, स्वास्थ्य और क्षेत्रीय भाषाओं (प्रोजेक्ट वाणी व भाषिनी) के लिए एआई टूल्स के विस्तार पर सहमति बनी।",
    "राजनयिक सूत्रों के अनुसार, मियामी समिट के दौरान भारत और अमेरिका के बीच बहुप्रतीक्षित द्विपक्षीय व्यापार समझौते (Trade Deal) को लेकर भी सकारात्मक संकेत मिले हैं। कनाडा के साथ सीईपीए (CEPA) वार्ता पूरी होने और चेक गणराज्य के साथ रणनीतिक साझेदारी के बाद अब अमेरिका के साथ व्यापारिक बाधाएं दूर होने की उम्मीद बढ़ गई है।",
    "विदेश मंत्रालय और पीआईबी के अनुसार, जी20 के मंच पर भारत ने एक बार फिर डिजिटल पब्लिक इंफ्रास्ट्रक्चर (DPI) और सतत विकास मॉडल को वैश्विक समाधान के रूप में प्रस्तुत किया है, जिसे विकसित और विकासशील दोनों देशों का समर्थन मिल रहा है।"
  ]
};

// ── 2. TOP STORIES GRID: 6 HIGH-IMPACT STORIES (14 Dec 2026) ──
const TOP_STORIES: StoryItem[] = [
  {
    id: "top-kohli-56th-odi-century-sl-wins-1st-odi-dec14",
    category: "खेल / भारत बनाम श्रीलंका",
    headline: "विराट कोहली का ऐतिहासिक 56वां वनडे शतक (136 रन), रोहित ने भी जड़ा सैकड़ा; फिर भी श्रीलंका ने 341 रनों का लक्ष्य भेदकर 6 विकेट से जीता पहला वनडे",
    subhead: "विशाखापत्तनम में कोहली और रोहित शर्मा (116) के शतकों के बावजूद कुसल मेंडिस (123) व पवन रत्नायके (119) ने भारत से छीनी जीत; दूसरा वनडे 16 को बेंगलुरु में।",
    image: "/images/kohli_gambhir_odi.jpg",
    author: "खेल ब्यूरो / विशाखापत्तनम (डीडी न्यूज़)",
    date: "14 Dec 2026",
    paragraphs: [
      "विशाखापत्तनम — भारत और श्रीलंका के बीच तीन मैचों की वनडे सीरीज के पहले मुकाबले में रविवार रात रनों की बारिश के बीच बड़ा उलटफेर देखने को मिला। स्टार बल्लेबाज विराट कोहली ने मात्र 96 गेंदों में 136 रनों की तूफानी पारी खेलकर अपना रिकॉर्ड 56वां वनडे शतक (और 87वां अंतरराष्ट्रीय शतक) जड़ दिया, जबकि रोहित शर्मा ने भी 116 रनों की शानदार शतकीय पारी खेली।",
      "कोहली और रोहित की इस ऐतिहासिक बल्लेबाजी की बदौलत भारतीय टीम ने पहले बल्लेबाजी करते हुए 340 रनों का विशाल स्कोर खड़ा किया। हालांकि, भारतीय गेंदबाज इस बड़े लक्ष्य का बचाव करने में नाकाम रहे और श्रीलंकाई बल्लेबाजों ने आक्रामक रुख अपनाते हुए 42.1 ओवर में ही 4 विकेट खोकर 341 रनों का लक्ष्य हासिल कर लिया।",
      "श्रीलंका की इस ऐतिहासिक 6 विकेट की जीत के नायक कप्तान कुसल मेंडिस (123 रन) और पवन रत्नायके (119 रन) रहे, जिन्होंने भारतीय तेज और स्पिन आक्रमण पर जमकर प्रहार किया। इस जीत के साथ श्रीलंका ने सीरीज में 1-0 की बढ़त बना ली है। अब सीरीज का दूसरा वनडे 16 दिसंबर को बेंगलुरु के एम. चिन्नास्वामी स्टेडियम में खेला जाएगा।"
    ]
  },
  {
    id: "top-china-gansu-ningxia-earthquake-39-dead-dec14",
    category: "अंतर्राष्ट्रीय / प्राकृतिक आपदा",
    headline: "उत्तर-पश्चिम चीन में भीषण भूकंप से तबाही: गांसू और निंग्शिया में 39 लोगों की मौत; मलबे में दबे लोगों को निकालने के लिए रेस्क्यू ऑपरेशन जारी",
    subhead: "गांसू प्रांत में 37 और पड़ोसी निंग्शिया क्षेत्र में 2 लोगों की गई जान; सैकड़ों इमारतें क्षतिग्रस्त, कड़ाके की ठंड में राहत कार्य में मुश्किलें।",
    image: "/images/china_gansu_earthquake.jpg",
    author: "बीजिंग ब्यूरो / द हिंदू",
    date: "14 Dec 2026",
    paragraphs: [
      "बीजिंग — उत्तर-पश्चिम चीन में सोमवार 14 दिसंबर की सुबह आए शक्तिशाली भूकंप ने भारी तबाही मचा दी है। सरकारी मीडिया के अनुसार, इस प्राकृतिक आपदा में अब तक कम से कम 39 लोगों की मौत की पुष्टि हो चुकी है, जबकि दर्जनों लोग घायल हुए हैं।",
      "प्रभावित क्षेत्रों में सबसे ज्यादा नुकसान गांसू प्रांत में हुआ है, जहां 37 लोगों की जान चली गई। इसके अलावा पड़ोसी निंग्शिया स्वायत्त क्षेत्र में भी 2 लोगों की मौत हुई है। भूकंप के तेज झटकों से कई रिहायशी इमारतें और ग्रामीण घर जमींदोज हो गए हैं।",
      "आपातकालीन बचाव दल और चीनी सेना के जवान मलबे के नीचे दबे संभावित जीवित लोगों की तलाश में लगातार जुटे हुए हैं। हालांकि पहाड़ी इलाके में कड़ाके की सर्दी और बिजली-संचार लाइनों के टूटने से राहत एवं बचाव कार्यों में भारी कठिनाइयों का सामना करना पड़ रहा है।"
    ]
  },
  {
    id: "top-strait-of-hormuz-mines-oil-tankers-mq9-drone-dec14",
    category: "अंतर्राष्ट्रीय / पश्चिम एशिया",
    headline: "होर्मुज जलडमरूमध्य में भारी तनाव: नौसैनिक सुरंगों से टकराए कई तेल टैंकर, ईरान ने अमेरिकी MQ-9 ड्रोन मार गिराने का किया दावा",
    subhead: "आईआरजीसी के मुताबिक टैंकरों में लगी आग; समुद्री व्यापार मार्ग पर बढ़ा संकट, ईरान-अमेरिका के बीच सैन्य टकराव की आशंका।",
    image: "/images/hormuz_mq9_drone_tanker.jpg",
    author: "पश्चिम एशिया ब्यूरो / तेहरान",
    date: "14 Dec 2026",
    paragraphs: [
      "तेहरान/दुबई — फारस की खाड़ी और रणनीतिक रूप से बेहद अहम होर्मुज जलडमरूमध्य (Strait of Hormuz) में सोमवार 14 दिसंबर को सैन्य तनाव चरम पर पहुंच गया। ईरान के इस्लामिक रिवोल्यूशनरी गार्ड कॉर्प्स (IRGC) ने दावा किया है कि जलडमरूमध्य में कई तेल टैंकर समुद्री बारूदी सुरंगों (Naval Mines) से टकरा गए, जिससे उन पर आग लग गई।",
      "इसी घटनाक्रम के साथ ईरानी सैन्य बलों ने यह भी घोषणा की है कि उन्होंने क्षेत्र में उड़ान भर रहे एक और अमेरिकी MQ-9 रीपर ड्रोन को मार गिराया है। इन घटनाओं से अंतरराष्ट्रीय समुद्री शिपिंग लेन और ऊर्जा सुरक्षा को लेकर गंभीर चिंताएं फिर से गहरा गई हैं।",
      "दूसरी ओर, कूटनीतिक मोर्चे पर ईरान के विदेश मंत्री अब्बास अराघची ने लीबिया की प्रेसिडेंशियल काउंसिल के अध्यक्ष मोहम्मद यूनिस अल-मेनफी से मुलाकात कर क्षेत्रीय संप्रभुता पर जोर दिया, जबकि इजरायल के नए विदेश मंत्री यायर लापिद ने राजनयिक समुदाय को संबोधित करते हुए नागरिकों की सुरक्षा और जवाबदेही को प्राथमिकता बताया।"
    ]
  },
  {
    id: "top-stock-market-63-percent-red-india-canada-textile-dec14",
    category: "व्यापार / शेयर बाजार",
    headline: "शेयर बाजार विश्लेषण 2026: देश के 63% सक्रिय शेयर नुकसान में; भारत-कनाडा व्यापार समझौते से टेक्सटाइल शेयरों में उछाल, ब्लैक बॉक्स को ₹5,000 करोड़ का ऑर्डर",
    subhead: "सेंसेक्स-निफ्टी शुरुआती बढ़त के बाद सीमित दायरे में; नवंबर महंगाई (CPI-WPI) के आंकड़ों पर बाजार की नजर, कच्चा तेल $85 के करीब।",
    image: "/images/india_canada_textile_market.jpg",
    author: "मार्केट ब्यूरो / मुंबई (ईटी-फाइनेंशियल एक्सप्रेस)",
    date: "14 Dec 2026",
    paragraphs: [
      "मुंबई — सोमवार 14 दिसंबर को भारतीय शेयर बाजार मजबूत वैश्विक संकेतों के बीच हरे निशान में खुला, लेकिन मुनाफावसूली के चलते सेंसेक्स और निफ्टी जल्द ही सीमित दायरे में आ गए। निफ्टी 25,900 से 26,000 के महत्वपूर्ण स्तर के आसपास मजबूती बनाने की कोशिश कर रहा है। फार्मा, हेल्थकेयर और मेटल शेयरों में खरीदारी रही, जबकि पीएसयू बैंक और ऑटो शेयरों पर दबाव देखा गया।",
      "इस बीच, आज जारी एक प्रमुख ईयर-एंड बाजार रिपोर्ट में चौंकाने वाला तथ्य सामने आया है कि वर्ष 2026 में भारत के लगभग 63 प्रतिशत सक्रिय रूप से कारोबार करने वाले शेयर (4,610 में से 2,893 शेयर) लाल निशान में बंद होने की राह पर हैं, हालांकि लार्ज-कैप शेयरों के दम पर मुख्य सूचकांक संभले हुए हैं।",
      "सकारात्मक खबरों में, भारत-कनाडा व्यापक आर्थिक साझेदारी समझौते (CEPA) की वार्ता सफलतापूर्वक पूरी होने की रिपोर्ट के बाद अरविंद, गोकलदास एक्सपोर्ट्स, वेलस्पन और वर्धमान जैसे टेक्सटाइल शेयरों में जोरदार रैली देखने को मिली। वहीं डेटा सेंटर प्रोजेक्ट के लिए ब्लैक बॉक्स को 500 मिलियन डॉलर (₹5,000 करोड़+) का सबसे बड़ा ऑर्डर मिला है। ब्रेंट क्रूड $85-$86 प्रति बैरल पर नरम है और रुपया 92.25 पर मजबूत हुआ है।"
    ]
  },
  {
    id: "top-india-invites-sri-lanka-president-republic-day-2027-dec14",
    category: "देश / विदेश नीति",
    headline: "गणतंत्र दिवस 2027 के लिए भारत का बड़ा कूटनीतिक कदम: श्रीलंका के राष्ट्रपति अनुरा कुमारा दिसानायके होंगे मुख्य अतिथि",
    subhead: "भारत ने आधिकारिक रूप से भेजा निमंत्रण; 'नेबरहुड फर्स्ट' नीति के तहत हिंद महासागर में पड़ोसी संबंधों को मिलेगी नई मजबूती।",
    image: "/images/dissanayake_sri_lanka.jpg",
    author: "कूटनीतिक संवाददाता / नई दिल्ली (इंडियन एक्सप्रेस)",
    date: "14 Dec 2026",
    paragraphs: [
      "नई दिल्ली — भारत ने आगामी 26 जनवरी 2027 के गणतंत्र दिवस समारोह के लिए श्रीलंका के राष्ट्रपति अनुरा कुमारा दिसानायके को मुख्य अतिथि (Chief Guest) के रूप में आधिकारिक निमंत्रण भेजा है। राजनयिक गलियारों में इस कदम को भारत की 'नेबरहुड फर्स्ट' (पड़ोसी प्रथम) और 'सागर' नीति के तहत बेहद महत्वपूर्ण माना जा रहा है।",
      "पिछले कुछ समय में भारत और श्रीलंका के बीच ऊर्जा संपर्क, बंदरगाह विकास, ऋण पुनर्गठन और डिजिटल भुगतान सहयोग में तेजी आई है। दिसानायके के मुख्य अतिथि बनने से दोनों देशों के द्विपक्षीय संबंधों में नया विश्वास पैदा होगा।",
      "राजनयिक विशेषज्ञों का मानना है कि हिंद महासागर क्षेत्र में बढ़ते भू-राजनीतिक प्रभाव के बीच श्रीलंका के साथ शीर्ष स्तर पर यह जुड़ाव भारत की क्षेत्रीय रणनीति को और सुदृढ़ करेगा।"
    ]
  },
  {
    id: "top-asansol-coal-mine-explosion-bengal-dec14",
    category: "देश / राज्य समाचार",
    headline: "पश्चिम बंगाल के आसनसोल में कोयला खदान में भीषण विस्फोट: 2 मजदूरों की मौत, कई श्रमिकों के फंसे होने की आशंका; रेस्क्यू ऑपरेशन जारी",
    subhead: "ईसीएल क्षेत्र की खदान में हादसे के बाद हड़कंप; एनडीआरएफ और खदान बचाव दल मौके पर जुटे, प्रशासन ने दिए जांच के आदेश।",
    image: "/images/asansol_coal_mine.jpg",
    author: "कोलकाता/आसनसोल ब्यूरो (द हिंदू)",
    date: "14 Dec 2026",
    paragraphs: [
      "आसनसोल (पश्चिम बंगाल) — पश्चिम बंगाल के पश्चिम बर्धमान जिले के आसनसोल कोयला क्षेत्र में सोमवार 14 दिसंबर को एक कोयला खदान के भीतर हुए भीषण विस्फोट से हड़कंप मच गया। शुरुआती रिपोर्टों के मुताबिक इस हादसे में दो श्रमिकों की मौत हो गई है और कई अन्य मजदूरों के खदान के भीतर फंसे होने की आशंका जताई जा रही है।",
      "विस्फोट की आवाज सुनते ही खदान के बाहर मौजूद कर्मियों और स्थानीय लोगों में अफरा-तफरी मच गई। घटना की सूचना मिलते ही खदान बचाव दल (Mines Rescue Team), जिला पुलिस और आपदा प्रबंधन की टीमें मौके पर पहुंच गईं और फंसे हुए लोगों को सुरक्षित बाहर निकालने के लिए युद्धस्तर पर बचाव अभियान शुरू किया गया।",
      "प्रारंभिक जांच में गैस रिसाव या विस्फोटक सामग्री के कारण धमाका होने की आशंका जताई जा रही है। जिला प्रशासन और कोयला मंत्रालय के वरिष्ठ अधिकारियों ने घटना की उच्चस्तरीय जांच के आदेश दे दिए हैं।"
    ]
  }
];

// ── 3. CATEGORY SECTIONS (देश, विदेश, खेल, व्यापार, वैचारिकी) ──
const CATEGORY_SECTIONS: CategorySection[] = [
  {
    key: "desh",
    title: "देश",
    leadStory: {
      id: "desh-pm-modi-g20-miami-agenda-dec14",
      category: "देश / जी20 एवं कूटनीति",
      headline: "मियामी जी20 समिट में भारत का नेतृत्व: पीएम मोदी ने जर्मनी व यूके के प्रधानमंत्रियों से की वार्ता, एआई और व्यापार पर फोकस",
      subhead: "किफायती वित्त, खाद्य व ऊर्जा सुरक्षा पर जोर; श्रीलंका के राष्ट्रपति दिसानायके को गणतंत्र दिवस 2027 का निमंत्रण।",
      image: "/images/pm_modi_g20_miami.jpg",
      author: "कूटनीतिक ब्यूरो / मियामी (द हिंदू)",
      date: "14 Dec 2026",
      paragraphs: [
        "मियामी/नई दिल्ली — जी20 शिखर सम्मेलन के पहले दिन पीएम मोदी ने ग्लोबल साउथ की प्राथमिकताओं को प्रमुखता से उठाया और जर्मन चांसलर फ्रेडरिक मर्ज़ के साथ अगले 10 वर्षों के रणनीतिक रोडमैप पर सहमति बनाई।",
        "भारत ने 26 जनवरी 2027 के गणतंत्र दिवस समारोह के लिए श्रीलंका के राष्ट्रपति अनुरा कुमारा दिसानायके को मुख्य अतिथि के तौर पर आमंत्रित भी किया है।"
      ]
    },
    subStories: [
      {
        id: "desh-national-energy-conservation-day-pib-dec14",
        category: "देश / पीआईबी विशेष",
        headline: "राष्ट्रीय ऊर्जा संरक्षण दिवस 2026: हरित ऊर्जा और ऊर्जा दक्षता में भारत ने रचे नए कीर्तिमान; राष्ट्रीय पुरस्कारों का वितरण",
        subhead: "पीआईबी के अनुसार औद्योगिक और घरेलू क्षेत्रों में ऊर्जा बचत से कार्बन उत्सर्जन में बड़ी कमी; 7वें राष्ट्रीय जल पुरस्कारों की तैयारी शुरू।",
        image: "/images/energy_conservation_pib.jpg",
        author: "पीआईबी डेस्क / नई दिल्ली",
        date: "14 Dec 2026",
        paragraphs: [
          "नई दिल्ली — देशभर में आज 14 दिसंबर को राष्ट्रीय ऊर्जा संरक्षण दिवस मनाया जा रहा है। वहीं जल शक्ति मंत्रालय ने 7वें राष्ट्रीय जल पुरस्कार 2025 के लिए नई दिल्ली में प्रेस कॉन्फ्रेंस आयोजित की।"
        ]
      },
      {
        id: "desh-asansol-coal-mine-blast-dec14",
        category: "देश / राज्य एवं आपदा",
        headline: "बंगाल के आसनसोल में कोयला खदान विस्फोट में 2 की मौत, कई मजदूर फंसे; राहत एवं बचाव कार्य जारी",
        subhead: "जिला प्रशासन और माइंस रेस्क्यू टीम मौके पर तैनात; खदान सुरक्षा मानकों की जांच के निर्देश।",
        image: "/images/asansol_coal_mine.jpg",
        author: "आसनसोल ब्यूरो",
        date: "14 Dec 2026",
        paragraphs: [
          "आसनसोल — खदान में धमाके के बाद अंदर फंसे श्रमिकों को निकालने के लिए रेस्क्यू टीमें लगातार ऑक्सीजन और मलबा हटाने में जुटी हैं।"
        ]
      },
      {
        id: "desh-sri-lanka-president-republic-day-guest-dec14",
        category: "देश / पड़ोसी संबंध",
        headline: "गणतंत्र दिवस 2027: श्रीलंकाई राष्ट्रपति अनुरा कुमारा दिसानायके को मुख्य अतिथि का न्योता, हिंद महासागर कूटनीति को बल",
        subhead: "ऊर्जा, व्यापार और समुद्री सुरक्षा सहयोग को नई ऊंचाई देने की पहल; कोलंबो के साथ मजबूत साझेदारी।",
        image: "/images/dissanayake_sri_lanka.jpg",
        author: "नई दिल्ली ब्यूरो",
        date: "14 Dec 2026",
        paragraphs: [
          "नई दिल्ली — भारत की 'नेबरहुड फर्स्ट' नीति के तहत यह निमंत्रण दोनों देशों के ऐतिहासिक व आर्थिक रिश्तों को और प्रगाढ़ बनाएगा।"
        ]
      }
    ]
  },
  {
    key: "videsh",
    title: "विदेश",
    leadStory: {
      id: "videsh-china-gansu-earthquake-39-dead-dec14",
      category: "विदेश / प्राकृतिक आपदा",
      headline: "उत्तर-पश्चिम चीन में भूकंप से 39 लोगों की मौत: गांसू में 37 और निंग्शिया में 2 की गई जान; मलबे में तलाश अभियान तेज",
      subhead: "सैकड़ों घर क्षतिग्रस्त; कड़ाके की सर्दी के बीच आपातकालीन टीमें राहत कार्यों में जुटीं।",
      image: "/images/china_gansu_earthquake.jpg",
      author: "बीजिंग डेस्क (द हिंदू)",
      date: "14 Dec 2026",
      paragraphs: [
        "बीजिंग — गांसू और निंग्शिया में सोमवार तड़के आए भूकंप के बाद दर्जनों इमारतें ढह गईं।",
        "स्थानीय प्रशासन ने अस्थायी राहत शिविर स्थापित किए हैं और घायलों को नजदीकी अस्पतालों में पहुंचाया जा रहा है।"
      ]
    },
    subStories: [
      {
        id: "videsh-hormuz-tankers-mines-mq9-drone-dec14",
        category: "विदेश / पश्चिम एशिया",
        headline: "होर्मुज जलडमरूमध्य में समुद्री सुरंगों से टकराए तेल टैंकर, ईरान ने मार गिराया अमेरिकी MQ-9 ड्रोन",
        subhead: "आईआरजीसी के दावे के बाद खाड़ी क्षेत्र में तनाव बढ़ा; समुद्री सुरक्षा पर अंतरराष्ट्रीय एजेंसियों की नजर।",
        image: "/images/hormuz_mq9_drone_tanker.jpg",
        author: "दुबई/तेहरान डेस्क",
        date: "14 Dec 2026",
        paragraphs: [
          "तेहरान — टैंकरों में आग लगने और अमेरिकी ड्रोन गिराए जाने की खबरों ने पश्चिम एशिया में सुरक्षा चिंताओं को फिर से भड़का दिया है।"
        ]
      },
      {
        id: "videsh-trump-xi-summit-dec15-talks-dec14",
        category: "विदेश / अमेरिका-चीन",
        headline: "15 दिसंबर को डोनाल्ड ट्रंप और शी जिनपिंग के बीच महा-मुलाकात: एआई, व्यापार और आर्थिक नीतियों पर टिकी दुनिया की नजर",
        subhead: "औपचारिक वार्ता से पहले अनौपचारिक डिनर की तैयारी; मियामी जी20 के बीच वैश्विक कूटनीति तेज।",
        image: "/images/trump_xi_summit.jpg",
        author: "वाशिंगटन ब्यूरो",
        date: "14 Dec 2026",
        paragraphs: [
          "वाशिंगटन — दोनों महाशक्तियों के प्रमुखों के बीच होने वाली यह बैठक वैश्विक टैरिफ, सप्लाई चेन और एआई नियमों की दिशा तय करेगी।"
        ]
      },
      {
        id: "videsh-germany-merz-india-roadmap-dec14",
        category: "विदेश / यूरोप",
        headline: "जर्मन चांसलर फ्रेडरिक मर्ज़ और पीएम मोदी की मुलाकात: अगले दशक के लिए भारत-जर्मनी साझेदारी का नया रोडमैप",
        subhead: "ग्रीन हाइड्रोजन, मैन्युफैक्चरिंग और कुशल पेशेवरों के आवागमन पर दोनों देशों ने जताई प्रतिबद्धता।",
        image: "/images/friedrich_merz_germany.jpg",
        author: "यूरोप डेस्क",
        date: "14 Dec 2026",
        paragraphs: [
          "मियामी/बर्लिन — चांसलर मर्ज़ ने भारत को यूरोप का सबसे भरोसेमंद इंडो-पैसिफिक साझेदार करार दिया।"
        ]
      }
    ]
  },
  {
    key: "khel",
    title: "खेल",
    leadStory: {
      id: "khel-kohli-56th-odi-ton-sl-wins-vizag-dec14",
      category: "खेल / भारत बनाम श्रीलंका",
      headline: "विराट कोहली का रिकॉर्ड 56वां वनडे शतक (136), रोहित के 116 रन; फिर भी कुसल मेंडिस व रत्नायके के शतकों से श्रीलंका ने जीता पहला वनडे",
      subhead: "भारत के 340 रनों के जवाब में श्रीलंका ने 42.1 ओवर में 6 विकेट से दर्ज की जीत; 16 दिसंबर को बेंगलुरु में दूसरा वनडे।",
      image: "/images/kohli_gambhir_odi.jpg",
      author: "क्रिकेट डेस्क / विशाखापत्तनम",
      date: "14 Dec 2026",
      paragraphs: [
        "विशाखापत्तनम — विराट कोहली ने 96 गेंदों में 136 रन बनाकर सचिन तेंदुलकर के वनडे शतकों के रिकॉर्ड को और आगे बढ़ाया, जबकि रोहित शर्मा ने 116 रन जोड़े।",
        "हालांकि श्रीलंकाई कप्तान कुसल मेंडिस (123) और पवन रत्नायके (119) ने ताबड़तोड़ बल्लेबाजी कर 341 रनों का लक्ष्य आसानी से हासिल कर लिया।"
      ]
    },
    subStories: [
      {
        id: "khel-women-cricket-south-africa-u19-asia-cup-dec14",
        category: "खेल / महिला क्रिकेट",
        headline: "दक्षिण अफ्रीका में भारतीय महिला टीम का दमदार प्रदर्शन जारी; अंडर-19 महिला एशिया कप में भारत-पाक मुकाबले पर नजर",
        subhead: "ग्केबेर्हा टेस्ट के बाद वनडे और टी20 मुकाबलों में स्मृति मंधाना व हरमनप्रीत कौर की अगुवाई में शानदार फॉर्म।",
        image: "/images/harmanpreet_kaur_century.jpg",
        author: "महिला क्रिकेट डेस्क",
        date: "14 Dec 2026",
        paragraphs: [
          "ग्केबेर्हा — भारतीय महिला टीम ने लाल गेंद के बाद सफेद गेंद के प्रारूप में भी आक्रामक क्रिकेट जारी रखा है।"
        ]
      },
      {
        id: "khel-khelo-india-youth-games-day4-dec14",
        category: "खेल / खेलो इंडिया",
        headline: "हैदराबाद खेलो इंडिया यूथ गेम्स 2026: एथलेटिक्स, शूटिंग और तैराकी में युवा खिलाड़ियों ने तोड़े कई राष्ट्रीय रिकॉर्ड",
        subhead: "तेलंगाना के 6 शहरों में 5,900+ एथलीटों के बीच कांटे की टक्कर; 22 दिसंबर तक चलेगा महाकुंभ।",
        image: "/images/khelo_india_hyderabad.jpg",
        author: "हैदराबाद स्पोर्ट्स डेस्क",
        date: "14 Dec 2026",
        paragraphs: [
          "हैदराबाद — खेलों के चौथे दिन महाराष्ट्र, हरियाणा और तेलंगाना के खिलाड़ियों के बीच पदक तालिका में शीर्ष स्थान के लिए कड़ी प्रतिस्पर्धा चल रही है।"
        ]
      },
      {
        id: "khel-gukesh-chess-aftermath-dec14",
        category: "खेल / शतरंज",
        headline: "डी. गुकेश की विश्व चैंपियनशिप रणनीति की वैश्विक सराहना; 2027 कैंडिडेट्स चक्र की तैयारियों में जुटे भारतीय ग्रैंडमास्टर",
        subhead: "भारतीय शतरंज संघ युवा प्रतिभाओं को अंतरराष्ट्रीय ग्रैंडमास्टर टूर्नामेंटों के लिए देगा विशेष प्रशिक्षण।",
        image: "/images/gukesh_world_chess.jpg",
        author: "चेस रिपोर्टर",
        date: "14 Dec 2026",
        paragraphs: [
          "चेन्नई — विश्व चैंपियनशिप के बाद भारतीय शतरंज खिलाड़ियों के प्रदर्शन ने नई पीढ़ी को प्रेरित किया है।"
        ]
      }
    ]
  },
  {
    key: "vyapar",
    title: "व्यापार",
    leadStory: {
      id: "vyapar-63-percent-stocks-red-2026-cepa-rally-dec14",
      category: "व्यापार / शेयर बाजार विश्लेषण",
      headline: "साल 2026 में 63% भारतीय शेयर लाल निशान में, पर निफ्टी 26,000 के करीब स्थिर; भारत-कनाडा सीईपीए से टेक्सटाइल शेयरों में उछाल",
      subhead: "नवंबर के CPI-WPI महंगाई आंकड़ों पर बाजार की नजर; सन फार्मा 3% चढ़ा, कच्चा तेल $85-86 व रुपया 92.25 पर मजबूत।",
      image: "/images/sensex_nifty_bse.jpg",
      author: "मार्केट ब्यूरो / मुंबई",
      date: "14 Dec 2026",
      paragraphs: [
        "मुंबई — ईटी और बीएसई डेटा के मुताबिक, लार्ज-कैप में चुनिंदा खरीदारी से सूचकांक संभले हुए हैं लेकिन ब्रॉडर मार्केट के 4,610 में से 2,893 शेयर इस साल नुकसान में हैं।",
        "आज के कारोबार में फार्मा और मेटल शेयरों ने बाजार को सहारा दिया, जबकि पीएसयू बैंक और ऑटो शेयरों में हल्की मुनाफावसूली दिखी।"
      ]
    },
    subStories: [
      {
        id: "vyapar-india-canada-cepa-textiles-blackbox-dec14",
        category: "व्यापार / कॉर्पोरेट एवं निर्यात",
        headline: "भारत-कनाडा व्यापार समझौते से अरविंद, गोकलदास व वेलस्पन के शेयर उछले; ब्लैक बॉक्स को मिला $500 मिलियन का मेगा डेटा सेंटर ऑर्डर",
        subhead: "विप्रो ने Designit को ग्लोबल मार्केटिंग यूनिट में बदला; पतंजलि फूड्स की 16 दिसंबर की बोर्ड बैठक पर निवेशकों की नजर।",
        image: "/images/india_canada_textile_market.jpg",
        author: "कॉर्पोरेट डेस्क",
        date: "14 Dec 2026",
        paragraphs: [
          "मुंबई — कनाडा के साथ सीईपीए वार्ता पूरी होने से भारतीय कपड़ा और परिधान निर्यातकों को उत्तरी अमेरिकी बाजार में बड़ा शुल्क लाभ मिलने की उम्मीद है।"
        ]
      },
      {
        id: "vyapar-modi-pichai-cook-ai-manufacturing-dec14",
        category: "व्यापार / टेक निवेश",
        headline: "मियामी में पीएम मोदी से मिले सुंदर पिचाई और टिम कुक: भारत में एआई इंफ्रास्ट्रक्चर व हार्डवेयर विनिर्माण बढ़ाने पर बनी सहमति",
        subhead: "एप्पल और गूगल की भारत विस्तार योजनाओं से घरेलू इलेक्ट्रॉनिक्स सप्लाई चेन को मिलेगा बड़ा बूस्ट।",
        image: "/images/sundar_pichai_ai_india.jpg",
        author: "टेक इकोनॉमी डेस्क",
        date: "14 Dec 2026",
        paragraphs: [
          "मियामी/बेंगलुरु — सुंदर पिचाई ने कहा कि भारत का डेवलपर इकोसिस्टम और डिजिटल अपनाने की गति वैश्विक आर्थिक विकास को तेज कर रही है।"
        ]
      },
      {
        id: "vyapar-crude-oil-rupee-inflation-dec14",
        category: "व्यापार / मैक्रो इकोनॉमी",
        headline: "ब्याज दरों और महंगाई के बीच राहत: ब्रेंट क्रूड $85-86 पर नरम, डॉलर के मुकाबले रुपया सुधरकर 92.25 के स्तर पर",
        subhead: "तेल विपणन और टायर कंपनियों के शेयरों में तेजी; आज शाम जारी होने वाले CPI व WPI आंकड़े तय करेंगे आरबीआई का रुख।",
        image: "/images/energy_conservation_pib.jpg",
        author: "इकोनॉमिक ब्यूरो",
        date: "14 Dec 2026",
        paragraphs: [
          "नई दिल्ली — कच्चे तेल की कीमतों में नरमी से भारत के आयात बिल और चालू खाते के घाटे पर सकारात्मक असर पड़ने की उम्मीद है।"
        ]
      }
    ]
  },
  {
    key: "vaichariki",
    title: "वैचारिकी",
    leadStory: {
      id: "vaichariki-miami-g20-ai-diplomacy-dec14",
      category: "वैचारिकी / वैश्विक कूटनीति एवं एआई",
      headline: "मियामी जी20 से प्राग और कनाडा तक: भारत की बहुध्रुवीय कूटनीति और एआई संप्रभुता का नया अध्याय",
      subhead: "जर्मनी से लेकर गूगल-एप्पल तक साझेदारी यह दर्शाती है कि 2026 के अंत में भारत वैश्विक सप्लाई चेन और डिजिटल भविष्य की धुरी बन चुका है।",
      image: "/images/sundar_pichai_ai_india.jpg",
      author: "संपादकीय / टेक एवं विदेश नीति",
      date: "14 Dec 2026",
      paragraphs: [
        "दिसंबर 2026 के इस दूसरे सप्ताह में भारत की विदेश नीति ने एक साथ तीन महाद्वीपों में अपनी सक्रियता दर्ज कराई है—यूरोप में चेक गणराज्य और जर्मनी के साथ रणनीतिक संवाद, उत्तर अमेरिका में कनाडा के साथ व्यापार समझौता व मियामी जी20 शिखर सम्मेलन, तथा पड़ोस में श्रीलंका के राष्ट्रपति को गणतंत्र दिवस का निमंत्रण।",
        "गूगल के सीईओ सुंदर पिचाई और एप्पल के टिम कुक के साथ पीएम मोदी की वार्ताएं बताती हैं कि भारत अब केवल तकनीक का उपभोक्ता नहीं बल्कि एआई और हार्डवेयर विनिर्माण का वैश्विक केंद्र बन रहा है।"
      ]
    },
    subStories: [
      {
        id: "vaichariki-shraddha-eetha-ott-handpainted-posters-dec14",
        category: "वैचारिकी / सिनेमा एवं संस्कृति",
        headline: "श्रद्धा कपूर की 'ईथा' 100 करोड़ क्लब में शामिल; ओटीटी पर 'रामायण' व 'चोर निकल के भागा 2' की धूम, पर लुप्त होते हाथ से बने पोस्टर",
        subhead: "बॉक्स ऑफिस पर ₹114.39 करोड़ की कमाई और 17 दिसंबर के बड़े ओटीटी रिलीज के बीच पुरानी दिल्ली-मुंबई के पोस्टर कलाकारों की संघर्ष गाथा।",
        image: "/images/shraddha_kapoor_eetha.jpg",
        author: "कल्चर एवं सिनेमा डेस्क",
        date: "14 Dec 2026",
        paragraphs: [
          "मुंबई — डिजिटल और एआई आधारित फिल्म प्रचार के दौर में पारंपरिक हाथ से पेंट किए जाने वाले सिनेमा होर्डिंग कलाकारों की कला अब इतिहास के पन्नों में सिमट रही है।"
        ]
      },
      {
        id: "vaichariki-kohli-56-tons-white-ball-legacy-dec14",
        category: "वैचारिकी / खेल दर्शन",
        headline: "विराट कोहली का 56वां वनडे शतक: आंकड़ों से परे निरंतरता और आधुनिक क्रिकेट की सबसे महान विरासत",
        subhead: "विशाखापत्तनम में हार के बावजूद 96 गेंदों में 136 रनों की पारी ने साबित किया कि बड़े मंच पर कोहली का कोई सानी नहीं।",
        image: "/images/kohli_gambhir_odi.jpg",
        author: "खेल विश्लेषक",
        date: "14 Dec 2026",
        paragraphs: [
          "विराट कोहली की यह पारी भारतीय बल्लेबाजी की रीढ़ रही है, हालांकि टीम प्रबंधन को गेंदबाजी संयोजन पर गंभीर चिंतन करने की आवश्यकता है।"
        ]
      },
      {
        id: "vaichariki-market-concentration-63-percent-red-dec14",
        category: "वैचारिकी / आर्थिक विश्लेषण",
        headline: "इंडेक्स बनाम हकीकत: 63% शेयर गिरावट में और निफ्टी शीर्ष पर — खुदरा निवेशकों के लिए 2026 का सबसे बड़ा सबक",
        subhead: "केवल चुनिंदा दिग्गज शेयरों के सहारे टिके बाजार में गुणवत्ता और मूल्यांकन (Valuation) की अनदेखी पड़ सकती है भारी।",
        image: "/images/sensex_nifty_bse.jpg",
        author: "आर्थिक विश्लेषक",
        date: "14 Dec 2026",
        paragraphs: [
          "साल 2026 के आंकड़े सिखाते हैं कि बुल रन के बाद पोर्टफोलियो में जोखिम प्रबंधन और बुनियादी मजबूती वाले शेयरों का चयन ही दीर्घकालिक सुरक्षा देता है।"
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
