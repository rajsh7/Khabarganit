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

// ── 1. HERO LEAD STORY: SPECIAL PARLIAMENT SESSION: DELIMITATION & WOMEN'S RESERVATION (News Pack 30 Nov 2026) ──
const HERO_STORY: StoryItem = {
  id: "hero-special-parliament-delimitation-bill",
  category: "देश / संसद एवं संविधान",
  headline: "संसद का 4 दिवसीय विशेष सत्र शुरू: 132वां संविधान संशोधन और परिसीमन विधेयक पेश; लोकसभा में 50% सीटें बढ़ाने और 2029 से 33% महिला आरक्षण का ऐतिहासिक प्रस्ताव",
  subhead: "पीएम नरेंद्र मोदी ने 'नारी शक्ति' के लिए सभी दलों से मांगा समर्थन; राज्यों की हिस्सेदारी 2051 तक फ्रीज रहने से डीएमके प्रमुख एमके स्टालिन ने किया समर्थन; सदन में 371 सांसदों के समर्थन का दावा।",
  image: "/images/parliament_delimitation_special_session.jpg",
  author: "विशेष संसदीय ब्यूरो / नई दिल्ली",
  date: "30 Nov 2026",
  paragraphs: [
    "नई दिल्ली — संसद का ऐतिहासिक चार दिवसीय विशेष सत्र आज से प्रारंभ हो गया है। केंद्र सरकार ने संसद के पटल पर संविधान (132वां संशोधन) विधेयक, 2026 और परिसीमन (द्वितीय) विधेयक, 2026 पेश कर दिए हैं। इस ऐतिहासिक विधायी पहल में लोकसभा की कुल सीटों में एकसमान 50 प्रतिशत की वृद्धि कर अधिकतम सदस्य संख्या लगभग 850 करने का अभूतपूर्व प्रस्ताव रखा गया है।",
    "विधेयक का सबसे महत्वपूर्ण पहलू यह है कि 2011 की जनगणना के आधार पर परिसीमन संपन्न होने के बाद 2029 के आम चुनावों से महिलाओं के लिए 33 प्रतिशत आरक्षण प्रभावी रूप से लागू किया जाएगा। इसके साथ ही दक्षिण भारत के राज्यों की जनसंख्या नियंत्रण के कारण प्रतिनिधित्व घटने की आशंकाओं को समाप्त करते हुए अंतर-राज्यीय सीट हिस्सेदारी को वर्ष 2051 तक फ्रीज करने की संवैधानिक गारंटी दी गई है।",
    "प्रधानमंत्री नरेंद्र मोदी ने सदन में सभी राजनीतिक दलों से दलगत राजनीति से ऊपर उठकर 'नारी शक्ति' के सशक्तिकरण के लिए इस विधेयक का सर्वसम्मति से समर्थन करने की भावुक अपील की। तमिलनाडु के हितों की पूर्ण रक्षा सुनिश्चित होने पर डीएमके प्रमुख एमके स्टालिन ने संशोधित बिल के समर्थन की पुष्टि की है। सरकार ने दो-तिहाई बहुमत के लिए 371 से अधिक सांसदों के समर्थन का दावा किया है। कल इस पर मतदान होगा।"
  ]
};

// ── 2. TOP STORIES GRID: 6 HIGH-IMPACT STORIES (News Pack 30 Nov 2026) ──
const TOP_STORIES: StoryItem[] = [
  {
    id: "top-ladakh-earthquake-leh-siachen",
    category: "देश / प्राकृतिक आपदा",
    headline: "लद्दाख के लेह और सियाचिन क्षेत्र में 5.5 तीव्रता का तेज भूकंप: सुबह 8:18 बजे हिली धरती; जान-माल के नुकसान की सूचना नहीं",
    subhead: "राष्ट्रीय भूकंप विज्ञान केंद्र के अनुसार 17 किमी गहराई पर था केंद्र; तुर्तुक और सीमावर्ती चौकियों पर महसूस हुए तेज झटके।",
    image: "/images/ladakh_earthquake_leh.jpg",
    author: "आपदा डेस्क / लेह",
    date: "30 Nov 2026",
    paragraphs: [
      "लेह — केंद्र शासित प्रदेश लद्दाख में सोमवार सुबह 8:18 बजे रिक्टर पैमाने पर 5.5 तीव्रता का तेज भूकंप दर्ज किया गया। राष्ट्रीय भूकंप विज्ञान केंद्र (NCS) के अनुसार भूकंप का केंद्र 35.395 उत्तरी अक्षांश और 76.486 पूर्वी देशांतर पर 17 किलोमीटर की गहराई में था।",
      "भूकंप के झटके लेह, तुर्तुक, नुब्रा घाटी और सियाचिन बेस कैंप तक के सीमावर्ती इलाकों में महसूस किए गए। शुरुआती रिपोर्टों के अनुसार किसी जान-माल के नुकसान की सूचना नहीं है। स्थानीय प्रशासन और सीमा सुरक्षा बल पूरी तरह सतर्क हैं।"
    ]
  },
  {
    id: "top-spain-general-election-feijoo",
    category: "अंतर्राष्ट्रीय / वैश्विक चुनाव",
    headline: "स्पेन में 8 साल बाद समाजवादी शासन का अंत: अल्बर्टो नुनेज फेइजो की पीपुल्स पार्टी ने दर्ज की शानदार जीत; पेड्रो सांचेज ने स्वीकारी हार",
    subhead: "80% भारी मतदान के बीच दक्षिणपंथी गठबंधन को मिला स्पष्ट बहुमत; वोक्स पार्टी को 52 सीटें; फेइजो के नेतृत्व में नई सरकार का मार्ग प्रशस्त।",
    image: "/images/spain_election_feijoo.jpg",
    author: "रॉयटर्स / मैड्रिड ब्यूरो",
    date: "30 Nov 2026",
    paragraphs: [
      "मैड्रिड — स्पेन के आम चुनावों में दक्षिणपंथी पीपुल्स पार्टी (PP) ने ऐतिहासिक जीत दर्ज करते हुए प्रधानमंत्री पेड्रो सांचेज के आठ साल लंबे समाजवादी शासन का अंत कर दिया है। अल्बर्टो नुनेज फेइजो के नेतृत्व में पीपी और दक्षिणपंथी वोक्स (Vox) पार्टी के गठबंधन ने संसद में स्पष्ट बहुमत हासिल कर लिया है।",
      "लगभग 80 प्रतिशत के रिकॉर्ड मतदान के बाद कार्यवाहक प्रधानमंत्री पेड्रो सांचेज ने आधिकारिक रूप से अपनी पराजय स्वीकार कर ली है। फेइजो ने मैड्रिड में पार्टी मुख्यालय की बालकनी से समर्थकों को संबोधित करते हुए इसे 'स्पेन के पुनर्जन्म और स्थिरता की जीत' करार दिया।"
    ]
  },
  {
    id: "top-dmk-stalin-backs-delimitation-bill",
    category: "देश / राष्ट्रीय राजनीति",
    headline: "परिसीमन विधेयक पर एमके स्टालिन का बड़ा ऐलान: डीएमके करेगी बिल का समर्थन; 2051 तक तमिलनाडु की सीटें सुरक्षित रहने पर बनी सहमति",
    subhead: "विपक्ष के 'इंडिया' गठबंधन की अंतिम क्षणों की मान-मनौवल विफल; सरकार के पास 371 सांसदों का अटूट समर्थन, कल होगा ऐतिहासिक मतदान।",
    image: "/images/stalin_india_bloc_delimitation.jpg",
    author: "राजनीतिक संपादक / चेन्नई-दिल्ली",
    date: "30 Nov 2026",
    paragraphs: [
      "चेन्नई/नई दिल्ली — संसद में पेश किए गए परिसीमन विधेयक पर दक्षिण भारतीय राजनीति में बड़ा उलटफेर देखने को मिला है। डीएमके अध्यक्ष और तमिलनाडु के मुख्यमंत्री एमके स्टालिन ने घोषणा की है कि संशोधित विधेयक में अंतर-राज्यीय सीट अनुपात को 2051 तक फ्रीज करने का प्रावधान जोड़े जाने के बाद डीएमके इस विधेयक के पक्ष में मतदान करेगी।",
      "स्टालिन ने कहा कि तमिलनाडु के प्रतिनिधित्व को सुरक्षित रखने की उनकी प्रमुख मांग पूरी हो गई है। इसके साथ ही विपक्षी 'इंडिया' गठबंधन के संयुक्त बहिष्कार की योजना विफल हो गई है और सरकार 371 से अधिक सांसदों के प्रचंड दो-तिहाई बहुमत के साथ विधेयक पारित कराने की मजबूत स्थिति में है।"
    ]
  },
  {
    id: "top-israel-netanyahu-eisenkot-talks-collapse",
    category: "अंतर्राष्ट्रीय / पश्चिम एशिया",
    headline: "इजरायल में राजनीतिक गतिरोध गहराया: नेतन्याहू और गादी आइसेनकोट के बीच एकता सरकार बनाने की वार्ता बिना किसी समझौते के समाप्त",
    subhead: "आगे किसी भी बैठक की योजना नहीं; आइसेनकोट अपने विपक्षी गुट के साथ बनाएंगे अलग रणनीति; नेतन्याहू की कार्यवाहक सरकार पर दबाव बढ़ा।",
    image: "/images/israel_netanyahu_eisenkot.jpg",
    author: "यरूशलम ब्यूरो / हाआरेत्ज",
    date: "30 Nov 2026",
    paragraphs: [
      "यरूशलम — इजरायल में लंबे समय से जारी राजनीतिक संकट को सुलझाने के लिए प्रधानमंत्री बेंजामिन नेतन्याहू और विपक्षी नेता गादी आइसेनकोट के बीच राष्ट्रीय एकता सरकार के गठन पर चल रही उच्चस्तरीय बातचीत बिना किसी समझौते के अचानक समाप्त हो गई है।",
      "दोनों पक्षों के प्रवक्ताओं ने पुष्टि की है कि मतभेदों के कारण आगे किसी भी बैठक की योजना नहीं है। आइसेनकोट ने स्पष्ट किया है कि वे अपने विपक्षी गुट के साथ मिलकर स्वतंत्र रणनीति पर आगे बढ़ेंगे, जिससे नेतन्याहू पर राजनीतिक संकट और गहरा गया है।"
    ]
  },
  {
    id: "top-pakistan-deploys-troops-saudi-arabia",
    category: "अंतर्राष्ट्रीय / सैन्य कूटनीति",
    headline: "मक्का रक्षा गठबंधन के तहत पाकिस्तान ने सऊदी अरब में तैनात किए सैनिक: हूती हमलों के खतरे के बीच रियाद को सैन्य कवच",
    subhead: "द्विपक्षीय रक्षा सहयोग समझौते के तहत इस्लामिक सैन्य कमान को मिली मजबूती; खाड़ी क्षेत्र में सामरिक संतुलन बदलने के संकेत।",
    image: "/images/pakistan_saudi_troops.jpg",
    author: "पश्चिम एशिया सुरक्षा डेस्क / रियाद",
    date: "30 Nov 2026",
    paragraphs: [
      "रियाद — पाकिस्तान ने सऊदी अरब के साथ द्विपक्षीय रक्षा सहयोग और 'मक्का डिफेंस अलायंस' के तहत अपनी सेना के विशेष दस्ते सऊदी अरब में तैनात कर दिए हैं। यह तैनाती यमन से हूती विद्रोहियों द्वारा संभावित मिसाइल व ड्रोन हमलों के खतरे के मद्देनजर सऊदी रक्षा ढांचे को सुदृढ़ करने के उद्देश्य से की गई है।",
      "सैन्य सूत्रों के अनुसार पाकिस्तानी सैनिक सऊदी वायु रक्षा प्रणालियों और महत्वपूर्ण प्रतिष्ठानों की सुरक्षा में रणनीतिक सहयोग प्रदान करेंगे। इस कदम से खाड़ी क्षेत्र के सामरिक और भू-राजनीतिक परिदृश्य में नए समीकरण उभरने लगे हैं।"
    ]
  },
  {
    id: "top-california-earthquake-los-angeles",
    category: "अंतर्राष्ट्रीय / प्राकृतिक आपदा",
    headline: "अमेरिका के कैलिफोर्निया में 5.0 तीव्रता का भूकंप: लॉस एंजेलिस और मैनहट्टन बीच इलाके में दहशत; 90 से ज्यादा आफ्टरशॉक्स दर्ज",
    subhead: "कई इमारतों की खिड़कियों और चिमनियों को नुकसान; आपातकालीन सेवाएं अलर्ट पर, किसी गंभीर हताहत की खबर नहीं।",
    image: "/images/california_earthquake.jpg",
    author: "लॉस एंजेलिस ब्यूरो / एपी",
    date: "30 Nov 2026",
    paragraphs: [
      "लॉस एंजेलिस — अमेरिका के दक्षिणी कैलिफोर्निया में मैनहट्टन बीच के निकट 5.0 तीव्रता का शक्तिशाली भूकंप दर्ज किया गया। भूकंप के तेज झटकों से लॉस एंजेलिस मेट्रोपॉलिटन क्षेत्र की गगनचुंबी इमारतें हिल गईं और लोग दहशत में सड़कों पर निकल आए।",
      "अमेरिकी भूवैज्ञानिक सर्वेक्षण (USGS) के अनुसार मुख्य झटके के बाद 90 से अधिक छोटे-बड़े आफ्टरशॉक्स दर्ज किए गए हैं। कुछ पुरानी इमारतों की खिड़कियां टूटने और चिमनियों को नुकसान पहुंचने की सूचना है, हालांकि किसी गंभीर हताहत की पुष्टि नहीं हुई है।"
    ]
  }
];

// ── 3. CATEGORY SECTIONS (देश, विदेश, खेल, व्यापार, वैचारिकी) ──
const CATEGORY_SECTIONS: CategorySection[] = [
  {
    key: "desh",
    title: "देश",
    leadStory: {
      id: "desh-parliament-delimitation-bill-tabled",
      category: "देश / संसद एवं संविधान",
      headline: "संसद का 4 दिवसीय विशेष सत्र: 132वां संविधान संशोधन और परिसीमन विधेयक पेश; 850 सीटों की नई लोकसभा की रूपरेखा",
      subhead: "2029 से 33% महिला आरक्षण लागू होगा; राज्यों की सीटें 2051 तक फ्रीज रहने से डीएमके का समर्थन मिला।",
      image: "/images/parliament_delimitation_special_session.jpg",
      author: "विशेष संसदीय ब्यूरो / नई दिल्ली",
      date: "30 Nov 2026",
      paragraphs: [
        "नई दिल्ली — संसद के विशेष सत्र में केंद्र सरकार ने परिसीमन और महिला आरक्षण से जुड़ा ऐतिहासिक संवैधानिक विधेयक पेश कर दिया है। विधेयक के तहत लोकसभा सीटों में 50% की वृद्धि प्रस्तावित है।",
        "प्रधानमंत्री नरेंद्र मोदी ने सदन में सभी सांसदों से दलगत राजनीति से ऊपर उठकर राष्ट्रहित और नारी शक्ति के सम्मान में विधेयक पारित कराने का आह्वान किया।"
      ]
    },
    subStories: [
      {
        id: "desh-ladakh-quake-leh-turtuk-tremors",
        category: "देश / आपदा",
        headline: "लद्दाख में 5.5 तीव्रता का तेज भूकंप: लेह, तुर्तुक और सियाचिन क्षेत्र में हिली धरती; प्रशासन अलर्ट पर",
        subhead: "सुबह 8:18 बजे 17 किमी गहराई पर दर्ज हुआ केंद्र; किसी जान-माल के नुकसान की सूचना नहीं।",
        image: "/images/ladakh_earthquake_leh.jpg",
        author: "आपदा संवाददाता",
        date: "30 Nov 2026",
        paragraphs: [
          "लेह — लद्दाख में सुबह तेज भूकंप के झटके महसूस किए गए। सीमा सड़क संगठन और स्थानीय बचाव दल सतर्कता बरत रहे हैं।"
        ]
      },
      {
        id: "desh-modi-appeal-nari-shakti-mps",
        category: "देश / राजनीति",
        headline: "पीएम मोदी की सांसदों से भावुक अपील: 'नारी शक्ति' को संसद में उचित स्थान दिलाना दलगत राजनीति से परे राष्ट्रीय कर्तव्य",
        subhead: "कहा- 2029 से देश की संसद में एक तिहाई मातृशक्ति का नेतृत्व भारत को 2047 तक विकसित राष्ट्र बनाने की मजबूत नींव रखेगा।",
        image: "/images/modi_nari_shakti_appeal.jpg",
        author: "संसदीय संवाददाता",
        date: "30 Nov 2026",
        paragraphs: [
          "नई दिल्ली — प्रधानमंत्री ने संसद परिसर में मीडिया को संबोधित करते हुए कहा कि यह सत्र भारत के लोकतांत्रिक इतिहास में मील का पत्थर साबित होगा।"
        ]
      },
      {
        id: "desh-stalin-dmk-support-delimitation",
        category: "देश / दक्षिण भारत",
        headline: "एमके स्टालिन ने किया परिसीमन विधेयक का समर्थन: 2051 तक सीट फ्रीज का फॉर्मूला तमिलनाडु के हितों की बड़ी विजय",
        subhead: "विपक्षी गठबंधन की रणनीतिक बैठक में स्टालिन ने तमिलनाडु के अधिकारों की सुरक्षा को बताया सर्वोच्च प्राथमिकता।",
        image: "/images/stalin_india_bloc_delimitation.jpg",
        author: "चेन्नई ब्यूरो",
        date: "30 Nov 2026",
        paragraphs: [
          "चेन्नई — डीएमके द्वारा विधेयक के पक्ष में मतदान करने के ऐलान से संसद में सरकार को प्रचंड दो-तिहाई बहुमत मिलना तय हो गया है।"
        ]
      }
    ]
  },
  {
    key: "videsh",
    title: "विदेश",
    leadStory: {
      id: "videsh-spain-election-feijoo-pp-win",
      category: "विदेश / यूरोप राजनीति",
      headline: "स्पेन में 8 साल बाद समाजवादी शासन का अंत: अल्बर्टो नुनेज फेइजो की पीपुल्स पार्टी ने दर्ज की ऐतिहासिक जीत",
      subhead: "80% भारी मतदान के बीच दक्षिणपंथी गठबंधन को स्पष्ट बहुमत; सांचेज ने हार स्वीकारी, नई सरकार की तैयारी।",
      image: "/images/spain_election_feijoo.jpg",
      author: "मैड्रिड डेस्क",
      date: "30 Nov 2026",
      paragraphs: [
        "मैड्रिड — स्पेन के आम चुनावों के ऐतिहासिक परिणामों में कंजरवेटिव पीपुल्स पार्टी ने निर्णायक जीत हासिल की है।",
        "दक्षिणपंथी वोक्स पार्टी के 52 सीटों के समर्थन के साथ फेइजो स्पेन के नए प्रधानमंत्री के रूप में कार्यभार संभालने के लिए तैयार हैं।"
      ]
    },
    subStories: [
      {
        id: "videsh-israel-unity-government-talks-end",
        category: "विदेश / पश्चिम एशिया",
        headline: "इजरायल में एकता सरकार की बातचीत बेनतीजा खत्म: नेतन्याहू और आइसेनकोट के बीच वार्ता टूटी; संकट गहराया",
        subhead: "मतभेदों के चलते आगे की सभी बैठकें रद्द; विपक्षी गुट अलग रणनीति पर आगे बढ़ेगा।",
        image: "/images/israel_netanyahu_eisenkot.jpg",
        author: "यरूशलम संवाददाता",
        date: "30 Nov 2026",
        paragraphs: [
          "यरूशलम — सरकार गठन पर सहमति न बनने से इजरायल में लंबे समय से जारी राजनीतिक अनिश्चितता और बढ़ गई है।"
        ]
      },
      {
        id: "videsh-pakistan-saudi-arabia-mecca-alliance",
        category: "विदेश / सैन्य कूटनीति",
        headline: "पाकिस्तान ने सऊदी अरब में तैनात किए सैनिक: मक्का रक्षा गठबंधन के तहत रियाद को सुरक्षा कवच",
        subhead: "हूती ड्रोन हमलों के खतरे से निपटने के लिए द्विपक्षीय सैन्य समझौते के तहत तैनाती।",
        image: "/images/pakistan_saudi_troops.jpg",
        author: "रियाद ब्यूरो",
        date: "30 Nov 2026",
        paragraphs: [
          "रियाद — पाकिस्तानी सैन्य बलों की इस नई तैनाती से खाड़ी क्षेत्र के सुरक्षा संतुलन पर गहरा प्रभाव पड़ने की संभावना है।"
        ]
      },
      {
        id: "videsh-california-earthquake-aftershocks",
        category: "विदेश / अमेरिका",
        headline: "अमेरिका के कैलिफोर्निया में 5.0 तीव्रता का भूकंप: लॉस एंजेलिस में इमारतों को नुकसान; 90 से अधिक आफ्टरशॉक्स",
        subhead: "मैनहट्टन बीच के निकट था केंद्र; आपातकालीन सेवाएं पूरी तरह मुस्तैद, किसी गंभीर हताहत की खबर नहीं।",
        image: "/images/california_earthquake.jpg",
        author: "लॉस एंजेलिस डेस्क",
        date: "30 Nov 2026",
        paragraphs: [
          "लॉस एंजेलिस — भूकंप के झटके इतने तेज थे कि कई उपनगरीय इलाकों में खिड़कियां चटक गईं और चिमनियां ढह गईं।"
        ]
      }
    ]
  },
  {
    key: "khel",
    title: "खेल",
    leadStory: {
      id: "khel-priyansh-arya-181-smat-record",
      category: "खेल / घरेलू टी20",
      headline: "सैयद मुश्ताक अली ट्रॉफी में प्रियांश आर्य का ऐतिहासिक तूफान: 68 गेंदों में 181 रन, 19 छक्के; तोड़ा केएल राहुल का रिकॉर्ड",
      subhead: "तमिलनाडु के खिलाफ टी20 इतिहास में किसी भी भारतीय का सर्वोच्च व्यक्तिगत स्कोर; विध्वंसक बल्लेबाजी का नया कीर्तिमान।",
      image: "/images/priyansh_arya.jpg",
      author: "स्पोर्ट्स डेस्क / चेन्नई",
      date: "30 Nov 2026",
      paragraphs: [
        "चेन्नई — दिल्ली के युवा कप्तान प्रियांश आर्य ने तमिलनाडु के खिलाफ विस्फोटक बल्लेबाजी करते हुए मात्र 68 गेंदों में 181 रनों की आतिशी पारी खेली।",
        "उनकी इस पारी में 19 गगनचुंबी छक्के शामिल रहे, जिससे उन्होंने केएल राहुल के 152* रनों के भारतीय टी20 रिकॉर्ड को ध्वस्त कर दिया।"
      ]
    },
    subStories: [
      {
        id: "khel-gukesh-sindarov-world-chess-geneva",
        category: "खेल / शतरंज",
        headline: "विश्व शतरंज चैंपियनशिप: डी गुकेश ने जेनेवा में जावोखिर सिंदारोव के खिलाफ शुरू किया खिताब बचाव",
        subhead: "20 वर्षीय भारतीय ग्रैंडमास्टर ने सफेद मोहरों से सोची-समझी शुरुआत की; 14 बाजियों का महा-मुकाबला।",
        image: "/images/sports-lead.jpg",
        author: "चेस रिपोर्टर",
        date: "30 Nov 2026",
        paragraphs: [
          "जेनेवा — दुनिया के सबसे युवा विश्व चैंपियन डी गुकेश ने शुरुआती राउंड में बेहतरीन संयम और तकनीकी पकड़ का प्रदर्शन किया।"
        ]
      },
      {
        id: "khel-india-nz-christchurch-second-test",
        category: "खेल / टेस्ट क्रिकेट",
        headline: "भारत बनाम न्यूजीलैंड टेस्ट श्रृंखला: वेलिंगटन में 720 रनों के ऐतिहासिक ड्रॉ के बाद क्राइस्टचर्च में निर्णायक भिड़ंत",
        subhead: "हरी पिच पर तेज गेंदबाजों की अग्निपरीक्षा; विश्व टेस्ट चैंपियनशिप फाइनल की दौड़ में भारत के लिए जीत जरूरी।",
        image: "/images/ind_nz_test.jpg",
        author: "क्रिकेट डेस्क",
        date: "30 Nov 2026",
        paragraphs: [
          "क्राइस्टचर्च — दोनों टीमें हेगले ओवल के मैदान पर दूसरे टेस्ट के लिए अभ्यास में जुट गई हैं।"
        ]
      },
      {
        id: "khel-carlos-alcaraz-atp-finals-reflection",
        category: "खेल / टेनिस",
        headline: "कार्लोस अल्कराज ने ट्यूरिन में जीता पहला एटीपी फाइनल्स खिताब: सत्र के समापन पर विश्व नंबर 1 बनने की ओर कदम",
        subhead: "स्पेनिश स्टार ने विश्व के शीर्ष आठ खिलाड़ियों के महाकुंभ में अजेय रहकर उठाई ट्रॉफी।",
        image: "/images/vaichariki-mbappe.jpg",
        author: "टेनिस ब्यूरो",
        date: "30 Nov 2026",
        paragraphs: [
          "ट्यूरिन — अल्कराज ने अपने आक्रामक बेसलाइन गेम से खिताबी मुकाबले में एकतरफा जीत दर्ज की।"
        ]
      }
    ]
  },
  {
    key: "vyapar",
    title: "व्यापार",
    leadStory: {
      id: "vyapar-parliament-expansion-policy-stability",
      category: "व्यापार / अर्थव्यवस्था",
      headline: "संसद में परिसीमन और सीट वृद्धि से नीतिगत निरंतरता को बल: ₹12 लाख करोड़ के बुनियादी ढांचा निवेश पर सकारात्मक असर",
      subhead: "लोकसभा में 850 सीटों की भावी व्यवस्था और 2051 तक राज्य हिस्सेदारी फ्रीज होने से औद्योगिक जगत और निवेशकों में भरोसा बढ़ा।",
      image: "/images/sansad_bhavan_complex.jpg",
      author: "इकोनॉमिक ब्यूरो / नई दिल्ली",
      date: "30 Nov 2026",
      paragraphs: [
        "नई दिल्ली — संसद के विशेष सत्र में पेश किए गए संवैधानिक सुधारों का भारतीय शेयर बाजार और उद्योग जगत ने स्वागत किया है। राजनीतिक स्थिरता और संघीय संतुलन की गारंटी से दीर्घावधि पूंजीगत निवेश को प्रोत्साहन मिलेगा।",
        "सीआईआई और फिक्की के प्रमुखों ने कहा कि 2029 से 33% महिला आरक्षण और नए संसदीय प्रतिनिधित्व से समावेशी विकास को गति मिलेगी।"
      ]
    },
    subStories: [
      {
        id: "vyapar-spain-election-european-markets-rally",
        category: "व्यापार / वैश्विक बाजार",
        headline: "स्पेन में दक्षिणपंथी पीपुल्स पार्टी की जीत से यूरोपीय शेयर बाजारों में उछाल; ऊर्जा और बैंकिंग शेयरों में तेजी",
        subhead: "आईबेक्स 35 सूचकांक में 2.5% की बढ़त; व्यावसायिक करों में कटौती और निवेश-अनुकूल नीतियों की उम्मीद।",
        image: "/images/spain_election_feijoo.jpg",
        author: "मार्केट डेस्क",
        date: "30 Nov 2026",
        paragraphs: [
          "मैड्रिड — फेइजो की जीत से यूरोपीय निवेशकों ने राहत की सांस ली है और सरकारी बांड यील्ड में स्थिरता आई है।"
        ]
      },
      {
        id: "vyapar-nvidia-market-cap-huang-momentum",
        category: "व्यापार / टेक शेयर",
        headline: "जेनसन हुआंग की वापसी के बाद एनवीडिया का मार्केट कैप नए शिखर पर; वैश्विक एआई हार्डवेयर मांग में उछाल जारी",
        subhead: "वॉल स्ट्रीट विश्लेषकों ने कंपनी के मूल्य लक्ष्य को बढ़ाया; चिपसेट आपूर्ति श्रृंखला में भारतीय तकनीकी कंपनियों को लाभ।",
        image: "/images/nvidia_huang.jpg",
        author: "फाइनेंशियल रिपोर्टर",
        date: "30 Nov 2026",
        paragraphs: [
          "न्यूयॉर्क — एनवीडिया के शेयरों में तेजी से दुनिया भर के सेमीकंडक्टर और एआई संबंधित शेयरों में भारी खरीदारी देखी गई।"
        ]
      },
      {
        id: "vyapar-india-nepal-cross-border-corridor",
        category: "व्यापार / लॉजिस्टिक्स",
        headline: "भारत-नेपाल ₹15,000 करोड़ का सहायता पैकेज: सीमा-पार ऊर्जा गलियारे और रेल कार्गो का विस्तार शुरू",
        subhead: "अयोध्या-जनकपुर रेल मार्ग के शुभारंभ से द्विपक्षीय व्यापार में सालाना 30% वृद्धि की उम्मीद।",
        image: "/images/india_nepal.jpg",
        author: "व्यापार संवाददाता",
        date: "30 Nov 2026",
        paragraphs: [
          "काठमांडू/नई दिल्ली — दोनों देशों के बीच शुरू हुए एकीकृत चेकपोस्ट और बिजली व्यापार समझौते से सीमांत व्यापार में तेजी आई है।"
        ]
      }
    ]
  },
  {
    key: "vaichariki",
    title: "वैचारिकी",
    leadStory: {
      id: "vaichariki-special-session-nari-shakti-dawn",
      category: "वैचारिकी / संवैधानिक दर्शन",
      headline: "संसद में नारी शक्ति का नया सूर्योदय: 132वां संशोधन और भारतीय लोकतंत्र का भविष्यगामी विस्तार",
      subhead: "लोकसभा में 850 सीटों की रूपरेखा और 33 प्रतिशत महिला आरक्षण केवल सीटों का गणित नहीं, बल्कि 21वीं सदी के भारत के राजनीतिक नेतृत्व में महिलाओं की ऐतिहासिक भागीदारी का संकल्प है।",
      image: "/images/parliament_delimitation_special_session.jpg",
      author: "संपादकीय / संविधान एवं समाजशास्त्री",
      date: "30 Nov 2026",
      paragraphs: [
        "संसद के चार दिवसीय विशेष सत्र में संविधान (132वां संशोधन) विधेयक और परिसीमन विधेयक का पेश होना भारतीय गणराज्य के इतिहास में एक युगांतरकारी मोड़ है। विश्व के सबसे बड़े लोकतंत्र में जब 2029 से देश की संसद में एक तिहाई मातृशक्ति नीति निर्माण की धुरी बनेगी, तब लोकतंत्र अपनी वास्तविक सार्थकता को प्राप्त करेगा।",
        "इस विधायी पहल की सबसे बड़ी विशेषता इसका संघीय संतुलन है। दक्षिण भारतीय राज्यों की जनसंख्या नियंत्रण संबंधी चिंताओं का सम्मान करते हुए अंतर-राज्यीय सीट हिस्सेदारी को वर्ष 2051 तक फ्रीज करना और इसके साथ ही कुल सीटों में एकसमान 50 प्रतिशत की वृद्धि करना दूरदर्शी कूटनीति का प्रमाण है। एमके स्टालिन का समर्थन यह दर्शाता है कि जब राष्ट्रहित और संघीय अस्मिता का समन्वय होता है, तब लोकतंत्र अजेय बन जाता है।"
      ]
    },
    subStories: [
      {
        id: "vaichariki-spain-right-turn-europe-future",
        category: "वैचारिकी / वैश्विक राजनीति",
        headline: "यूरोप में दक्षिणपंथ का उभार: स्पेन चुनाव परिणाम और यूरोपीय संघ की बदलती राजनीति",
        subhead: "अल्बर्टो नुनेज फेइजो की जीत यह दिखाती है कि यूरोप के मतदाता आर्थिक चुनौतियों और आप्रवासन पर मजबूत नीतियों के पक्ष में खड़े हैं।",
        image: "/images/spain_election_feijoo.jpg",
        author: "अंतरराष्ट्रीय कूटनीति विश्लेषक",
        date: "30 Nov 2026",
        paragraphs: [
          "इटली, स्वीडन और अब स्पेन में दक्षिणपंथी सरकारों का आना यूरोपीय संघ के नीतिगत ढांचे में गहरे बदलाव का संकेत है।"
        ]
      },
      {
        id: "vaichariki-federal-delimitation-consensus-2051",
        category: "वैचारिकी / संघीय ढांचा",
        headline: "संघीय ढांचा और परिसीमन संतुलन: 2051 तक सीट फ्रीज का फॉर्मूला क्यों बना सर्वसम्मत समाधान",
        subhead: "जनसंख्या नियंत्रण करने वाले राज्यों को दंडित न करने और लोकतंत्र के विस्तार के बीच संतुलन की संवैधानिक विजय।",
        image: "/images/stalin_india_bloc_delimitation.jpg",
        author: "वरिष्ठ राजनीतिक विश्लेषक",
        date: "30 Nov 2026",
        paragraphs: [
          "यह समझौता साबित करता है कि भारतीय संघवाद किसी भी जटिल गतिरोध का सौहार्दपूर्ण समाधान खोजने में पूरी तरह सक्षम है।"
        ]
      },
      {
        id: "vaichariki-ladakh-himalayan-seismic-alert",
        category: "वैचारिकी / पर्यावरण एवं भूगर्भ",
        headline: "हिमालय की भूगर्भीय संवेदनशीलता: लद्दाख से नेपाल तक भूकंप की चेतावनी और आपदा प्रबंधन की तैयारी",
        subhead: "लद्दाख में 5.5 और हाल ही में नेपाल में आए भूकंप यह याद दिलाते हैं कि हिमालयी पट्टी पर निर्माण और सुरक्षा की वैज्ञानिक समीक्षा अनिवार्य है।",
        image: "/images/ladakh_earthquake_leh.jpg",
        author: "भू-वैज्ञानिक एवं पर्यावरणविद्",
        date: "30 Nov 2026",
        paragraphs: [
          "टेक्टोनिक प्लेटों के निरंतर दबाव के बीच लद्दाख की धरती का कांपना भविष्य के लिए पूर्व-चेतावनी प्रणालियों के आधुनिकीकरण का स्पष्ट संदेश है।"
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
