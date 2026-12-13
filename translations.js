(function () {
  "use strict";
  window.APP_DATA = {
    languages: [
      { code: "en", label: "English" },
      { code: "hi", label: "हिन्दी" },
      { code: "ne", label: "नेपाली" }
    ],
    themes: ["midnight", "daylight", "warm", "festive"],
    tabs: ["card", "rashi", "daily"],
    cardStyles: ["royal", "editorial", "pastel", "midnight", "vibrant"],
    occasionKeys: ["new_year","birthday","anniversary","best_friend_day","diwali","chhath","bhai_dooj","raksha_bandhan","holi","navratri","janmashtami","ganesh_chaturthi","makar_sankranti"],
    toneKeys: ["heartfelt","joyful","blessed","poetic"],
    colorHex: {
      "red": "#d62828",
      "orange": "#f77f00",
      "yellow": "#fcbf49",
      "green": "#2a9d4a",
      "blue": "#1d4ed8",
      "white": "#ffffff",
      "pink": "#f48fb1",
      "purple": "#7b2cbf",
      "gold": "#d4af37",
      "saffron": "#ff9933",
      "maroon": "#800000",
      "silver": "#c0c0c0",
      "sky": "#87ceeb",
      "cream": "#fff3d6",
      "brown": "#8b5a2b",
      "black": "#111111",
      "lavender": "#c9b6f2",
      "seagreen": "#2e8b57",
      "darkgreen": "#14532d",
      "grey": "#708090",
      "turquoise": "#30d5c8"
    },
    /* rashi symbol, ruling planet and element */
    rashiInfo: {
      "mesh": {
        "symbol": "♈",
        "planet": "mars",
        "element": "fire"
      },
      "vrishabh": {
        "symbol": "♉",
        "planet": "venus",
        "element": "earth"
      },
      "mithun": {
        "symbol": "♊",
        "planet": "mercury",
        "element": "air"
      },
      "kark": {
        "symbol": "♋",
        "planet": "moon",
        "element": "water"
      },
      "singh": {
        "symbol": "♌",
        "planet": "sun",
        "element": "fire"
      },
      "kanya": {
        "symbol": "♍",
        "planet": "mercury",
        "element": "earth"
      },
      "tula": {
        "symbol": "♎",
        "planet": "venus",
        "element": "air"
      },
      "vrishchik": {
        "symbol": "♏",
        "planet": "mars",
        "element": "water"
      },
      "dhanu": {
        "symbol": "♐",
        "planet": "jupiter",
        "element": "fire"
      },
      "makar": {
        "symbol": "♑",
        "planet": "saturn",
        "element": "earth"
      },
      "kumbh": {
        "symbol": "♒",
        "planet": "saturn",
        "element": "air"
      },
      "meen": {
        "symbol": "♓",
        "planet": "jupiter",
        "element": "water"
      }
    },
    ui: {
      "en": {
        "app_title": "UtsavAura_Wish Maker",
        "skip_to_content": "Skip to content",
        "nav_create": "Create",
        "nav_cards": "Cards",
        "nav_rashi": "Rashi",
        "nav_daily": "Today",
        "settings": "Settings",
        "settings_title": "Settings",
        "close": "Close",
        "done": "Done",
        "settings_language": "Language",
        "settings_language_hint": "Select the Language for the whole site.",
        "settings_theme": "Theme",
        "settings_theme_hint": "Select a Theme for the whole site.",
        "theme_midnight": "Midnight",
        "theme_daylight": "Daylight",
        "theme_warm": "Warm",
        "theme_festive": "Festive",
        "settings_developer": "About the developer",
        "dev_name_label": "Name",
        "dev_role_label": "Role",
        "dev_role_value": "Frontend Web Developer",
        "dev_email_label": "Email",
        "hero_eyebrow": "Send a little joy,right on time.",
        "hero_point_1": "List of occasion you can choose here.",
        "hero_point_2": "You can Wishes in English, हिन्दी and नेपाली",
        "hero_point_3": "Write your own wishes/messages on your photo",
        "hero_point_4": "Download or share in one tap",
        "hero_point_5": "Name-based Rashi insights, no birth date needed",
        "hero_point_6": "Rashifal is for reflection and a little fun. Please do not take big decisions on it alone.",
        "form_title": "Create your wish",
        "label_occasion": "Occasion",
        "label_name": "Recipient Name",
        "error_name": "Please enter a name to continue.",
        "label_year": "Year",
        "label_tone": "Wish Tone",
        "generate": "Create my wish",
        "placeholder_name": "Ex-Alexa",
        "placeholder_photo_text": "A message for the photo (optional)",
        "occasion_new_year": "1.New Year",
        "occasion_birthday": "2.Birthday",
        "occasion_anniversary": "3.Anniversary",
        "occasion_best_friend_day": "4.Best Friend Day",
        "occasion_diwali": "5.Diwali",
        "occasion_chhath": "6.Chhath Puja",
        "occasion_bhai_dooj": "7.Bhai Dooj",
        "occasion_raksha_bandhan": "8.Raksha Bandhan",
        "occasion_holi": "9.Holi",
        "occasion_navratri": "10.Navratri",
        "occasion_janmashtami": "11.Janmashtami",
        "occasion_ganesh_chaturthi": "12.Ganesh Chaturthi",
        "occasion_makar_sankranti": "13.Makar Sankranti",
        "tone_heartfelt": "1.Heartfelt",
        "tone_joyful": "2.Joyful",
        "tone_blessed": "3.Blessed",
        "tone_poetic": "4.Poetic",
        "rashi_section_title": "Your Rashi",
        "rashi_detected_label": "Detected From Name",
        "rashi_waiting": "Type a name to detect",
        "rashi_override_label": "Choose your Rashi",
        "rashi_auto": "Choose an option",
        "rashi_hint": "Note:- We match the first sound of the name with the traditional rashi letters.",
        "rashi_mesh": "1.Mesh (Aries)",
        "rashi_vrishabh": "2.Vrishabh (Taurus)",
        "rashi_mithun": "3.Mithun (Gemini)",
        "rashi_kark": "4.Kark (Cancer)",
        "rashi_singh": "5.Singh (Leo)",
        "rashi_kanya": "6.Kanya (Virgo)",
        "rashi_tula": "7.Tula (Libra)",
        "rashi_vrishchik": "8.Vrishchik (Scorpio)",
        "rashi_dhanu": "9.Dhanu (Sagittarius)",
        "rashi_makar": "10.Makar (Capricorn)",
        "rashi_kumbh": "11.Kumbh (Aquarius)",
        "rashi_meen": "12.Meen (Pisces)",
        "photo_section_title": "Add a photo",
        "label_photo": "Upload a photo",
        "remove_photo": "Remove photo",
        "label_photo_text": "Message on the photo",
        "photo_text_hint": "Write your own wish or message — it will be placed on your photo.",
        "photo_preview_alt": "Preview of your choosen photo",
        "photo_canvas_title": "Your photo wish",
        "photo_empty_note": "Add a photo to see your photo wish here.",
        "result_title": "Your wish is ready",
        "result_subtitle": "Switch between your card, your rashi and today's outlook.",
        "card_style_label": "Card style",
        "style_royal": "Royal",
        "style_editorial": "Editorial",
        "style_pastel": "Pastel",
        "style_midnight": "Midnight",
        "style_vibrant": "Vibrant",
        "tab_card": "Wish card",
        "tab_rashi": "Rashi",
        "tab_daily": "Today",
        "download_card": "Download card",
        "download_photo": "Download photo",
        "copy_link": "Copy link",
        "rashi_for_name": "Rashifal for {name}",
        "rashi_outlook_title": "Your year ahead",
        "outlook_career": "Career",
        "outlook_relationships": "Relationships",
        "outlook_mindset": "Mindset and wellbeing",
        "rashi_refs_title": "Read more from trusted sources",
        "rashi_refs_hint": "For exact birth-chart readings, check these well-known portals.",
        "ref_drik": "Drik Panchang",
        "ref_astrosage": "AstroSage",
        "daily_eyebrow": "Today for you",
        "daily_energy": "Energy",
        "daily_focus": "Focus and advice",
        "daily_color": "Lucky colour",
        "daily_number": "Lucky number",
        "footer_made_prefix": "Made with",
        "footer_copyright": `© ${new Date().getFullYear()} All rights reserved.`,
        "footer_love": "love",
        "friend_fallback": "friend",
        "wish_from_text": "With love",
        "rashi_meta_planet": "Ruling planet",
        "rashi_meta_element": "Element",
        "planet_mars": "Mars",
        "planet_venus": "Venus",
        "planet_mercury": "Mercury",
        "planet_moon": "Moon",
        "planet_sun": "Sun",
        "planet_jupiter": "Jupiter",
        "planet_saturn": "Saturn",
        "element_fire": "Fire",
        "element_earth": "Earth",
        "element_air": "Air",
        "element_water": "Water",
        "rashi_not_found": "We could not match that name. Please pick your rashi yourself.",
        "rashi_need": "Type a name or pick a rashi first.",
        "status_link_copied": "Link copied! Share it with anyone.",
        "status_copy_failed": "Could not copy. Please copy the link by hand.",
        "status_card_downloaded": "Your card download has started.",
        "status_photo_downloaded": "Your photo download has started.",
        "status_need_photo": "Please add a photo first.",
        "status_not_image": "Please choose an image file.",
        "status_need_wish": "Create your wish first.",
        "status_download_failed": "The download did not work. Please try again.",
        "hero_title_new_year": "Welcome the new year with a heartfelt wish",
        "hero_subtitle_new_year": "Warm New Year wishes, ready to share with the people who matter most.",
        "hero_title_birthday": "Make their birthday unforgettable",
        "hero_subtitle_birthday": "Heartfelt birthday wishes in seconds, with a card you can send right away.",
        "hero_title_anniversary": "Celebrate a love that lasts",
        "hero_subtitle_anniversary": "Beautiful anniversary wishes for couples, parents and friends.",
        "hero_title_best_friend_day": "Tell your best friend how much they matter",
        "hero_subtitle_best_friend_day": "Warm, funny or poetic wishes for the friend who feels like family.",
        "hero_title_diwali": "Send Diwali blessings that shine",
        "hero_subtitle_diwali": "Festive Diwali wishes full of diyas, sweets and blessings.",
        "hero_title_chhath": "Send blessings this Chhath Puja",
        "hero_subtitle_chhath": "Respectful, devotional wishes for Surya Dev and Chhathi Maiya.",
        "hero_title_bhai_dooj": "A Tilak of Love, A Lifetime of Bond",
        "hero_subtitle_bhai_dooj": "Sweet wishes for brothers and sisters, with tilak and love.",
        "hero_title_raksha_bandhan": "Wrap your love in a rakhi wish",
        "hero_subtitle_raksha_bandhan": "Wishes for the little thread that ties two hearts together.",
        "hero_title_holi": "Colour their Holi with a wish",
        "hero_subtitle_holi": "Bright, playful Holi greetings to share before the gulal starts flying.",
        "hero_title_navratri": "Greet the nine nights of Navratri",
        "hero_subtitle_navratri": "Devotional and joyful Navratri wishes for family and friends.",
        "hero_title_janmashtami": "Celebrate Krishna's birth with a wish",
        "hero_subtitle_janmashtami": "Sweet Janmashtami greetings full of devotion and joy.",
        "hero_title_ganesh_chaturthi": "Welcome Bappa with a warm wish",
        "hero_subtitle_ganesh_chaturthi": "Ganesh Chaturthi wishes that carry blessings and new beginnings.",
        "hero_title_makar_sankranti": "Share the joy of Makar Sankranti",
        "hero_subtitle_makar_sankranti": "Harvest, kites and til-gud: send wishes full of warmth."
      },
      "hi": {
        "app_title": "उत्सवऑरा_विश मेकर",
        "skip_to_content": "सीधे मुख्य सामग्री पर जाएँ",
        "nav_create": "कार्ड बनाइए",
        "nav_cards": "कार्ड",
        "nav_rashi": "राशि",
        "nav_daily": "आज",
        "settings": "सेटिंग्स",
        "settings_title": "सेटिंग्स",
        "close": "बंद करें",
        "done": "हो गया",
        "settings_language": "भाषा",
        "settings_language_hint": "पूरे ऐप की भाषा चुनिए।",
        "settings_theme": "थीम",
        "settings_theme_hint": "वे रंग चुनिए जो आपको अच्छे लगें।",
        "theme_midnight": "आधी रात",
        "theme_daylight": "दिन का उजाला",
        "theme_warm": "गुनगुना",
        "theme_festive": "उत्सवी",
        "settings_developer": "डेवलपर के बारे में",
        "dev_name_label": "नाम",
        "dev_role_label": "भूमिका",
        "dev_role_value": "डेवलपर और डिज़ाइनर",
        "dev_email_label": "ईमेल",
        "hero_eyebrow": "मुफ़्त, और बाँटने के लिए बना",
        "hero_point_1": "चुनने के लिए 13 मौके",
        "hero_point_2": "English, हिन्दी और नेपाली में शुभकामनाएँ",
        "hero_point_3": "एक टैप में डाउनलोड या शेयर",
        "form_title": "अपनी शुभकामना बनाइए",
        "label_occasion": "मौका",
        "label_name": "किसके लिए?",
        "error_name": "आगे बढ़ने के लिए कृपया कोई नाम लिखिए।",
        "label_year": "साल",
        "label_tone": "कैसा अंदाज़ चाहिए?",
        "generate": "मेरी शुभकामना बनाइए",
        "placeholder_name": "उनका नाम लिखिए",
        "placeholder_photo_text": "फ़ोटो के लिए संदेश (चाहें तो)",
        "occasion_new_year": "नया साल",
        "occasion_birthday": "जन्मदिन",
        "occasion_anniversary": "सालगिरह",
        "occasion_best_friend_day": "बेस्ट फ्रेंड डे",
        "occasion_diwali": "दिवाली",
        "occasion_chhath": "छठ पूजा",
        "occasion_bhai_dooj": "भाई दूज",
        "occasion_raksha_bandhan": "रक्षा बंधन",
        "occasion_holi": "होली",
        "occasion_navratri": "नवरात्रि",
        "occasion_janmashtami": "जन्माष्टमी",
        "occasion_ganesh_chaturthi": "गणेश चतुर्थी",
        "occasion_makar_sankranti": "मकर संक्रांति",
        "tone_heartfelt": "दिल से",
        "tone_joyful": "खुशमिज़ाज",
        "tone_blessed": "आशीर्वाद भरा",
        "tone_poetic": "काव्यात्मक",
        "rashi_section_title": "आपकी राशि",
        "rashi_detected_label": "पहचानी गई राशि",
        "rashi_waiting": "नाम का इंतज़ार है…",
        "rashi_override_label": "सही नहीं लगी? खुद चुन लीजिए",
        "rashi_auto": "नाम से अपने-आप पहचानें",
        "rashi_hint": "हम नाम की पहली ध्वनि को पारंपरिक राशि-अक्षरों से मिलाते हैं।",
        "rashi_mesh": "मेष (Aries)",
        "rashi_vrishabh": "वृषभ (Taurus)",
        "rashi_mithun": "मिथुन (Gemini)",
        "rashi_kark": "कर्क (Cancer)",
        "rashi_singh": "सिंह (Leo)",
        "rashi_kanya": "कन्या (Virgo)",
        "rashi_tula": "तुला (Libra)",
        "rashi_vrishchik": "वृश्चिक (Scorpio)",
        "rashi_dhanu": "धनु (Sagittarius)",
        "rashi_makar": "मकर (Capricorn)",
        "rashi_kumbh": "कुंभ (Aquarius)",
        "rashi_meen": "मीन (Pisces)",
        "photo_section_title": "फ़ोटो जोड़िए (चाहें तो)",
        "label_photo": "फ़ोटो चुनिए",
        "remove_photo": "फ़ोटो हटाएँ",
        "label_photo_text": "फ़ोटो पर संदेश",
        "photo_text_hint": "अपनी इच्छा या संदेश लिखें — इसे आपकी फ़ोटो पर लगा दिया जाएगा।",
        "photo_preview_alt": "आपकी चुनी हुई फ़ोटो का पूर्वावलोकन",
        "photo_canvas_title": "आपकी फ़ोटो शुभकामना",
        "photo_empty_note": "अपनी फ़ोटो शुभकामना यहाँ देखने के लिए फ़ोटो जोड़िए।",
        "result_title": "आपकी शुभकामना तैयार है",
        "result_subtitle": "अपने कार्ड, अपनी राशि और आज के हाल के बीच बदलकर देखिए।",
        "card_style_label": "कार्ड की शैली",
        "style_royal": "शाही",
        "style_editorial": "मैगज़ीन",
        "style_pastel": "पेस्टल",
        "style_midnight": "आधी रात",
        "style_vibrant": "चटख",
        "tab_card": "विश कार्ड",
        "tab_rashi": "राशि",
        "tab_daily": "आज",
        "download_card": "कार्ड डाउनलोड करें",
        "download_photo": "फ़ोटो डाउनलोड करें",
        "copy_link": "लिंक कॉपी करें",
        "rashi_for_name": "{name} का राशिफल",
        "rashi_outlook_title": "आने वाला साल",
        "outlook_career": "करियर",
        "outlook_relationships": "रिश्ते",
        "outlook_mindset": "सोच और सेहत",
        "rashi_refs_title": "भरोसेमंद जगहों से और पढ़िए",
        "rashi_refs_hint": "जन्म-कुंडली के हिसाब से सटीक जानकारी के लिए इन जाने-माने पोर्टलों को देखिए।",
        "ref_drik": "द्रिक पंचांग",
        "ref_astrosage": "एस्ट्रोसेज",
        "daily_eyebrow": "आज आपके लिए",
        "daily_energy": "ऊर्जा",
        "daily_focus": "ध्यान और सलाह",
        "daily_color": "शुभ रंग",
        "daily_number": "शुभ अंक",
        "footer_made_prefix": "प्यार से बनाया गया",
        "footer_copyright": `© ${new Date().getFullYear()} सभी अधिकार सुरक्षित हैं।`,
        "footer_note": "राशिफल मन बहलाने और थोड़ा सोचने के लिए है। बड़े फ़ैसले सिर्फ़ इसी के भरोसे न लें।",
        "footer_love": "प्यार",
        "friend_fallback": "दोस्त",
        "wish_from_text": "प्यार के साथ",
        "rashi_meta_planet": "स्वामी ग्रह",
        "rashi_meta_element": "तत्व",
        "planet_mars": "मंगल",
        "planet_venus": "शुक्र",
        "planet_mercury": "बुध",
        "planet_moon": "चंद्रमा",
        "planet_sun": "सूर्य",
        "planet_jupiter": "गुरु",
        "planet_saturn": "शनि",
        "element_fire": "अग्नि",
        "element_earth": "पृथ्वी",
        "element_air": "वायु",
        "element_water": "जल",
        "rashi_not_found": "इस नाम से राशि नहीं मिल पाई। कृपया अपनी राशि खुद चुन लीजिए।",
        "rashi_need": "पहले नाम लिखिए या कोई राशि चुनिए।",
        "status_link_copied": "लिंक कॉपी हो गया! किसी को भी भेज दीजिए।",
        "status_copy_failed": "कॉपी नहीं हो पाया। कृपया लिंक हाथ से कॉपी कर लीजिए।",
        "status_card_downloaded": "आपके कार्ड का डाउनलोड शुरू हो गया।",
        "status_photo_downloaded": "आपकी फ़ोटो का डाउनलोड शुरू हो गया।",
        "status_need_photo": "पहले कोई फ़ोटो जोड़िए।",
        "status_not_image": "कृपया कोई फ़ोटो फ़ाइल चुनिए।",
        "status_need_wish": "पहले अपनी शुभकामना बनाइए।",
        "status_download_failed": "डाउनलोड नहीं हो पाया। कृपया फिर कोशिश कीजिए।",
        "hero_title_new_year": "नए साल का स्वागत कीजिए दिल से निकली शुभकामना के साथ",
        "hero_subtitle_new_year": "अपने सबसे ख़ास लोगों को भेजने के लिए नए साल की गरमाहट भरी शुभकामनाएँ।",
        "hero_title_birthday": "उनका जन्मदिन यादगार बना दीजिए",
        "hero_subtitle_birthday": "कुछ ही सेकंड में दिल से लिखी जन्मदिन की शुभकामना, और तुरंत भेजने लायक कार्ड।",
        "hero_title_anniversary": "हमेशा टिकने वाले प्यार का जश्न मनाइए",
        "hero_subtitle_anniversary": "जोड़ों, माता-पिता और दोस्तों के लिए सालगिरह की सुंदर शुभकामनाएँ।",
        "hero_title_best_friend_day": "अपने सबसे अच्छे दोस्त को बताइए कि वह कितना ख़ास है",
        "hero_subtitle_best_friend_day": "परिवार जैसे दोस्त के लिए अपनापन, मस्ती या कविता भरी शुभकामनाएँ।",
        "hero_title_diwali": "उनकी दिवाली रोशन कर दीजिए",
        "hero_subtitle_diwali": "दीयों, मिठाइयों और आशीर्वाद से भरी दिवाली की शुभकामनाएँ।",
        "hero_title_chhath": "इस छठ पूजा पर आशीर्वाद भेजिए",
        "hero_subtitle_chhath": "सूर्य देव और छठी मैया के लिए श्रद्धा भरी शुभकामनाएँ।",
        "hero_title_bhai_dooj": "भाई दूज के रिश्ते का मान कीजिए",
        "hero_subtitle_bhai_dooj": "तिलक और प्यार के साथ भाई-बहनों के लिए मीठी शुभकामनाएँ।",
        "hero_title_raksha_bandhan": "अपना प्यार राखी की शुभकामना में बाँध दीजिए",
        "hero_subtitle_raksha_bandhan": "उस नन्हे धागे के नाम शुभकामनाएँ जो दो दिलों को जोड़ता है।",
        "hero_title_holi": "अपनी शुभकामना से उनकी होली रंग दीजिए",
        "hero_subtitle_holi": "गुलाल उड़ने से पहले भेजने के लिए चटख और मस्ती भरी होली की बधाइयाँ।",
        "hero_title_navratri": "नवरात्रि की नौ रातों का स्वागत कीजिए",
        "hero_subtitle_navratri": "परिवार और दोस्तों के लिए भक्ति और उमंग भरी नवरात्रि की शुभकामनाएँ।",
        "hero_title_janmashtami": "शुभकामना के साथ कृष्ण जन्म का उत्सव मनाइए",
        "hero_subtitle_janmashtami": "भक्ति और खुशी से भरी जन्माष्टमी की मीठी बधाइयाँ।",
        "hero_title_ganesh_chaturthi": "अपनेपन भरी शुभकामना से बप्पा का स्वागत कीजिए",
        "hero_subtitle_ganesh_chaturthi": "आशीर्वाद और नई शुरुआत लिए गणेश चतुर्थी की शुभकामनाएँ।",
        "hero_title_makar_sankranti": "मकर संक्रांति की खुशी बाँटिए",
        "hero_subtitle_makar_sankranti": "फ़सल, पतंगें और तिल-गुड़: गरमाहट भरी शुभकामनाएँ भेजिए।"
      },
      "ne": {
        "app_title": "उत्सवअउरा_इच्छा पूरा गर्ने",
        "skip_to_content": "मुख्य सामग्रीमा जानुहोस्",
        "nav_create": "कार्ड बनाउनुहोस्",
        "nav_cards": "कार्ड",
        "nav_rashi": "राशि",
        "nav_daily": "आज",
        "settings": "सेटिङ",
        "settings_title": "सेटिङ",
        "close": "बन्द गर्नुहोस्",
        "done": "भयो",
        "settings_language": "भाषा",
        "settings_language_hint": "सम्पूर्ण एपको भाषा रोज्नुहोस्।",
        "settings_theme": "थिम",
        "settings_theme_hint": "तपाईंलाई मन पर्ने रङ रोज्नुहोस्।",
        "theme_midnight": "मध्यरात",
        "theme_daylight": "दिनको उज्यालो",
        "theme_warm": "न्यानो",
        "theme_festive": "चाडपर्व",
        "settings_developer": "डेभलपरको बारेमा",
        "dev_name_label": "नाम",
        "dev_role_label": "भूमिका",
        "dev_role_value": "डेभलपर तथा डिजाइनर",
        "dev_email_label": "इमेल",
        "hero_eyebrow": "निःशुल्क, र बाँड्नकै लागि बनेको",
        "hero_point_1": "रोज्नका लागि १३ अवसर",
        "hero_point_2": "English, हिन्दी र नेपालीमा शुभकामना",
        "hero_point_3": "एक थिचाइमै डाउनलोड वा सेयर",
        "form_title": "आफ्नो शुभकामना बनाउनुहोस्",
        "label_occasion": "अवसर",
        "label_name": "कसका लागि?",
        "error_name": "अगाडि बढ्न कृपया कुनै नाम लेख्नुहोस्।",
        "label_year": "साल",
        "label_tone": "कस्तो भाव चाहिन्छ?",
        "generate": "मेरो शुभकामना बनाउनुहोस्",
        "placeholder_name": "उहाँको नाम लेख्नुहोस्",
        "placeholder_photo_text": "फोटोका लागि सन्देश (इच्छा लागे)",
        "occasion_new_year": "नयाँ वर्ष",
        "occasion_birthday": "जन्मदिन",
        "occasion_anniversary": "वार्षिकोत्सव",
        "occasion_best_friend_day": "बेस्ट फ्रेन्ड डे",
        "occasion_diwali": "दीपावली",
        "occasion_chhath": "छठ पूजा",
        "occasion_bhai_dooj": "भाइटीका",
        "occasion_raksha_bandhan": "रक्षाबन्धन",
        "occasion_holi": "होली",
        "occasion_navratri": "नवरात्रि",
        "occasion_janmashtami": "जन्माष्टमी",
        "occasion_ganesh_chaturthi": "गणेश चतुर्थी",
        "occasion_makar_sankranti": "माघे सङ्क्रान्ति",
        "tone_heartfelt": "मनैदेखिको",
        "tone_joyful": "रमाइलो",
        "tone_blessed": "आशीर्वादयुक्त",
        "tone_poetic": "काव्यात्मक",
        "rashi_section_title": "तपाईंको राशि",
        "rashi_detected_label": "पहिचान भएको राशि",
        "rashi_waiting": "नामको प्रतीक्षा छ…",
        "rashi_override_label": "मिलेन? आफैँ रोज्नुहोस्",
        "rashi_auto": "नामबाट आफैँ पहिचान गर्नुहोस्",
        "rashi_hint": "हामी नामको पहिलो ध्वनिलाई परम्परागत राशि-अक्षरसँग मिलाउँछौँ।",
        "rashi_mesh": "मेष (Aries)",
        "rashi_vrishabh": "वृष (Taurus)",
        "rashi_mithun": "मिथुन (Gemini)",
        "rashi_kark": "कर्कट (Cancer)",
        "rashi_singh": "सिंह (Leo)",
        "rashi_kanya": "कन्या (Virgo)",
        "rashi_tula": "तुला (Libra)",
        "rashi_vrishchik": "वृश्चिक (Scorpio)",
        "rashi_dhanu": "धनु (Sagittarius)",
        "rashi_makar": "मकर (Capricorn)",
        "rashi_kumbh": "कुम्भ (Aquarius)",
        "rashi_meen": "मीन (Pisces)",
        "photo_section_title": "फोटो थप्नुहोस् (इच्छा लागे)",
        "label_photo": "फोटो रोज्नुहोस्",
        "remove_photo": "फोटो हटाउनुहोस्",
        "label_photo_text": "फोटोमा सन्देश",
        "photo_text_hint": "आफ्नो इच्छा वा सन्देश लेख्नुहोस् — यो तपाईंको तस्बिरमा राखिनेछ।",
        "photo_preview_alt": "तपाईंले रोजेको फोटोको पूर्वावलोकन",
        "photo_canvas_title": "तपाईंको फोटो शुभकामना",
        "photo_empty_note": "आफ्नो फोटो शुभकामना यहाँ हेर्न फोटो थप्नुहोस्।",
        "result_title": "तपाईंको शुभकामना तयार छ",
        "result_subtitle": "आफ्नो कार्ड, राशि र आजको फलबीच फेरेर हेर्नुहोस्।",
        "card_style_label": "कार्डको शैली",
        "style_royal": "शाही",
        "style_editorial": "म्यागजिन",
        "style_pastel": "पेस्टल",
        "style_midnight": "मध्यरात",
        "style_vibrant": "चम्किलो",
        "tab_card": "विश कार्ड",
        "tab_rashi": "राशि",
        "tab_daily": "आज",
        "download_card": "कार्ड डाउनलोड गर्नुहोस्",
        "download_photo": "फोटो डाउनलोड गर्नुहोस्",
        "copy_link": "लिङ्क कपी गर्नुहोस्",
        "rashi_for_name": "{name} को राशिफल",
        "rashi_outlook_title": "आउँदो वर्ष",
        "outlook_career": "करियर",
        "outlook_relationships": "सम्बन्ध",
        "outlook_mindset": "सोच र स्वास्थ्य",
        "rashi_refs_title": "भरपर्दा स्रोतबाट थप पढ्नुहोस्",
        "rashi_refs_hint": "जन्मकुण्डलीअनुसार ठ्याक्कै जानकारीका लागि यी चर्चित पोर्टल हेर्नुहोस्।",
        "ref_drik": "द्रिक पञ्चाङ्ग",
        "ref_astrosage": "एस्ट्रोसेज",
        "daily_eyebrow": "आज तपाईंका लागि",
        "daily_energy": "ऊर्जा",
        "daily_focus": "ध्यान र सल्लाह",
        "daily_color": "शुभ रङ",
        "daily_number": "शुभ अङ्क",
        "footer_made_prefix": "मायाले बनाइएको",
        "footer_made_by": "हिमांशु पाठकद्वारा",
        "footer_copyright": `© ${new Date().getFullYear()} सबै अधिकार सुरक्षित।`,
        "footer_note": "राशिफल मन बहलाउन र अलिकति सोच्नका लागि हो। ठूला निर्णय यसैको भरमा नगर्नुहोला।",
        "footer_love": "माया",
        "friend_fallback": "साथी",
        "wish_from_text": "मायासहित",
        "rashi_meta_planet": "स्वामी ग्रह",
        "rashi_meta_element": "तत्त्व",
        "planet_mars": "मङ्गल",
        "planet_venus": "शुक्र",
        "planet_mercury": "बुध",
        "planet_moon": "चन्द्रमा",
        "planet_sun": "सूर्य",
        "planet_jupiter": "बृहस्पति",
        "planet_saturn": "शनि",
        "element_fire": "अग्नि",
        "element_earth": "पृथ्वी",
        "element_air": "वायु",
        "element_water": "जल",
        "rashi_not_found": "यो नामबाट राशि भेटिएन। कृपया आफ्नो राशि आफैँ रोज्नुहोस्।",
        "rashi_need": "पहिले नाम लेख्नुहोस् वा कुनै राशि रोज्नुहोस्।",
        "status_link_copied": "लिङ्क कपी भयो! जसलाई पनि पठाउनुहोस्।",
        "status_copy_failed": "कपी हुन सकेन। कृपया लिङ्क हातैले कपी गर्नुहोस्।",
        "status_card_downloaded": "तपाईंको कार्डको डाउनलोड सुरु भयो।",
        "status_photo_downloaded": "तपाईंको फोटोको डाउनलोड सुरु भयो।",
        "status_need_photo": "पहिले कुनै फोटो थप्नुहोस्।",
        "status_not_image": "कृपया फोटो फाइल रोज्नुहोस्।",
        "status_need_wish": "पहिले आफ्नो शुभकामना बनाउनुहोस्।",
        "status_download_failed": "डाउनलोड हुन सकेन। कृपया फेरि प्रयास गर्नुहोस्।",
        "hero_title_new_year": "मनैदेखिको शुभकामनासँग नयाँ वर्षको स्वागत गर्नुहोस्",
        "hero_subtitle_new_year": "आफ्ना सबैभन्दा नजिकका मानिसलाई पठाउन तयार नयाँ वर्षका न्यानो शुभकामना।",
        "hero_title_birthday": "उहाँको जन्मदिन अविस्मरणीय बनाउनुहोस्",
        "hero_subtitle_birthday": "केही सेकेन्डमै मनैदेखिको जन्मदिनको शुभकामना, र तुरुन्तै पठाउन मिल्ने कार्ड।",
        "hero_title_anniversary": "सधैँ टिकिरहने मायाको उत्सव मनाउनुहोस्",
        "hero_subtitle_anniversary": "जोडी, आमाबुबा र साथीहरूका लागि वार्षिकोत्सवका सुन्दर शुभकामना।",
        "hero_title_best_friend_day": "आफ्नो सबैभन्दा प्रिय साथीलाई उनी कति खास छन् भन्नुहोस्",
        "hero_subtitle_best_friend_day": "परिवारजस्तै लाग्ने साथीका लागि न्यानो, रमाइलो वा काव्यात्मक शुभकामना।",
        "hero_title_diwali": "उहाँको दीपावली झिलिमिली बनाइदिनुहोस्",
        "hero_subtitle_diwali": "दियो, मिठाई र आशीर्वादले भरिएका दीपावलीका शुभकामना।",
        "hero_title_chhath": "यो छठ पूजामा आशीर्वाद पठाउनुहोस्",
        "hero_subtitle_chhath": "सूर्य देव र छठी मैयाका लागि श्रद्धायुक्त शुभकामना।",
        "hero_title_bhai_dooj": "भाइटीकाको सम्बन्धको सम्मान गर्नुहोस्",
        "hero_subtitle_bhai_dooj": "टीका र मायासहित दाजुभाइ-दिदीबहिनीका लागि मीठा शुभकामना।",
        "hero_title_raksha_bandhan": "आफ्नो माया राखीको शुभकामनामा बाँध्नुहोस्",
        "hero_subtitle_raksha_bandhan": "दुई मनलाई जोड्ने सानो धागोका नाममा शुभकामना।",
        "hero_title_holi": "आफ्नो शुभकामनाले उहाँको होली रङ्गाइदिनुहोस्",
        "hero_subtitle_holi": "अबिर उड्नुअघि नै पठाउन चम्किला र रमाइला होलीका शुभकामना।",
        "hero_title_navratri": "नवरात्रिका नौ रातको स्वागत गर्नुहोस्",
        "hero_subtitle_navratri": "परिवार र साथीहरूका लागि भक्ति र उमङ्गले भरिएका नवरात्रिका शुभकामना।",
        "hero_title_janmashtami": "शुभकामनासँगै कृष्णजन्मको उत्सव मनाउनुहोस्",
        "hero_subtitle_janmashtami": "भक्ति र खुसीले भरिएका जन्माष्टमीका मीठा शुभकामना।",
        "hero_title_ganesh_chaturthi": "अपनत्वले भरिएको शुभकामनासँग बप्पाको स्वागत गर्नुहोस्",
        "hero_subtitle_ganesh_chaturthi": "आशीर्वाद र नयाँ सुरुवाताले भरिएका गणेश चतुर्थीका शुभकामना।",
        "hero_title_makar_sankranti": "माघे सङ्क्रान्तिको खुसी बाँड्नुहोस्",
        "hero_subtitle_makar_sankranti": "बाली, चङ्गा र तिल-गुड: न्यानोपनले भरिएका शुभकामना पठाउनुहोस्।"
      }
    },
    occasions: {
      "en": {
        "new_year": {
          "heartfelt": {
            "wishes": [
              "Dear {name}, as {year} begins, I'm wishing you calm mornings, true friends, and the courage to chase what your heart keeps whispering.",
              "Happy New Year, {name}. May {year} be gentle with you and give back everything you've quietly given to others."
            ],
            "blessings": [
              "May every day of {year} bring you a little more peace than the last."
            ]
          },
          "joyful": {
            "wishes": [
              "Happy New Year, {name}! Let's make {year} loud, bright and full of reasons to laugh until our cheeks hurt!",
              "Hey {name}, {year} is here! New diary, new plans, same wonderful you. Let's go!"
            ],
            "blessings": [
              "May your year be full of good food, great company and zero Monday blues."
            ]
          },
          "blessed": {
            "wishes": [
              "{name}, may the Almighty bless every step you take in {year} and keep you and your family safe and smiling.",
              "Wishing you a blessed {year}, {name}: good health, honest success and a home full of light."
            ],
            "blessings": [
              "May God's grace walk beside you through all twelve months."
            ]
          },
          "poetic": {
            "wishes": [
              "A page turns, {name}, and {year} waits like fresh morning light, ready for the story only you can write.",
              "Like sunrise over a quiet river, may {year} carry you towards every dream you've been holding close."
            ],
            "blessings": [
              "May each month open like a new chapter, softer and brighter than the last."
            ]
          }
        },
        "birthday": {
          "heartfelt": {
            "wishes": [
              "Happy Birthday, {name}! The world is simply warmer with you in it, and I hope this year gives you all the love you deserve.",
              "Today is all about you, {name}. Thank you for being the kind of person people feel safe around. Happy Birthday!"
            ],
            "blessings": [
              "May the year ahead be kinder to you than any year before."
            ]
          },
          "joyful": {
            "wishes": [
              "Happy Birthday, {name}! Eat the cake, ignore the calories and dance like nobody is filming. Okay, maybe someone is!",
              "It's your day, {name}! Another year older, another year more awesome. Let's celebrate big!"
            ],
            "blessings": [
              "May your phone buzz with wishes and your plate never run out of cake."
            ]
          },
          "blessed": {
            "wishes": [
              "Happy Birthday, {name}. May God bless you with long life, strong health and a heart that stays full of peace.",
              "On your special day, {name}, I pray that every door you knock on opens and every worry slips away."
            ],
            "blessings": [
              "May the blessings of elders and the grace of God light up your path."
            ]
          },
          "poetic": {
            "wishes": [
              "Another sunrise has written your name in gold, {name}. Happy Birthday to a soul that makes ordinary days feel like poetry.",
              "Like a flower that opens a little more each year, may you keep blooming, {name}. Happy Birthday!"
            ],
            "blessings": [
              "May your years be like verses, each one lovelier than the one before."
            ]
          }
        },
        "anniversary": {
          "heartfelt": {
            "wishes": [
              "Happy Anniversary, {name}! What you two have built is rare: love that listens, forgives and still chooses each other every day.",
              "Dear {name}, watching your journey together reminds me what real love looks like. Wishing you many more years side by side."
            ],
            "blessings": [
              "May your bond keep growing deeper with every passing year."
            ]
          },
          "joyful": {
            "wishes": [
              "Happy Anniversary, {name}! Here's to the person who laughs at your jokes even after hearing them a hundred times!",
              "Cheers to you both, {name}! Another year of love, fun and fighting over the remote. Keep shining!"
            ],
            "blessings": [
              "May your home stay full of laughter and your hearts full of love."
            ]
          },
          "blessed": {
            "wishes": [
              "{name}, on your anniversary I pray that God keeps your togetherness strong, your home peaceful and your love ever fresh.",
              "Happy Anniversary, {name}. May the blessings of your elders and the divine always cover your family."
            ],
            "blessings": [
              "May your journey together be blessed with health, harmony and happiness."
            ]
          },
          "poetic": {
            "wishes": [
              "Two hearts, one rhythm: that's your story, {name}. Happy Anniversary to a love that grows like a garden in spring.",
              "Like the moon and its quiet light, your love, {name}, shows up softly and stays forever. Happy Anniversary!"
            ],
            "blessings": [
              "May your love stay as lovely as the day it began."
            ]
          }
        },
        "best_friend_day": {
          "heartfelt": {
            "wishes": [
              "Happy Best Friend Day, {name}! You've been there in my worst moments and my silliest ones. I'm so grateful you're mine.",
              "{name}, some friends become family without anyone planning it. You're that person for me. Thank you for everything."
            ],
            "blessings": [
              "May our friendship stay as real as it is today, for all the years to come."
            ]
          },
          "joyful": {
            "wishes": [
              "Happy Best Friend Day, {name}! Partner in crime, keeper of secrets, thief of my fries. Never change!",
              "Hey {name}, you're the reason my stories have the best parts! Let's make more crazy memories soon!"
            ],
            "blessings": [
              "Here's to more late-night chats, random trips and endless laughter."
            ]
          },
          "blessed": {
            "wishes": [
              "{name}, I thank God for a friend like you. May He keep you healthy, happy and always surrounded by people who value you.",
              "Happy Best Friend Day, {name}. May your life be filled with every blessing you've quietly prayed for."
            ],
            "blessings": [
              "May good fortune follow you wherever you go, my friend."
            ]
          },
          "poetic": {
            "wishes": [
              "Friends are the stars that don't leave when the sky turns dark, {name}. You've always been mine. Happy Best Friend Day.",
              "Some people feel like home without a single wall, {name}. Thank you for being that for me."
            ],
            "blessings": [
              "May our friendship stay as timeless as an old song we both know by heart."
            ]
          }
        },
        "diwali": {
          "heartfelt": {
            "wishes": [
              "Dear {name}, may this Diwali bring warmth to your home and light to every corner of your heart. Happy Diwali {year}!",
              "Wishing you and your loved ones a Diwali full of sweet moments, glowing diyas and shared smiles, {name}."
            ],
            "blessings": [
              "May the light of this festival chase away every worry from your life."
            ]
          },
          "joyful": {
            "wishes": [
              "Happy Diwali, {name}! Lights, sweets, rangoli and family: that's the plan. Eat extra ladoos for me!",
              "Shubh Deepavali, {name}! May your house sparkle, your phone fill with wishes and your sweet box never go empty!"
            ],
            "blessings": [
              "May your Diwali be loud with laughter, not just crackers."
            ]
          },
          "blessed": {
            "wishes": [
              "{name}, may Goddess Lakshmi bless your home with prosperity and Lord Ganesha remove every obstacle this Diwali {year}.",
              "Shubh Deepavali, {name}. May the divine light fill your family with health, wealth and lasting happiness."
            ],
            "blessings": [
              "May Maa Lakshmi's grace stay with your family throughout the year."
            ]
          },
          "poetic": {
            "wishes": [
              "One small diya can hold back a whole night, {name}. May yours burn bright this Diwali, and every day after.",
              "As a thousand lamps rise against the dark, may hope rise in your heart too, {name}. Happy Diwali."
            ],
            "blessings": [
              "May your life glow like a diya that never runs out of oil."
            ]
          }
        },
        "chhath": {
          "heartfelt": {
            "wishes": [
              "Dear {name}, wishing you and your family a peaceful and joyful Chhath Puja. Your devotion inspires everyone around you.",
              "{name}, may Chhathi Maiya and Surya Dev accept your prayers and bless your family with happiness and good health."
            ],
            "blessings": [
              "May your faith and discipline be rewarded with abundant blessings."
            ]
          },
          "joyful": {
            "wishes": [
              "Happy Chhath, {name}! Thekua, sugarcane, songs by the ghat and the whole family together. What a beautiful festival!",
              "Hope your Chhath is full of devotion, delicious prasad and the sweetest family moments, {name}!"
            ],
            "blessings": [
              "May every sunrise and sunset of this festival bring you cheer."
            ]
          },
          "blessed": {
            "wishes": [
              "{name}, may Surya Dev give you strength and Chhathi Maiya shower your home with prosperity and healthy children.",
              "Chhath Puja ki hardik shubhkamnayein, {name}. May your arghya be accepted and every wish come true."
            ],
            "blessings": [
              "May Chhathi Maiya's blessings protect your family always."
            ]
          },
          "poetic": {
            "wishes": [
              "Standing in water, facing the rising sun: such faith needs no words, {name}. May your prayers be heard.",
              "As the golden sun touches the river, may your heart be filled with the same gentle glow, {name}."
            ],
            "blessings": [
              "May the sun's first light bring you a new reason to smile."
            ]
          }
        },
        "bhai_dooj": {
          "heartfelt": {
            "wishes": [
              "Happy Bhai Dooj, {name}! A sibling is the first friend we ever make. I'm so thankful for you and our little memories.",
              "{name}, no matter how far we are, this bond never gets thinner. Wishing you endless happiness this Bhai Dooj."
            ],
            "blessings": [
              "May our bond stay strong through every season of life."
            ]
          },
          "joyful": {
            "wishes": [
              "Happy Bhai Dooj, {name}! Fights over the remote, secret keepers, partner in mischief. Where's my gift?",
              "Hey {name}, it's tilak time! Sweets first, drama later. Happy Bhai Dooj!"
            ],
            "blessings": [
              "May we keep teasing each other for many more years!"
            ]
          },
          "blessed": {
            "wishes": [
              "{name}, I pray that God grants you a long life, good health and every success. Happy Bhai Dooj.",
              "On this holy tilak, may Yamraj and Yamuna bless our bond with eternal love, {name}."
            ],
            "blessings": [
              "May your life be long, bright and full of blessings."
            ]
          },
          "poetic": {
            "wishes": [
              "A tilak on the forehead, a promise in the heart: that's Bhai Dooj, {name}. Our bond is my favourite story.",
              "Like two rivers that began together and still meet, our love flows on, {name}. Happy Bhai Dooj."
            ],
            "blessings": [
              "May our love stay as sweet as the sweets we share today."
            ]
          }
        },
        "raksha_bandhan": {
          "heartfelt": {
            "wishes": [
              "Happy Raksha Bandhan, {name}! This thread is small, but the love and trust tied into it are endless.",
              "{name}, you've been my protector, my confidant and my friend. I'm so lucky to have you. Happy Rakhi!"
            ],
            "blessings": [
              "May our bond remain unbreakable and our hearts always close."
            ]
          },
          "joyful": {
            "wishes": [
              "Happy Rakhi, {name}! Time to tie the thread and collect the gifts. Don't pretend you forgot!",
              "Hey {name}, you annoy me like no one else, and I love you for it! Happy Raksha Bandhan!"
            ],
            "blessings": [
              "May our sibling fights stay sweet and our gifts stay generous."
            ]
          },
          "blessed": {
            "wishes": [
              "{name}, on this Raksha Bandhan I pray to God for your long life, health and happiness.",
              "May the divine protect you in every step, {name}. This sacred thread carries my blessings. Happy Rakhi!"
            ],
            "blessings": [
              "May this rakhi bring you strength, protection and prosperity."
            ]
          },
          "poetic": {
            "wishes": [
              "A single thread, a thousand memories, {name}. Our childhood still lives in that tiny rakhi.",
              "Some bonds don't need words, only a thread and a smile, {name}. Happy Raksha Bandhan."
            ],
            "blessings": [
              "May the thread of our love never loosen with time."
            ]
          }
        },
        "holi": {
          "heartfelt": {
            "wishes": [
              "Happy Holi, {name}! May this festival wash away old hurts and leave you with fresh colours of joy and love.",
              "Dear {name}, I wish your life is as bright and full of love as the colours of Holi. Stay happy always."
            ],
            "blessings": [
              "May every colour of Holi bring a new reason to smile."
            ]
          },
          "joyful": {
            "wishes": [
              "Happy Holi, {name}! Get ready for gulal, gujiya and a lot of water balloons. Bura na mano, Holi hai!",
              "Hey {name}, wear your oldest clothes and your biggest smile. It's Holi time, let's paint the town!"
            ],
            "blessings": [
              "May your Holi be colourful, tasty and completely unforgettable."
            ]
          },
          "blessed": {
            "wishes": [
              "{name}, may the victory of good over evil bring peace and prosperity to your home this Holi.",
              "Holi ki shubhkamnayein, {name}. May God colour your life with good health and happiness."
            ],
            "blessings": [
              "May Prahlad's faith and divine grace guide your family always."
            ]
          },
          "poetic": {
            "wishes": [
              "Spring paints the sky with colour, {name}, and Holi paints the heart. May your world bloom beautifully.",
              "Red for love, yellow for joy, green for hope. May all of them dance in your life, {name}."
            ],
            "blessings": [
              "May your days stay as colourful as a Holi morning."
            ]
          }
        },
        "navratri": {
          "heartfelt": {
            "wishes": [
              "Dear {name}, may these nine nights fill your heart with strength, devotion and calm. Happy Navratri!",
              "{name}, wishing you and your family a joyful Navratri full of faith and togetherness."
            ],
            "blessings": [
              "May Maa Durga give you courage in every challenge."
            ]
          },
          "joyful": {
            "wishes": [
              "Happy Navratri, {name}! Garba shoes ready? Dandiya sticks ready? Let's dance all nine nights!",
              "Hey {name}, nine nights, nine colours, endless energy. Have an amazing Navratri!"
            ],
            "blessings": [
              "May your Navratri be full of music, dance and delicious prasad."
            ]
          },
          "blessed": {
            "wishes": [
              "{name}, may Maa Durga's nine forms bless you with strength, wisdom and prosperity this Navratri.",
              "Jai Mata Di, {name}! May the Goddess remove all obstacles and fill your home with happiness."
            ],
            "blessings": [
              "May Maa Shakti's blessings stay with you every day."
            ]
          },
          "poetic": {
            "wishes": [
              "As the lamp burns before Maa, {name}, may your faith light every dark corner of life.",
              "Nine nights of devotion, nine petals of hope. May the Goddess bloom within you, {name}."
            ],
            "blessings": [
              "May the power of the Goddess awaken the best in you."
            ]
          }
        },
        "janmashtami": {
          "heartfelt": {
            "wishes": [
              "Happy Janmashtami, {name}! May Krishna's love and wisdom guide you through life's every twist.",
              "{name}, wishing you a Janmashtami filled with devotion, peace and the sweet joy of Kanha's birth."
            ],
            "blessings": [
              "May Lord Krishna's flute bring harmony into your life."
            ]
          },
          "joyful": {
            "wishes": [
              "Happy Janmashtami, {name}! Makhan, mishri, dahi handi and Krishna songs. What a day! Jai Kanhaiya Lal Ki!",
              "Hey {name}, let's break that handi and enjoy the celebration together! Happy Janmashtami!"
            ],
            "blessings": [
              "May your day be full of butter-sweet moments, just like little Kanha's."
            ]
          },
          "blessed": {
            "wishes": [
              "{name}, may Shri Krishna bless you and your family with wisdom, protection and endless happiness.",
              "Janmashtami ki hardik shubhkamnayein, {name}. May Kanha's grace remove all your worries."
            ],
            "blessings": [
              "Hare Krishna! May His blessings follow you everywhere."
            ]
          },
          "poetic": {
            "wishes": [
              "At midnight, when the world is quiet, Krishna is born again in every loving heart, {name}.",
              "Like the sound of a flute across a moonlit river, may Krishna's music reach your soul, {name}."
            ],
            "blessings": [
              "May Krishna's love paint your life in shades of peace and joy."
            ]
          }
        },
        "ganesh_chaturthi": {
          "heartfelt": {
            "wishes": [
              "Happy Ganesh Chaturthi, {name}! May Bappa bring joy to your home and remove every worry from your heart.",
              "{name}, wishing you a Ganesh Chaturthi full of love, family and new beginnings."
            ],
            "blessings": [
              "May Ganpati Bappa walk with you at every step."
            ]
          },
          "joyful": {
            "wishes": [
              "Ganpati Bappa Morya, {name}! Modaks, dhol, decorations and the whole neighbourhood together. Let's celebrate!",
              "Happy Ganesh Chaturthi, {name}! Save me some modaks and let's welcome Bappa in style!"
            ],
            "blessings": [
              "May your home be as full of joy as Bappa's plate is full of modaks."
            ]
          },
          "blessed": {
            "wishes": [
              "{name}, may Lord Ganesha remove all obstacles and bless you with wisdom, health and success this year.",
              "Ganesh Chaturthi ki shubhkamnayein, {name}. May Vighnaharta fill your life with prosperity and peace."
            ],
            "blessings": [
              "May Siddhivinayak's blessings shower on your family always."
            ]
          },
          "poetic": {
            "wishes": [
              "When Bappa arrives, every home becomes a temple and every heart a drum of joy, {name}.",
              "Like a new beginning wrapped in blessings, may Ganesha guide your next chapter, {name}."
            ],
            "blessings": [
              "May every new beginning start with Bappa's blessing."
            ]
          }
        },
        "makar_sankranti": {
          "heartfelt": {
            "wishes": [
              "Happy Makar Sankranti, {name}! May this harvest festival bring warmth to your home and sweetness to your relationships.",
              "Dear {name}, wishing you a Sankranti full of gratitude, family time and new hope for the days ahead."
            ],
            "blessings": [
              "May the sun's rising path bring you brighter days."
            ]
          },
          "joyful": {
            "wishes": [
              "Happy Sankranti, {name}! Kites, til-gud and the whole terrace party. Let's cut some patangs!",
              "Hey {name}, grab your manjha and sweets, it's kite-flying time! Til gud ghya, god god bola!"
            ],
            "blessings": [
              "May your kite soar high and your spirits even higher."
            ]
          },
          "blessed": {
            "wishes": [
              "{name}, may Surya Dev bless you with energy, success and good health as he begins his northward journey.",
              "Makar Sankranti ki hardik shubhkamnayein, {name}. May this day bring prosperity and peace to your family."
            ],
            "blessings": [
              "May Surya Dev's blessings brighten every step of your journey."
            ]
          },
          "poetic": {
            "wishes": [
              "As the sun turns north, {name}, may your life turn towards new light and new hope.",
              "Like kites that dance with the wind, may your dreams rise, {name}. Happy Makar Sankranti."
            ],
            "blessings": [
              "May your sky stay wide and your wings stay strong."
            ]
          }
        }
      },
      "hi": {
        "new_year": {
          "heartfelt": {
            "wishes": [
              "प्रिय {name}, {year} की शुरुआत पर मेरी यही दुआ है कि आपकी सुबहें सुकून भरी हों, दोस्त सच्चे हों और दिल की हर आहट को सुनने की हिम्मत मिले।",
              "नया साल मुबारक, {name}। {year} आप पर मेहरबान रहे और आपने जो चुपचाप दूसरों को दिया है, वह कई गुना होकर लौटे।"
            ],
            "blessings": [
              "{year} का हर दिन पिछले दिन से थोड़ा ज़्यादा सुकून लेकर आए।"
            ]
          },
          "joyful": {
            "wishes": [
              "नया साल मुबारक, {name}! चलो {year} को इतना खुशनुमा बना दें कि हँसते-हँसते गाल दुखने लगें!",
              "अरे {name}, {year} आ गया! नई डायरी, नए प्लान और वही शानदार तुम। चलो शुरू करें!"
            ],
            "blessings": [
              "इस साल खाना बढ़िया हो, साथ बढ़िया हो और सोमवार की उदासी बिल्कुल न हो।"
            ]
          },
          "blessed": {
            "wishes": [
              "{name}, {year} में आपका हर कदम ईश्वर की कृपा से भरा हो और आप व आपका परिवार सुरक्षित व मुस्कुराता रहे।",
              "{name}, आपको {year} की मंगलकामनाएँ। अच्छी सेहत, ईमानदारी की सफलता और रोशनी से भरा घर आपका हो।"
            ],
            "blessings": [
              "बारहों महीने भगवान की कृपा आपके साथ चलती रहे।"
            ]
          },
          "poetic": {
            "wishes": [
              "एक पन्ना पलटा है, {name}, और {year} सुबह की पहली किरण-सा आपका इंतज़ार कर रहा है, वही कहानी लिखने को जो सिर्फ़ आप लिख सकते हैं।",
              "जैसे शांत नदी पर सूरज उगता है, वैसे ही {year} आपको हर उस सपने तक ले जाए जिसे आपने सीने से लगाकर रखा है।"
            ],
            "blessings": [
              "हर महीना एक नए अध्याय-सा खुले, पिछले से ज़्यादा कोमल, ज़्यादा उजला।"
            ]
          }
        },
        "birthday": {
          "heartfelt": {
            "wishes": [
              "जन्मदिन मुबारक, {name}! आपके होने से दुनिया थोड़ी और गरमाहट भरी लगती है। यह साल आपको वह सारा प्यार दे जिसके आप हक़दार हैं।",
              "आज का दिन सिर्फ़ आपका है, {name}। शुक्रिया कि आप ऐसे इंसान हैं जिनके पास लोग बेफ़िक्र महसूस करते हैं। जन्मदिन मुबारक!"
            ],
            "blessings": [
              "आने वाला साल आपके लिए पिछले हर साल से ज़्यादा मेहरबान हो।"
            ]
          },
          "joyful": {
            "wishes": [
              "जन्मदिन मुबारक, {name}! केक खाओ, कैलोरी भूल जाओ और ऐसे नाचो जैसे कोई वीडियो नहीं बना रहा। वैसे शायद बना भी रहा हो!",
              "आज तुम्हारा दिन है, {name}! एक साल और बड़े, एक साल और ज़बरदस्त। चलो धूमधाम से मनाएँ!"
            ],
            "blessings": [
              "फ़ोन पर बधाइयाँ बजती रहें और प्लेट में केक कभी कम न पड़े।"
            ]
          },
          "blessed": {
            "wishes": [
              "जन्मदिन की शुभकामनाएँ, {name}। ईश्वर आपको लंबी उम्र, अच्छी सेहत और हमेशा शांत रहने वाला मन दे।",
              "आपके खास दिन पर, {name}, मेरी प्रार्थना है कि आप जिस दरवाज़े पर दस्तक दें वह खुले और हर चिंता दूर हो जाए।"
            ],
            "blessings": [
              "बड़ों का आशीर्वाद और भगवान की कृपा आपकी राह रोशन करती रहे।"
            ]
          },
          "poetic": {
            "wishes": [
              "एक और सुबह ने आपका नाम सुनहरे अक्षरों में लिख दिया, {name}। जन्मदिन मुबारक उस दिल को जो आम दिनों को भी कविता बना देता है।",
              "जैसे फूल हर बरस थोड़ा और खिलता है, वैसे ही आप भी खिलते रहिए, {name}। जन्मदिन की ढेरों बधाइयाँ!"
            ],
            "blessings": [
              "आपके बरस किसी गीत की पंक्तियों जैसे हों, हर एक पिछली से ज़्यादा प्यारी।"
            ]
          }
        },
        "anniversary": {
          "heartfelt": {
            "wishes": [
              "सालगिरह मुबारक, {name}! आप दोनों ने जो बनाया है वह बहुत कम देखने को मिलता है: ऐसा प्यार जो सुनता है, माफ़ करता है और रोज़ एक-दूसरे को फिर चुनता है।",
              "प्रिय {name}, आपका साथ देखकर समझ आता है कि सच्चा प्यार कैसा होता है। हमेशा यूँ ही साथ रहिए।"
            ],
            "blessings": [
              "हर बीतते साल के साथ आपका रिश्ता और गहरा होता जाए।"
            ]
          },
          "joyful": {
            "wishes": [
              "सालगिरह मुबारक, {name}! उस इंसान के नाम जाम, जो सौवीं बार सुनकर भी आपके चुटकुले पर हँस देता है!",
              "आप दोनों को बधाई, {name}! एक साल और प्यार, मस्ती और रिमोट के लिए झगड़े का। यूँ ही चमकते रहिए!"
            ],
            "blessings": [
              "घर में हँसी गूँजती रहे और दिल प्यार से भरे रहें।"
            ]
          },
          "blessed": {
            "wishes": [
              "{name}, आपकी सालगिरह पर मेरी दुआ है कि भगवान आपका साथ मज़बूत, घर शांत और प्यार हमेशा ताज़ा रखे।",
              "सालगिरह की शुभकामनाएँ, {name}। बड़ों का आशीर्वाद और ईश्वर की कृपा आपके परिवार पर बनी रहे।"
            ],
            "blessings": [
              "आपका साथ सेहत, सुकून और खुशियों से भरा रहे।"
            ]
          },
          "poetic": {
            "wishes": [
              "दो दिल, एक धड़कन, यही आपकी कहानी है, {name}। सालगिरह मुबारक उस प्यार को जो बसंत के बगीचे-सा बढ़ता है।",
              "चाँद की चुप रोशनी की तरह आपका प्यार, {name}, चुपके से आता है और हमेशा ठहर जाता है। सालगिरह मुबारक!"
            ],
            "blessings": [
              "आपका प्यार उतना ही सुंदर रहे जितना शुरुआत के दिन था।"
            ]
          }
        },
        "best_friend_day": {
          "heartfelt": {
            "wishes": [
              "बेस्ट फ्रेंड डे मुबारक, {name}! तुम मेरे सबसे बुरे दौर में भी साथ थे और सबसे बेवकूफ़ाना पलों में भी। शुक्र है कि तुम मेरे हो।",
              "{name}, कुछ दोस्त बिना किसी के चाहे परिवार बन जाते हैं। मेरे लिए तुम वही हो। हर बात के लिए शुक्रिया।"
            ],
            "blessings": [
              "हमारी दोस्ती ऐसी ही सच्ची रहे, आने वाले सारे सालों तक।"
            ]
          },
          "joyful": {
            "wishes": [
              "बेस्ट फ्रेंड डे मुबारक, {name}! साथी शरारतों के, राज़ों के रखवाले और मेरे फ्राइज़ के चोर। कभी मत बदलना!",
              "ओए {name}, मेरी हर कहानी का सबसे मज़ेदार हिस्सा तुम्हीं से है! जल्दी ही फिर कोई पागलपन करते हैं!"
            ],
            "blessings": [
              "और भी देर रात की बातें, अचानक के सफ़र और बेहिसाब हँसी मुबारक।"
            ]
          },
          "blessed": {
            "wishes": [
              "{name}, मैं भगवान का शुक्रिया करता हूँ कि मुझे तुम जैसा दोस्त मिला। वो तुम्हें सेहतमंद, खुश और कद्र करने वालों के बीच रखे।",
              "बेस्ट फ्रेंड डे की शुभकामनाएँ, {name}। जो भी दुआ तुमने चुपके से माँगी है, वह पूरी हो।"
            ],
            "blessings": [
              "दोस्त, तुम जहाँ भी जाओ, किस्मत तुम्हारे पीछे चले।"
            ]
          },
          "poetic": {
            "wishes": [
              "दोस्त वे तारे हैं जो आसमान अँधेरा होने पर भी नहीं जाते, {name}। तुम हमेशा मेरे तारे रहे हो।",
              "कुछ लोग बिना दीवारों के भी घर जैसे लगते हैं, {name}। मेरे लिए तुम वैसे ही हो। शुक्रिया।"
            ],
            "blessings": [
              "हमारी दोस्ती किसी पुराने गाने जैसी हो, जो दोनों को ज़बानी याद हो।"
            ]
          }
        },
        "diwali": {
          "heartfelt": {
            "wishes": [
              "प्रिय {name}, इस दिवाली आपके घर में अपनापन और दिल के हर कोने में रोशनी भर जाए। दीपावली {year} की हार्दिक शुभकामनाएँ!",
              "{name}, आपको और आपके अपनों को ऐसी दिवाली मिले जो मीठे पलों, जगमगाते दीयों और साझा मुस्कानों से भरी हो।"
            ],
            "blessings": [
              "इस पर्व की रोशनी आपके जीवन की हर चिंता दूर कर दे।"
            ]
          },
          "joyful": {
            "wishes": [
              "हैप्पी दिवाली, {name}! रोशनी, मिठाई, रंगोली और परिवार, बस यही प्लान है। मेरे हिस्से के भी दो लड्डू खा लेना!",
              "शुभ दीपावली, {name}! घर जगमगाए, फ़ोन बधाइयों से भरे और मिठाई का डिब्बा कभी खाली न हो!"
            ],
            "blessings": [
              "आपकी दिवाली में पटाखों से ज़्यादा हँसी की गूँज हो।"
            ]
          },
          "blessed": {
            "wishes": [
              "{name}, इस दिवाली {year} माँ लक्ष्मी आपके घर को समृद्धि से भर दें और गणेश जी हर विघ्न हर लें।",
              "शुभ दीपावली, {name}। दिव्य प्रकाश आपके परिवार को सेहत, संपन्नता और स्थायी खुशी दे।"
            ],
            "blessings": [
              "माँ लक्ष्मी की कृपा पूरे साल आपके परिवार पर बनी रहे।"
            ]
          },
          "poetic": {
            "wishes": [
              "एक नन्हा दीया पूरी रात को थाम लेता है, {name}। आपका दीया इस दिवाली और हर दिन यूँ ही जलता रहे।",
              "जब हज़ार दीप अँधेरे से लड़ने उठते हैं, तब आपके मन में भी उम्मीद जागे, {name}। दिवाली मुबारक।"
            ],
            "blessings": [
              "आपका जीवन उस दीये-सा रोशन हो जिसका तेल कभी खत्म न हो।"
            ]
          }
        },
        "chhath": {
          "heartfelt": {
            "wishes": [
              "प्रिय {name}, आपको और आपके परिवार को छठ पूजा की शांति और खुशियों भरी शुभकामनाएँ। आपकी आस्था सबको प्रेरणा देती है।",
              "{name}, छठी मैया और सूर्य देव आपकी प्रार्थनाएँ स्वीकार करें और आपके परिवार को खुशी व अच्छी सेहत दें।"
            ],
            "blessings": [
              "आपकी श्रद्धा और संयम को भरपूर आशीर्वाद मिले।"
            ]
          },
          "joyful": {
            "wishes": [
              "छठ मुबारक, {name}! ठेकुआ, गन्ना, घाट पर गीत और सारा परिवार साथ। कितना सुंदर पर्व है!",
              "आशा है आपका छठ भक्ति, स्वादिष्ट प्रसाद और परिवार के सबसे मीठे पलों से भरा रहे, {name}!"
            ],
            "blessings": [
              "इस पर्व की हर भोर और हर साँझ आपको खुशी दे।"
            ]
          },
          "blessed": {
            "wishes": [
              "{name}, सूर्य देव आपको बल दें और छठी मैया आपके घर पर समृद्धि और संतान-सुख की वर्षा करें।",
              "छठ पूजा की हार्दिक शुभकामनाएँ, {name}। आपका अर्घ्य स्वीकार हो और हर मनोकामना पूरी हो।"
            ],
            "blessings": [
              "छठी मैया का आशीर्वाद आपके परिवार की सदा रक्षा करे।"
            ]
          },
          "poetic": {
            "wishes": [
              "पानी में खड़े होकर उगते सूरज को निहारना, ऐसी आस्था को शब्द नहीं चाहिए, {name}। आपकी प्रार्थनाएँ सुनी जाएँ।",
              "जब सुनहरा सूरज नदी को छूता है, तब आपके मन में भी वही कोमल उजास उतरे, {name}।"
            ],
            "blessings": [
              "सूरज की पहली किरण आपको मुस्कुराने की नई वजह दे।"
            ]
          }
        },
        "bhai_dooj": {
          "heartfelt": {
            "wishes": [
              "भाई दूज मुबारक, {name}! भाई-बहन हमारे पहले दोस्त होते हैं। हमारी छोटी-छोटी यादों के लिए तुम्हारा शुक्रिया।",
              "{name}, हम चाहे कितनी भी दूर हों, यह रिश्ता कभी कमज़ोर नहीं पड़ता। इस भाई दूज तुम्हें खूब खुशियाँ मिलें।"
            ],
            "blessings": [
              "हमारा रिश्ता ज़िंदगी के हर मौसम में मज़बूत रहे।"
            ]
          },
          "joyful": {
            "wishes": [
              "भाई दूज मुबारक, {name}! रिमोट पर झगड़े, राज़ों के साथी, शरारतों के पार्टनर। मेरा गिफ़्ट कहाँ है?",
              "अरे {name}, तिलक का वक़्त हो गया! पहले मिठाई, ड्रामा बाद में। भाई दूज की बधाई!"
            ],
            "blessings": [
              "हम यूँ ही बरसों तक एक-दूसरे को चिढ़ाते रहें!"
            ]
          },
          "blessed": {
            "wishes": [
              "{name}, मेरी प्रार्थना है कि भगवान तुम्हें लंबी उम्र, अच्छी सेहत और हर सफलता दें। भाई दूज की शुभकामनाएँ।",
              "इस पावन तिलक पर यमराज और यमुना जी हमारे रिश्ते को अटूट प्रेम का आशीर्वाद दें, {name}।"
            ],
            "blessings": [
              "तुम्हारा जीवन लंबा, उजला और आशीर्वादों से भरा रहे।"
            ]
          },
          "poetic": {
            "wishes": [
              "माथे पर तिलक, दिल में वादा, यही भाई दूज है, {name}। हमारा रिश्ता मेरी सबसे प्यारी कहानी है।",
              "दो नदियों की तरह जो साथ चलीं और आज भी मिलती हैं, हमारा प्यार बहता रहे, {name}। भाई दूज मुबारक।"
            ],
            "blessings": [
              "हमारा प्यार आज बाँटी मिठाइयों जितना ही मीठा बना रहे।"
            ]
          }
        },
        "raksha_bandhan": {
          "heartfelt": {
            "wishes": [
              "रक्षा बंधन मुबारक, {name}! यह धागा छोटा है, पर इसमें बंधा प्यार और भरोसा बहुत बड़ा है।",
              "{name}, तुम मेरे रक्षक, राज़दार और दोस्त रहे हो। मैं खुशनसीब हूँ कि तुम मेरे हो। राखी मुबारक!"
            ],
            "blessings": [
              "हमारा रिश्ता अटूट रहे और दिल हमेशा पास रहें।"
            ]
          },
          "joyful": {
            "wishes": [
              "राखी मुबारक, {name}! चलो धागा बाँधें और तोहफ़े लें। भूलने का नाटक मत करना!",
              "अरे {name}, तुम जितना मुझे सताते हो उतना कोई नहीं, और इसीलिए तुमसे इतना प्यार है! रक्षा बंधन की बधाई!"
            ],
            "blessings": [
              "हमारी नोक-झोंक मीठी रहे और तोहफ़े दिलदार!"
            ]
          },
          "blessed": {
            "wishes": [
              "{name}, इस रक्षा बंधन पर मैं भगवान से तुम्हारी लंबी उम्र, सेहत और खुशियाँ माँगती हूँ।",
              "ईश्वर हर कदम पर तुम्हारी रक्षा करे, {name}। इस पवित्र धागे में मेरी दुआएँ हैं। राखी मुबारक!"
            ],
            "blessings": [
              "यह राखी तुम्हें ताक़त, सुरक्षा और समृद्धि दे।"
            ]
          },
          "poetic": {
            "wishes": [
              "एक धागा, हज़ार यादें, {name}। हमारा बचपन आज भी उस छोटी-सी राखी में जीता है।",
              "कुछ रिश्तों को शब्द नहीं चाहिए, बस एक धागा और एक मुस्कान, {name}। रक्षा बंधन मुबारक।"
            ],
            "blessings": [
              "हमारे प्यार का धागा वक़्त के साथ कभी ढीला न पड़े।"
            ]
          }
        },
        "holi": {
          "heartfelt": {
            "wishes": [
              "होली मुबारक, {name}! यह त्योहार पुरानी चोटें धो दे और आपके जीवन में खुशी और प्यार के ताज़ा रंग भर दे।",
              "प्रिय {name}, मेरी दुआ है कि आपकी ज़िंदगी होली के रंगों जितनी चटख और प्यार से भरी हो। हमेशा खुश रहिए।"
            ],
            "blessings": [
              "होली का हर रंग आपको मुस्कुराने की एक नई वजह दे।"
            ]
          },
          "joyful": {
            "wishes": [
              "हैप्पी होली, {name}! गुलाल, गुझिया और ढेर सारे पानी के गुब्बारे तैयार रखो। बुरा न मानो, होली है!",
              "अरे {name}, सबसे पुराने कपड़े पहनो और सबसे बड़ी मुस्कान। होली आ गई, पूरा शहर रंग देते हैं!"
            ],
            "blessings": [
              "आपकी होली रंगीन, चटपटी और यादगार रहे।"
            ]
          },
          "blessed": {
            "wishes": [
              "{name}, इस होली बुराई पर अच्छाई की जीत आपके घर में शांति और समृद्धि लाए।",
              "होली की हार्दिक शुभकामनाएँ, {name}। भगवान आपके जीवन को सेहत और खुशियों के रंगों से भर दें।"
            ],
            "blessings": [
              "प्रह्लाद की आस्था और ईश्वर की कृपा आपके परिवार का सदा मार्गदर्शन करे।"
            ]
          },
          "poetic": {
            "wishes": [
              "बसंत आसमान को रंगता है, {name}, और होली दिल को। आपकी दुनिया सुंदर ढंग से खिले।",
              "लाल प्यार का, पीला खुशी का, हरा उम्मीद का। ये सारे रंग आपके जीवन में नाचें, {name}।"
            ],
            "blessings": [
              "आपके दिन होली की सुबह जितने रंगीन रहें।"
            ]
          }
        },
        "navratri": {
          "heartfelt": {
            "wishes": [
              "प्रिय {name}, ये नौ रातें आपके मन को शक्ति, भक्ति और शांति से भर दें। नवरात्रि की शुभकामनाएँ!",
              "{name}, आपको और आपके परिवार को आस्था और अपनेपन से भरी खुशनुमा नवरात्रि मिले।"
            ],
            "blessings": [
              "माँ दुर्गा हर चुनौती में आपको हिम्मत दें।"
            ]
          },
          "joyful": {
            "wishes": [
              "हैप्पी नवरात्रि, {name}! गरबा के जूते तैयार? डांडिया की डंडियाँ तैयार? नौ रातें जमकर नाचेंगे!",
              "अरे {name}, नौ रातें, नौ रंग और बेहिसाब जोश। नवरात्रि खूब मज़ेदार रहे!"
            ],
            "blessings": [
              "आपकी नवरात्रि संगीत, नृत्य और स्वादिष्ट प्रसाद से भरी रहे।"
            ]
          },
          "blessed": {
            "wishes": [
              "{name}, माँ दुर्गा के नौ रूप इस नवरात्रि आपको शक्ति, बुद्धि और समृद्धि दें।",
              "जय माता दी, {name}! माँ आपके सारे विघ्न दूर करें और घर को खुशियों से भर दें।"
            ],
            "blessings": [
              "माँ शक्ति का आशीर्वाद हर दिन आपके साथ रहे।"
            ]
          },
          "poetic": {
            "wishes": [
              "जैसे माँ के सामने दीपक जलता है, {name}, वैसे ही आपकी आस्था ज़िंदगी के हर अँधेरे कोने को रोशन करे।",
              "नौ रातों की भक्ति, उम्मीद की नौ पंखुड़ियाँ। देवी आपके भीतर खिल उठें, {name}।"
            ],
            "blessings": [
              "देवी की शक्ति आपके भीतर का सबसे अच्छा रूप जगाए।"
            ]
          }
        },
        "janmashtami": {
          "heartfelt": {
            "wishes": [
              "जन्माष्टमी मुबारक, {name}! कृष्ण का प्रेम और ज्ञान जीवन के हर मोड़ पर आपका साथ दे।",
              "{name}, आपको भक्ति, शांति और कान्हा के जन्म की मीठी खुशी से भरी जन्माष्टमी की शुभकामनाएँ।"
            ],
            "blessings": [
              "भगवान कृष्ण की बाँसुरी आपके जीवन में सुर-ताल भर दे।"
            ]
          },
          "joyful": {
            "wishes": [
              "हैप्पी जन्माष्टमी, {name}! माखन, मिश्री, दही हांडी और कृष्ण के भजन। क्या दिन है! जय कन्हैया लाल की!",
              "अरे {name}, चलो हांडी फोड़ें और साथ में जश्न मनाएँ! जन्माष्टमी की बधाई!"
            ],
            "blessings": [
              "आपका दिन नन्हे कान्हा की तरह माखन-से मीठे पलों से भरा हो।"
            ]
          },
          "blessed": {
            "wishes": [
              "{name}, श्रीकृष्ण आपको और आपके परिवार को ज्ञान, सुरक्षा और अपार खुशियाँ दें।",
              "जन्माष्टमी की हार्दिक शुभकामनाएँ, {name}। कान्हा की कृपा आपकी सारी चिंताएँ दूर करे।"
            ],
            "blessings": [
              "हरे कृष्ण! उनका आशीर्वाद आपके साथ हर जगह चले।"
            ]
          },
          "poetic": {
            "wishes": [
              "आधी रात, जब दुनिया शांत होती है, तब हर प्रेमी हृदय में कृष्ण फिर जन्म लेते हैं, {name}।",
              "चाँदनी में नहाई नदी के पार से आती बाँसुरी की तरह कृष्ण का संगीत आपकी आत्मा तक पहुँचे, {name}।"
            ],
            "blessings": [
              "कृष्ण का प्रेम आपके जीवन को शांति और आनंद के रंगों से भर दे।"
            ]
          }
        },
        "ganesh_chaturthi": {
          "heartfelt": {
            "wishes": [
              "गणेश चतुर्थी मुबारक, {name}! बप्पा आपके घर में खुशियाँ लाएँ और दिल की हर चिंता हर लें।",
              "{name}, आपको प्यार, परिवार और नई शुरुआतों से भरी गणेश चतुर्थी की शुभकामनाएँ।"
            ],
            "blessings": [
              "गणपति बप्पा हर कदम पर आपके साथ चलें।"
            ]
          },
          "joyful": {
            "wishes": [
              "गणपति बप्पा मोरया, {name}! मोदक, ढोल, सजावट और पूरा मोहल्ला साथ। चलो जश्न मनाएँ!",
              "हैप्पी गणेश चतुर्थी, {name}! मेरे लिए भी मोदक बचा लेना और बप्पा का धूमधाम से स्वागत करेंगे!"
            ],
            "blessings": [
              "आपका घर खुशियों से वैसे ही भरा रहे जैसे बप्पा की थाली मोदक से।"
            ]
          },
          "blessed": {
            "wishes": [
              "{name}, भगवान गणेश सारे विघ्न दूर करें और इस साल आपको बुद्धि, सेहत और सफलता दें।",
              "गणेश चतुर्थी की शुभकामनाएँ, {name}। विघ्नहर्ता आपके जीवन को समृद्धि और शांति से भर दें।"
            ],
            "blessings": [
              "सिद्धिविनायक का आशीर्वाद आपके परिवार पर सदा बरसता रहे।"
            ]
          },
          "poetic": {
            "wishes": [
              "जब बप्पा आते हैं, हर घर मंदिर बन जाता है और हर दिल खुशी का ढोल, {name}।",
              "आशीर्वाद में लिपटी एक नई शुरुआत की तरह गणेश जी आपके अगले अध्याय का मार्ग दिखाएँ, {name}।"
            ],
            "blessings": [
              "हर नई शुरुआत बप्पा के आशीर्वाद से हो।"
            ]
          }
        },
        "makar_sankranti": {
          "heartfelt": {
            "wishes": [
              "मकर संक्रांति मुबारक, {name}! यह फ़सल का पर्व आपके घर में गरमाहट और रिश्तों में मिठास लाए।",
              "प्रिय {name}, आपको कृतज्ञता, परिवार के साथ वक़्त और आने वाले दिनों की नई उम्मीद से भरी संक्रांति मिले।"
            ],
            "blessings": [
              "सूरज का उत्तर की ओर बढ़ता रास्ता आपके लिए उजले दिन लाए।"
            ]
          },
          "joyful": {
            "wishes": [
              "हैप्पी संक्रांति, {name}! पतंगें, तिल-गुड़ और पूरी छत की पार्टी। चलो पतंगें काटते हैं!",
              "अरे {name}, मांझा और मिठाई उठाओ, पतंग उड़ाने का वक़्त आ गया! तिल-गुड़ खाओ, मीठा-मीठा बोलो!"
            ],
            "blessings": [
              "आपकी पतंग ऊँची उड़े और हौसले उससे भी ऊँचे।"
            ]
          },
          "blessed": {
            "wishes": [
              "{name}, सूर्य देव जब उत्तरायण की यात्रा शुरू करें तो आपको ऊर्जा, सफलता और अच्छी सेहत दें।",
              "मकर संक्रांति की हार्दिक शुभकामनाएँ, {name}। यह दिन आपके परिवार में समृद्धि और शांति लाए।"
            ],
            "blessings": [
              "सूर्य देव का आशीर्वाद आपकी यात्रा के हर कदम को रोशन करे।"
            ]
          },
          "poetic": {
            "wishes": [
              "जब सूरज उत्तर की ओर मुड़ता है, {name}, तब आपका जीवन भी नई रोशनी और नई उम्मीद की ओर मुड़े।",
              "हवा के साथ नाचती पतंगों की तरह आपके सपने भी ऊँचे उठें, {name}। मकर संक्रांति मुबारक।"
            ],
            "blessings": [
              "आपका आसमान खुला रहे और पंख मज़बूत।"
            ]
          }
        }
      },
      "ne": {
        "new_year": {
          "heartfelt": {
            "wishes": [
              "प्रिय {name}, {year} सुरु हुँदै गर्दा मेरो कामना छ: तपाईंका बिहान शान्त होऊन्, साथीहरू सच्चा होऊन् र मनले भनिरहेको बाटो हिँड्ने हिम्मत मिलोस्।",
              "नयाँ वर्षको शुभकामना, {name}। {year} तपाईंप्रति दयालु होस् र तपाईंले चुपचाप अरूलाई दिएको माया दोब्बर भएर फर्कियोस्।"
            ],
            "blessings": [
              "{year} को हरेक दिन अघिल्लो दिनभन्दा अलि बढी शान्ति लिएर आओस्।"
            ]
          },
          "joyful": {
            "wishes": [
              "नयाँ वर्षको शुभकामना, {name}! चल्नुस्, {year} लाई यति रमाइलो बनाऔँ कि हाँस्दाहाँस्दै गाला दुखोस्!",
              "ए {name}, {year} आइपुग्यो! नयाँ डायरी, नयाँ योजना र उही मायालु तपाईं। सुरु गरौँ!"
            ],
            "blessings": [
              "यो वर्ष मीठो खाना, राम्रो साथ र शून्य उदासीले भरिएको होस्।"
            ]
          },
          "blessed": {
            "wishes": [
              "{name}, {year} मा तपाईंको हरेक पाइला भगवान्को कृपाले भरिएको होस् र तपाईं तथा परिवार सुरक्षित र हँसिलो रहनुहोस्।",
              "{name}, {year} को मङ्गलमय शुभकामना। असल स्वास्थ्य, इमानदार सफलता र उज्यालोले भरिएको घर तपाईंको होस्।"
            ],
            "blessings": [
              "बाह्रै महिना भगवान्को कृपा तपाईंसँगै हिँडिरहोस्।"
            ]
          },
          "poetic": {
            "wishes": [
              "एउटा पाना पल्टियो, {name}, र {year} बिहानको पहिलो किरणझैँ तपाईंको कुरा गरिरहेको छ, तपाईंले मात्र लेख्न सक्ने कथा लेख्न।",
              "शान्त खोलामाथि घाम उदाएझैँ {year} ले तपाईंलाई मनमा सँगालेका हरेक सपनातिर डोर्‍याओस्।"
            ],
            "blessings": [
              "हरेक महिना नयाँ अध्यायझैँ खुलोस्, अघिल्लोभन्दा कोमल र उज्यालो।"
            ]
          }
        },
        "birthday": {
          "heartfelt": {
            "wishes": [
              "जन्मदिनको हार्दिक शुभकामना, {name}! तपाईं भएकाले संसार अलि बढी न्यानो लाग्छ। यो वर्षले तपाईंलाई योग्य जति सबै माया दिओस्।",
              "आजको दिन तपाईंको मात्र हो, {name}। जससँग मानिसहरू ढुक्क महसुस गर्छन्, त्यस्तो मान्छे भइदिनुभएकोमा धन्यवाद। जन्मदिनको शुभकामना!"
            ],
            "blessings": [
              "आउँदो वर्ष अघिल्ला सबै वर्षभन्दा तपाईंप्रति दयालु होस्।"
            ]
          },
          "joyful": {
            "wishes": [
              "जन्मदिनको शुभकामना, {name}! केक खानुस्, क्यालोरी बिर्सनुस् र कसैले भिडियो बनाइरहेको छैन भन्ठानेर नाच्नुस्। बनाइरहेकै पो होला त!",
              "आज तपाईंको दिन हो, {name}! एक वर्ष अझै ठूलो, एक वर्ष अझै जबर्जस्त। धुमधामसँग मनाऔँ!"
            ],
            "blessings": [
              "फोनमा शुभकामनाको घन्टी बजिरहोस् र थालमा केक कहिल्यै नघटोस्।"
            ]
          },
          "blessed": {
            "wishes": [
              "जन्मदिनको शुभकामना, {name}। भगवान्ले तपाईंलाई लामो आयु, असल स्वास्थ्य र सधैँ शान्त मन दिऊन्।",
              "तपाईंको विशेष दिनमा, {name}, म प्रार्थना गर्छु: तपाईंले ढकढक्याएको हरेक ढोका खुलोस् र हरेक चिन्ता टरोस्।"
            ],
            "blessings": [
              "ठूलाबडाको आशीर्वाद र भगवान्को कृपाले तपाईंको बाटो उज्यालो होस्।"
            ]
          },
          "poetic": {
            "wishes": [
              "अर्को बिहानले तपाईंको नाम सुनौलो अक्षरमा लेख्यो, {name}। साधारण दिनलाई पनि कविता बनाइदिने मनलाई जन्मदिनको शुभकामना।",
              "फूल हरेक वर्ष अलि बढी फक्रिएझैँ तपाईं पनि फक्रिइरहनुस्, {name}। जन्मदिनको धेरै धेरै शुभकामना!"
            ],
            "blessings": [
              "तपाईंका वर्षहरू गीतका हरफझैँ होऊन्, एकभन्दा अर्को मनमोहक।"
            ]
          }
        },
        "anniversary": {
          "heartfelt": {
            "wishes": [
              "वैवाहिक वार्षिकोत्सवको शुभकामना, {name}! तपाईंहरूले बनाएको कुरा निकै दुर्लभ छ: सुन्ने, माफ गर्ने र हरेक दिन एकअर्कालाई फेरि रोज्ने माया।",
              "प्रिय {name}, तपाईंहरूको साथ हेर्दा साँचो माया कस्तो हुन्छ भन्ने बुझिन्छ। सधैँ यसरी नै सँगै रहनुहोस्।"
            ],
            "blessings": [
              "बित्दै जाने हरेक वर्षसँगै तपाईंहरूको सम्बन्ध झन् गहिरो होस्।"
            ]
          },
          "joyful": {
            "wishes": [
              "वार्षिकोत्सवको शुभकामना, {name}! सयौँ पटक सुनिसकेपछि पनि तपाईंका जोकमा हाँस्ने मान्छेको नाममा चियर्स!",
              "तपाईंहरू दुवैलाई बधाई, {name}! अर्को वर्ष माया, रमाइलो र रिमोटका लागि झगडाको। यसरी नै चम्किरहनुस्!"
            ],
            "blessings": [
              "घरमा हाँसो गुञ्जिरहोस् र मन मायाले भरिइरहोस्।"
            ]
          },
          "blessed": {
            "wishes": [
              "{name}, तपाईंको वार्षिकोत्सवमा मेरो प्रार्थना छ: भगवान्ले तपाईंहरूको साथ बलियो, घर शान्त र माया सधैँ नयाँ राखून्।",
              "वार्षिकोत्सवको शुभकामना, {name}। ठूलाबडाको आशीर्वाद र भगवान्को कृपा तपाईंको परिवारमा रहिरहोस्।"
            ],
            "blessings": [
              "तपाईंहरूको साथ स्वास्थ्य, शान्ति र खुसीले भरिपूर्ण होस्।"
            ]
          },
          "poetic": {
            "wishes": [
              "दुई मन, एउटै धड्कन, यही तपाईंहरूको कथा हो, {name}। वसन्तको बगैँचाझैँ बढ्ने मायालाई वार्षिकोत्सवको शुभकामना।",
              "जून र त्यसको शान्त जुनेलीझैँ तपाईंहरूको माया, {name}, चुपचाप आउँछ र सधैँ रहन्छ। वार्षिकोत्सवको शुभकामना!"
            ],
            "blessings": [
              "तपाईंहरूको माया सुरु भएको दिनजत्तिकै सुन्दर रहिरहोस्।"
            ]
          }
        },
        "best_friend_day": {
          "heartfelt": {
            "wishes": [
              "बेस्ट फ्रेन्ड डेको शुभकामना, {name}! मेरो सबैभन्दा नराम्रो समयमा पनि र सबैभन्दा मूर्खतापूर्ण क्षणमा पनि तिमी साथमै थियौ। तिमी मेरो भएकोमा म आभारी छु।",
              "{name}, केही साथी कसैले नचाहँदै परिवार बन्छन्। मेरा लागि तिमी त्यस्तै हौ। सबै कुराका लागि धन्यवाद।"
            ],
            "blessings": [
              "हाम्रो मित्रता आउने सबै वर्षसम्म आजजस्तै साँचो रहिरहोस्।"
            ]
          },
          "joyful": {
            "wishes": [
              "बेस्ट फ्रेन्ड डेको शुभकामना, {name}! शरारतका साथी, रहस्यका रक्षक र मेरो फ्राइज चोर्ने चोर। कहिल्यै नफेरिनू!",
              "ए {name}, मेरा हरेक कथाको सबैभन्दा रमाइलो भाग तिमीसँगै छ! चाँडै फेरि केही पागलपन गरौँ!"
            ],
            "blessings": [
              "अझै धेरै रातभरका कुराकानी, अचानकका यात्रा र अनगिन्ती हाँसो मिलोस्।"
            ]
          },
          "blessed": {
            "wishes": [
              "{name}, तिमीजस्तो साथी पाएकोमा म भगवान्लाई धन्यवाद दिन्छु। उहाँले तिमीलाई स्वस्थ, खुसी र कदर गर्ने मानिसहरूबीच राखून्।",
              "बेस्ट फ्रेन्ड डेको शुभकामना, {name}। तिमीले चुपचाप माग्ने हरेक प्रार्थना पूरा होस्।"
            ],
            "blessings": [
              "साथी, तिमी जहाँ गए पनि भाग्य तिम्रो पछि लागिरहोस्।"
            ]
          },
          "poetic": {
            "wishes": [
              "साथीहरू आकाश अँध्यारो हुँदा पनि नछोड्ने ताराजस्ता हुन्, {name}। तिमी सधैँ मेरो तारा रह्यौ।",
              "केही मानिस भित्ताबिनै घरजस्ता लाग्छन्, {name}। मेरा लागि तिमी त्यस्तै हौ। धन्यवाद।"
            ],
            "blessings": [
              "हाम्रो मित्रता दुवैलाई कण्ठस्थ भएको पुरानो गीतजस्तै अमर रहोस्।"
            ]
          }
        },
        "diwali": {
          "heartfelt": {
            "wishes": [
              "प्रिय {name}, यो दीपावलीले तपाईंको घरमा न्यानोपन र मनको हरेक कुनामा उज्यालो ल्याओस्। दीपावली {year} को हार्दिक शुभकामना!",
              "{name}, तपाईं र तपाईंका आफन्तलाई मीठा क्षण, झिलिमिली दियो र साझा मुस्कानले भरिएको तिहार मिलोस्।"
            ],
            "blessings": [
              "यो पर्वको उज्यालोले तपाईंको जीवनका सबै चिन्ता हटाइदिओस्।"
            ]
          },
          "joyful": {
            "wishes": [
              "हेप्पी दीपावली, {name}! बत्ती, मिठाई, रङ्गोली र परिवार, यही योजना हो। मेरो भागको पनि दुई लड्डु खाइदिनू!",
              "शुभ दीपावली, {name}! घर झिलिमिली होस्, फोन शुभकामनाले भरियोस् र मिठाईको डब्बा कहिल्यै खाली नहोस्!"
            ],
            "blessings": [
              "तपाईंको दीपावलीमा पटकाभन्दा बढी हाँसोको आवाज गुञ्जियोस्।"
            ]
          },
          "blessed": {
            "wishes": [
              "{name}, यो दीपावली {year} मा आमा लक्ष्मीले तपाईंको घरमा समृद्धि भरून् र गणेशजीले हरेक विघ्न हरून्।",
              "शुभ दीपावली, {name}। दिव्य प्रकाशले तपाईंको परिवारलाई स्वास्थ्य, सम्पन्नता र दिगो सुख दिओस्।"
            ],
            "blessings": [
              "आमा लक्ष्मीको कृपा वर्षभरि तपाईंको परिवारमा रहिरहोस्।"
            ]
          },
          "poetic": {
            "wishes": [
              "एउटै सानो दियोले पूरै रात थामिदिन्छ, {name}। तपाईंको दियो यो दीपावलीमा र हरेक दिन यसरी नै बलिरहोस्।",
              "हजार दियो अँध्यारोविरुद्ध उठ्दा तपाईंको मनमा पनि आशा जागोस्, {name}। दीपावलीको शुभकामना।"
            ],
            "blessings": [
              "तपाईंको जीवन तेल कहिल्यै नसकिने दियोझैँ उज्यालो रहोस्।"
            ]
          }
        },
        "chhath": {
          "heartfelt": {
            "wishes": [
              "प्रिय {name}, तपाईं र तपाईंको परिवारलाई शान्त र आनन्दमय छठ पूजाको हार्दिक शुभकामना। तपाईंको श्रद्धाले सबैलाई प्रेरणा दिन्छ।",
              "{name}, छठी मैया र सूर्य देवले तपाईंको प्रार्थना स्वीकार गरून् र परिवारलाई खुसी र असल स्वास्थ्य दिऊन्।"
            ],
            "blessings": [
              "तपाईंको श्रद्धा र संयमले प्रशस्त आशीर्वाद पाओस्।"
            ]
          },
          "joyful": {
            "wishes": [
              "छठको शुभकामना, {name}! ठेकुवा, उखु, घाटमा गीत र पूरै परिवार सँगै। कति सुन्दर पर्व!",
              "आशा छ तपाईंको छठ भक्ति, स्वादिष्ट प्रसाद र परिवारका सबैभन्दा मीठा क्षणले भरिएको होस्, {name}!"
            ],
            "blessings": [
              "यो पर्वको हरेक उदय र अस्तले तपाईंलाई खुसी दिओस्।"
            ]
          },
          "blessed": {
            "wishes": [
              "{name}, सूर्य देवले तपाईंलाई शक्ति दिऊन् र छठी मैयाले तपाईंको घरमा समृद्धि र सन्तानसुखको वर्षा गरून्।",
              "छठ पूजाको हार्दिक शुभकामना, {name}। तपाईंको अर्घ्य स्वीकार होस् र हरेक मनोकामना पूरा होस्।"
            ],
            "blessings": [
              "छठी मैयाको आशीर्वादले तपाईंको परिवारलाई सधैँ रक्षा गरोस्।"
            ]
          },
          "poetic": {
            "wishes": [
              "पानीमा उभिएर उदाउँदो घामतिर फर्कनु, यस्तो श्रद्धालाई शब्द चाहिँदैन, {name}। तपाईंका प्रार्थना सुनिऊन्।",
              "सुनौलो घामले नदीलाई छुँदा तपाईंको मनमा पनि त्यही कोमल उज्यालो उत्रियोस्, {name}।"
            ],
            "blessings": [
              "घामको पहिलो किरणले तपाईंलाई मुस्कुराउने नयाँ कारण दिओस्।"
            ]
          }
        },
        "bhai_dooj": {
          "heartfelt": {
            "wishes": [
              "भाइटीकाको शुभकामना, {name}! दाजुभाइ-दिदीबहिनी हाम्रा पहिलो साथी हुन्। हाम्रा सानातिना सम्झनाका लागि धन्यवाद।",
              "{name}, हामी जति टाढा भए पनि यो सम्बन्ध कहिल्यै कमजोर हुँदैन। यो भाइटीकामा तपाईंलाई अपार खुसी मिलोस्।"
            ],
            "blessings": [
              "जीवनका हरेक मौसममा हाम्रो सम्बन्ध बलियो रहिरहोस्।"
            ]
          },
          "joyful": {
            "wishes": [
              "भाइटीकाको शुभकामना, {name}! रिमोटका लागि झगडा, रहस्यका साथी, शरारतका पार्टनर। मेरो उपहार कहाँ छ?",
              "ए {name}, टीकाको समय भयो! पहिले मिठाई, ड्रामा पछि। भाइटीकाको बधाई!"
            ],
            "blessings": [
              "हामी यसरी नै वर्षौँसम्म एकअर्कालाई जिस्काइरहौँ!"
            ]
          },
          "blessed": {
            "wishes": [
              "{name}, मेरो प्रार्थना छ: भगवान्ले तपाईंलाई लामो आयु, असल स्वास्थ्य र हरेक सफलता दिऊन्। भाइटीकाको शुभकामना।",
              "यो पावन टीकामा यमराज र यमुनाले हाम्रो सम्बन्धलाई अटुट मायाको आशीर्वाद दिऊन्, {name}।"
            ],
            "blessings": [
              "तपाईंको जीवन लामो, उज्यालो र आशीर्वादले भरिएको होस्।"
            ]
          },
          "poetic": {
            "wishes": [
              "निधारमा टीका, मनमा वचन, यही भाइटीका हो, {name}। हाम्रो सम्बन्ध मेरो सबैभन्दा प्यारो कथा हो।",
              "सँगै सुरु भएर आज पनि भेटिने दुई खोलाझैँ हाम्रो माया बगिरहोस्, {name}। भाइटीकाको शुभकामना।"
            ],
            "blessings": [
              "हाम्रो माया आज बाँडेका मिठाइजत्तिकै मीठो रहिरहोस्।"
            ]
          }
        },
        "raksha_bandhan": {
          "heartfelt": {
            "wishes": [
              "रक्षाबन्धनको शुभकामना, {name}! यो धागो सानो छ, तर यसमा बाँधिएको माया र विश्वास निकै ठूलो छ।",
              "{name}, तिमी मेरो रक्षक, विश्वासपात्र र साथी हौ। तिमी पाउनु मेरो सौभाग्य हो। राखीको शुभकामना!"
            ],
            "blessings": [
              "हाम्रो सम्बन्ध अटुट रहोस् र मन सधैँ नजिक रहोस्।"
            ]
          },
          "joyful": {
            "wishes": [
              "राखीको शुभकामना, {name}! धागो बाँधौँ र उपहार लिऔँ। बिर्सेको नाटक नगर्नू!",
              "ए {name}, तिमीले जति मलाई कसैले सताउँदैन, र त्यसैले तिमीलाई यति माया गर्छु! रक्षाबन्धनको बधाई!"
            ],
            "blessings": [
              "हाम्रो झगडा मीठो रहोस् र उपहार उदार!"
            ]
          },
          "blessed": {
            "wishes": [
              "{name}, यो रक्षाबन्धनमा म भगवान्सँग तिम्रो लामो आयु, स्वास्थ्य र खुसी माग्छु।",
              "ईश्वरले हरेक पाइलामा तिम्रो रक्षा गरून्, {name}। यो पवित्र धागोमा मेरा आशीर्वाद छन्। राखीको शुभकामना!"
            ],
            "blessings": [
              "यो राखीले तिमीलाई शक्ति, सुरक्षा र समृद्धि दिओस्।"
            ]
          },
          "poetic": {
            "wishes": [
              "एउटा धागो, हजार सम्झना, {name}। हाम्रो बाल्यकाल आज पनि त्यही सानो राखीमा बाँचेको छ।",
              "केही सम्बन्धलाई शब्द चाहिँदैन, एउटा धागो र एक मुस्कान भए पुग्छ, {name}। रक्षाबन्धनको शुभकामना।"
            ],
            "blessings": [
              "हाम्रो मायाको धागो समयसँगै कहिल्यै खुकुलो नहोस्।"
            ]
          }
        },
        "holi": {
          "heartfelt": {
            "wishes": [
              "होलीको शुभकामना, {name}! यो पर्वले पुराना चोट धोइदेओस् र तपाईंको जीवनमा खुसी र मायाका ताजा रङ भरिदेओस्।",
              "प्रिय {name}, तपाईंको जीवन होलीका रङजत्तिकै चम्किलो र मायाले भरिएको होस् भन्ने कामना छ। सधैँ खुसी रहनुहोस्।"
            ],
            "blessings": [
              "होलीको हरेक रङले तपाईंलाई मुस्कुराउने नयाँ कारण दिओस्।"
            ]
          },
          "joyful": {
            "wishes": [
              "हेप्पी होली, {name}! अबिर, गुजिया र धेरै पानीका बेलुन तयार राख्नू। नमान्नू नराम्रो, होली हो!",
              "ए {name}, सबैभन्दा पुराना लुगा र सबैभन्दा ठूलो मुस्कान लगाउनू। होली आयो, सहरभरि रङ्ग्याउँछौँ!"
            ],
            "blessings": [
              "तपाईंको होली रङ्गीन, स्वादिष्ट र अविस्मरणीय होस्।"
            ]
          },
          "blessed": {
            "wishes": [
              "{name}, यो होलीमा असत्यमाथि सत्यको जितले तपाईंको घरमा शान्ति र समृद्धि ल्याओस्।",
              "होलीको हार्दिक शुभकामना, {name}। भगवान्ले तपाईंको जीवनलाई स्वास्थ्य र खुसीका रङले भरून्।"
            ],
            "blessings": [
              "प्रह्लादको आस्था र ईश्वरको कृपाले तपाईंको परिवारलाई सधैँ डोर्‍याओस्।"
            ]
          },
          "poetic": {
            "wishes": [
              "वसन्तले आकाशलाई रङ्ग्याउँछ, {name}, र होलीले मनलाई। तपाईंको संसार सुन्दर ढङ्गले फक्रियोस्।",
              "रातो मायाको, पहेँलो खुसीको, हरियो आशाको। यी सबै रङ तपाईंको जीवनमा नाचून्, {name}।"
            ],
            "blessings": [
              "तपाईंका दिन होलीको बिहानजत्तिकै रङ्गीन रहून्।"
            ]
          }
        },
        "navratri": {
          "heartfelt": {
            "wishes": [
              "प्रिय {name}, यी नौ रातले तपाईंको मनलाई शक्ति, भक्ति र शान्तिले भरून्। नवरात्रिको शुभकामना!",
              "{name}, तपाईं र तपाईंको परिवारलाई आस्था र अपनत्वले भरिएको रमाइलो नवरात्रि मिलोस्।"
            ],
            "blessings": [
              "आमा दुर्गाले हरेक चुनौतीमा तपाईंलाई हिम्मत दिऊन्।"
            ]
          },
          "joyful": {
            "wishes": [
              "हेप्पी नवरात्रि, {name}! गरबाका जुत्ता तयार? डाँडियाका लट्ठी तयार? नौ रात जम्काएर नाच्छौँ!",
              "ए {name}, नौ रात, नौ रङ र अपार जोश। नवरात्रि निकै रमाइलो होस्!"
            ],
            "blessings": [
              "तपाईंको नवरात्रि सङ्गीत, नृत्य र स्वादिष्ट प्रसादले भरिएको होस्।"
            ]
          },
          "blessed": {
            "wishes": [
              "{name}, आमा दुर्गाका नौ रूपले यो नवरात्रिमा तपाईंलाई शक्ति, बुद्धि र समृद्धि दिऊन्।",
              "जय माता दी, {name}! आमाले तपाईंका सबै विघ्न हरून् र घरलाई खुसीले भरून्।"
            ],
            "blessings": [
              "आमा शक्तिको आशीर्वाद हरेक दिन तपाईंसँग रहिरहोस्।"
            ]
          },
          "poetic": {
            "wishes": [
              "आमाको अगाडि दियो बलेझैँ, {name}, तपाईंको श्रद्धाले जीवनका हरेक अँध्यारा कुना उज्यालो पारोस्।",
              "नौ रातको भक्ति, आशाका नौ पाँखुरा। देवी तपाईंभित्र फक्रिऊन्, {name}।"
            ],
            "blessings": [
              "देवीको शक्तिले तपाईंभित्रको सबैभन्दा राम्रो रूप जगाओस्।"
            ]
          }
        },
        "janmashtami": {
          "heartfelt": {
            "wishes": [
              "जन्माष्टमीको शुभकामना, {name}! कृष्णको प्रेम र ज्ञानले जीवनको हरेक मोडमा तपाईंलाई साथ दिओस्।",
              "{name}, तपाईंलाई भक्ति, शान्ति र कान्हाको जन्मको मीठो खुसीले भरिएको जन्माष्टमीको शुभकामना।"
            ],
            "blessings": [
              "भगवान् कृष्णको मुरलीले तपाईंको जीवनमा सुरताल भरिदेओस्।"
            ]
          },
          "joyful": {
            "wishes": [
              "हेप्पी जन्माष्टमी, {name}! नौनी, मिश्री, दही हाँडी र कृष्णका भजन। कस्तो दिन! जय कन्हैया लाल की!",
              "ए {name}, हाँडी फोरौँ र सँगै रमाइलो गरौँ! जन्माष्टमीको बधाई!"
            ],
            "blessings": [
              "तपाईंको दिन सानो कान्हाजस्तै नौनीझैँ मीठा क्षणले भरिएको होस्।"
            ]
          },
          "blessed": {
            "wishes": [
              "{name}, श्रीकृष्णले तपाईं र तपाईंको परिवारलाई ज्ञान, सुरक्षा र अपार खुसी दिऊन्।",
              "जन्माष्टमीको हार्दिक शुभकामना, {name}। कान्हाको कृपाले तपाईंका सबै चिन्ता हरून्।"
            ],
            "blessings": [
              "हरे कृष्ण! उहाँको आशीर्वाद तपाईंसँगै जताततै हिँडिरहोस्।"
            ]
          },
          "poetic": {
            "wishes": [
              "मध्यरात, संसार शान्त हुँदा, हरेक मायालु मनमा कृष्ण फेरि जन्मन्छन्, {name}।",
              "जुन्याली रातमा नदीपारिबाट आउने मुरलीझैँ कृष्णको सङ्गीत तपाईंको आत्मासम्म पुगोस्, {name}।"
            ],
            "blessings": [
              "कृष्णको प्रेमले तपाईंको जीवनलाई शान्ति र आनन्दका रङले भरून्।"
            ]
          }
        },
        "ganesh_chaturthi": {
          "heartfelt": {
            "wishes": [
              "गणेश चतुर्थीको शुभकामना, {name}! बप्पाले तपाईंको घरमा खुसी ल्याऊन् र मनका सबै चिन्ता हरून्।",
              "{name}, तपाईंलाई माया, परिवार र नयाँ सुरुवातले भरिएको गणेश चतुर्थीको शुभकामना।"
            ],
            "blessings": [
              "गणपति बप्पा हरेक पाइलामा तपाईंसँगै हिँडून्।"
            ]
          },
          "joyful": {
            "wishes": [
              "गणपति बप्पा मोरया, {name}! मोदक, ढोल, सजावट र पूरै टोल सँगै। रमाइलो गरौँ!",
              "हेप्पी गणेश चतुर्थी, {name}! मेरा लागि पनि मोदक बचाइदिनू र बप्पालाई धुमधामले स्वागत गरौँ!"
            ],
            "blessings": [
              "बप्पाको थाल मोदकले भरिएझैँ तपाईंको घर खुसीले भरिइरहोस्।"
            ]
          },
          "blessed": {
            "wishes": [
              "{name}, भगवान् गणेशले सबै विघ्न हरून् र यो वर्ष तपाईंलाई बुद्धि, स्वास्थ्य र सफलता दिऊन्।",
              "गणेश चतुर्थीको शुभकामना, {name}। विघ्नहर्ताले तपाईंको जीवनलाई समृद्धि र शान्तिले भरून्।"
            ],
            "blessings": [
              "सिद्धिविनायकको आशीर्वाद तपाईंको परिवारमा सधैँ बर्सिरहोस्।"
            ]
          },
          "poetic": {
            "wishes": [
              "बप्पा आउँदा हरेक घर मन्दिर बन्छ र हरेक मन खुसीको ढोल, {name}।",
              "आशीर्वादमा बेरिएको नयाँ सुरुवातझैँ गणेशजीले तपाईंको अर्को अध्यायको बाटो देखाऊन्, {name}।"
            ],
            "blessings": [
              "हरेक नयाँ सुरुवात बप्पाको आशीर्वादबाट होस्।"
            ]
          }
        },
        "makar_sankranti": {
          "heartfelt": {
            "wishes": [
              "माघे सङ्क्रान्तिको शुभकामना, {name}! यो पर्वले तपाईंको घरमा न्यानोपन र सम्बन्धमा मिठास ल्याओस्।",
              "प्रिय {name}, तपाईंलाई कृतज्ञता, परिवारसँगको समय र आउने दिनको नयाँ आशाले भरिएको सङ्क्रान्ति मिलोस्।"
            ],
            "blessings": [
              "घामको उत्तरतर्फको यात्राले तपाईंका लागि उज्यालो दिन ल्याओस्।"
            ]
          },
          "joyful": {
            "wishes": [
              "हेप्पी सङ्क्रान्ति, {name}! घिउ, चाकु, तरुल, सख्खर र खिचडीको भोज। जम्काएर खाऔँ!",
              "ए {name}, तिलका लड्डु र चाकु बटुल्नू, माघे सङ्क्रान्तिको रमाइलो सुरु भयो! मीठो खाऔँ, मीठो बोलौँ!"
            ],
            "blessings": [
              "तपाईंको माघ घिउ-चाकुजत्तिकै मीठो र न्यानो होस्।"
            ]
          },
          "blessed": {
            "wishes": [
              "{name}, सूर्य देवले उत्तरायणको यात्रा सुरु गर्दा तपाईंलाई ऊर्जा, सफलता र असल स्वास्थ्य दिऊन्।",
              "माघे सङ्क्रान्तिको हार्दिक शुभकामना, {name}। यो दिनले तपाईंको परिवारमा समृद्धि र शान्ति ल्याओस्।"
            ],
            "blessings": [
              "सूर्य देवको आशीर्वादले तपाईंको यात्राको हरेक पाइला उज्यालो पारोस्।"
            ]
          },
          "poetic": {
            "wishes": [
              "घाम उत्तरतिर फर्किँदा, {name}, तपाईंको जीवन पनि नयाँ उज्यालो र नयाँ आशातिर फर्कियोस्।",
              "हावासँग नाच्ने चङ्गाजस्तै तपाईंका सपना पनि माथि उठून्, {name}। माघे सङ्क्रान्तिको शुभकामना।"
            ],
            "blessings": [
              "तपाईंको आकाश खुला रहोस् र पाँखा बलिया।"
            ]
          }
        }
      }
    },
    rashis: {
      "mesh": {
        "name": {
          "en": "Mesh (Aries)",
          "hi": "मेष",
          "ne": "मेष"
        },
        "nameLetters": {
          "en": [
            "Chu",
            "Che",
            "Cho",
            "La",
            "Li",
            "Lu",
            "Le",
            "Lo",
            "A",
            "Aa",
            "Au"
          ],
          "devanagari": [
            "चु",
            "चे",
            "चो",
            "ला",
            "ली",
            "लू",
            "ले",
            "लो",
            "अ",
            "आ",
            "औ"
          ]
        },
        "yearly": {
          "en": {
            "overview": "This year rewards your courage. You start with a rush of energy, and when you pace yourself, big goals begin to feel doable.",
            "career": "A chance to lead something new may come in the middle of the year. Say yes, but plan before you leap.",
            "relationships": "Your honesty is your strength. Soften the tone a little and arguments will turn into closeness.",
            "wellbeing": "Plenty of energy, but watch for headaches and burnout. Daily exercise and proper sleep will keep you steady."
          },
          "hi": {
            "overview": "यह साल आपकी हिम्मत को इनाम देता है। शुरुआत जोश से होगी, और रफ़्तार सँभालकर चलेंगे तो बड़े लक्ष्य भी आसान लगने लगेंगे।",
            "career": "साल के बीच में कुछ नया सँभालने का मौका मिल सकता है। हाँ कहिए, पर कूदने से पहले योजना बना लीजिए।",
            "relationships": "आपकी सच्चाई ही आपकी ताक़त है। लहज़ा ज़रा नरम रखेंगे तो बहस भी नज़दीकी में बदल जाएगी।",
            "wellbeing": "ऊर्जा भरपूर रहेगी, पर सिरदर्द और थकान से बचिए। रोज़ की कसरत और पूरी नींद आपको संतुलित रखेगी।"
          },
          "ne": {
            "overview": "यो वर्षले तपाईंको साहसलाई इनाम दिन्छ। सुरुमा जोश हुनेछ, र गति मिलाएर हिँड्नुभयो भने ठूला लक्ष्य पनि सजिला लाग्न थाल्नेछन्।",
            "career": "वर्षको बीचमा केही नयाँ जिम्मा सम्हाल्ने मौका आउन सक्छ। हुन्छ भन्नुहोस्, तर हाम्फाल्नुअघि योजना बनाउनुहोस्।",
            "relationships": "तपाईंको इमानदारी नै तपाईंको शक्ति हो। बोलीमा अलि नरमी ल्याउनुभयो भने बहस पनि निकटतामा बदलिनेछ।",
            "wellbeing": "ऊर्जा प्रशस्त रहनेछ, तर टाउको दुखाइ र थकानबाट जोगिनुहोस्। दैनिक व्यायाम र पर्याप्त निद्राले तपाईंलाई सन्तुलित राख्नेछ।"
          }
        },
        "dailyPool": {
          "en": [
            {
              "energy": "Bold and driven",
              "focus": "Starting what you've delayed",
              "advice": "Take the first step before you feel ready.",
              "color": "Red",
              "number": 9,
              "colorId": "red"
            },
            {
              "energy": "Calm and steady",
              "focus": "Listening more than speaking",
              "advice": "A quiet hour today will save you a loud argument.",
              "color": "White",
              "number": 1,
              "colorId": "white"
            },
            {
              "energy": "Playful and quick",
              "focus": "Small wins at work",
              "advice": "Finish the easy task first and ride the momentum.",
              "color": "Orange",
              "number": 3,
              "colorId": "orange"
            },
            {
              "energy": "Intense and focused",
              "focus": "One big goal",
              "advice": "Switch off notifications and give it two honest hours.",
              "color": "Maroon",
              "number": 8,
              "colorId": "maroon"
            },
            {
              "energy": "Warm and social",
              "focus": "Friends and family",
              "advice": "Call someone you've been meaning to reach out to.",
              "color": "Yellow",
              "number": 5,
              "colorId": "yellow"
            },
            {
              "energy": "Restless",
              "focus": "Letting go of haste",
              "advice": "Slow down on money matters and read the fine print.",
              "color": "Golden",
              "number": 6,
              "colorId": "gold"
            },
            {
              "energy": "Hopeful",
              "focus": "Rest and recharge",
              "advice": "An early night will do more than another coffee.",
              "color": "Pink",
              "number": 2,
              "colorId": "pink"
            }
          ],
          "hi": [
            {
              "energy": "साहसी और जोश से भरी",
              "focus": "जो काम टाल रखा है उसे शुरू करना",
              "advice": "पूरी तरह तैयार महसूस होने से पहले ही पहला कदम उठा लीजिए।",
              "color": "लाल",
              "number": 9,
              "colorId": "red"
            },
            {
              "energy": "शांत और स्थिर",
              "focus": "बोलने से ज़्यादा सुनना",
              "advice": "आज का एक शांत घंटा आपको एक तेज़ बहस से बचा लेगा।",
              "color": "सफेद",
              "number": 1,
              "colorId": "white"
            },
            {
              "energy": "चंचल और फुर्तीली",
              "focus": "काम की छोटी जीतें",
              "advice": "पहले आसान काम निपटा लीजिए, रफ़्तार अपने आप बन जाएगी।",
              "color": "नारंगी",
              "number": 3,
              "colorId": "orange"
            },
            {
              "energy": "गहरी और एकाग्र",
              "focus": "एक बड़ा लक्ष्य",
              "advice": "नोटिफ़िकेशन बंद कीजिए और उसे दो घंटे ईमानदारी से दीजिए।",
              "color": "मैरून",
              "number": 8,
              "colorId": "maroon"
            },
            {
              "energy": "गरमजोशी और मेलजोल वाली",
              "focus": "दोस्त और परिवार",
              "advice": "जिससे बात करने का मन था, आज उसे फ़ोन कर लीजिए।",
              "color": "पीला",
              "number": 5,
              "colorId": "yellow"
            },
            {
              "energy": "बेचैन",
              "focus": "जल्दबाज़ी छोड़ना",
              "advice": "पैसों के मामले में धीरे चलिए और बारीक अक्षर ज़रूर पढ़िए।",
              "color": "सुनहरा",
              "number": 6,
              "colorId": "gold"
            },
            {
              "energy": "उम्मीद भरी",
              "focus": "आराम और ताज़गी",
              "advice": "एक और कॉफ़ी से ज़्यादा काम आज की जल्दी नींद आएगी।",
              "color": "गुलाबी",
              "number": 2,
              "colorId": "pink"
            }
          ],
          "ne": [
            {
              "energy": "साहसी र जोशिलो",
              "focus": "टारेको काम सुरु गर्नु",
              "advice": "पूरै तयार भएको महसुस हुनुअघि नै पहिलो पाइला चाल्नुहोस्।",
              "color": "रातो",
              "number": 9,
              "colorId": "red"
            },
            {
              "energy": "शान्त र स्थिर",
              "focus": "बोल्नुभन्दा बढी सुन्नु",
              "advice": "आजको एक शान्त घण्टाले तपाईंलाई चर्को बहसबाट बचाउनेछ।",
              "color": "सेतो",
              "number": 1,
              "colorId": "white"
            },
            {
              "energy": "चञ्चल र फुर्तिलो",
              "focus": "कामका साना जित",
              "advice": "पहिले सजिलो काम सक्नुहोस्, गति आफैँ बन्नेछ।",
              "color": "सुन्तला रङ",
              "number": 3,
              "colorId": "orange"
            },
            {
              "energy": "गहिरो र एकाग्र",
              "focus": "एउटा ठूलो लक्ष्य",
              "advice": "नोटिफिकेसन बन्द गरेर त्यसलाई इमानदारीसाथ दुई घण्टा दिनुहोस्।",
              "color": "मरुन",
              "number": 8,
              "colorId": "maroon"
            },
            {
              "energy": "न्यानो र मिलनसार",
              "focus": "साथी र परिवार",
              "advice": "भेट्न मन लागेको मान्छेलाई आज फोन गर्नुहोस्।",
              "color": "पहेँलो",
              "number": 5,
              "colorId": "yellow"
            },
            {
              "energy": "छटपटिएको",
              "focus": "हतार त्याग्नु",
              "advice": "पैसाको कुरामा बिस्तारै हिँड्नुहोस् र सानो अक्षर पनि पढ्नुहोस्।",
              "color": "सुनौलो",
              "number": 6,
              "colorId": "gold"
            },
            {
              "energy": "आशावादी",
              "focus": "आराम र पुनर्ताजगी",
              "advice": "अर्को कफीभन्दा बढी आजको चाँडो निद्राले काम गर्नेछ।",
              "color": "गुलाबी",
              "number": 2,
              "colorId": "pink"
            }
          ]
        }
      },
      "vrishabh": {
        "name": {
          "en": "Vrishabh (Taurus)",
          "hi": "वृषभ",
          "ne": "वृष"
        },
        "nameLetters": {
          "en": [
            "I",
            "E",
            "U",
            "Ee",
            "Oo",
            "Ae",
            "O",
            "Va",
            "Vi",
            "Vu",
            "Ve",
            "Vo",
            "V"
          ],
          "devanagari": [
            "इ",
            "ई",
            "उ",
            "ऊ",
            "ए",
            "ओ",
            "वा",
            "वी",
            "वू",
            "वे",
            "वो",
            "व"
          ]
        },
        "yearly": {
          "en": {
            "overview": "A steady, rewarding year. Slow and patient effort builds something lasting, so trust your own pace.",
            "career": "Your reliability gets noticed. A raise or a bigger responsibility is possible, especially after the second quarter.",
            "relationships": "Loyalty deepens your bonds. Try to be a little more flexible when others see things differently.",
            "wellbeing": "Watch your throat and your food habits. A regular walk and home-cooked meals will do wonders."
          },
          "hi": {
            "overview": "स्थिर और फलदायी साल है। धीमी, धैर्य भरी मेहनत कुछ टिकाऊ खड़ा करेगी, इसलिए अपनी रफ़्तार पर भरोसा रखिए।",
            "career": "आपकी भरोसेमंद छवि पर लोगों की नज़र जाएगी। दूसरी तिमाही के बाद तरक़्क़ी या बड़ी ज़िम्मेदारी मिल सकती है।",
            "relationships": "वफ़ादारी आपके रिश्तों को गहरा करेगी। जब दूसरे अलग सोचें तो थोड़ा लचीला होने की कोशिश कीजिए।",
            "wellbeing": "गले और खानपान का ध्यान रखिए। रोज़ की सैर और घर का बना खाना बहुत फ़ायदा देगा।"
          },
          "ne": {
            "overview": "स्थिर र फलदायी वर्ष हो। बिस्तारै र धैर्यसाथ गरिएको मेहनतले टिकाउ कुरा बनाउँछ, त्यसैले आफ्नै गतिमा विश्वास राख्नुहोस्।",
            "career": "तपाईंको भरपर्दो छविमा सबैको नजर पर्नेछ। दोस्रो चौमासिकपछि बढुवा वा ठूलो जिम्मेवारी मिल्न सक्छ।",
            "relationships": "वफादारीले तपाईंका सम्बन्ध गहिरो बनाउँछ। अरूले फरक सोच्दा अलि लचिलो हुन प्रयास गर्नुहोस्।",
            "wellbeing": "घाँटी र खानपानमा ध्यान दिनुहोस्। नियमित हिँडाइ र घरको खानाले धेरै फाइदा गर्नेछ।"
          }
        },
        "dailyPool": {
          "en": [
            {
              "energy": "Grounded and calm",
              "focus": "Money and savings",
              "advice": "Review one expense you can cut without feeling it.",
              "color": "Green",
              "number": 6,
              "colorId": "green"
            },
            {
              "energy": "Sensual and relaxed",
              "focus": "Small comforts",
              "advice": "Cook something you love. Let the day be gentle.",
              "color": "Pink",
              "number": 2,
              "colorId": "pink"
            },
            {
              "energy": "Determined",
              "focus": "Finishing a pending task",
              "advice": "Stay with it one more hour; the result will surprise you.",
              "color": "White",
              "number": 6,
              "colorId": "white"
            },
            {
              "energy": "Stubborn but strong",
              "focus": "Staying open to ideas",
              "advice": "Hear the other side fully before you answer.",
              "color": "Blue",
              "number": 4,
              "colorId": "blue"
            },
            {
              "energy": "Warm and loving",
              "focus": "Family time",
              "advice": "Share a meal without phones. It matters more than you think.",
              "color": "Cream",
              "number": 7,
              "colorId": "cream"
            },
            {
              "energy": "Creative",
              "focus": "Home and beauty",
              "advice": "Rearrange one corner of your room and enjoy the change.",
              "color": "Silver",
              "number": 5,
              "colorId": "silver"
            },
            {
              "energy": "Patient",
              "focus": "Long-term planning",
              "advice": "Write down where you want to be in a year.",
              "color": "Golden",
              "number": 8,
              "colorId": "gold"
            }
          ],
          "hi": [
            {
              "energy": "ज़मीन से जुड़ी और शांत",
              "focus": "पैसा और बचत",
              "advice": "कोई एक ऐसा खर्च देखिए जो बिना खले घटाया जा सके।",
              "color": "हरा",
              "number": 6,
              "colorId": "green"
            },
            {
              "energy": "आरामदेह और सुकून भरी",
              "focus": "छोटे-छोटे सुख",
              "advice": "कुछ मनपसंद बनाइए। आज का दिन कोमल रहने दीजिए।",
              "color": "गुलाबी",
              "number": 2,
              "colorId": "pink"
            },
            {
              "energy": "दृढ़ निश्चय वाली",
              "focus": "लंबित काम पूरा करना",
              "advice": "एक घंटा और टिके रहिए, नतीजा आपको चौंका देगा।",
              "color": "सफेद",
              "number": 6,
              "colorId": "white"
            },
            {
              "energy": "ज़िद्दी मगर मज़बूत",
              "focus": "नए विचारों के लिए खुले रहना",
              "advice": "जवाब देने से पहले दूसरे की पूरी बात सुन लीजिए।",
              "color": "नीला",
              "number": 4,
              "colorId": "blue"
            },
            {
              "energy": "स्नेह और अपनापन भरी",
              "focus": "परिवार के साथ समय",
              "advice": "फ़ोन के बिना साथ खाना खाइए। यह आपकी सोच से ज़्यादा मायने रखता है।",
              "color": "क्रीम",
              "number": 7,
              "colorId": "cream"
            },
            {
              "energy": "रचनात्मक",
              "focus": "घर और सुंदरता",
              "advice": "कमरे का एक कोना नए ढंग से सजाइए और बदलाव का मज़ा लीजिए।",
              "color": "चाँदी जैसा",
              "number": 5,
              "colorId": "silver"
            },
            {
              "energy": "धैर्यवान",
              "focus": "दूर की योजना",
              "advice": "लिख लीजिए कि एक साल बाद आप खुद को कहाँ देखना चाहते हैं।",
              "color": "सुनहरा",
              "number": 8,
              "colorId": "gold"
            }
          ],
          "ne": [
            {
              "energy": "भुइँमा टेकेको र शान्त",
              "focus": "पैसा र बचत",
              "advice": "बिना महसुस गरी घटाउन सकिने एउटा खर्च हेर्नुहोस्।",
              "color": "हरियो",
              "number": 6,
              "colorId": "green"
            },
            {
              "energy": "आरामदायी र सुकिलो",
              "focus": "साना साना सुख",
              "advice": "मनपर्ने केही पकाउनुहोस्। आजको दिन कोमल रहन दिनुहोस्।",
              "color": "गुलाबी",
              "number": 2,
              "colorId": "pink"
            },
            {
              "energy": "दृढ निश्चयी",
              "focus": "बाँकी काम सक्नु",
              "advice": "अझै एक घण्टा टिक्नुहोस्, नतिजाले अचम्मित पार्नेछ।",
              "color": "सेतो",
              "number": 6,
              "colorId": "white"
            },
            {
              "energy": "जिद्दी तर बलियो",
              "focus": "नयाँ विचारका लागि खुला रहनु",
              "advice": "जवाफ दिनुअघि अर्काको कुरा पूरै सुन्नुहोस्।",
              "color": "निलो",
              "number": 4,
              "colorId": "blue"
            },
            {
              "energy": "मायालु र न्यानो",
              "focus": "परिवारसँग समय",
              "advice": "फोनबिना सँगै खाना खानुहोस्। यो सोचेभन्दा बढी महत्त्वपूर्ण छ।",
              "color": "क्रिम",
              "number": 7,
              "colorId": "cream"
            },
            {
              "energy": "सिर्जनशील",
              "focus": "घर र सुन्दरता",
              "advice": "कोठाको एउटा कुना नयाँ ढङ्गले मिलाउनुहोस् र फरकपनको आनन्द लिनुहोस्।",
              "color": "चाँदी रङ",
              "number": 5,
              "colorId": "silver"
            },
            {
              "energy": "धैर्यशील",
              "focus": "लामो समयको योजना",
              "advice": "एक वर्षपछि आफूलाई कहाँ देख्न चाहनुहुन्छ भनेर लेख्नुहोस्।",
              "color": "सुनौलो",
              "number": 8,
              "colorId": "gold"
            }
          ]
        }
      },
      "mithun": {
        "name": {
          "en": "Mithun (Gemini)",
          "hi": "मिथुन",
          "ne": "मिथुन"
        },
        "nameLetters": {
          "en": [
            "Ka",
            "Ki",
            "Ku",
            "Gha",
            "Chha",
            "Ke",
            "Ko",
            "Ha",
            "Nga",
            "k"
          ],
          "devanagari": [
            "का",
            "की",
            "कू",
            "घ",
            "छ",
            "के",
            "को",
            "हा",
            "ङ",
            "क"
          ]
        },
        "yearly": {
          "en": {
            "overview": "A lively year full of conversations, learning and new connections. Focus on a few things and you'll go far.",
            "career": "Communication opens doors: pitches, interviews and presentations go in your favour. Avoid spreading yourself too thin.",
            "relationships": "Your wit brings people closer. Make time for deeper talks, not just fun ones.",
            "wellbeing": "Your mind runs faster than your body. Breathing exercises and fixed sleep hours will calm things down."
          },
          "hi": {
            "overview": "बातचीत, सीखने और नए रिश्तों से भरा जीवंत साल है। कुछ ही चीज़ों पर ध्यान रखेंगे तो बहुत आगे जाएँगे।",
            "career": "संवाद से दरवाज़े खुलेंगे: प्रस्ताव, इंटरव्यू और प्रेज़ेंटेशन आपके पक्ष में रहेंगे। खुद को बहुत फैलाने से बचिए।",
            "relationships": "आपकी हाज़िरजवाबी लोगों को क़रीब लाती है। सिर्फ़ मज़ेदार नहीं, गहरी बातों के लिए भी वक़्त निकालिए।",
            "wellbeing": "आपका दिमाग़ शरीर से तेज़ दौड़ता है। साँस की कसरत और तय समय पर नींद इसे शांत रखेगी।"
          },
          "ne": {
            "overview": "कुराकानी, सिकाइ र नयाँ चिनजानले भरिएको जीवन्त वर्ष हो। केही कुरामा मात्र ध्यान दिनुभयो भने धेरै अगाडि पुग्नुहुनेछ।",
            "career": "सञ्चारले ढोका खोल्नेछ: प्रस्ताव, अन्तर्वार्ता र प्रस्तुति तपाईंको पक्षमा जानेछन्। आफूलाई धेरै छरपस्ट नपार्नुहोस्।",
            "relationships": "तपाईंको हाजिरीजवाफले मानिसलाई नजिक ल्याउँछ। रमाइलो कुरा मात्र होइन, गहिरा कुराका लागि पनि समय निकाल्नुहोस्।",
            "wellbeing": "तपाईंको दिमाग शरीरभन्दा छिटो दौडिन्छ। श्वासप्रश्वासको अभ्यास र तोकिएको निद्राको समयले यसलाई शान्त राख्नेछ।"
          }
        },
        "dailyPool": {
          "en": [
            {
              "energy": "Curious and quick",
              "focus": "Learning something new",
              "advice": "Read or watch something outside your usual interests.",
              "color": "Green",
              "number": 5,
              "colorId": "green"
            },
            {
              "energy": "Chatty and charming",
              "focus": "Conversations",
              "advice": "A message you've been avoiding will go better than you fear.",
              "color": "Yellow",
              "number": 3,
              "colorId": "yellow"
            },
            {
              "energy": "Scattered",
              "focus": "One task at a time",
              "advice": "Close extra tabs and finish one thing before the next.",
              "color": "Sky blue",
              "number": 7,
              "colorId": "sky"
            },
            {
              "energy": "Witty and light",
              "focus": "Networking",
              "advice": "Say hello to someone new. A useful connection is near.",
              "color": "White",
              "number": 5,
              "colorId": "white"
            },
            {
              "energy": "Thoughtful",
              "focus": "Writing and planning",
              "advice": "Put your thoughts on paper; clarity will follow.",
              "color": "Orange",
              "number": 9,
              "colorId": "orange"
            },
            {
              "energy": "Restless",
              "focus": "Short break outdoors",
              "advice": "Ten minutes of fresh air will reset your mood.",
              "color": "Pink",
              "number": 1,
              "colorId": "pink"
            },
            {
              "energy": "Social",
              "focus": "Friends and plans",
              "advice": "Say yes to an invite, but keep your evening unrushed.",
              "color": "Purple",
              "number": 4,
              "colorId": "purple"
            }
          ],
          "hi": [
            {
              "energy": "जिज्ञासु और तेज़",
              "focus": "कुछ नया सीखना",
              "advice": "अपनी आदत से अलग किसी विषय पर कुछ पढ़िए या देखिए।",
              "color": "हरा",
              "number": 5,
              "colorId": "green"
            },
            {
              "energy": "बातूनी और आकर्षक",
              "focus": "बातचीत",
              "advice": "जो संदेश आप टालते आ रहे हैं, वह आपके डर से कहीं अच्छा जाएगा।",
              "color": "पीला",
              "number": 3,
              "colorId": "yellow"
            },
            {
              "energy": "बिखरी हुई",
              "focus": "एक समय में एक काम",
              "advice": "फ़ालतू टैब बंद कीजिए और अगला काम शुरू करने से पहले एक पूरा कीजिए।",
              "color": "आसमानी",
              "number": 7,
              "colorId": "sky"
            },
            {
              "energy": "हाज़िरजवाब और हल्की",
              "focus": "नए लोगों से मेलजोल",
              "advice": "किसी नए व्यक्ति से बात शुरू कीजिए। कोई काम का संपर्क पास ही है।",
              "color": "सफेद",
              "number": 5,
              "colorId": "white"
            },
            {
              "energy": "विचारशील",
              "focus": "लिखना और योजना बनाना",
              "advice": "विचारों को काग़ज़ पर उतारिए, साफ़ समझ अपने आप आएगी।",
              "color": "नारंगी",
              "number": 9,
              "colorId": "orange"
            },
            {
              "energy": "बेचैन",
              "focus": "बाहर थोड़ा समय बिताना",
              "advice": "दस मिनट की ताज़ी हवा आपका मन बदल देगी।",
              "color": "गुलाबी",
              "number": 1,
              "colorId": "pink"
            },
            {
              "energy": "मिलनसार",
              "focus": "दोस्त और योजनाएँ",
              "advice": "किसी न्योते को हाँ कहिए, पर शाम को जल्दबाज़ी से मुक्त रखिए।",
              "color": "बैंगनी",
              "number": 4,
              "colorId": "purple"
            }
          ],
          "ne": [
            {
              "energy": "जिज्ञासु र चलाख",
              "focus": "केही नयाँ सिक्नु",
              "advice": "आफ्नो सामान्य रुचिभन्दा बाहिरको केही पढ्नुहोस् वा हेर्नुहोस्।",
              "color": "हरियो",
              "number": 5,
              "colorId": "green"
            },
            {
              "energy": "गफाडी र आकर्षक",
              "focus": "कुराकानी",
              "advice": "तपाईंले टारिरहनुभएको सन्देश डराएभन्दा राम्रो जानेछ।",
              "color": "पहेँलो",
              "number": 3,
              "colorId": "yellow"
            },
            {
              "energy": "छरिएको",
              "focus": "एकपटकमा एउटा काम",
              "advice": "अनावश्यक ट्याब बन्द गर्नुहोस् र अर्को सुरु गर्नुअघि एउटा सक्नुहोस्।",
              "color": "आकाशे निलो",
              "number": 7,
              "colorId": "sky"
            },
            {
              "energy": "हाजिरीजवाफ र हल्का",
              "focus": "नयाँ मानिससँग चिनजान",
              "advice": "कुनै नयाँ मान्छेलाई नमस्कार गर्नुहोस्। उपयोगी सम्पर्क नजिकै छ।",
              "color": "सेतो",
              "number": 5,
              "colorId": "white"
            },
            {
              "energy": "विचारशील",
              "focus": "लेखन र योजना",
              "advice": "विचारहरू कागजमा उतार्नुहोस्, स्पष्टता आफैँ आउनेछ।",
              "color": "सुन्तला रङ",
              "number": 9,
              "colorId": "orange"
            },
            {
              "energy": "छटपटिएको",
              "focus": "बाहिर छोटो समय",
              "advice": "दस मिनेटको ताजा हावाले मन फेरिदिनेछ।",
              "color": "गुलाबी",
              "number": 1,
              "colorId": "pink"
            },
            {
              "energy": "मिलनसार",
              "focus": "साथी र योजना",
              "advice": "कुनै निम्तोलाई हुन्छ भन्नुहोस्, तर साँझ हतारविहीन राख्नुहोस्।",
              "color": "बैजनी",
              "number": 4,
              "colorId": "purple"
            }
          ]
        }
      },
      "kark": {
        "name": {
          "en": "Kark (Cancer)",
          "hi": "कर्क",
          "ne": "कर्कट"
        },
        "nameLetters": {
          "en": [
            "Hi",
            "Hu",
            "He",
            "Ho",
            "Da",
            "Di",
            "Du",
            "De",
            "Do",
            "D"
          ],
          "devanagari": [
            "ही",
            "हू",
            "हे",
            "हो",
            "डा",
            "डी",
            "डू",
            "डे",
            "डो",
            "ड"
          ]
        },
        "yearly": {
          "en": {
            "overview": "A deeply emotional but nourishing year. Home, family and inner peace take centre stage, and you'll feel more rooted by December.",
            "career": "Steady progress through teamwork. A caring leadership style wins you respect, so trust your instincts on people.",
            "relationships": "Family bonds strengthen. Say the loving things out loud and don't wait for others to guess.",
            "wellbeing": "Stress shows up in your stomach and sleep. Warm food, journaling and time near water will help."
          },
          "hi": {
            "overview": "भावनाओं से भरा मगर पोषण देने वाला साल है। घर, परिवार और भीतर की शांति केंद्र में रहेंगे, और दिसंबर तक आप ज़्यादा जमे हुए महसूस करेंगे।",
            "career": "टीमवर्क से लगातार तरक़्क़ी मिलेगी। परवाह करने वाला नेतृत्व आपको इज़्ज़त दिलाएगा, इसलिए लोगों के बारे में अपनी समझ पर भरोसा रखिए।",
            "relationships": "पारिवारिक रिश्ते मज़बूत होंगे। प्यार भरी बातें ज़बान से कहिए, दूसरों के अंदाज़ा लगाने का इंतज़ार मत कीजिए।",
            "wellbeing": "तनाव आपके पेट और नींद पर दिखता है। गरम खाना, डायरी लिखना और पानी के पास समय बिताना मदद करेगा।"
          },
          "ne": {
            "overview": "भावनाले भरिएको तर पोषण दिने वर्ष हो। घर, परिवार र भित्री शान्ति केन्द्रमा रहनेछन्, र डिसेम्बरसम्म तपाईं बढी जरा गाडिएको महसुस गर्नुहुनेछ।",
            "career": "टोलीमा काम गरेर क्रमशः प्रगति हुनेछ। हेरचाह गर्ने नेतृत्वले सम्मान दिलाउँछ, त्यसैले मानिसबारे आफ्नो अन्तर्ज्ञानमा भरोसा राख्नुहोस्।",
            "relationships": "पारिवारिक सम्बन्ध बलियो हुनेछ। मायालु कुरा मुखले भन्नुहोस्, अरूले अनुमान लगाउने प्रतीक्षा नगर्नुहोस्।",
            "wellbeing": "तनाव पेट र निद्रामा देखिन्छ। न्यानो खाना, डायरी लेखन र पानीको छेउमा बिताएको समयले मद्दत गर्नेछ।"
          }
        },
        "dailyPool": {
          "en": [
            {
              "energy": "Tender and caring",
              "focus": "Family and home",
              "advice": "Do one small thing that makes your home feel warmer.",
              "color": "White",
              "number": 2,
              "colorId": "white"
            },
            {
              "energy": "Sensitive",
              "focus": "Protecting your peace",
              "advice": "It's okay to say no today without a long explanation.",
              "color": "Silver",
              "number": 7,
              "colorId": "silver"
            },
            {
              "energy": "Intuitive",
              "focus": "Trusting your gut",
              "advice": "That first feeling about a person or deal is worth listening to.",
              "color": "Cream",
              "number": 4,
              "colorId": "cream"
            },
            {
              "energy": "Nostalgic",
              "focus": "Old friends",
              "advice": "Send a photo or a memory to someone who'll smile at it.",
              "color": "Sea green",
              "number": 9,
              "colorId": "seagreen"
            },
            {
              "energy": "Nurturing",
              "focus": "Helping someone",
              "advice": "A little help you offer today returns in a surprising way.",
              "color": "Pink",
              "number": 6,
              "colorId": "pink"
            },
            {
              "energy": "Moody",
              "focus": "Gentle routines",
              "advice": "Tea, a walk and an early dinner will steady your mood.",
              "color": "Blue",
              "number": 1,
              "colorId": "blue"
            },
            {
              "energy": "Calm and hopeful",
              "focus": "Savings and security",
              "advice": "Set aside a small amount; it will feel comforting.",
              "color": "Lavender",
              "number": 8,
              "colorId": "lavender"
            }
          ],
          "hi": [
            {
              "energy": "कोमल और परवाह भरी",
              "focus": "परिवार और घर",
              "advice": "कोई एक छोटा काम कीजिए जिससे घर थोड़ा और अपना-सा लगे।",
              "color": "सफेद",
              "number": 2,
              "colorId": "white"
            },
            {
              "energy": "संवेदनशील",
              "focus": "अपने सुकून की हिफ़ाज़त",
              "advice": "आज लंबी सफ़ाई दिए बिना ना कह देना ठीक है।",
              "color": "चाँदी जैसा",
              "number": 7,
              "colorId": "silver"
            },
            {
              "energy": "सहज-बोधी",
              "focus": "अंतर्मन पर भरोसा",
              "advice": "किसी इंसान या सौदे के बारे में पहली भावना सुनने लायक है।",
              "color": "क्रीम",
              "number": 4,
              "colorId": "cream"
            },
            {
              "energy": "पुरानी यादों वाली",
              "focus": "पुराने दोस्त",
              "advice": "किसी को कोई तस्वीर या याद भेजिए जिसे देखकर वह मुस्कुराए।",
              "color": "समुद्री हरा",
              "number": 9,
              "colorId": "seagreen"
            },
            {
              "energy": "पोषण देने वाली",
              "focus": "किसी की मदद",
              "advice": "आज की छोटी-सी मदद किसी अनपेक्षित ढंग से लौटकर आएगी।",
              "color": "गुलाबी",
              "number": 6,
              "colorId": "pink"
            },
            {
              "energy": "मनमौजी",
              "focus": "नरम दिनचर्या",
              "advice": "चाय, सैर और जल्दी का खाना आपका मन सँभाल लेंगे।",
              "color": "नीला",
              "number": 1,
              "colorId": "blue"
            },
            {
              "energy": "शांत और आशावान",
              "focus": "बचत और सुरक्षा",
              "advice": "थोड़ी-सी रक़म अलग रख लीजिए, इससे सुकून मिलेगा।",
              "color": "हल्का बैंगनी",
              "number": 8,
              "colorId": "lavender"
            }
          ],
          "ne": [
            {
              "energy": "कोमल र हेरचाह गर्ने",
              "focus": "परिवार र घर",
              "advice": "घरलाई अलि न्यानो बनाउने एउटा सानो काम गर्नुहोस्।",
              "color": "सेतो",
              "number": 2,
              "colorId": "white"
            },
            {
              "energy": "संवेदनशील",
              "focus": "आफ्नो शान्तिको रक्षा",
              "advice": "आज लामो स्पष्टीकरणबिना ‘होइन’ भन्दा ठीकै छ।",
              "color": "चाँदी रङ",
              "number": 7,
              "colorId": "silver"
            },
            {
              "energy": "अन्तर्ज्ञानी",
              "focus": "मनको आवाजमा भरोसा",
              "advice": "कुनै मान्छे वा सम्झौताबारे पहिलो भावना सुन्न लायक छ।",
              "color": "क्रिम",
              "number": 4,
              "colorId": "cream"
            },
            {
              "energy": "पुराना सम्झनामा डुबेको",
              "focus": "पुराना साथी",
              "advice": "कसैलाई कुनै तस्बिर वा सम्झना पठाउनुहोस् जसले उहाँलाई मुस्कुराइदेओस्।",
              "color": "समुद्री हरियो",
              "number": 9,
              "colorId": "seagreen"
            },
            {
              "energy": "पालनपोषण गर्ने",
              "focus": "कसैलाई सहयोग",
              "advice": "आजको सानो सहयोग कुनै अप्रत्याशित रूपमा फर्किनेछ।",
              "color": "गुलाबी",
              "number": 6,
              "colorId": "pink"
            },
            {
              "energy": "मनमौजी",
              "focus": "नरम दिनचर्या",
              "advice": "चिया, हिँडाइ र चाँडो खानाले मन सम्हाल्नेछ।",
              "color": "निलो",
              "number": 1,
              "colorId": "blue"
            },
            {
              "energy": "शान्त र आशावादी",
              "focus": "बचत र सुरक्षा",
              "advice": "थोरै रकम छुट्याउनुहोस्, यसले ढुक्क महसुस गराउनेछ।",
              "color": "हल्का बैजनी",
              "number": 8,
              "colorId": "lavender"
            }
          ]
        }
      },
      "singh": {
        "name": {
          "en": "Singh (Leo)",
          "hi": "सिंह",
          "ne": "सिंह"
        },
        "nameLetters": {
          "en": [
            "Ma",
            "Mi",
            "Mu",
            "Me",
            "Mo",
            "Ta",
            "Ti",
            "Tu",
            "Te",
            "M",
            "T"
          ],
          "devanagari": [
            "मा",
            "मी",
            "मू",
            "मे",
            "मो",
            "टा",
            "टी",
            "टू",
            "टे",
            "म",
            "ट"
          ]
        },
        "yearly": {
          "en": {
            "overview": "Your confidence shines this year. People look to you for direction, so lead with warmth and the rewards will be generous.",
            "career": "Visibility rises. A creative or leadership role could land in your lap. Share credit and your reputation grows.",
            "relationships": "Generosity is your gift. Keep your pride in check during disagreements and love flows freely.",
            "wellbeing": "Heart and back need care. Gentle cardio, good posture and less spicy food keep you roaring."
          },
          "hi": {
            "overview": "इस साल आपका आत्मविश्वास चमकेगा। लोग आपसे दिशा की उम्मीद रखेंगे, इसलिए अपनेपन से नेतृत्व कीजिए, इनाम दिल खोलकर मिलेगा।",
            "career": "आपकी पहचान बढ़ेगी। कोई रचनात्मक या नेतृत्व वाली भूमिका आपके हाथ आ सकती है। श्रेय बाँटेंगे तो साख और बढ़ेगी।",
            "relationships": "उदारता आपकी ख़ूबी है। असहमति में अपने अहं को क़ाबू में रखिए, प्यार खुलकर बहेगा।",
            "wellbeing": "दिल और पीठ का ख़याल रखिए। हल्का कार्डियो, सही मुद्रा और कम मिर्च-मसाला आपको दमदार रखेंगे।"
          },
          "ne": {
            "overview": "यो वर्ष तपाईंको आत्मविश्वास चम्कनेछ। मानिसहरू तपाईंसँग दिशा खोज्नेछन्, त्यसैले न्यानोपनसाथ नेतृत्व गर्नुहोस्, इनाम उदार रूपमा आउनेछ।",
            "career": "तपाईंको चर्चा बढ्नेछ। कुनै सिर्जनात्मक वा नेतृत्वदायी भूमिका हातमा आउन सक्छ। श्रेय बाँड्नुभयो भने प्रतिष्ठा झन् बढ्नेछ।",
            "relationships": "उदारता तपाईंको गुण हो। मतभेदमा आफ्नो अहङ्कारलाई नियन्त्रणमा राख्नुहोस्, माया खुलेर बग्नेछ।",
            "wellbeing": "मुटु र ढाडको ख्याल राख्नुहोस्। हल्का कार्डियो, सही बसाइ र कम पिरो खानाले तपाईंलाई जोसिलो राख्नेछ।"
          }
        },
        "dailyPool": {
          "en": [
            {
              "energy": "Confident and radiant",
              "focus": "Taking the lead",
              "advice": "Speak up in that meeting; people are ready to hear you.",
              "color": "Golden",
              "number": 1,
              "colorId": "gold"
            },
            {
              "energy": "Generous",
              "focus": "Giving credit",
              "advice": "Praise someone sincerely. It will come back to you.",
              "color": "Orange",
              "number": 4,
              "colorId": "orange"
            },
            {
              "energy": "Creative",
              "focus": "Passion project",
              "advice": "Spend an hour on something you do just for joy.",
              "color": "Red",
              "number": 9,
              "colorId": "red"
            },
            {
              "energy": "Proud",
              "focus": "Staying humble",
              "advice": "Listen first today, even if you already have the answer.",
              "color": "Yellow",
              "number": 3,
              "colorId": "yellow"
            },
            {
              "energy": "Warm and dramatic",
              "focus": "Family and fun",
              "advice": "Plan a small celebration; you light up every room.",
              "color": "Saffron",
              "number": 5,
              "colorId": "saffron"
            },
            {
              "energy": "Tired",
              "focus": "Rest",
              "advice": "Even lions nap. Give yourself a proper break.",
              "color": "White",
              "number": 7,
              "colorId": "white"
            },
            {
              "energy": "Magnetic",
              "focus": "Making connections",
              "advice": "Wear something you love; you'll attract good conversations.",
              "color": "Maroon",
              "number": 2,
              "colorId": "maroon"
            }
          ],
          "hi": [
            {
              "energy": "आत्मविश्वासी और दमकती",
              "focus": "नेतृत्व सँभालना",
              "advice": "उस मीटिंग में खुलकर बोलिए, लोग आपको सुनने को तैयार हैं।",
              "color": "सुनहरा",
              "number": 1,
              "colorId": "gold"
            },
            {
              "energy": "उदार",
              "focus": "श्रेय देना",
              "advice": "किसी की सच्चे मन से तारीफ़ कीजिए। वह लौटकर आपके पास आएगी।",
              "color": "नारंगी",
              "number": 4,
              "colorId": "orange"
            },
            {
              "energy": "रचनात्मक",
              "focus": "मनपसंद प्रोजेक्ट",
              "advice": "एक घंटा किसी ऐसे काम को दीजिए जो आप बस खुशी के लिए करते हैं।",
              "color": "लाल",
              "number": 9,
              "colorId": "red"
            },
            {
              "energy": "गर्व भरी",
              "focus": "विनम्र बने रहना",
              "advice": "आज पहले सुनिए, भले ही जवाब आपके पास पहले से हो।",
              "color": "पीला",
              "number": 3,
              "colorId": "yellow"
            },
            {
              "energy": "गरमजोशी और नाटकीयता वाली",
              "focus": "परिवार और मौज-मस्ती",
              "advice": "कोई छोटा जश्न रख लीजिए, आप हर महफ़िल रोशन कर देते हैं।",
              "color": "केसरिया",
              "number": 5,
              "colorId": "saffron"
            },
            {
              "energy": "थकी हुई",
              "focus": "आराम",
              "advice": "शेर भी झपकी लेते हैं। खुद को ठीक से आराम दीजिए।",
              "color": "सफेद",
              "number": 7,
              "colorId": "white"
            },
            {
              "energy": "आकर्षक",
              "focus": "रिश्ते बनाना",
              "advice": "कुछ मनपसंद पहनिए, अच्छी बातचीत आपकी ओर खिंची चली आएगी।",
              "color": "मैरून",
              "number": 2,
              "colorId": "maroon"
            }
          ],
          "ne": [
            {
              "energy": "आत्मविश्वासी र चम्किलो",
              "focus": "नेतृत्व लिनु",
              "advice": "त्यो बैठकमा खुलेर बोल्नुहोस्, मानिसहरू तपाईंलाई सुन्न तयार छन्।",
              "color": "सुनौलो",
              "number": 1,
              "colorId": "gold"
            },
            {
              "energy": "उदार",
              "focus": "श्रेय दिनु",
              "advice": "कसैको साँचो मनले प्रशंसा गर्नुहोस्। त्यो तपाईंकहाँ फर्किनेछ।",
              "color": "सुन्तला रङ",
              "number": 4,
              "colorId": "orange"
            },
            {
              "energy": "सिर्जनशील",
              "focus": "मनपर्ने परियोजना",
              "advice": "खुसीका लागि मात्र गर्ने कुनै काममा एक घण्टा दिनुहोस्।",
              "color": "रातो",
              "number": 9,
              "colorId": "red"
            },
            {
              "energy": "गर्वले भरिएको",
              "focus": "विनम्र रहनु",
              "advice": "आज पहिले सुन्नुहोस्, जवाफ पहिल्यै थाहा भए पनि।",
              "color": "पहेँलो",
              "number": 3,
              "colorId": "yellow"
            },
            {
              "energy": "न्यानो र नाटकीय",
              "focus": "परिवार र रमाइलो",
              "advice": "सानो उत्सव राख्नुहोस्, तपाईं हरेक महफिल उज्यालो पार्नुहुन्छ।",
              "color": "केसरी",
              "number": 5,
              "colorId": "saffron"
            },
            {
              "energy": "थकित",
              "focus": "आराम",
              "advice": "सिंहले पनि झिमिक्क निदाउँछन्। आफूलाई राम्ररी विश्राम दिनुहोस्।",
              "color": "सेतो",
              "number": 7,
              "colorId": "white"
            },
            {
              "energy": "आकर्षक",
              "focus": "सम्बन्ध बनाउनु",
              "advice": "मनपर्ने केही लगाउनुहोस्, राम्रा कुराकानी तपाईंतिर तानिनेछन्।",
              "color": "मरुन",
              "number": 2,
              "colorId": "maroon"
            }
          ]
        }
      },
      "kanya": {
        "name": {
          "en": "Kanya (Virgo)",
          "hi": "कन्या",
          "ne": "कन्या"
        },
        "nameLetters": {
          "en": [
            "dho", 
            "pa", 
            "pi", 
            "pu", 
            "sha", 
            "na", 
            "tha", 
            "pe", 
            "po", 
            "p"
          ],
          "devanagari": [
            "ढो", 
            "पा", 
            "पी", 
            "पू", 
            "ष", 
            "ण", 
            "ठ", 
            "पे", 
            "पो",
            "प"
          ]
        },
        "yearly": {
          "en": {
            "overview": "A productive and organised year. Your attention to detail earns trust, and you'll finally tick off things that have been waiting.",
            "career": "Skills are rewarded. Take on a specialist role or a course; your precision becomes your edge.",
            "relationships": "Show care through actions, but also use words. Try not to criticise the ones you love too quickly.",
            "wellbeing": "Digestion and anxiety need watching. A routine, light meals and short breaks from screens will help."
          },
          "hi": {
            "overview": "काम से भरा और सुव्यवस्थित साल है। बारीकियों पर आपकी नज़र भरोसा जीतेगी, और जो काम बरसों से रुके थे वे आख़िरकार निपट जाएँगे।",
            "career": "हुनर का मोल मिलेगा। कोई विशेषज्ञ वाली भूमिका या कोर्स अपनाइए, आपकी सटीकता आपकी ताक़त बनेगी।",
            "relationships": "परवाह कामों से दिखाते हैं, पर शब्दों का भी सहारा लीजिए। अपनों की आलोचना में जल्दबाज़ी मत कीजिए।",
            "wellbeing": "पाचन और घबराहट पर नज़र रखिए। नियमित दिनचर्या, हल्का खाना और स्क्रीन से छोटे ब्रेक मदद करेंगे।"
          },
          "ne": {
            "overview": "काममा व्यस्त र सुव्यवस्थित वर्ष हो। सानातिना कुरामा तपाईंको नजरले विश्वास जित्नेछ, र वर्षौँदेखि रोकिएका काम अन्ततः सकिनेछन्।",
            "career": "सीपको कदर हुनेछ। कुनै विशेषज्ञ भूमिका वा कोर्स लिनुहोस्, तपाईंको शुद्धता नै तपाईंको शक्ति बन्नेछ।",
            "relationships": "हेरचाह कामले देखाउनुहुन्छ, तर शब्दको सहारा पनि लिनुहोस्। प्रियजनको आलोचना गर्न हतार नगर्नुहोस्।",
            "wellbeing": "पाचन र चिन्ताको ध्यान राख्नुहोस्। नियमित दिनचर्या, हल्का खाना र स्क्रिनबाट छोटो विश्रामले मद्दत गर्नेछ।"
          }
        },
        "dailyPool": {
          "en": [
            {
              "energy": "Focused and precise",
              "focus": "Organising your space",
              "advice": "Clear one drawer or inbox; your mind will feel lighter.",
              "color": "Green",
              "number": 5,
              "colorId": "green"
            },
            {
              "energy": "Helpful",
              "focus": "Supporting a colleague",
              "advice": "Offer help without being asked and watch trust grow.",
              "color": "Cream",
              "number": 3,
              "colorId": "cream"
            },
            {
              "energy": "Analytical",
              "focus": "Solving a problem",
              "advice": "Break it into three small steps and begin with the first.",
              "color": "Brown",
              "number": 6,
              "colorId": "brown"
            },
            {
              "energy": "Anxious",
              "focus": "Letting go of perfection",
              "advice": "Good enough is a perfectly fine place to finish today.",
              "color": "White",
              "number": 2,
              "colorId": "white"
            },
            {
              "energy": "Healthy and balanced",
              "focus": "Wellness routine",
              "advice": "Drink more water and stretch for five minutes.",
              "color": "Blue",
              "number": 9,
              "colorId": "blue"
            },
            {
              "energy": "Modest",
              "focus": "Skills and learning",
              "advice": "Spend thirty minutes on a skill that pays off later.",
              "color": "Yellow",
              "number": 4,
              "colorId": "yellow"
            },
            {
              "energy": "Gentle",
              "focus": "Self-kindness",
              "advice": "Speak to yourself as kindly as you do to your friends.",
              "color": "Slate grey",
              "number": 8,
              "colorId": "grey"
            }
          ],
          "hi": [
            {
              "energy": "एकाग्र और सटीक",
              "focus": "अपनी जगह को सुव्यवस्थित करना",
              "advice": "एक दराज़ या इनबॉक्स साफ़ कीजिए, मन हल्का लगेगा।",
              "color": "हरा",
              "number": 5,
              "colorId": "green"
            },
            {
              "energy": "मददगार",
              "focus": "सहकर्मी का साथ देना",
              "advice": "बिना माँगे मदद की पेशकश कीजिए और भरोसा बढ़ते देखिए।",
              "color": "क्रीम",
              "number": 3,
              "colorId": "cream"
            },
            {
              "energy": "विश्लेषणात्मक",
              "focus": "कोई उलझन सुलझाना",
              "advice": "उसे तीन छोटे हिस्सों में बाँटिए और पहले से शुरू कीजिए।",
              "color": "भूरा",
              "number": 6,
              "colorId": "brown"
            },
            {
              "energy": "चिंता भरी",
              "focus": "सब कुछ सही करने की ज़िद छोड़ना",
              "advice": "आज \"काफ़ी अच्छा\" पर रुक जाना बिल्कुल ठीक है।",
              "color": "सफेद",
              "number": 2,
              "colorId": "white"
            },
            {
              "energy": "स्वस्थ और संतुलित",
              "focus": "सेहत की दिनचर्या",
              "advice": "थोड़ा ज़्यादा पानी पीजिए और पाँच मिनट बदन खींचिए।",
              "color": "नीला",
              "number": 9,
              "colorId": "blue"
            },
            {
              "energy": "विनम्र",
              "focus": "हुनर और सीखना",
              "advice": "तीस मिनट किसी ऐसे हुनर को दीजिए जो आगे चलकर काम आए।",
              "color": "पीला",
              "number": 4,
              "colorId": "yellow"
            },
            {
              "energy": "कोमल",
              "focus": "खुद के प्रति नरमी",
              "advice": "खुद से वैसे ही प्यार से बात कीजिए जैसे दोस्तों से करते हैं।",
              "color": "स्लेटी",
              "number": 8,
              "colorId": "grey"
            }
          ],
          "ne": [
            {
              "energy": "एकाग्र र शुद्ध",
              "focus": "आफ्नो ठाउँ मिलाउनु",
              "advice": "एउटा दराज वा इनबक्स सफा गर्नुहोस्, मन हल्का लाग्नेछ।",
              "color": "हरियो",
              "number": 5,
              "colorId": "green"
            },
            {
              "energy": "सहयोगी",
              "focus": "सहकर्मीलाई साथ दिनु",
              "advice": "नमागी सहयोग गर्न प्रस्ताव राख्नुहोस् र विश्वास बढेको हेर्नुहोस्।",
              "color": "क्रिम",
              "number": 3,
              "colorId": "cream"
            },
            {
              "energy": "विश्लेषणात्मक",
              "focus": "समस्या सुल्झाउनु",
              "advice": "त्यसलाई तीन साना चरणमा बाँड्नुहोस् र पहिलोबाट सुरु गर्नुहोस्।",
              "color": "खैरो",
              "number": 6,
              "colorId": "brown"
            },
            {
              "energy": "चिन्तित",
              "focus": "सर्वोत्तम खोज्ने जिद्दी छाड्नु",
              "advice": "आज ‘पर्याप्त राम्रो’ मा रोकिनु एकदमै ठीक हो।",
              "color": "सेतो",
              "number": 2,
              "colorId": "white"
            },
            {
              "energy": "स्वस्थ र सन्तुलित",
              "focus": "स्वास्थ्यको दिनचर्या",
              "advice": "अलि बढी पानी पिउनुहोस् र पाँच मिनेट शरीर तन्काउनुहोस्।",
              "color": "निलो",
              "number": 9,
              "colorId": "blue"
            },
            {
              "energy": "विनम्र",
              "focus": "सीप र सिकाइ",
              "advice": "पछि काम लाग्ने कुनै सीपमा तीस मिनेट दिनुहोस्।",
              "color": "पहेँलो",
              "number": 4,
              "colorId": "yellow"
            },
            {
              "energy": "कोमल",
              "focus": "आफूप्रति नरमी",
              "advice": "साथीसँग जसरी माया गरेर बोल्नुहुन्छ, आफूसँग पनि त्यसरी नै बोल्नुहोस्।",
              "color": "खरानी रङ",
              "number": 8,
              "colorId": "grey"
            }
          ]
        }
      },
      "tula": {
        "name": {
          "en": "Tula (Libra)",
          "hi": "तुला",
          "ne": "तुला"
        },
        "nameLetters": {
          "en": [
            "Ra",
            "Ri",
            "Ru",
            "Re",
            "Ro",
            "Ta",
            "Ti",
            "Tu",
            "Te",
            "R"
          ],
          "devanagari": [
            "रा",
            "री",
            "रू",
            "रे",
            "रो",
            "ता",
            "ती",
            "तू",
            "ते",
            "र"
          ]
        },
        "yearly": {
          "en": {
            "overview": "A year of balance and beautiful partnerships. Decisions come more easily once you stop trying to please everyone.",
            "career": "Collaboration is your strength. A partnership or negotiation could open a valuable door in the second half.",
            "relationships": "Harmony returns where there's been tension. Speak your needs kindly but clearly.",
            "wellbeing": "Lower back and kidneys need attention. Drink water, stretch daily and keep your sleep regular."
          },
          "hi": {
            "overview": "संतुलन और सुंदर साझेदारियों का साल है। सबको खुश रखने की कोशिश छोड़ते ही फ़ैसले आसान हो जाएँगे।",
            "career": "मिल-जुलकर काम करना आपकी ताक़त है। साल के उत्तरार्ध में कोई साझेदारी या बातचीत कीमती दरवाज़ा खोल सकती है।",
            "relationships": "जहाँ खिंचाव था वहाँ सामंजस्य लौटेगा। अपनी ज़रूरतें नरमी से पर साफ़ कहिए।",
            "wellbeing": "कमर के निचले हिस्से और गुर्दों का ध्यान रखिए। पानी पीजिए, रोज़ बदन खींचिए और नींद नियमित रखिए।"
          },
          "ne": {
            "overview": "सन्तुलन र सुन्दर साझेदारीको वर्ष हो। सबैलाई खुसी पार्ने कोसिस छोड्नेबित्तिकै निर्णय सजिलो हुनेछ।",
            "career": "मिलेर काम गर्नु तपाईंको शक्ति हो। दोस्रो आधा वर्षमा कुनै साझेदारी वा वार्ताले मूल्यवान ढोका खोल्न सक्छ।",
            "relationships": "जहाँ तनाव थियो त्यहाँ सामञ्जस्य फर्किनेछ। आफ्ना आवश्यकता नरम तर स्पष्ट भन्नुहोस्।",
            "wellbeing": "तल्लो ढाड र मिर्गौलाको ध्यान राख्नुहोस्। पानी पिउनुहोस्, दैनिक शरीर तन्काउनुहोस् र निद्रा नियमित राख्नुहोस्।"
          }
        },
        "dailyPool": {
          "en": [
            {
              "energy": "Balanced and graceful",
              "focus": "Making a pending decision",
              "advice": "List pros and cons, then trust the first honest answer.",
              "color": "Pink",
              "number": 6,
              "colorId": "pink"
            },
            {
              "energy": "Charming",
              "focus": "Partnerships",
              "advice": "A kind word to a partner or colleague goes a long way.",
              "color": "White",
              "number": 2,
              "colorId": "white"
            },
            {
              "energy": "Indecisive",
              "focus": "Setting a deadline",
              "advice": "Give yourself until evening to choose, then move on.",
              "color": "Blue",
              "number": 7,
              "colorId": "blue"
            },
            {
              "energy": "Artistic",
              "focus": "Beauty and design",
              "advice": "Tidy your space or play music that lifts you.",
              "color": "Lavender",
              "number": 5,
              "colorId": "lavender"
            },
            {
              "energy": "Fair-minded",
              "focus": "Resolving a disagreement",
              "advice": "Look for the middle path; both sides will feel heard.",
              "color": "Green",
              "number": 4,
              "colorId": "green"
            },
            {
              "energy": "Sociable",
              "focus": "Social plans",
              "advice": "A casual meetup will refresh you more than you expect.",
              "color": "Cream",
              "number": 9,
              "colorId": "cream"
            },
            {
              "energy": "Peaceful",
              "focus": "Quiet reflection",
              "advice": "Spend a few minutes in silence before the day ends.",
              "color": "Silver",
              "number": 3,
              "colorId": "silver"
            }
          ],
          "hi": [
            {
              "energy": "संतुलित और सौम्य",
              "focus": "रुका हुआ फ़ैसला लेना",
              "advice": "फ़ायदे-नुक़सान लिखिए, फिर पहले ईमानदार जवाब पर भरोसा कीजिए।",
              "color": "गुलाबी",
              "number": 6,
              "colorId": "pink"
            },
            {
              "energy": "आकर्षक",
              "focus": "साझेदारियाँ",
              "advice": "साथी या सहकर्मी से कहा गया एक मीठा बोल बहुत दूर तक जाता है।",
              "color": "सफेद",
              "number": 2,
              "colorId": "white"
            },
            {
              "energy": "दुविधा में",
              "focus": "समय-सीमा तय करना",
              "advice": "फ़ैसले के लिए खुद को शाम तक का वक़्त दीजिए, फिर आगे बढ़ जाइए।",
              "color": "नीला",
              "number": 7,
              "colorId": "blue"
            },
            {
              "energy": "कलात्मक",
              "focus": "सुंदरता और सजावट",
              "advice": "अपनी जगह सँवारिए या ऐसा संगीत सुनिए जो मन उठा दे।",
              "color": "हल्का बैंगनी",
              "number": 5,
              "colorId": "lavender"
            },
            {
              "energy": "न्यायप्रिय",
              "focus": "असहमति सुलझाना",
              "advice": "बीच का रास्ता ढूँढिए, दोनों पक्षों को लगेगा कि उन्हें सुना गया।",
              "color": "हरा",
              "number": 4,
              "colorId": "green"
            },
            {
              "energy": "मिलनसार",
              "focus": "मेल-मुलाक़ात",
              "advice": "बेतकल्लुफ़ मुलाक़ात आपको सोच से ज़्यादा तरोताज़ा कर देगी।",
              "color": "क्रीम",
              "number": 9,
              "colorId": "cream"
            },
            {
              "energy": "शांत",
              "focus": "चुपचाप सोचना",
              "advice": "दिन ख़त्म होने से पहले कुछ मिनट ख़ामोशी में बिताइए।",
              "color": "चाँदी जैसा",
              "number": 3,
              "colorId": "silver"
            }
          ],
          "ne": [
            {
              "energy": "सन्तुलित र सौम्य",
              "focus": "रोकिएको निर्णय गर्नु",
              "advice": "फाइदा-बेफाइदा लेख्नुहोस्, अनि पहिलो इमानदार जवाफमा भरोसा गर्नुहोस्।",
              "color": "गुलाबी",
              "number": 6,
              "colorId": "pink"
            },
            {
              "energy": "आकर्षक",
              "focus": "साझेदारी",
              "advice": "साथी वा सहकर्मीलाई भनिएको एउटा मीठो शब्दले धेरै टाढासम्म काम गर्छ।",
              "color": "सेतो",
              "number": 2,
              "colorId": "white"
            },
            {
              "energy": "दोधारमा",
              "focus": "समयसीमा तोक्नु",
              "advice": "निर्णय गर्न साँझसम्मको समय दिनुहोस्, अनि अगाडि बढ्नुहोस्।",
              "color": "निलो",
              "number": 7,
              "colorId": "blue"
            },
            {
              "energy": "कलात्मक",
              "focus": "सुन्दरता र सजावट",
              "advice": "आफ्नो ठाउँ मिलाउनुहोस् वा मन उठाउने सङ्गीत सुन्नुहोस्।",
              "color": "हल्का बैजनी",
              "number": 5,
              "colorId": "lavender"
            },
            {
              "energy": "न्यायप्रिय",
              "focus": "मतभेद सुल्झाउनु",
              "advice": "बीचको बाटो खोज्नुहोस्, दुवै पक्षले आफूलाई सुनिएको महसुस गर्नेछन्।",
              "color": "हरियो",
              "number": 4,
              "colorId": "green"
            },
            {
              "energy": "मिलनसार",
              "focus": "भेटघाट",
              "advice": "सामान्य भेटघाटले सोचेभन्दा बढी ताजा बनाउनेछ।",
              "color": "क्रिम",
              "number": 9,
              "colorId": "cream"
            },
            {
              "energy": "शान्त",
              "focus": "चुपचाप मनन",
              "advice": "दिन सकिनुअघि केही मिनेट मौनतामा बिताउनुहोस्।",
              "color": "चाँदी रङ",
              "number": 3,
              "colorId": "silver"
            }
          ]
        }
      },
      "vrishchik": {
        "name": {
          "en": "Vrishchik (Scorpio)",
          "hi": "वृश्चिक",
          "ne": "वृश्चिक"
        },
        "nameLetters": {
          "en": [
            "To",
            "Na",
            "Ni",
            "Nu",
            "Ne",
            "No",
            "Ya",
            "Yi",
            "Yu",
            "N"
          ],
          "devanagari": [
            "तो",
            "ना",
            "नी",
            "नू",
            "ने",
            "नो",
            "या",
            "यी",
            "यू",
            "न"
          ]
        },
        "yearly": {
          "en": {
            "overview": "A transformative year. Something old falls away so something truer can grow, and you come out stronger.",
            "career": "Deep focus brings breakthroughs, especially in research, finance or anything needing patience. Keep plans private until ready.",
            "relationships": "Trust deepens when you share your feelings. Let go of old grudges; they weigh more than they give.",
            "wellbeing": "Emotions run deep, so find an outlet: exercise, art or talking to someone you trust."
          },
          "hi": {
            "overview": "बदलाव का साल है। कुछ पुराना छूटेगा ताकि कुछ ज़्यादा सच्चा पनप सके, और आप पहले से मज़बूत होकर निकलेंगे।",
            "career": "गहरे ध्यान से सफलता मिलेगी, खासकर शोध, वित्त या धैर्य माँगने वाले कामों में। योजनाएँ तैयार होने तक अपने तक रखिए।",
            "relationships": "अपनी भावनाएँ साझा करने से भरोसा गहरा होता है। पुरानी रंजिशें छोड़ दीजिए, वे देती कम और बोझ ज़्यादा देती हैं।",
            "wellbeing": "भावनाएँ गहरी चलती हैं, इसलिए कोई रास्ता खोजिए: कसरत, कला या किसी भरोसेमंद से बात।"
          },
          "ne": {
            "overview": "परिवर्तनको वर्ष हो। केही पुरानो झर्नेछ ताकि केही बढी साँचो कुरा उम्रियोस्, र तपाईं अझै बलियो भएर निस्कनुहुनेछ।",
            "career": "गहिरो ध्यानले सफलता दिनेछ, विशेषगरी अनुसन्धान, वित्त वा धैर्य चाहिने काममा। योजना तयार नभएसम्म आफैँमा राख्नुहोस्।",
            "relationships": "आफ्ना भावना बाँड्दा विश्वास गहिरो हुन्छ। पुराना गुनासा छाड्नुहोस्, तिनले दिने कम र बोझ बढी हुन्छ।",
            "wellbeing": "भावना गहिरो चल्छ, त्यसैले कुनै बाटो खोज्नुहोस्: व्यायाम, कला वा भरपर्दो मान्छेसँग कुरा।"
          }
        },
        "dailyPool": {
          "en": [
            {
              "energy": "Intense and magnetic",
              "focus": "Deep work",
              "advice": "Choose one thing and go all the way into it today.",
              "color": "Maroon",
              "number": 9,
              "colorId": "maroon"
            },
            {
              "energy": "Guarded",
              "focus": "Opening up a little",
              "advice": "Share one honest feeling with someone you trust.",
              "color": "Red",
              "number": 1,
              "colorId": "red"
            },
            {
              "energy": "Perceptive",
              "focus": "Reading the room",
              "advice": "You'll sense what others hide. Use it gently.",
              "color": "Black",
              "number": 8,
              "colorId": "black"
            },
            {
              "energy": "Determined",
              "focus": "A stubborn goal",
              "advice": "Patience beats force today. Keep going quietly.",
              "color": "Dark green",
              "number": 4,
              "colorId": "darkgreen"
            },
            {
              "energy": "Passionate",
              "focus": "Creative energy",
              "advice": "Pour feelings into writing, music or movement.",
              "color": "Purple",
              "number": 7,
              "colorId": "purple"
            },
            {
              "energy": "Suspicious",
              "focus": "Letting go of doubt",
              "advice": "Check facts first before assuming the worst.",
              "color": "Orange",
              "number": 3,
              "colorId": "orange"
            },
            {
              "energy": "Renewed",
              "focus": "Fresh starts",
              "advice": "Clear out one old thing, a file, a habit or a grudge.",
              "color": "Golden",
              "number": 5,
              "colorId": "gold"
            }
          ],
          "hi": [
            {
              "energy": "तीव्र और चुंबकीय",
              "focus": "गहरा काम",
              "advice": "आज कोई एक चीज़ चुनिए और उसमें पूरी तरह डूब जाइए।",
              "color": "मैरून",
              "number": 9,
              "colorId": "maroon"
            },
            {
              "energy": "सँभली हुई",
              "focus": "थोड़ा खुलना",
              "advice": "किसी भरोसेमंद इंसान से एक सच्ची भावना बाँटिए।",
              "color": "लाल",
              "number": 1,
              "colorId": "red"
            },
            {
              "energy": "पैनी नज़र वाली",
              "focus": "माहौल भाँपना",
              "advice": "आप वह भाँप लेंगे जो दूसरे छिपाते हैं। इसका इस्तेमाल नरमी से कीजिए।",
              "color": "काला",
              "number": 8,
              "colorId": "black"
            },
            {
              "energy": "दृढ़",
              "focus": "ज़िद्दी लक्ष्य",
              "advice": "आज ताक़त से ज़्यादा धैर्य काम आएगा। चुपचाप चलते रहिए।",
              "color": "गहरा हरा",
              "number": 4,
              "colorId": "darkgreen"
            },
            {
              "energy": "जुनूनी",
              "focus": "रचनात्मक ऊर्जा",
              "advice": "भावनाओं को लिखने, संगीत या नृत्य में उतार दीजिए।",
              "color": "बैंगनी",
              "number": 7,
              "colorId": "purple"
            },
            {
              "energy": "शक्की",
              "focus": "शक छोड़ना",
              "advice": "सबसे बुरा मान लेने से पहले तथ्य जाँच लीजिए।",
              "color": "नारंगी",
              "number": 3,
              "colorId": "orange"
            },
            {
              "energy": "नई-नई",
              "focus": "नई शुरुआत",
              "advice": "एक पुरानी चीज़ हटाइए: कोई फ़ाइल, आदत या शिकायत।",
              "color": "सुनहरा",
              "number": 5,
              "colorId": "gold"
            }
          ],
          "ne": [
            {
              "energy": "तीव्र र चुम्बकीय",
              "focus": "गहिरो काम",
              "advice": "आज एउटा कुरा रोज्नुहोस् र त्यसमा पूरै डुब्नुहोस्।",
              "color": "मरुन",
              "number": 9,
              "colorId": "maroon"
            },
            {
              "energy": "सतर्क",
              "focus": "अलि खुल्नु",
              "advice": "भरपर्दो मान्छेसँग एउटा साँचो भावना बाँड्नुहोस्।",
              "color": "रातो",
              "number": 1,
              "colorId": "red"
            },
            {
              "energy": "सूक्ष्मदर्शी",
              "focus": "वातावरण बुझ्नु",
              "advice": "अरूले लुकाएको कुरा तपाईंले भाँच्नुहुनेछ। यसलाई नरमीसाथ प्रयोग गर्नुहोस्।",
              "color": "कालो",
              "number": 8,
              "colorId": "black"
            },
            {
              "energy": "दृढ",
              "focus": "जिद्दी लक्ष्य",
              "advice": "आज बलभन्दा धैर्यले जित्नेछ। चुपचाप अघि बढ्नुहोस्।",
              "color": "गाढा हरियो",
              "number": 4,
              "colorId": "darkgreen"
            },
            {
              "energy": "जोसिलो",
              "focus": "सिर्जनात्मक ऊर्जा",
              "advice": "भावनालाई लेखन, सङ्गीत वा नृत्यमा उतार्नुहोस्।",
              "color": "बैजनी",
              "number": 7,
              "colorId": "purple"
            },
            {
              "energy": "शङ्कालु",
              "focus": "शङ्का छाड्नु",
              "advice": "सबैभन्दा नराम्रो ठान्नुअघि तथ्य जाँच्नुहोस्।",
              "color": "सुन्तला रङ",
              "number": 3,
              "colorId": "orange"
            },
            {
              "energy": "नवीकृत",
              "focus": "नयाँ सुरुवात",
              "advice": "एउटा पुरानो कुरा हटाउनुहोस्: कुनै फाइल, बानी वा गुनासो।",
              "color": "सुनौलो",
              "number": 5,
              "colorId": "gold"
            }
          ]
        }
      },
      "dhanu": {
        "name": {
          "en": "Dhanu (Sagittarius)",
          "hi": "धनु",
          "ne": "धनु"
        },
        "nameLetters": {
          "en": [
            "Ye",
            "Yo",
            "Bha",
            "Bhi",
            "Bhu",
            "Dha",
            "Pha",
            "Dhaa",
            "Bhe",
            "Bh"
          ],
          "devanagari": [
            "ये",
            "यो",
            "भा",
            "भी",
            "भू",
            "धा",
            "फा",
            "ढा",
            "भे",
            "भ"
          ]
        },
        "yearly": {
          "en": {
            "overview": "An adventurous, hopeful year. Learning, travel and big ideas fill your calendar, and luck favours the brave.",
            "career": "Teaching, travel, publishing or higher studies look especially bright. Back your optimism with a clear plan.",
            "relationships": "Freedom and honesty keep your bonds strong. Remember to follow up on promises, big and small.",
            "wellbeing": "Hips, thighs and liver need care. Outdoor activity is perfect, just don't overdo the feasts."
          },
          "hi": {
            "overview": "रोमांच और उम्मीद का साल है। सीखना, सफ़र और बड़े विचार आपकी डायरी भर देंगे, और क़िस्मत हिम्मत वालों का साथ देती है।",
            "career": "पढ़ाने, यात्रा, प्रकाशन या उच्च शिक्षा से जुड़े क्षेत्र खास तौर पर चमकदार दिखते हैं। अपनी आशावादिता को साफ़ योजना का सहारा दीजिए।",
            "relationships": "आज़ादी और ईमानदारी रिश्तों को मज़बूत रखती है। वादे, चाहे छोटे हों या बड़े, निभाना याद रखिए।",
            "wellbeing": "कूल्हों, जाँघों और जिगर का ध्यान रखिए। बाहर की गतिविधियाँ बहुत अच्छी हैं, बस दावतों में हद पार मत कीजिए।"
          },
          "ne": {
            "overview": "साहसिक र आशाले भरिएको वर्ष हो। सिकाइ, यात्रा र ठूला विचारले तपाईंको पात्रो भरिनेछ, र भाग्यले साहसीको साथ दिन्छ।",
            "career": "शिक्षण, यात्रा, प्रकाशन वा उच्च अध्ययनसँग सम्बन्धित क्षेत्र विशेष उज्यालो देखिन्छन्। आफ्नो आशावादलाई स्पष्ट योजनाले साथ दिनुहोस्।",
            "relationships": "स्वतन्त्रता र इमानदारीले सम्बन्ध बलियो राख्छ। सानाठूला वचन निभाउन नबिर्सनुहोस्।",
            "wellbeing": "कम्मर, तिघ्रा र कलेजोको ध्यान दिनुहोस्। बाहिरी गतिविधि उत्तम छ, तर भोजमा अति नगर्नुहोस्।"
          }
        },
        "dailyPool": {
          "en": [
            {
              "energy": "Adventurous",
              "focus": "Trying something new",
              "advice": "Take a different route or try a new dish today.",
              "color": "Yellow",
              "number": 3,
              "colorId": "yellow"
            },
            {
              "energy": "Optimistic",
              "focus": "Big picture thinking",
              "advice": "Write down one dream and one tiny step towards it.",
              "color": "Orange",
              "number": 9,
              "colorId": "orange"
            },
            {
              "energy": "Blunt",
              "focus": "Kind honesty",
              "advice": "Say the truth, but wrap it in warmth.",
              "color": "Purple",
              "number": 5,
              "colorId": "purple"
            },
            {
              "energy": "Free-spirited",
              "focus": "Time outdoors",
              "advice": "Get some sun and open sky; your mind will clear.",
              "color": "Blue",
              "number": 1,
              "colorId": "blue"
            },
            {
              "energy": "Wise",
              "focus": "Learning and teaching",
              "advice": "Share something you know with someone who needs it.",
              "color": "Golden",
              "number": 8,
              "colorId": "gold"
            },
            {
              "energy": "Restless",
              "focus": "Commitments",
              "advice": "Finish what you promised before starting something new.",
              "color": "Saffron",
              "number": 4,
              "colorId": "saffron"
            },
            {
              "energy": "Joyful",
              "focus": "Laughter",
              "advice": "Spend time with the person who makes you laugh most.",
              "color": "White",
              "number": 6,
              "colorId": "white"
            }
          ],
          "hi": [
            {
              "energy": "रोमांच-प्रिय",
              "focus": "कुछ नया आज़माना",
              "advice": "आज कोई अलग रास्ता लीजिए या कोई नया व्यंजन चखिए।",
              "color": "पीला",
              "number": 3,
              "colorId": "yellow"
            },
            {
              "energy": "आशावादी",
              "focus": "बड़ी तस्वीर सोचना",
              "advice": "एक सपना और उसकी तरफ़ एक नन्हा क़दम लिख डालिए।",
              "color": "नारंगी",
              "number": 9,
              "colorId": "orange"
            },
            {
              "energy": "सपाट-बयान",
              "focus": "नरमी भरी सच्चाई",
              "advice": "सच कहिए, पर उसे अपनेपन में लपेटकर।",
              "color": "बैंगनी",
              "number": 5,
              "colorId": "purple"
            },
            {
              "energy": "आज़ाद-मिज़ाज",
              "focus": "बाहर समय बिताना",
              "advice": "थोड़ी धूप और खुला आसमान लीजिए, मन साफ़ हो जाएगा।",
              "color": "नीला",
              "number": 1,
              "colorId": "blue"
            },
            {
              "energy": "समझदार",
              "focus": "सीखना और सिखाना",
              "advice": "जो आप जानते हैं वह किसी ज़रूरतमंद को सिखाइए।",
              "color": "सुनहरा",
              "number": 8,
              "colorId": "gold"
            },
            {
              "energy": "बेचैन",
              "focus": "वादे निभाना",
              "advice": "नया कुछ शुरू करने से पहले जो वादा किया था उसे पूरा कीजिए।",
              "color": "केसरिया",
              "number": 4,
              "colorId": "saffron"
            },
            {
              "energy": "हँसमुख",
              "focus": "ठहाके",
              "advice": "उस इंसान के साथ समय बिताइए जो आपको सबसे ज़्यादा हँसाता है।",
              "color": "सफेद",
              "number": 6,
              "colorId": "white"
            }
          ],
          "ne": [
            {
              "energy": "साहसिक",
              "focus": "केही नयाँ प्रयास",
              "advice": "आज फरक बाटो हिँड्नुहोस् वा कुनै नयाँ परिकार चाख्नुहोस्।",
              "color": "पहेँलो",
              "number": 3,
              "colorId": "yellow"
            },
            {
              "energy": "आशावादी",
              "focus": "ठूलो चित्र सोच्नु",
              "advice": "एउटा सपना र त्यसतर्फ एउटा सानो पाइला लेख्नुहोस्।",
              "color": "सुन्तला रङ",
              "number": 9,
              "colorId": "orange"
            },
            {
              "energy": "स्पष्टवक्ता",
              "focus": "नरम इमानदारी",
              "advice": "साँचो भन्नुहोस्, तर अपनत्वमा बेरेर।",
              "color": "बैजनी",
              "number": 5,
              "colorId": "purple"
            },
            {
              "energy": "स्वच्छन्द",
              "focus": "बाहिर समय बिताउनु",
              "advice": "अलि घाम र खुला आकाश लिनुहोस्, मन सफा हुनेछ।",
              "color": "निलो",
              "number": 1,
              "colorId": "blue"
            },
            {
              "energy": "बुद्धिमान",
              "focus": "सिक्नु र सिकाउनु",
              "advice": "तपाईंलाई थाहा भएको कुरा कसैलाई चाहिएको छ भने सिकाउनुहोस्।",
              "color": "सुनौलो",
              "number": 8,
              "colorId": "gold"
            },
            {
              "energy": "छटपटिएको",
              "focus": "वचन पूरा गर्नु",
              "advice": "नयाँ केही सुरु गर्नुअघि गरेको वचन पूरा गर्नुहोस्।",
              "color": "केसरी",
              "number": 4,
              "colorId": "saffron"
            },
            {
              "energy": "हँसिलो",
              "focus": "हाँसो",
              "advice": "तपाईंलाई सबैभन्दा धेरै हँसाउने मान्छेसँग समय बिताउनुहोस्।",
              "color": "सेतो",
              "number": 6,
              "colorId": "white"
            }
          ]
        }
      },
      "makar": {
        "name": {
          "en": "Makar (Capricorn)",
          "hi": "मकर",
          "ne": "मकर"
        },
        "nameLetters": {
          "en": [
            "Bho",
            "Ja",
            "Ji",
            "Khi",
            "Khu",
            "Khe",
            "Kho",
            "Ga",
            "Gi",
            "Kh",
            "J",
            "G"
          ],
          "devanagari": [
            "भो",
            "जा",
            "जी",
            "खी",
            "खू",
            "खे",
            "खो",
            "गा",
            "गी",
            "ख", 
            "ज",
            "ग"
          ]
        },
        "yearly": {
          "en": {
            "overview": "A year where discipline pays off. The slow climb you've been making finally shows results, and people notice.",
            "career": "Promotions, certifications and leadership roles are likely. Delegate a little so you don't carry it all alone.",
            "relationships": "You show love through responsibility. Add some play and softness, and your bonds will bloom.",
            "wellbeing": "Bones, knees and stress need attention. Strength exercises, calcium and real rest days are important."
          },
          "hi": {
            "overview": "अनुशासन का फल मिलने वाला साल है। जो धीमी चढ़ाई आप करते आ रहे हैं उसके नतीजे आख़िरकार दिखेंगे, और लोग इसे नोटिस करेंगे।",
            "career": "तरक़्क़ी, प्रमाणपत्र और नेतृत्व की भूमिकाएँ संभव हैं। थोड़ा काम बाँटिए ताकि सारा बोझ अकेले न उठाना पड़े।",
            "relationships": "आप ज़िम्मेदारी से प्यार जताते हैं। उसमें थोड़ी चंचलता और कोमलता जोड़िए, रिश्ते खिल उठेंगे।",
            "wellbeing": "हड्डियों, घुटनों और तनाव पर ध्यान दीजिए। ताक़त वाली कसरत, कैल्शियम और सचमुच के आराम के दिन ज़रूरी हैं।"
          },
          "ne": {
            "overview": "अनुशासनको फल पाइने वर्ष हो। तपाईंले बिस्तारै गरिरहेको उकालोको नतिजा अन्ततः देखिनेछ, र मानिसहरूले यो ख्याल गर्नेछन्।",
            "career": "बढुवा, प्रमाणपत्र र नेतृत्वदायी भूमिका सम्भव छन्। अलि काम बाँड्नुहोस् ताकि सबै बोझ एक्लै बोक्नु नपरोस्।",
            "relationships": "तपाईं जिम्मेवारीबाट माया देखाउनुहुन्छ। त्यसमा अलि चञ्चलता र कोमलता थप्नुहोस्, सम्बन्ध फक्रिनेछन्।",
            "wellbeing": "हड्डी, घुँडा र तनावमा ध्यान दिनुहोस्। बल बढाउने व्यायाम, क्याल्सियम र साँच्चै आराम गर्ने दिन आवश्यक छन्।"
          }
        },
        "dailyPool": {
          "en": [
            {
              "energy": "Disciplined",
              "focus": "Long-term goal",
              "advice": "Do the boring but important task first.",
              "color": "Brown",
              "number": 8,
              "colorId": "brown"
            },
            {
              "energy": "Serious",
              "focus": "Letting yourself smile",
              "advice": "Share a light moment with a colleague today.",
              "color": "Slate grey",
              "number": 4,
              "colorId": "grey"
            },
            {
              "energy": "Ambitious",
              "focus": "Career moves",
              "advice": "Update your résumé or speak up about a goal.",
              "color": "Blue",
              "number": 6,
              "colorId": "blue"
            },
            {
              "energy": "Practical",
              "focus": "Budgeting",
              "advice": "Track today's spending; small data brings big control.",
              "color": "Green",
              "number": 1,
              "colorId": "green"
            },
            {
              "energy": "Tired but strong",
              "focus": "Rest without guilt",
              "advice": "A short break is part of the work, not against it.",
              "color": "White",
              "number": 9,
              "colorId": "white"
            },
            {
              "energy": "Reliable",
              "focus": "Helping family",
              "advice": "Someone leans on you. Offer a calm, steady hand.",
              "color": "Maroon",
              "number": 5,
              "colorId": "maroon"
            },
            {
              "energy": "Reflective",
              "focus": "Looking back",
              "advice": "Notice how far you've come before looking at what's next.",
              "color": "Black",
              "number": 2,
              "colorId": "black"
            }
          ],
          "hi": [
            {
              "energy": "अनुशासित",
              "focus": "दूर का लक्ष्य",
              "advice": "सबसे पहले वह उबाऊ पर ज़रूरी काम निपटाइए।",
              "color": "भूरा",
              "number": 8,
              "colorId": "brown"
            },
            {
              "energy": "गंभीर",
              "focus": "खुद को मुस्कुराने देना",
              "advice": "आज किसी सहकर्मी के साथ कोई हल्का पल बाँटिए।",
              "color": "स्लेटी",
              "number": 4,
              "colorId": "grey"
            },
            {
              "energy": "महत्वाकांक्षी",
              "focus": "करियर के क़दम",
              "advice": "अपना बायोडेटा अपडेट कीजिए या किसी लक्ष्य पर खुलकर बात कीजिए।",
              "color": "नीला",
              "number": 6,
              "colorId": "blue"
            },
            {
              "energy": "व्यावहारिक",
              "focus": "बजट बनाना",
              "advice": "आज का ख़र्च लिख लीजिए, छोटा हिसाब बड़ा क़ाबू देता है।",
              "color": "हरा",
              "number": 1,
              "colorId": "green"
            },
            {
              "energy": "थकी पर मज़बूत",
              "focus": "बिना अपराध-बोध के आराम",
              "advice": "छोटा-सा ब्रेक काम का ही हिस्सा है, उसके ख़िलाफ़ नहीं।",
              "color": "सफेद",
              "number": 9,
              "colorId": "white"
            },
            {
              "energy": "भरोसेमंद",
              "focus": "परिवार की मदद",
              "advice": "कोई आप पर टिका है। शांत और मज़बूत हाथ बढ़ाइए।",
              "color": "मैरून",
              "number": 5,
              "colorId": "maroon"
            },
            {
              "energy": "चिंतनशील",
              "focus": "पीछे मुड़कर देखना",
              "advice": "आगे का सोचने से पहले देखिए कि आप कितनी दूर आ चुके हैं।",
              "color": "काला",
              "number": 2,
              "colorId": "black"
            }
          ],
          "ne": [
            {
              "energy": "अनुशासित",
              "focus": "टाढाको लक्ष्य",
              "advice": "सबैभन्दा पहिले त्यो बोरिङ तर महत्त्वपूर्ण काम सक्नुहोस्।",
              "color": "खैरो",
              "number": 8,
              "colorId": "brown"
            },
            {
              "energy": "गम्भीर",
              "focus": "आफूलाई मुस्कुराउन दिनु",
              "advice": "आज कुनै सहकर्मीसँग हल्का क्षण बाँड्नुहोस्।",
              "color": "खरानी रङ",
              "number": 4,
              "colorId": "grey"
            },
            {
              "energy": "महत्त्वाकाङ्क्षी",
              "focus": "करियरका पाइला",
              "advice": "आफ्नो बायोडेटा अपडेट गर्नुहोस् वा कुनै लक्ष्यबारे खुलेर बोल्नुहोस्।",
              "color": "निलो",
              "number": 6,
              "colorId": "blue"
            },
            {
              "energy": "व्यावहारिक",
              "focus": "बजेट बनाउनु",
              "advice": "आजको खर्च टिप्नुहोस्, सानो हिसाबले ठूलो नियन्त्रण दिन्छ।",
              "color": "हरियो",
              "number": 1,
              "colorId": "green"
            },
            {
              "energy": "थकित तर बलियो",
              "focus": "दोषबोधबिना आराम",
              "advice": "छोटो विश्राम कामकै अङ्ग हो, उसको विरुद्ध होइन।",
              "color": "सेतो",
              "number": 9,
              "colorId": "white"
            },
            {
              "energy": "भरपर्दो",
              "focus": "परिवारलाई सहयोग",
              "advice": "कसैले तपाईंमा भर पर्दैछ। शान्त र बलियो हात बढाउनुहोस्।",
              "color": "मरुन",
              "number": 5,
              "colorId": "maroon"
            },
            {
              "energy": "चिन्तनशील",
              "focus": "फर्केर हेर्नु",
              "advice": "अगाडिको सोच्नुअघि आफू कति टाढा आइपुगियो हेर्नुहोस्।",
              "color": "कालो",
              "number": 2,
              "colorId": "black"
            }
          ]
        }
      },
      "kumbh": {
        "name": {
          "en": "Kumbh (Aquarius)",
          "hi": "कुंभ",
          "ne": "कुम्भ"
        },
        "nameLetters": {
          "en": [
            "Gu",
            "Ge",
            "Go",
            "Sa",
            "Si",
            "Su",
            "Se",
            "So",
            "Da",
            "Sha",
            "Shi",
            "Shu",
            "She",
            "Sho",
            "S"
          ],
          "devanagari": [
            "गू",
            "गे",
            "गो",
            "सा",
            "सी",
            "सू",
            "से",
            "सो",
            "दा",
            "श", 
            "शि", 
            "शु", 
            "शे", 
            "शो", 
            "स"
          ]
        },
        "yearly": {
          "en": {
            "overview": "A year of fresh ideas and meaningful friendships. You'll feel pulled towards causes and communities that match your vision.",
            "career": "Innovation, technology and social work shine. Share your unusual ideas; this is the year they get heard.",
            "relationships": "Friends feel like family. Keep making time for one-to-one conversations, not just group plans.",
            "wellbeing": "Circulation and ankles need care. Walks, hydration and unplugging from screens will help you recharge."
          },
          "hi": {
            "overview": "नए विचारों और सार्थक दोस्तियों का साल है। आप ऐसे उद्देश्यों और समुदायों की ओर खिंचेंगे जो आपकी सोच से मेल खाते हैं।",
            "career": "नवाचार, तकनीक और समाज-सेवा चमकेंगे। अपने अनोखे विचार सामने रखिए, इस साल वे सुने जाएँगे।",
            "relationships": "दोस्त परिवार जैसे लगेंगे। सिर्फ़ समूह की योजनाएँ नहीं, आमने-सामने की बातों के लिए भी समय निकालते रहिए।",
            "wellbeing": "रक्त-संचार और टखनों का ख़याल रखिए। सैर, भरपूर पानी और स्क्रीन से दूरी आपको तरोताज़ा रखेगी।"
          },
          "ne": {
            "overview": "नयाँ विचार र अर्थपूर्ण मित्रताको वर्ष हो। तपाईं आफ्नो सोचसँग मिल्ने उद्देश्य र समुदायतिर तानिनुहुनेछ।",
            "career": "नवप्रवर्तन, प्रविधि र समाजसेवा चम्कनेछन्। आफ्ना अनौठा विचार अगाडि ल्याउनुहोस्, यो वर्ष ती सुनिनेछन्।",
            "relationships": "साथीहरू परिवारजस्तै लाग्नेछन्। समूहका योजना मात्र होइन, आमनेसामनेका कुराका लागि पनि समय निकालिरहनुहोस्।",
            "wellbeing": "रक्तसञ्चार र कुर्कुच्चाको ध्यान राख्नुहोस्। हिँडाइ, प्रशस्त पानी र स्क्रिनबाट टाढा रहँदा तपाईं ताजा हुनुहुनेछ।"
          }
        },
        "dailyPool": {
          "en": [
            {
              "energy": "Inventive",
              "focus": "A new idea",
              "advice": "Write down that odd idea; it may be more useful than it looks.",
              "color": "Blue",
              "number": 4,
              "colorId": "blue"
            },
            {
              "energy": "Detached",
              "focus": "Staying connected",
              "advice": "Reply to a message you've left unread.",
              "color": "Sky blue",
              "number": 8,
              "colorId": "sky"
            },
            {
              "energy": "Friendly",
              "focus": "Community",
              "advice": "Join a conversation or group that shares your interests.",
              "color": "Turquoise",
              "number": 7,
              "colorId": "turquoise"
            },
            {
              "energy": "Independent",
              "focus": "Personal space",
              "advice": "Take an hour for yourself without apology.",
              "color": "Silver",
              "number": 1,
              "colorId": "silver"
            },
            {
              "energy": "Visionary",
              "focus": "Future planning",
              "advice": "Sketch what your ideal next year looks like.",
              "color": "Purple",
              "number": 9,
              "colorId": "purple"
            },
            {
              "energy": "Rebellious",
              "focus": "Breaking a habit",
              "advice": "Change one small routine and see how it feels.",
              "color": "Green",
              "number": 3,
              "colorId": "green"
            },
            {
              "energy": "Humanitarian",
              "focus": "Helping others",
              "advice": "A small act of kindness to a stranger will lift your day.",
              "color": "White",
              "number": 5,
              "colorId": "white"
            }
          ],
          "hi": [
            {
              "energy": "आविष्कारशील",
              "focus": "नया विचार",
              "advice": "वह अजीब-सा विचार लिख लीजिए, वह दिखने से ज़्यादा काम का हो सकता है।",
              "color": "नीला",
              "number": 4,
              "colorId": "blue"
            },
            {
              "energy": "अलग-थलग",
              "focus": "जुड़े रहना",
              "advice": "जो संदेश अनपढ़ा पड़ा है उसका जवाब दे दीजिए।",
              "color": "आसमानी",
              "number": 8,
              "colorId": "sky"
            },
            {
              "energy": "मित्रवत",
              "focus": "समुदाय",
              "advice": "ऐसी बातचीत या समूह से जुड़िए जो आपकी रुचियों से मेल खाता हो।",
              "color": "फिरोज़ी",
              "number": 7,
              "colorId": "turquoise"
            },
            {
              "energy": "स्वतंत्र",
              "focus": "अपनी निजी जगह",
              "advice": "बिना सफ़ाई दिए अपने लिए एक घंटा निकालिए।",
              "color": "चाँदी जैसा",
              "number": 1,
              "colorId": "silver"
            },
            {
              "energy": "दूरदर्शी",
              "focus": "भविष्य की योजना",
              "advice": "रेखाचित्र बनाइए कि आपका आदर्श अगला साल कैसा दिखता है।",
              "color": "बैंगनी",
              "number": 9,
              "colorId": "purple"
            },
            {
              "energy": "विद्रोही",
              "focus": "आदत तोड़ना",
              "advice": "कोई एक छोटी दिनचर्या बदलिए और देखिए कैसा लगता है।",
              "color": "हरा",
              "number": 3,
              "colorId": "green"
            },
            {
              "energy": "मानवतावादी",
              "focus": "दूसरों की मदद",
              "advice": "किसी अजनबी के साथ की गई छोटी-सी भलाई आपका दिन रोशन कर देगी।",
              "color": "सफेद",
              "number": 5,
              "colorId": "white"
            }
          ],
          "ne": [
            {
              "energy": "आविष्कारी",
              "focus": "नयाँ विचार",
              "advice": "त्यो अनौठो विचार लेख्नुहोस्, देखिएभन्दा बढी काम लाग्न सक्छ।",
              "color": "निलो",
              "number": 4,
              "colorId": "blue"
            },
            {
              "energy": "अलग-अलग",
              "focus": "जोडिइरहनु",
              "advice": "नपढेर छाडेको सन्देशको जवाफ दिनुहोस्।",
              "color": "आकाशे निलो",
              "number": 8,
              "colorId": "sky"
            },
            {
              "energy": "मित्रवत",
              "focus": "समुदाय",
              "advice": "तपाईंको रुचिसँग मिल्ने कुराकानी वा समूहमा सहभागी हुनुहोस्।",
              "color": "फिरोजा",
              "number": 7,
              "colorId": "turquoise"
            },
            {
              "energy": "स्वतन्त्र",
              "focus": "निजी ठाउँ",
              "advice": "कुनै सफाइबिना आफ्नो लागि एक घण्टा निकाल्नुहोस्।",
              "color": "चाँदी रङ",
              "number": 1,
              "colorId": "silver"
            },
            {
              "energy": "दूरदर्शी",
              "focus": "भविष्यको योजना",
              "advice": "तपाईंको आदर्श अर्को वर्ष कस्तो देखिन्छ भनेर खाका बनाउनुहोस्।",
              "color": "बैजनी",
              "number": 9,
              "colorId": "purple"
            },
            {
              "energy": "विद्रोही",
              "focus": "बानी तोड्नु",
              "advice": "कुनै एउटा सानो दिनचर्या फेर्नुहोस् र कस्तो लाग्छ हेर्नुहोस्।",
              "color": "हरियो",
              "number": 3,
              "colorId": "green"
            },
            {
              "energy": "मानवतावादी",
              "focus": "अरूलाई सहयोग",
              "advice": "कुनै अपरिचितलाई गरेको सानो भलाइले तपाईंको दिन उज्यालो पार्नेछ।",
              "color": "सेतो",
              "number": 5,
              "colorId": "white"
            }
          ]
        }
      },
      "meen": {
        "name": {
          "en": "Meen (Pisces)",
          "hi": "मीन",
          "ne": "मीन"
        },
        "nameLetters": {
          "en": [
            "Di",
            "Du",
            "Th",
            "Jha",
            "Yna",
            "De",
            "Do",
            "Cha",
            "Chi",
            "Ch"
          ],
          "devanagari": [
            "दी",
            "दू",
            "थ",
            "झ",
            "ञ",
            "दे",
            "दो",
            "चा",
            "ची",
            "च"
          ]
        },
        "yearly": {
          "en": {
            "overview": "A dreamy, spiritually rich year. Your intuition is sharp, and trusting it quietly guides you to the right places.",
            "career": "Creative, healing and caring professions flourish. Put your ideas into schedules so they don't stay only dreams.",
            "relationships": "Compassion draws people to you. Set kind boundaries so you don't carry everyone's worries.",
            "wellbeing": "Sleep, feet and emotional energy need care. Meditation, music and time by water are your medicine."
          },
          "hi": {
            "overview": "सपनों जैसा और आध्यात्मिक रूप से समृद्ध साल है। आपका अंतर्ज्ञान तेज़ है, और उस पर चुपचाप भरोसा करना आपको सही जगह पहुँचाएगा।",
            "career": "रचनात्मक, उपचार और सेवा से जुड़े पेशे फलेंगे-फूलेंगे। अपने विचारों को समय-सारणी में उतारिए ताकि वे सिर्फ़ सपने न रह जाएँ।",
            "relationships": "करुणा लोगों को आपकी ओर खींचती है। नरमी से सीमाएँ तय कीजिए ताकि हर किसी की चिंता आप न उठाएँ।",
            "wellbeing": "नींद, पैरों और भावनात्मक ऊर्जा का ध्यान रखिए। ध्यान, संगीत और पानी के पास का समय आपकी दवा है।"
          },
          "ne": {
            "overview": "सपनाजस्तो र आध्यात्मिक रूपमा धनी वर्ष हो। तपाईंको अन्तर्ज्ञान तीक्ष्ण छ, र त्यसमा चुपचाप भरोसा गर्नुभयो भने सही ठाउँमा पुग्नुहुनेछ।",
            "career": "सिर्जनशील, उपचार र सेवासम्बन्धी पेसा फस्टाउनेछन्। आफ्ना विचार तालिकामा उतार्नुहोस् ताकि ती सपनामै सीमित नरहून्।",
            "relationships": "करुणाले मानिसलाई तपाईंतिर तान्छ। नरमीसाथ सीमा तोक्नुहोस् ताकि सबैको चिन्ता तपाईंले बोक्नु नपरोस्।",
            "wellbeing": "निद्रा, खुट्टा र भावनात्मक ऊर्जाको ध्यान राख्नुहोस्। ध्यान, सङ्गीत र पानीको छेउमा बिताएको समय तपाईंको औषधि हो।"
          }
        },
        "dailyPool": {
          "en": [
            {
              "energy": "Dreamy and gentle",
              "focus": "Creativity",
              "advice": "Let your imagination wander, then jot down what appears.",
              "color": "Sea green",
              "number": 7,
              "colorId": "seagreen"
            },
            {
              "energy": "Empathic",
              "focus": "Boundaries",
              "advice": "It's fine to care deeply and still step back today.",
              "color": "Lavender",
              "number": 3,
              "colorId": "lavender"
            },
            {
              "energy": "Intuitive",
              "focus": "Listening inward",
              "advice": "Sit quietly for five minutes; your answer is already there.",
              "color": "White",
              "number": 9,
              "colorId": "white"
            },
            {
              "energy": "Spiritual",
              "focus": "Prayer or meditation",
              "advice": "A few minutes of stillness will steady your whole day.",
              "color": "Yellow",
              "number": 1,
              "colorId": "yellow"
            },
            {
              "energy": "Sensitive",
              "focus": "Self-care",
              "advice": "Take a warm bath or a slow evening walk.",
              "color": "Pink",
              "number": 6,
              "colorId": "pink"
            },
            {
              "energy": "Scattered",
              "focus": "Grounding",
              "advice": "Make a short list and tick off one thing at a time.",
              "color": "Blue",
              "number": 4,
              "colorId": "blue"
            },
            {
              "energy": "Loving",
              "focus": "Kindness",
              "advice": "Send a heartfelt message to someone who needs it.",
              "color": "Golden",
              "number": 8,
              "colorId": "gold"
            }
          ],
          "hi": [
            {
              "energy": "सपनीली और कोमल",
              "focus": "रचनात्मकता",
              "advice": "कल्पना को भटकने दीजिए, फिर जो उभरे उसे लिख लीजिए।",
              "color": "समुद्री हरा",
              "number": 7,
              "colorId": "seagreen"
            },
            {
              "energy": "सहानुभूति भरी",
              "focus": "सीमाएँ तय करना",
              "advice": "गहरी परवाह करते हुए भी आज थोड़ा पीछे हट जाना ठीक है।",
              "color": "हल्का बैंगनी",
              "number": 3,
              "colorId": "lavender"
            },
            {
              "energy": "सहज-बोधी",
              "focus": "भीतर की सुनना",
              "advice": "पाँच मिनट चुपचाप बैठिए, आपका जवाब वहीं मौजूद है।",
              "color": "सफेद",
              "number": 9,
              "colorId": "white"
            },
            {
              "energy": "आध्यात्मिक",
              "focus": "प्रार्थना या ध्यान",
              "advice": "कुछ मिनट की शांति आपका पूरा दिन सँभाल देगी।",
              "color": "पीला",
              "number": 1,
              "colorId": "yellow"
            },
            {
              "energy": "संवेदनशील",
              "focus": "अपनी देखभाल",
              "advice": "गुनगुने पानी से नहाइए या शाम को धीरे-धीरे टहलिए।",
              "color": "गुलाबी",
              "number": 6,
              "colorId": "pink"
            },
            {
              "energy": "बिखरी हुई",
              "focus": "ज़मीन से जुड़ना",
              "advice": "एक छोटी सूची बनाइए और एक-एक करके काम काटते जाइए।",
              "color": "नीला",
              "number": 4,
              "colorId": "blue"
            },
            {
              "energy": "स्नेहिल",
              "focus": "दयालुता",
              "advice": "जिसे ज़रूरत हो उसे दिल से लिखा एक संदेश भेजिए।",
              "color": "सुनहरा",
              "number": 8,
              "colorId": "gold"
            }
          ],
          "ne": [
            {
              "energy": "सपनामय र कोमल",
              "focus": "सिर्जनशीलता",
              "advice": "कल्पनालाई भौँतारिन दिनुहोस्, अनि जे देखा पर्छ त्यो टिप्नुहोस्।",
              "color": "समुद्री हरियो",
              "number": 7,
              "colorId": "seagreen"
            },
            {
              "energy": "सहानुभूतिपूर्ण",
              "focus": "सीमा तोक्नु",
              "advice": "गहिरो ख्याल गर्दा गर्दै पनि आज अलि पछाडि हट्नु ठीकै हो।",
              "color": "हल्का बैजनी",
              "number": 3,
              "colorId": "lavender"
            },
            {
              "energy": "अन्तर्ज्ञानी",
              "focus": "भित्र सुन्नु",
              "advice": "पाँच मिनेट चुपचाप बस्नुहोस्, तपाईंको जवाफ त्यहीँ छ।",
              "color": "सेतो",
              "number": 9,
              "colorId": "white"
            },
            {
              "energy": "आध्यात्मिक",
              "focus": "प्रार्थना वा ध्यान",
              "advice": "केही मिनेटको शान्तिले तपाईंको पूरै दिन सम्हाल्नेछ।",
              "color": "पहेँलो",
              "number": 1,
              "colorId": "yellow"
            },
            {
              "energy": "संवेदनशील",
              "focus": "आफ्नो हेरचाह",
              "advice": "न्यानो पानीले नुहाउनुहोस् वा साँझ बिस्तारै हिँड्नुहोस्।",
              "color": "गुलाबी",
              "number": 6,
              "colorId": "pink"
            },
            {
              "energy": "छरिएको",
              "focus": "भुइँमा टेक्नु",
              "advice": "छोटो सूची बनाउनुहोस् र एक-एक गरी काम काट्दै जानुहोस्।",
              "color": "निलो",
              "number": 4,
              "colorId": "blue"
            },
            {
              "energy": "मायालु",
              "focus": "दयालुता",
              "advice": "जसलाई आवश्यक छ उसलाई मनैदेखि लेखिएको सन्देश पठाउनुहोस्।",
              "color": "सुनौलो",
              "number": 8,
              "colorId": "gold"
            }
          ]
        }
      }
    }
  };
})();
(function () {
  var extra = {
    en: {
      frame_style_label: "Frame style",
      frame_gold: "Classic Gold",
      frame_festive: "Festive Glow",
      frame_polaroid: "Polaroid Studio",
      frame_minimal: "Minimalist Luxe",
      text_style_label: "Text style",
      textstyle_serif: "Elegant Serif",
      textstyle_modern: "Bold Modern",
      textstyle_badge: "Soft Badge",
      text_position_label: "Text position",
      textpos_bottom: "Bottom Overlay",
      textpos_top: "Top Banner",
      textpos_center: "Centered Caption",
      corner_ornaments: "Corner ornaments"
    },
    hi: {
      frame_style_label: "फ़्रेम शैली",
      frame_gold: "क्लासिक गोल्ड",
      frame_festive: "उत्सव की चमक",
      frame_polaroid: "पोलरॉइड स्टूडियो",
      frame_minimal: "सादा शाही",
      text_style_label: "लिखावट शैली",
      textstyle_serif: "सुंदर सेरिफ़",
      textstyle_modern: "बोल्ड आधुनिक",
      textstyle_badge: "कोमल बैज",
      text_position_label: "लिखावट की जगह",
      textpos_bottom: "नीचे",
      textpos_top: "ऊपर पट्टी",
      textpos_center: "बीच में",
      corner_ornaments: "कोने की सजावट"
    },
    ne: {
      frame_style_label: "फ्रेम शैली",
      frame_gold: "क्लासिक गोल्ड",
      frame_festive: "चाडको चमक",
      frame_polaroid: "पोलारोइड स्टुडियो",
      frame_minimal: "सादा शाही",
      text_style_label: "अक्षर शैली",
      textstyle_serif: "सुन्दर सेरिफ",
      textstyle_modern: "बोल्ड आधुनिक",
      textstyle_badge: "नरम पट्टी",
      text_position_label: "अक्षरको स्थान",
      textpos_bottom: "तल",
      textpos_top: "माथि ब्यानर",
      textpos_center: "बीचमा",
      corner_ornaments: "कुनाको सजावट"
    }
  };
  var ui = window.APP_DATA && window.APP_DATA.ui;
  if (!ui) return;
  Object.keys(extra).forEach(function (lang) {
    ui[lang] = ui[lang] || {};
    Object.keys(extra[lang]).forEach(function (key) { ui[lang][key] = extra[lang][key]; });
  });
})();
