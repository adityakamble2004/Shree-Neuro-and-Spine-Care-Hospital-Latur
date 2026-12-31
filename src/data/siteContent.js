// All editable website copy and clinic details live in this file.
export const siteContent = {
  hospital: {
    name: { en: 'Shree Neurocare Center', mr: 'श्री न्युरोकेअर सेंटर' },
    address: 'Divanaji Mangal Karyalay Road, near Nana Nani Park, Sawe Wadi, Latur, Maharashtra 413512',
    addressMr: 'दिवाणजी मंगल कार्यालय रोड, नाना नानी पार्कजवळ, सावेवाडी, लातूर, महाराष्ट्र ४१३५१२',
    phone: '9730140538',
    phoneDisplay: '97301 40538',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Sanwad%20R-2%2F909%2F1%20Ushakiran%20Theatre%20Barshi%20Road%20Latur%20413512',
    feeNote: { en: 'Fees may change; please confirm by phone.', mr: 'फीमध्ये बदल होऊ शकतो; कृपया फोन करून खात्री करा.' }
  },
  nav: [
    { path: '/', key: 'home' },
    { path: '/doctors', key: 'doctors' },
    { path: '/neuro-tests-fees', key: 'neuroFees' },
    { path: '/gynaecology', key: 'gynaecology' },
    { path: '/physiotherapy', key: 'physiotherapy' },
    { path: '/career-guidance', key: 'career' },
    { path: '/patient-instructions', key: 'instructions' },
    { path: '/contact', key: 'contact' }
  ],
  labels: {
    en: {
      home: 'Home', doctors: 'Doctors', neuroFees: 'Neuro Tests & Fees',
      gynaecology: 'Gynaecology', physiotherapy: 'Physiotherapy',
      career: 'Career Guidance', instructions: 'Patient Instructions', contact: 'Contact',
      call: 'Call the center', directions: 'Get directions', learnMore: 'Explore services',
      meetDoctors: 'Meet our doctors', services: 'Services', fees: 'Fees (₹)',
      feeNote: 'Fees may change; please confirm by phone.',
      address: 'Address', phone: 'Phone', portable: 'Portable testing is available.',
      homeVisits: 'Home visits available.', rupees: '₹', menu: 'Open menu', close: 'Close menu',
      language: 'मराठी', welcome: 'Care and guidance, with clarity.',
      tagline: 'Neurology • Women’s health • Physiotherapy • Career guidance',
      intro: 'Consultation and care services at Shree Neurocare Center, Latur.',
      doctor: 'Doctor', qualification: 'Qualification', role: 'Speciality',
      contactPerson: 'Contact', service: 'Service', amount: 'Fee',
      noForm: 'For appointments and fee confirmation, please call the relevant contact.'
    },
    mr: {
      home: 'मुख्यपृष्ठ', doctors: 'डॉक्टर', neuroFees: 'न्यूरो तपासण्या व फी',
      gynaecology: 'स्त्रीरोग विभाग', physiotherapy: 'फिजिओथेरपी',
      career: 'करिअर मार्गदर्शन', instructions: 'रुग्णांसाठी सूचना', contact: 'संपर्क',
      call: 'केंद्राला फोन करा', directions: 'मार्ग पहा', learnMore: 'सेवा पहा',
      meetDoctors: 'आमचे डॉक्टर', services: 'सेवा', fees: 'फी (₹)',
      feeNote: 'फीमध्ये बदल होऊ शकतो; कृपया फोन करून खात्री करा.',
      address: 'पत्ता', phone: 'फोन', portable: 'पोर्टेबल तपासणीची सुविधा उपलब्ध आहे.',
      homeVisits: 'घरी येऊन सेवा उपलब्ध आहे.', menu: 'मेन्यू उघडा', close: 'मेन्यू बंद करा',
      language: 'English', welcome: 'काळजी आणि मार्गदर्शन, स्पष्टतेसह.',
      tagline: 'न्यूरोलॉजी • महिलांचे आरोग्य • फिजिओथेरपी • करिअर मार्गदर्शन',
      intro: 'लातूर येथील श्री न्युरोकेअर सेंटरमध्ये सल्ला व आरोग्य सेवा.',
      doctor: 'डॉक्टर', qualification: 'शैक्षणिक पात्रता', role: 'विशेषज्ञता',
      contactPerson: 'संपर्क', service: 'सेवा', amount: 'फी',
      noForm: 'अपॉइंटमेंट आणि फीची खात्री करण्यासाठी संबंधित संपर्क क्रमांकावर फोन करा.'
    }
  },
  doctors: [
    {
      name: 'Dr. Devashish Ruikar',
      nameMr: 'डॉ. देवाशिष रुईकर',
      qualification: 'MD (Medicine), DNB (Neurology)',
      qualificationMr: 'एम.डी. (मेडिसिन), डी.एन.बी. (न्यूरोलॉजी)',
      role: 'Consultant Neurophysician',
      roleMr: 'कन्सल्टंट न्यूरोफिजिशियन'
    },
    {
      name: 'Dr. Prachi Ruikar',
      nameMr: 'डॉ. प्राची रुईकर',
      qualification: 'MBBS, DGO',
      qualificationMr: 'एम.बी.बी.एस., डी.जी.ओ.',
      role: 'Gynaecologist, Obstetrician and Infertility Specialist',
      roleMr: 'स्त्रीरोगतज्ज्ञ, प्रसूतीतज्ज्ञ व वंध्यत्व उपचारतज्ज्ञ'
    }
  ],
  neuro: {
    conditions: {
      en: ['Epilepsy', 'Paralysis', 'Headache', 'Dizziness', 'Limb weakness', 'Brain and nerve disorders', 'Neck and back pain', 'Numbness', 'Tremor', 'Parkinson’s disease', 'Memory problems'],
      mr: ['अपस्मार (फिट्स)', 'पक्षाघात', 'डोकेदुखी', 'चक्कर येणे', 'हात-पायांत अशक्तपणा', 'मेंदू व नसांचे विकार', 'मान व पाठदुखी', 'बधिरपणा', 'हातापायांना कंप', 'पार्किन्सन्स आजार', 'स्मरणशक्तीच्या समस्या']
    },
    fees: [
      { en: 'First visit', mr: 'पहिली भेट', fee: 300 },
      { en: 'Follow-up within 30 days', mr: '३० दिवसांच्या आत फॉलो-अप', fee: 200 },
      { en: 'EEG', mr: 'ईईजी (EEG)', fee: 900 },
      { en: 'NCV', mr: 'एनसीव्ही (NCV)', fee: 1000 },
      { en: 'RNS', mr: 'आरएनएस (RNS)', fee: 1000 },
      { en: 'VEP', mr: 'व्हीईपी (VEP)', fee: 800 },
      { en: 'VEMP', mr: 'व्हीईएमपी (VEMP)', fee: 800 },
      { en: 'BERA', mr: 'बेरा (BERA)', fee: 800 },
      { en: 'EMG', mr: 'ईएमजी (EMG)', fee: 1500 }
    ]
  },
  gynaecology: {
    en: ['Pregnancy and post-delivery care', 'Women’s health', 'Infertility', 'Family planning', 'Copper-T', 'Garbha Sanskar', 'Caesarean delivery', 'Normal and painless delivery', 'Laparoscopic surgery', 'Uterine surgery', 'Family planning surgery'],
    mr: ['गर्भधारणा व प्रसूतीनंतरची काळजी', 'महिलांचे आरोग्य', 'वंध्यत्व उपचार', 'कुटुंब नियोजन', 'कॉपर-टी', 'गर्भसंस्कार', 'सिझेरियन प्रसूती', 'नैसर्गिक व वेदनारहित प्रसूती', 'दुर्बिणीद्वारे शस्त्रक्रिया', 'गर्भाशयावरील शस्त्रक्रिया', 'कुटुंब नियोजन शस्त्रक्रिया']
  },
  physiotherapy: {
    fees: [
      { en: 'IFT', mr: 'आयएफटी (IFT)', fee: 100 },
      { en: 'TENS', mr: 'टेन्स (TENS)', fee: 100 },
      { en: 'Laser', mr: 'लेझर', fee: 300 },
      { en: 'Ultrasound', mr: 'अल्ट्रासाऊंड', fee: 150 },
      { en: 'IR / UVR', mr: 'आयआर / यूव्हीआर', fee: 150 },
      { en: 'Exercise', mr: 'व्यायाम', fee: 100 }
    ],
    contacts: [
      { name: 'Dr. Sachin Kokane', nameMr: 'डॉ. सचिन कोकणे', phone: '9890461348', display: '98904 61348' },
      { name: 'Vikas Zambre', nameMr: 'विकास झांबरे', phone: '9922855528', display: '99228 55528' }
    ]
  },
  career: {
    fees: [
      { en: 'Aptitude test and counselling', mr: 'कल चाचणी व समुपदेशन', fee: 2500 },
      { en: 'Exam excellence', mr: 'परीक्षा उत्कृष्टता मार्गदर्शन', fee: 3000 },
      { en: 'Neuro-psychological counselling', mr: 'न्यूरो-सायकोलॉजिकल समुपदेशन', fee: 200 }
    ],
    contact: { name: 'Dr. Amit Khubba', nameMr: 'डॉ. अमित खुब्बा', phone: '9730702882', display: '97307 02882' }
  },
  instructions: {
    en: [
      'If you miss your turn, you will be sent in after 4 more patients.',
      'Arrive at least 10 minutes before your given time.',
      'The given time is approximate.',
      'After getting your number, wait to be called by name.',
      'Only one relative may come in for the examination.',
      'Please keep quiet.'
    ],
    mr: [
      'तुमचा नंबर चुकल्यास आणखी ४ रुग्णांनंतर तुम्हाला आत पाठवले जाईल.',
      'दिलेल्या वेळेच्या किमान १० मिनिटे आधी पोहोचा.',
      'दिलेली वेळ अंदाजे आहे.',
      'नंबर मिळाल्यानंतर नावाने बोलावले जाईपर्यंत प्रतीक्षा करा.',
      'तपासणीसाठी फक्त एका नातेवाईकाला आत येण्याची परवानगी आहे.',
      'कृपया शांतता राखा.'
    ]
  }
}