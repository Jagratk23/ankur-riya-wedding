/**
 * Wedding Invitation Configuration — Ankur & Riya (English + Hindi)
 * ------------------------------------------------------------------
 * Edit names, dates, venues, wishes, or photo paths below anytime.
 * Drop pre-wedding photos into `images/prewedding/` (`photo-1.jpg`..`photo-5.jpg`).
 */
window.WEDDING_CONFIG = {
  monogram: {
    firstInitial: "A",
    secondInitial: "R",
    display: "AR"
  },

  couple: {
    groom: "ANKUR",
    groomHi: "अंकुर",
    bride: "RIYA",
    brideHi: "रिया"
  },

  wedding: {
    dateDisplay: "11th DEC 2026, FRIDAY",
    dateDisplayHi: "11 दिसम्बर 2026, शुक्रवार",
    shortDate: "11 · 12 · 2026",
    venueFull: "LAL HAVELI NEAR I.T.O. OFFICE PATAN ROAD, JABALPUR (M.P.)",
    venueFullHi: "लाल हवेली, आई.टी.ओ. ऑफिस के पास, पाटन रोड, जबलपुर (म.प्र.)",
    venueName: "LAL HAVELI",
    venueNameHi: "लाल हवेली",
    venueAddressLine1: "Near I.T.O. Office, Patan Road,",
    venueAddressLine1Hi: "आई.टी.ओ. ऑफिस के पास, पाटन रोड,",
    venueCity: "Jabalpur (M.P.)",
    venueCityHi: "जबलपुर (म.प्र.)",
    venueNote: "All celebrations are held at Lal Haveli • 10th & 11th Dec 2026",
    venueNoteHi: "सभी मांगलिक कार्यक्रम लाल हवेली में संपन्न होंगे • 10 एवं 11 दिसम्बर 2026",
    venueImage: "", // Optional: set to "images/venue.jpg" if uploading a real venue photo
    googleMapsUrl: "https://maps.app.goo.gl/zGbaeLN55SBpq4s59",
    calendar: {
      title: "Wedding of Ankur & Riya",
      // 11th Dec 2026, 7:00 PM – 11:30 PM IST (Asia/Kolkata)
      startLocal: "20261211T190000",
      endLocal: "20261211T233000",
      timeZone: "Asia/Kolkata",
      location: "LAL HAVELI NEAR I.T.O. OFFICE PATAN ROAD, JABALPUR (M.P.)",
      details:
        "Wedding Invitation of Ankur & Riya\nVenue: LAL HAVELI NEAR I.T.O. OFFICE PATAN ROAD, JABALPUR (M.P.)\nGoogle Maps: https://maps.app.goo.gl/zGbaeLN55SBpq4s59\n\nSchedule:\n• Mata Ki Chauki: 10th Dec 2026, 12:00 PM - 3:00 PM\n• Sangeet: 10th Dec 2026, 7:00 PM - 11:00 PM\n• Haldi: 11th Dec 2026, 11:00 AM - 3:00 PM\n• Barat & Reception: 11th Dec 2026, 7:00 PM Onwards"
    }
  },

  ganeshCard: {
    mantra: "ॐ श्री गणेशाय नमः",
    shlokaLines: [
      "वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ ।",
      "निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥"
    ],
    translation:
      "O Lord Ganesha, of curved trunk and radiant grace like a million suns, bless this sacred union and remove all obstacles forevermore.",
    translationHi:
      "हे करोड़ों सूर्यों के समान तेजस्वी भगवान श्री गणेश, इस पावन विवाह संस्कार को निर्विघ्न संपन्न कर सदा अपना मंगलमय आशीर्वाद प्रदान करें।"
  },

  blessings: {
    heading: "With the Blessings of",
    headingHi: "शुभ आशीर्वाद",
    elders: [
      "LT. SHRI RAMNARAYAN KESHARWANI",
      "LT. SMT. VIDHYARANI KESHARWANI"
    ],
    eldersHi: [
      "स्व. श्री रामनारायण केशरवानी",
      "स्व. श्रीमती विद्यारानी केशरवानी"
    ],
    closingNote:
      "Whose eternal love, values, and divine blessings guide every step of our journey.",
    closingNoteHi:
      "जिनका असीम स्नेह, संस्कार और दिव्य आशीर्वाद हमारे जीवन के हर कदम पर पथ-प्रदर्शक हैं।"
  },

  families: {
    eyebrow: "The Families",
    eyebrowHi: "स्नेहिल निमंत्रण",
    groomParents: "SHRI BOBBY KESHARWANI & SMT. JYOTI KESHARWANI",
    groomParentsHi: "श्री बॉबी केशरवानी एवं श्रीमती ज्योति केशरवानी",
    togetherWith: "together with",
    togetherWithHi: "एवं",
    brideParents: "SHRI SUDHIR & SMT. SANGEETA",
    brideParentsHi: "श्री सुधीर एवं श्रीमती संगीता",
    invitationLine: "request your gracious presence at the wedding of",
    invitationLineHi: "आपको सपरिवार सादर आमंत्रित करते हैं, शुभ विवाह संस्कार में",
    conjunction: "&",
    conjunctionHi: "संग",
    subNote: "to bless the couple as they unite in sacred matrimony.",
    subNoteHi: "नवदम्पति को अपना स्नेह एवं शुभाशीष प्रदान करने हेतु पधारें।"
  },

  celebrations: [
    {
      id: "chauki",
      svgSymbol: "illus-chauki",
      artImage: "images/art/chauki.png",
      title: "Mata Ki Chauki",
      titleHi: "माता की चौकी",
      subtitle: "Sacred Bhajans, Divine Jyot & Aashirwad",
      subtitleHi: "पावन भजन, दिव्य ज्योत एवं माता रानी का आशीर्वाद",
      date: "10th Dec 2026",
      dateHi: "10 दिसम्बर 2026",
      dayLabel: "Thursday",
      dayLabelHi: "गुरुवार",
      time: "12:00 PM - 3:00 PM",
      timeHi: "दोपहर 12:00 से 3:00 बजे तक",
      venue: "Lal Haveli",
      venueHi: "लाल हवेली",
      venueDetail: "Lal Haveli, Near I.T.O. Office, Patan Road, Jabalpur (M.P.)",
      venueDetailHi: "लाल हवेली, आई.टी.ओ. ऑफिस के पास, पाटन रोड, जबलपुर (म.प्र.)",
      description:
        "We begin the wedding festivities bowing before Mata Rani with devotional bhajans, sacred jyot, and prasad alongside family and loved ones.",
      descriptionHi:
        "माता रानी के चरणों में वंदन, भक्तिमय भजनों, पावन ज्योत एवं प्रसाद के साथ हम विवाह के शुभ कार्यक्रमों का शुभारंभ करेंगे।",
      image: "",
      accentHex: "#9A3B26"
    },
    {
      id: "sangeet",
      svgSymbol: "illus-sangeet",
      artImage: "images/art/sangeet.png",
      title: "Sangeet",
      titleHi: "संगीत संध्या",
      subtitle: "An Evening of Music, Dance & Celebration",
      subtitleHi: "संगीत, नृत्य और उल्लास की सुहानी शाम",
      date: "10th Dec 2026",
      dateHi: "10 दिसम्बर 2026",
      dayLabel: "Thursday",
      dayLabelHi: "गुरुवार",
      time: "7:00 PM - 11:00 PM",
      timeHi: "शाम 7:00 से रात्रि 11:00 बजे तक",
      venue: "Lal Haveli",
      venueHi: "लाल हवेली",
      venueDetail: "Lal Haveli, Near I.T.O. Office, Patan Road, Jabalpur (M.P.)",
      venueDetailHi: "लाल हवेली, आई.टी.ओ. ऑफिस के पास, पाटन रोड, जबलपुर (म.प्र.)",
      description:
        "Join both families under warm festive lights for choreographed performances, joyous melodies, laughter, and celebration on the dance floor.",
      descriptionHi:
        "मधुर संगीत, पारिवारिक नृत्य प्रस्तुतियों और उत्सव की जगमगाती शाम में दोनों परिवारों के साथ खुशी के पल साझा करें।",
      image: "",
      accentHex: "#2F4839"
    },
    {
      id: "haldi",
      svgSymbol: "illus-haldi",
      artImage: "images/art/haldi.png",
      title: "Haldi",
      titleHi: "हल्दी रस्म",
      subtitle: "Sacred Turmeric Rituals & Marigold Showers",
      subtitleHi: "शगुन की हल्दी एवं गेंदे के फूलों की बौछार",
      date: "11th Dec 2026",
      dateHi: "11 दिसम्बर 2026",
      dayLabel: "Friday",
      dayLabelHi: "शुक्रवार",
      time: "11:00 AM - 3:00 PM",
      timeHi: "प्रातः 11:00 से दोपहर 3:00 बजे तक",
      venue: "Lal Haveli",
      venueHi: "लाल हवेली",
      venueDetail: "Lal Haveli, Near I.T.O. Office, Patan Road, Jabalpur (M.P.)",
      venueDetailHi: "लाल हवेली, आई.टी.ओ. ऑफिस के पास, पाटन रोड, जबलपुर (म.प्र.)",
      description:
        "A vibrant morning steeped in sacred turmeric blessings, dhol rhythms, brass urli florals, and showers of fresh marigold petals.",
      descriptionHi:
        "शगुन की पावन हल्दी, ढोल की थाप, मंगल गीतों और ताज़े गेंदे के फूलों की पंखुड़ियों से सजी उल्लासपूर्ण सुबह।",
      image: "",
      accentHex: "#C98A1C"
    },
    {
      id: "barat",
      svgSymbol: "illus-barat",
      artImage: "images/art/barat.png",
      title: "Barat & Reception",
      titleHi: "बारात एवं रिसेप्शन",
      subtitle: "Royal Swagat, Varmala & Grand Reception",
      subtitleHi: "भव्य बारात स्वागत, वरमाला एवं प्रीतिभोज",
      date: "11th Dec 2026",
      dateHi: "11 दिसम्बर 2026",
      dayLabel: "Friday",
      dayLabelHi: "शुक्रवार",
      time: "7:00 PM Onwards",
      timeHi: "शाम 7:00 बजे से आपके आगमन तक",
      venue: "Lal Haveli",
      venueHi: "लाल हवेली",
      venueDetail: "Lal Haveli, Near I.T.O. Office, Patan Road, Jabalpur (M.P.)",
      venueDetailHi: "लाल हवेली, आई.टी.ओ. ऑफिस के पास, पाटन रोड, जबलपुर (म.प्र.)",
      description:
        "Celebrate the joyous arrival of the Barat, the auspicious Varmala ceremony, and the Wedding Reception as Ankur and Riya begin their life together.",
      descriptionHi:
        "बारात के भव्य स्वागत, पावन वरमाला समारोह एवं प्रीतिभोज (रिसेप्शन) में पधारकर अंकुर और रिया के दांपत्य जीवन को आशीर्वाद दें।",
      image: "",
      accentHex: "#7E2626"
    }
  ],

  preWeddingPhotos: [
    {
      src: "images/prewedding/photo-1.jpg",
      caption: "Written in the Stars",
      captionHi: "सितारों में लिखा बंधन",
      subtitle: "Ankur & Riya • Moment I",
      subtitleHi: "अंकुर और रिया • पल I"
    },
    {
      src: "images/prewedding/photo-2.jpg",
      caption: "Golden Hour Whispers",
      captionHi: "सुनहरी शाम की मुस्कान",
      subtitle: "Ankur & Riya • Moment II",
      subtitleHi: "अंकुर और रिया • पल II"
    },
    {
      src: "images/prewedding/photo-3.jpg",
      caption: "Two Hearts, One Journey",
      captionHi: "दो दिल, एक सफ़र",
      subtitle: "Ankur & Riya • Moment III",
      subtitleHi: "अंकुर और रिया • पल III"
    },
    {
      src: "images/prewedding/photo-4.jpg",
      caption: "Promises Forevermore",
      captionHi: "सात जन्मों के वचन",
      subtitle: "Ankur & Riya • Moment IV",
      subtitleHi: "अंकुर और रिया • पल IV"
    },
    {
      src: "images/prewedding/photo-5.jpg",
      caption: "Countless Tomorrows",
      captionHi: "खुशियों भरा आने वाला कल",
      subtitle: "Ankur & Riya • Moment V",
      subtitleHi: "अंकुर और रिया • पल V"
    }
  ],

  wishes: {
    eyebrow: "FOR ANKUR AND RIYA",
    eyebrowHi: "अंकुर और रिया के लिए",
    heading: "SEND YOUR WISHES",
    headingHi: "शुभकामना संदेश भेजें",
    whatsappNumber: "917000143746",
    initialWishes: [
      {
        name: "MEHAK",
        nameHi: "महक",
        message:
          "Wishing you both a lifetime of laughter, adventure and love. See you at the mandap!",
        messageHi:
          "आप दोनों को जीवन भर की खुशियाँ, हँसी और असीम प्रेम की मंगलकामनाएँ। मंडप में मिलते हैं!"
      },
      {
        name: "VARUN",
        nameHi: "वरुण",
        message:
          "So happy for you two. Save us a spot on the dance floor at the Sangeet!",
        messageHi:
          "आप दोनों के लिए बेहद खुशी है! संगीत में डांस फ्लोर पर हमारे लिए जगह ज़रूर रखना!"
      }
    ]
  }
};
