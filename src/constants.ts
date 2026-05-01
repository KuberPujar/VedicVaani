import { Category, VedicText } from './types';

export const CATEGORIES: Category[] = [
  {
    id: 'vedas',
    name: { en: 'Vedas', hi: 'वेद', sa: 'वेदाः', kn: 'ವೇದಗಳು', te: 'వేదాలు', ta: 'வேதங்கள்', ml: 'വേദങ്ങൾ' },
    description: { 
      en: 'The four most ancient sacred texts of Hinduism.', 
      hi: 'हिंदू धर्म के चार सबसे प्राचीन पवित्र ग्रंथ।',
      sa: 'हिन्दुधर्मस्य चत्वारः प्राचीनतमाः पवित्राः ग्रन्थाः।',
      kn: 'ಹಿಂದೂ ಧರ್ಮದ ನಾಲ್ಕು ಅತ್ಯಂತ ಪ್ರಾಚೀನ ಪವಿತ್ರ ಗ್ರಂಥಗಳು.',
      te: 'హిందూ ధర్మం యొక్క నాలుగు అత్యంత పురాతన పవిత్ర గ్రంథాలు.',
      ta: 'இந்து மதத்தின் நான்கு மிகப்பழமையான புனித நூல்கள்.',
      ml: 'ഹിന്ദുമതത്തിലെ ഏറ്റവും പുരാതനമായ നാല് വിശുദ്ധ ഗ്രന്ഥങ്ങൾ.'
    },
    icon: 'BookOpen'
  },
  {
    id: 'puranas',
    name: { en: 'Puranas', hi: 'पुराण', sa: 'पुराणानि', kn: 'ಪುರಾಣಗಳು', te: 'పురాణాలు', ta: 'புరాணங்கள்', ml: 'ಪುರಾಣങ്ങൾ' },
    description: { 
      en: 'Ancient Indian literature about a wide range of topics.', 
      hi: 'विभिन्न विषयों के बारे में प्राचीन भारतीय साहित्य।',
      sa: 'विविधविषयेषु प्राचीनभारतीयसाहित्यम्।',
      kn: 'ಅನೇಕ ವಿಷಯಗಳ ಬಗ್ಗೆ ಪ್ರಾಚೀನ ಭಾರತೀಯ ಸಾಹಿತ್ಯ.',
      te: 'వివిధ అంశాలపై ప్రాచీన భారతీయ సాహిత్యం.',
      ta: 'பல்வேறு தலைப்புகளைப் பற்றிய பண்டைய இந்திய இலக்கியங்கள்.',
      ml: 'വിവിധ വിഷയങ്ങളെക്കുറിച്ചുള്ള പുരാതന ഇന്ത്യൻ സാഹിത്യം.'
    },
    icon: 'Scroll'
  },
  {
    id: 'upanishads',
    name: { en: 'Upanishads', hi: 'उपनिषद', sa: 'उपनिषदः', kn: 'ಉಪನಿಷತ್ತುಗಳು', te: 'ఉపనిషత్తులు', ta: 'உபநிடதங்கள்', ml: 'ഉപനിഷത്തുകൾ' },
    description: { 
      en: 'The core philosophical concepts of Hinduism.', 
      hi: 'हिंदू धर्म की मुख्य दार्शनिक अवधारणाएं।',
      sa: 'हिन्दुधर्मस्य मुख्यदार्शनिकसिद्धान्ताः।',
      kn: 'ಹಿಂದೂ ಧರ್ಮದ ಮೂಲ ತಾತ್ವಿಕ ಪರಿಕಲ್ಪನೆಗಳು.',
      te: 'హిందూ ధర్మం యొక్క ప్రధాన తాత్విక భావనలు.',
      ta: 'இந்து மதத்தின் முக்கிய தத்துவ கருத்துக்கள்.',
      ml: 'ഹിന്ദുമതത്തിലെ പ്രധാന ദാർശനിക്ക ആശയങ്ങൾ.'
    },
    icon: 'Lightbulb'
  },
  {
    id: 'wisdom',
    name: { en: 'Vedic Wisdom', hi: 'वैदिक ज्ञान', sa: 'वैदिकज्ञानम्', kn: 'ವೈದಿಕ ಜ್ಞಾನ', te: 'వైదిక జ్ఞానం', ta: 'வைதிக ஞானம்', ml: 'വേദ ജ്ഞാനം' },
    description: { 
      en: 'General Vedic knowledge and lifestyle guidance.', 
      hi: 'सामान्य वैदिक ज्ञान और जीवनशैली मार्गदर्शन।',
      sa: 'सामान्यं वैदिकज्ञानं जीवनशैलीमार्गदर्शनं च।',
      kn: 'ಸಾಮಾನ್ಯ ವೈದಿಕ ಜ್ಞಾನ ಮತ್ತು ಜೀವನಶೈಲಿ ಮಾರ್ಗದರ್ಶನ.',
      te: 'సాధారణ వైదిక జ్ఞందం మరియు జీవనశైలి మార్గదర్శకత్వం.',
      ta: 'பொதுவான வைதிக ஞானம் மற்றும் வாழ்க்கை முறை வழிகாட்டுதல்.',
      ml: 'പൊതുവായ വൈദിക അറിവും ജീവിതശൈലി മാർഗ്ഗനിർദ്ദേശവും.'
    },
    icon: 'Sparkles'
  }
];

export const VEDIC_TEXTS: VedicText[] = [
  {
    id: 'rig-veda',
    categoryId: 'vedas',
    title: { en: 'Rig Veda', hi: 'ऋग्वेद', sa: 'ऋग्वेदः', kn: 'ಋಗ್ವೇದ', te: 'ఋగ్వేదం', ta: 'ரிக் வேதம்', ml: 'ഋഗ്വേദം' },
    summary: { 
      en: 'The oldest of the Vedas, consists of hymns to various deities.', 
      hi: 'वेदों में सबसे पुराना, इसमें विभिन्न देवी-देवताओं के लिए भजन शामिल हैं।',
      sa: 'वेदेषु प्राचीनतमः, अस्मिन् विविधानां देवानां स्तुतयः सन्ति।'
    },
    items: ['Mandala 1', 'Mandala 2', 'Mandala 3', 'Mandala 4', 'Mandala 5', 'Mandala 6', 'Mandala 7', 'Mandala 8', 'Mandala 9', 'Mandala 10']
  },
  {
    id: 'sama-veda',
    categoryId: 'vedas',
    title: { en: 'Sama Veda', hi: 'सामवेद', sa: 'सामवेदः', kn: 'ಸಾಮವೇದ', te: 'సామవేదం', ta: 'சாம வேதம்', ml: 'സാമവേദം' },
    summary: { 
      en: 'The Veda of Melodies and Chants.', 
      hi: 'धुनों और मंत्रों का वेद।',
      sa: 'गायनस्य मन्त्राणां च वेदः।'
    },
    items: ['Archika', 'Stobha', 'Gana']
  },
  {
    id: 'yajur-veda',
    categoryId: 'vedas',
    title: { en: 'Yajur Veda', hi: 'यजुर्वेद', sa: 'यजुर्वेदः', kn: 'ಯಜುರ್ವೇದ', te: 'యజుర్వేదం', ta: 'யஜுர் வேதம்', ml: 'யജുർവേദം' },
    summary: { 
      en: 'Composed of archaic prose mantras and also some verses borrowed from the Rig Veda.', 
      hi: 'प्राचीन गद्य मंत्रों और ऋग्वेद से लिए गए कुछ भजनों से बना है।',
      sa: 'गद्यमयाः मन्त्राः अत्र सन्ति।'
    },
    items: ['Shukla Yajurveda', 'Krishna Yajurveda']
  },
  {
    id: 'atharva-veda',
    categoryId: 'vedas',
    title: { en: 'Atharva Veda', hi: 'अथर्ववेद', sa: 'अथर्ववेदः', kn: 'ಅಥರ್ವವೇದ', te: 'అథర్వవేదం', ta: 'அதர்வ வேதம்', ml: 'അഥർവ്വവേദം' },
    summary: { 
      en: 'Includes magical spells, prayers, and hymns.', 
      hi: 'इसमें जादुई मंत्र, प्रार्थनाएं और भजन शामिल हैं।',
      sa: 'मन्त्राः प्रार्थनाः च सन्ति।'
    },
    items: ['Kanda 1', 'Kanda 2', 'Kanda 3', 'Kanda 20']
  },
  {
    id: 'brahma-purana',
    categoryId: 'puranas',
    title: { en: 'Brahma Purana', hi: 'ब्रह्म पुराण', sa: 'ब्रह्मपुराणम्', kn: 'ಬ್ರಹ್ಮ ಪುರಾಣ', te: 'బ్రహ్మ పురాణం', ta: 'பிரம்ம புராணம்', ml: 'ബ്രഹ്മപുരാണം' },
    summary: { en: 'Focuses on creation and holy places.', hi: 'सृष्टि और पवित्र स्थानों पर केंद्रित है।' },
    items: ['Purva Bhaga', 'Uttara Bhaga']
  },
  {
    id: 'padma-purana',
    categoryId: 'puranas',
    title: { en: 'Padma Purana', hi: 'पद्म पुराण', sa: 'पद्मपुराणम्', kn: 'ಪದ್ಮ ಪುರಾಣ', te: 'పద్మ పురాణం', ta: 'பத்ம புராணம்', ml: 'പത്മപുരാണം' },
    summary: { en: 'Discusses creation, geography, and various legends.', hi: 'सृष्टि, भूगोल और विभिन्न किंवदंतियों पर चर्चा करता है।' },
    items: ['Srishti Khanda', 'Bhumi Khanda', 'Swarga Khanda', 'Patala Khanda', 'Uttara Khanda']
  },
  {
    id: 'shiva-purana',
    categoryId: 'puranas',
    title: { en: 'Shiva Purana', hi: 'शिव पुराण', sa: 'शिवपुराणम्', kn: 'ಶಿವ ಪುರಾಣ', te: 'శివ పురాణం', ta: 'சிவ புராணம்', ml: 'ശിവപുരാണം' },
    summary: { 
      en: 'Dedicated to Lord Shiva and Goddess Parvati.', 
      hi: 'भगवान शिव और देवी पार्वती को समर्पित।',
      sa: 'भगवान् शिवस्य च पार्वत्याः च चर्चा अत्र अस्ति।'
    },
    items: ['Vidyeśvara Saṁhitā', 'Rudra Saṁhitā', 'Śatarudra Saṁhitā', 'Koṭirudra Saṁhitā', 'Umā Saṁhitā', 'Kailāsa Saṁhitā', 'Vāyu Saṁhitā']
  },
  {
    id: 'vishnu-purana',
    categoryId: 'puranas',
    title: { en: 'Vishnu Purana', hi: 'विष्णु पुराण', sa: 'विष्णुपुराणम्', kn: 'ವಿಷ್ಣು ಪುರಾಣ', te: 'విష్ణు పురాణం', ta: 'விஷ்ணு புராணம்', ml: 'വിഷ്ണുപുരാണം' },
    summary: { 
      en: 'One of the most important Puranas, describing Lord Vishnu.', 
      hi: 'सबसे महत्वपूर्ण पुराणों में से एक, भगवान विष्णु का वर्णन करता है।',
      sa: 'विष्णुः प्रमुखदेवः अत्र वर्णितः।'
    },
    items: ['Book 1', 'Book 2', 'Book 3', 'Book 4', 'Book 5', 'Book 6']
  },
  {
    id: 'bhagavata-purana',
    categoryId: 'puranas',
    title: { en: 'Bhagavata Purana', hi: 'श्रीमद्भागवत पुराण', sa: 'श्रीमद्भागवतपुराणम्', kn: 'ಭಾಗವತ ಪುರಾಣ', te: 'భాగవత పురాణం', ta: 'பாகவத புராணம்', ml: 'ಭಾಗವತപുരാണം' },
    summary: { 
      en: 'Focuses on Bhakti (devotion) to Krishna.', 
      hi: 'कृष्ण के प्रति भक्ति पर केंद्रित है।',
      sa: 'कृष्णभक्तिः अत्र प्रमुखविषयः।'
    },
    items: ['Skanda 1', 'Skanda 2', 'Skanda 3', 'Skanda 4', 'Skanda 5', 'Skanda 6', 'Skanda 7', 'Skanda 8', 'Skanda 9', 'Skanda 10', 'Skanda 11', 'Skanda 12']
  },
  {
    id: 'narada-purana',
    categoryId: 'puranas',
    title: { en: 'Narada Purana', hi: 'नारद पुराण', sa: 'नारदपुराणम्', kn: 'ನಾರದ ಪುರಾಣ', te: 'నారద పురాణం', ta: 'நாரத புராணம்', ml: 'നാരദപുരാണം' },
    summary: { en: 'Deals with Vedangas, religious duties, and holy places.', hi: 'वेदांगों, धार्मिक कर्तव्यों और पवित्र स्थानों से संबंधित है।' },
    items: ['Purva Bhaga', 'Uttara Bhaga']
  },
  {
    id: 'markandeya-purana',
    categoryId: 'puranas',
    title: { en: 'Markandeya Purana', hi: 'मार्कण्डेय पुराण', sa: 'मार्कण्डेयपुराणम्', kn: 'ಮಾರ್ಕಂಡೇಯ ಪುರಾಣ', te: 'మార్కండేయ పురాణం', ta: 'மார்க்கண்டேய புராணம்', ml: 'മാർക്കണ്ഡേയപുരാണം' },
    summary: { en: 'Contains the famous Devi Mahatmya (Durga Saptashati).', hi: 'इसमें प्रसिद्ध देवी महात्म्य (दुर्गा सप्तशती) शामिल है।' },
    items: ['Creation of World', 'Devi Mahatmya', 'Vedic Legends']
  },
  {
    id: 'agni-purana',
    categoryId: 'puranas',
    title: { en: 'Agni Purana', hi: 'अग्नि पुराण', sa: 'अग्निपुराणम्', kn: 'ಅಗ್ನಿ ಪುರಾಣ', te: 'అగ్ని పురాణం', ta: 'அக்னி புராணம்', ml: 'അഗ്നിപുരാണം' },
    summary: { en: 'An encyclopedic Purana covering medicine, grammar, and arts.', hi: 'एक विश्वकोश पुराण जिसमें चिकित्सा, व्याकरण और कलाएं शामिल हैं।' },
    items: ['Vidya Bhaga', 'Dharma Bhaga', 'Ayurveda Bhaga']
  },
  {
    id: 'bhavishya-purana',
    categoryId: 'puranas',
    title: { en: 'Bhavishya Purana', hi: 'भविष्य पुराण', sa: 'भविष्यपुराणम्', kn: 'ಭವಿಷ್ಯ ಪುರಾಣ', te: 'భవిష్య పురాణం', ta: 'பவிஷ்ய புராணம்', ml: 'ഭവിഷ്യപുരാണം' },
    summary: { en: 'Contains prophecies about the future and genealogy.', hi: 'भविष्य की भविष्यवाणियों और वंशावली के बारे में जानकारी है।' },
    items: ['Brahma Parva', 'Madhyama Parva', 'Pratisarga Parva', 'Uttara Parva']
  },
  {
    id: 'brahmavaivarta-purana',
    categoryId: 'puranas',
    title: { en: 'Brahmavaivarta Purana', hi: 'ब्रह्मवैवर्त पुराण', sa: 'ब्रह्मवैवर्तपुराणम्', kn: 'ಬ್ರಹ್ಮವೈವರ್ತ ಪುರಾಣ', te: 'బ్రహ్మవైవర్త పురాణం', ta: 'பிரம்மவைவர்த்த புராணம்', ml: 'ബ്രഹ്മവൈവർത്തപുരാണം' },
    summary: { en: 'Focuses on the childhood of Krishna and Radha.', hi: 'कृष्ण और राधा के बचपन पर केंद्रित है।' },
    items: ['Brahma Khanda', 'Prakriti Khanda', 'Ganesha Khanda', 'Krishna Janma Khanda']
  },
  {
    id: 'linga-purana',
    categoryId: 'puranas',
    title: { en: 'Linga Purana', hi: 'लिंग पुराण', sa: 'लिङ्गपुराणम्', kn: 'ಲಿಂಗ ಪುರಾಣ', te: 'లింగ పురాణం', ta: 'லிங்க புராணம்', ml: 'ലിംഗപുരാണം' },
    summary: { en: 'Deals with the worship of Shiva and the origin of the Universe.', hi: 'शिव की पूजा और ब्रह्मांड की उत्पत्ति से संबंधित है।' }
  },
  {
    id: 'varaha-purana',
    categoryId: 'puranas',
    title: { en: 'Varaha Purana', hi: 'वराह पुराण', sa: 'वराहपुराणम्', kn: 'ವರಾಹ ಪುರಾಣ', te: 'వరాహ పురాణం', ta: 'வராக புராணம்', ml: 'வరాహపురాణం' },
    summary: { en: 'Describes the Varaha avatar of Lord Vishnu.', hi: 'भगवान विष्णु के वराह अवतार का वर्णन करता है।' },
    items: ['Purva Bhaga', 'Uttara Bhaga']
  },
  {
    id: 'skanda-purana',
    categoryId: 'puranas',
    title: { en: 'Skanda Purana', hi: 'स्कंद पुराण', sa: 'स्कन्दपुराणम्', kn: 'ಸ್ಕಂದ ಪುರಾಣ', te: 'ಸ್ಕಂದ ಪುರಾణం', ta: 'ஸ்கந்த புராணம்', ml: 'സ്കന്ദപുരാണം' },
    summary: { en: 'The largest Purana, dedicated to Lord Skanda (Kartikeya).', hi: 'सबसे बड़ा पुराण, भगवान स्कंद (कार्तिकेय) को समर्पित।' },
    items: ['Maheshwara Khanda', 'Vaishnava Khanda', 'Brahma Khanda', 'Kashi Khanda', 'Avantya Khanda', 'Nagar Khanda', 'Prabhasa Khanda']
  },
  {
    id: 'vamana-purana',
    categoryId: 'puranas',
    title: { en: 'Vamana Purana', hi: 'वामन पुराण', sa: 'वामनपुराणम्', kn: 'ವಾಮನ ಪುರಾಣ', te: 'ವಾಮನ ಪುರಾಣ', ta: 'வாமன புராணம்', ml: 'വാമനപുരാണം' },
    summary: { en: 'Dedicated to the Vamana avatar of Lord Vishnu.', hi: 'भगवान विष्णु के वामन अवतार को समर्पित।' }
  },
  {
    id: 'kurma-purana',
    categoryId: 'puranas',
    title: { en: 'Kurma Purana', hi: 'कूर्म पुराण', sa: 'कूर्मपुराणम्', kn: 'ಕೂರ್ಮ ಪುರಾಣ', te: 'కూర్మ పురాణం', ta: 'கூர்ம புராணம்', ml: 'കൂർമ്മപുരാണം' },
    summary: { en: 'Dedicated to the Kurma (tortoise) avatar of Lord Vishnu.', hi: 'भगवान विष्णु के कूर्म (कछुआ) अवतार को समर्पित।' },
    items: ['Purva Bhaga', 'Uttara Bhaga']
  },
  {
    id: 'matsya-purana',
    categoryId: 'puranas',
    title: { en: 'Matsya Purana', hi: 'मत्स्य पुराण', sa: 'मत्स्यपुराणम्', kn: 'ಮತ್ಸ್ಯ ಪುರಾಣ', te: 'మత్స్య పురాణం', ta: 'மத்சய புராணம்', ml: 'മത്സ്യപുരാണം' },
    summary: { en: 'Describes the Matsya (fish) avatar and the universal flood.', hi: 'मत्स्य (मछली) अवतार और प्रलय का वर्णन करता है।' }
  },
  {
    id: 'garuda-purana',
    categoryId: 'puranas',
    title: { en: 'Garuda Purana', hi: 'गरुड़ पुराण', sa: 'गरुडपुराणम्', kn: 'ಗರುಡ പുരಾಣ', te: 'గరుడ పురాణం', ta: 'கருட புராணம்', ml: 'ഗരുഡപുരാണം' },
    summary: { en: 'Deals with death, afterlife, and the journey of the soul.', hi: 'मृत्यु, पुनर्जन्म और आत्मा की यात्रा से संबंधित है।' },
    items: ['Achara Khanda', 'Dharma Khanda', 'Brahmaya Khanda']
  },
  {
    id: 'brahmanda-purana',
    categoryId: 'puranas',
    title: { en: 'Brahmanda Purana', hi: 'ब्रह्मांड पुराण', sa: 'ब्रह्माण्डपुराणम्', kn: 'ಬ್ರಹ್ಮಾಂಡ ಪುರಾಣ', te: 'బ్రహ్మాండ పురాణం', ta: 'பிரம்மாண்ட புராணம்', ml: 'ബ്രഹ്മാണ്ഡപുരാണം' },
    summary: { en: 'Discusses the creation of the universe (cosmic egg).', hi: 'ब्रह्मांड (ब्रह्मांडीय अंडा) के निर्माण पर चर्चा करता है।' },
    items: ['Purva Bhaga', 'Madhya Bhaga', 'Uttara Bhaga']
  },
  {
    id: 'isavasya-upanishad',
    categoryId: 'upanishads',
    title: { en: 'Isavasya Upanishad', hi: 'ईशावास्य उपनिषद', sa: 'ईशावास्योपनिषत्', kn: 'ಈಶಾವಾಸ್ಯ ಉಪನಿಷತ್ತು', te: 'ఈశావాస్య ఉపనిషత్తు', ta: 'ஈசாவாஸ்ய உபநிடதம்', ml: 'ഈശാവാസ്യ ఉపനിഷത്ത്' },
    summary: { 
      en: 'One of the shortest Upanishads, part of the Yajur Veda.', 
      hi: 'यजुर्वेद का हिस्सा, सबसे छोटे उपनिषदों में से एक।',
      sa: 'यजुर्वेदस्य भागः, लघुतमः उपनिषत्।'
    }
  },
  {
    id: 'katha-upanishad',
    categoryId: 'upanishads',
    title: { en: 'Katha Upanishad', hi: 'कठ उपनिषद', sa: 'कठोपनिषत्', kn: 'ಕಠ ಉಪನಿಷತ್ತು', te: 'కఠ ఉపనిషత్తు', ta: 'கட உபநிடதம்', ml: 'കഠ ഉപനിഷത്' },
    summary: { 
      en: 'Describes a conversation between Nachiketa and Yama (God of Death).', 
      hi: 'नचिकेता और यम के बीच बातचीत का वर्णन करता है।',
      sa: 'नचिकेता-यमयोः संवादः अत्र अस्ति।'
    }
  },
  {
    id: 'bhagavad-gita',
    categoryId: 'wisdom',
    title: { en: 'Bhagavad Gita', hi: 'भगवद गीता', sa: 'श्रीमद्भगवद्गीता', kn: 'ಭಗವದ್ಗೀತೆ', te: 'భాగవద్గీత', ta: 'பகவத் கீதை', ml: 'ഭഗവദ്ഗീത' },
    summary: { 
      en: 'A 700-verse Hindu scripture that is part of the epic Mahabharata.', 
      hi: 'महाभारत का हिस्सा, जिसमें 700 श्लोक हैं।',
      sa: 'कुरुक्षेत्ररणाङ्गणे श्रीकृष्णार्जुनयोः संवादः।'
    },
    items: ['Chapter 1', 'Chapter 2', 'Chapter 3', 'Chapter 4', 'Chapter 5', 'Chapter 6', 'Chapter 7', 'Chapter 8', 'Chapter 9', 'Chapter 10', 'Chapter 11', 'Chapter 12', 'Chapter 13', 'Chapter 14', 'Chapter 15', 'Chapter 16', 'Chapter 17', 'Chapter 18']
  },
  {
    id: 'ayurveda',
    categoryId: 'wisdom',
    title: { en: 'Ayurveda', hi: 'आयुर्वेद', sa: 'आयुर्वेदः', kn: 'ಆಯುರ್ವೇದ', te: 'ఆయుర్వేదం', ta: 'ஆயுர்வேதம்', ml: 'ആയുർവേദം' },
    summary: { 
      en: 'The science of life and medicine.', 
      hi: 'जीवन और चिकित्सा का विज्ञान।',
      sa: 'जीवनस्य स्वास्थ्यस्य च विज्ञानम्।'
    }
  }
];
