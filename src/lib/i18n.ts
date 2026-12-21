export type Language = "en" | "hi" | "mr";

export const languageOptions: Array<{ value: Language; label: string }> = [
  { value: "en", label: "English" },
  { value: "hi", label: "हिन्दी" },
  { value: "mr", label: "मराठी" }
];

const english = {
  home: "Home",
  ourCars: "Our Cars",
  routes: "Routes",
  aboutUs: "About Us",
  contact: "Contact",
  bookCab: "Book a Cab",
  navigation: "Main navigation",
  brandHome: "Raje Tours and Travels home",
  language: "Language",
  theme: "Theme",
  switchToDark: "Switch to dark theme",
  switchToLight: "Switch to light theme",
  footerDescription: "Comfortable journeys across Maharashtra. Contact Raje Tours & Travels for fares and availability.",
  quickLinks: "Quick links",
  popularRoutes: "Popular Routes",
  getInTouch: "Get in touch",
  allRightsReserved: "All rights reserved.",
  whatsappLabel: "WhatsApp",
  heroEyebrow: "YOUR JOURNEY, OUR PRIORITY",
  heroTitle: "Discover Maharashtra.",
  heroTitleEmphasis: "Travel comfortably.",
  heroDescription: "Reliable taxi journeys for family trips, business travel and outstation adventures across Maharashtra.",
  easyBooking: "Easy WhatsApp booking",
  multipleCars: "Multiple car choices",
  travelSupport: "Friendly travel support",
  planJourney: "Plan your journey",
  exploreMore: "EXPLORE\nMORE",
  bookingEyebrow: "START YOUR JOURNEY",
  bookingTitle: "Where would you like to go?",
  bookingDescription: "Choose your route, preferred car, travel date and pickup time, then select how you’d like to contact us.",
  pickupLocation: "Pickup location",
  selectFrom: "Select pickup city",
  destination: "Destination",
  selectTo: "Select destination city",
  travelDate: "Travel date",
  endDate: "End date (optional)",
  pickupTime: "Pickup time",
  sameCityError: "Pickup and destination must be different.",
  endDateError: "End date must be on or after the travel date.",
  malePassengers: "Male passengers (optional)",
  femalePassengers: "Female passengers (optional)",
  count: "Count",
  selectCar: "Select your car",
  bookNow: "Book Now",
  bookingNote: "Choose how you’d like to send your booking enquiry.",
  closeOptions: "Close contact options",
  tripEyebrow: "YOUR TRIP, YOUR WAY",
  contactChoiceTitle: "How would you like to contact us?",
  contactChoiceDescription: "Your selected trip details are ready. Choose an option to continue your enquiry.",
  route: "Route",
  car: "Car",
  travelDatesTime: "Travel dates & time",
  passengers: "Passengers",
  atTime: "at {time}",
  passengerSummary: "{male} male, {female} female ({total} total)",
  notSpecified: "Not specified",
  whatsappDetail: "Send your trip details in chat",
  instagramDetail: "Open our profile to send a DM",
  emailDetail: "Send your trip details by email",
  instagramNote: "Instagram doesn’t prefill messages, so include the trip details shown above in your DM.",
  travelYourWay: "TRAVEL YOUR WAY",
  chooseRide: "Choose the right ride",
  findRide: "Find your ride",
  popularJourneys: "POPULAR JOURNEYS",
  whereNext: "Where will you go next?",
  planTrip: "Plan a trip",
  popularRoute: "POPULAR ROUTE",
  enquireAvailability: "Enquire for availability",
  enquireFromTo: "Enquire about a trip from {from} to {to}",
  rajeWay: "THE RAJE WAY",
  simplePlanTitle: "Good journeys begin with a simple plan.",
  simplePlanDescription: "Tell us where you’re travelling from, where you want to go, which car suits your trip, and when you plan to travel. Then choose how you’d like to contact us.",
  simpleEnquiry: "Simple enquiry",
  simpleEnquiryDescription: "Share your route, car preference and travel time in a few clicks.",
  carChoices: "Car choices",
  carChoicesDescription: "Choose from practical vehicle categories for your journey.",
  directConversation: "Direct conversation",
  directConversationDescription: "Discuss fare and availability directly with the travel team.",
  letsTalkTravel: "LET’S TALK TRAVEL",
  readyWhenYouAre: "Ready when you are.",
  contactDescription: "Share your route and preferred car. We’ll help you check availability and plan the next step.",
  serviceArea: "Service area",
  maharashtraIndia: "Maharashtra, India",
  whatsappEnquiries: "WhatsApp enquiries",
  startBooking: "Start a booking",
  aboutCompany: "ABOUT THE COMPANY",
  aboutTitle: "Making Maharashtra journeys easier",
  aboutDescription: "{business} helps customers enquire about taxi journeys across Maharashtra. Choose your route, preferred car, travel date and pickup time, then contact the team through your preferred option.",
  ourApproach: "Our approach",
  approachDescription: "Clear communication, convenient vehicle choices and a straightforward enquiry process to make planning your next journey easier.",
  contactTitle: "Let’s plan your next journey",
  contactPageDescription: "Have a route in mind? Contact Raje Tours & Travels to discuss your preferred car, fare and availability.",
  chatWhatsApp: "Chat on WhatsApp",
  fleet: "OUR FLEET",
  carsPageTitle: "Find a car for your journey",
  carsPageDescription: "Choose a vehicle category that works for your group and travel needs. Confirm actual model and availability with our team.",
  routesPageTitle: "Explore Maharashtra, city by city",
  routesPageDescription: "These are sample popular routes. Contact us to confirm service availability for your journey.",
  viewRoute: "View route",
  taxiService: "MAHARASHTRA TAXI SERVICE",
  routeKeyword: "{from} to {to} taxi",
  routeLandingDescription: "Planning a journey from {from} to {to}? Select your preferred car, travel date and time, then choose how to send your enquiry to {business}.",
  pickup: "Pickup",
  directEnquiry: "Direct enquiry",
  enquireThisRoute: "Enquire about this route",
  notFoundTitle: "Page not found",
  notFoundDescription: "The page you’re looking for may have moved.",
  backHome: "Back to homepage",
  whatsappGreeting: "Hello {business}!",
  bookingEnquiry: "I want to enquire about a taxi booking.",
  pickupMessage: "Pickup Location: {location}",
  destinationMessage: "Destination: {location}",
  selectedCarMessage: "Selected Car: {car}",
  travelDateMessage: "Travel Date: {date}",
  endDateMessage: "End Date: {date}",
  maleMessage: "Male Passengers: {count}",
  femaleMessage: "Female Passengers: {count}",
  totalMessage: "Total Passengers: {count}",
  pickupTimeMessage: "Pickup Time: {time}",
  fareAvailability: "Please share the fare and availability.",
  thankYou: "Thank you.",
  emailSubject: "Taxi booking enquiry{route}",
  sacredEyebrow: "SACRED MAHARASHTRA",
  sacredTitle: "Journeys of faith, beautifully planned.",
  sacredDescription: "Explore five revered Jyotirlingas of Maharashtra. Let us help you travel in comfort, with time to pause at every sacred stop.",
  sacredTrail: "Five sacred stops · One comfortable journey",
  planPilgrimage: "Plan a temple journey",
  sacredStop: "JYOTIRLINGA {number}",
  jyotirlingaBhimashankarName: "Bhimashankar Jyotirlinga",
  jyotirlingaBhimashankarPlace: "Pune district · Sahyadri hills",
  jyotirlingaBhimashankarDescription: "A peaceful stone temple embraced by the forested Sahyadris and misty mountain roads.",
  jyotirlingaTrimbakeshwarName: "Trimbakeshwar Jyotirlinga",
  jyotirlingaTrimbakeshwarPlace: "Nashik district · Brahmagiri foothills",
  jyotirlingaTrimbakeshwarDescription: "A revered black-stone temple near the source region of the Godavari, beneath Brahmagiri.",
  jyotirlingaGrishneshwarName: "Grishneshwar Jyotirlinga",
  jyotirlingaGrishneshwarPlace: "Chhatrapati Sambhajinagar · Near Ellora",
  jyotirlingaGrishneshwarDescription: "An intricately carved red-stone shrine, perfectly paired with an Ellora temple trail.",
  jyotirlingaAundhaNagnathName: "Aundha Nagnath Jyotirlinga",
  jyotirlingaAundhaNagnathPlace: "Hingoli district · Marathwada",
  jyotirlingaAundhaNagnathDescription: "A timeless Hemadpanti temple, set amid the open and tranquil landscapes of Marathwada.",
  jyotirlingaParliVaijnathName: "Parli Vaijnath Jyotirlinga",
  jyotirlingaParliVaijnathPlace: "Beed district · Marathwada",
  jyotirlingaParliVaijnathDescription: "A graceful hill-framed shrine for a reflective stop on a Maharashtra pilgrimage journey.",
  sacredEyebrowExpanded: "SACRED JOURNEYS",
  sacredDescriptionExpanded: "Explore five revered Jyotirlingas across Maharashtra, plus Mahakaleshwar in Ujjain. Let us help you travel in comfort, with time to pause at every sacred stop.",
  sacredTrailExpanded: "Six sacred stops · One comfortable journey",
  jyotirlingaMahakaleshwarName: "Mahakaleshwar Jyotirlinga",
  jyotirlingaMahakaleshwarPlace: "Ujjain · Madhya Pradesh",
  jyotirlingaMahakaleshwarDescription: "A revered shrine on the banks of the Shipra, bringing the spiritual heart of Ujjain into your pilgrimage plan."
} as const;

type TranslationKey = keyof typeof english;
type Translation = Record<TranslationKey, string>;
type UjjainTranslationKey = "sacredEyebrowExpanded" | "sacredDescriptionExpanded" | "sacredTrailExpanded" | "jyotirlingaMahakaleshwarName" | "jyotirlingaMahakaleshwarPlace" | "jyotirlingaMahakaleshwarDescription";

const hindi: Omit<Translation, UjjainTranslationKey> = {
  home: "होम", ourCars: "हमारी गाड़ियाँ", routes: "रूट", aboutUs: "हमारे बारे में", contact: "संपर्क", bookCab: "कैब बुक करें", navigation: "मुख्य नेविगेशन", brandHome: "राजे टूर्स एंड ट्रैवल्स होम", language: "भाषा", theme: "थीम", switchToDark: "डार्क थीम चालू करें", switchToLight: "लाइट थीम चालू करें",
  footerDescription: "महाराष्ट्र भर में आरामदायक यात्राएँ। किराये और उपलब्धता के लिए राजे टूर्स एंड ट्रैवल्स से संपर्क करें।", quickLinks: "त्वरित लिंक", popularRoutes: "लोकप्रिय रूट", getInTouch: "संपर्क करें", allRightsReserved: "सर्वाधिकार सुरक्षित।", whatsappLabel: "व्हाट्सऐप",
  heroEyebrow: "आपकी यात्रा, हमारी प्राथमिकता", heroTitle: "महाराष्ट्र की सैर करें।", heroTitleEmphasis: "आराम से यात्रा करें।", heroDescription: "पारिवारिक यात्राओं, व्यावसायिक यात्रा और महाराष्ट्र भर के आउटस्टेशन सफर के लिए भरोसेमंद टैक्सी सेवा।", easyBooking: "आसान व्हाट्सऐप बुकिंग", multipleCars: "गाड़ियों के कई विकल्प", travelSupport: "मित्रवत यात्रा सहायता", planJourney: "यात्रा की योजना बनाएँ", exploreMore: "और\nघूमें",
  bookingEyebrow: "अपनी यात्रा शुरू करें", bookingTitle: "आप कहाँ जाना चाहते हैं?", bookingDescription: "अपना रूट, पसंदीदा गाड़ी, यात्रा की तारीख और पिकअप समय चुनें, फिर हमसे संपर्क का तरीका चुनें।", pickupLocation: "पिकअप स्थान", selectFrom: "पिकअप शहर चुनें", destination: "गंतव्य", selectTo: "गंतव्य शहर चुनें", travelDate: "यात्रा की तारीख", endDate: "वापसी की तारीख (वैकल्पिक)", pickupTime: "पिकअप समय", sameCityError: "पिकअप और गंतव्य अलग होने चाहिए।", endDateError: "वापसी की तारीख यात्रा की तारीख के बाद या उसी दिन होनी चाहिए।", malePassengers: "पुरुष यात्री (वैकल्पिक)", femalePassengers: "महिला यात्री (वैकल्पिक)", count: "संख्या", selectCar: "अपनी गाड़ी चुनें", bookNow: "अभी बुक करें", bookingNote: "अपनी बुकिंग पूछताछ भेजने का तरीका चुनें।", closeOptions: "संपर्क विकल्प बंद करें", tripEyebrow: "आपकी यात्रा, आपका तरीका", contactChoiceTitle: "आप हमसे कैसे संपर्क करना चाहेंगे?", contactChoiceDescription: "आपकी चुनी हुई यात्रा जानकारी तैयार है। अपनी पूछताछ जारी रखने के लिए विकल्प चुनें।", route: "रूट", car: "गाड़ी", travelDatesTime: "यात्रा की तारीख और समय", passengers: "यात्री", atTime: "{time} बजे", passengerSummary: "{male} पुरुष, {female} महिला (कुल {total})", notSpecified: "उल्लेख नहीं किया गया", whatsappDetail: "चैट में यात्रा की जानकारी भेजें", instagramDetail: "डीएम भेजने के लिए हमारी प्रोफ़ाइल खोलें", emailDetail: "ईमेल से यात्रा की जानकारी भेजें", instagramNote: "इंस्टाग्राम संदेश पहले से नहीं भरता है, इसलिए डीएम में ऊपर दी गई यात्रा जानकारी शामिल करें।",
  travelYourWay: "अपनी पसंद की यात्रा", chooseRide: "अपने लिए सही गाड़ी चुनें", findRide: "अपनी गाड़ी खोजें", popularJourneys: "लोकप्रिय यात्राएँ", whereNext: "आप अगली बार कहाँ जाएँगे?", planTrip: "यात्रा की योजना बनाएँ", popularRoute: "लोकप्रिय रूट", enquireAvailability: "उपलब्धता के लिए पूछें", enquireFromTo: "{from} से {to} की यात्रा के लिए पूछताछ करें", rajeWay: "राजे का तरीका", simplePlanTitle: "अच्छी यात्रा एक आसान योजना से शुरू होती है।", simplePlanDescription: "हमें बताएँ कि आप कहाँ से जा रहे हैं, कहाँ जाना चाहते हैं, आपकी यात्रा के लिए कौन सी गाड़ी सही है और कब यात्रा करनी है। फिर संपर्क का तरीका चुनें।", simpleEnquiry: "सरल पूछताछ", simpleEnquiryDescription: "कुछ क्लिक में अपना रूट, गाड़ी की पसंद और यात्रा का समय साझा करें।", carChoices: "गाड़ियों के विकल्प", carChoicesDescription: "अपनी यात्रा के लिए उपयोगी वाहन श्रेणियों में से चुनें।", directConversation: "सीधी बातचीत", directConversationDescription: "यात्रा टीम से सीधे किराये और उपलब्धता पर बात करें।",
  letsTalkTravel: "यात्रा पर बात करें", readyWhenYouAre: "जब आप तैयार हों, हम तैयार हैं।", contactDescription: "अपना रूट और पसंदीदा गाड़ी साझा करें। हम उपलब्धता देखने और अगला कदम तय करने में मदद करेंगे।", serviceArea: "सेवा क्षेत्र", maharashtraIndia: "महाराष्ट्र, भारत", whatsappEnquiries: "व्हाट्सऐप पूछताछ", startBooking: "बुकिंग शुरू करें", aboutCompany: "कंपनी के बारे में", aboutTitle: "महाराष्ट्र की यात्राएँ आसान बनाना", aboutDescription: "{business} ग्राहकों को महाराष्ट्र भर में टैक्सी यात्राओं के लिए पूछताछ करने में मदद करता है। अपना रूट, पसंदीदा गाड़ी, यात्रा की तारीख और पिकअप समय चुनें, फिर अपनी पसंद से टीम से संपर्क करें।", ourApproach: "हमारा तरीका", approachDescription: "स्पष्ट बातचीत, सुविधाजनक गाड़ी विकल्प और आसान पूछताछ प्रक्रिया आपकी अगली यात्रा की योजना को सरल बनाती है।", contactTitle: "अपनी अगली यात्रा की योजना बनाएँ", contactPageDescription: "क्या आपके मन में कोई रूट है? अपनी पसंदीदा गाड़ी, किराया और उपलब्धता के लिए राजे टूर्स एंड ट्रैवल्स से संपर्क करें।", chatWhatsApp: "व्हाट्सऐप पर चैट करें", fleet: "हमारी गाड़ियाँ", carsPageTitle: "अपनी यात्रा के लिए गाड़ी खोजें", carsPageDescription: "अपने समूह और यात्रा की जरूरतों के अनुसार वाहन श्रेणी चुनें। वास्तविक मॉडल और उपलब्धता की पुष्टि हमारी टीम से करें।", routesPageTitle: "शहर-दर-शहर महाराष्ट्र घूमें", routesPageDescription: "ये कुछ लोकप्रिय रूट हैं। अपनी यात्रा के लिए सेवा उपलब्धता की पुष्टि करने हेतु हमसे संपर्क करें।", viewRoute: "रूट देखें", taxiService: "महाराष्ट्र टैक्सी सेवा", routeKeyword: "{from} से {to} टैक्सी", routeLandingDescription: "{from} से {to} की यात्रा की योजना बना रहे हैं? अपनी पसंदीदा गाड़ी, यात्रा की तारीख और समय चुनें, फिर {business} को अपनी पूछताछ भेजने का तरीका चुनें।", pickup: "पिकअप", directEnquiry: "सीधी पूछताछ", enquireThisRoute: "इस रूट के लिए पूछें", notFoundTitle: "पेज नहीं मिला", notFoundDescription: "जिस पेज को आप खोज रहे हैं, वह स्थानांतरित हो गया हो सकता है।", backHome: "होमपेज पर वापस जाएँ",
  whatsappGreeting: "नमस्ते {business}!", bookingEnquiry: "मैं टैक्सी बुकिंग के बारे में पूछताछ करना चाहता/चाहती हूँ।", pickupMessage: "पिकअप स्थान: {location}", destinationMessage: "गंतव्य: {location}", selectedCarMessage: "चुनी हुई गाड़ी: {car}", travelDateMessage: "यात्रा की तारीख: {date}", endDateMessage: "वापसी की तारीख: {date}", maleMessage: "पुरुष यात्री: {count}", femaleMessage: "महिला यात्री: {count}", totalMessage: "कुल यात्री: {count}", pickupTimeMessage: "पिकअप समय: {time}", fareAvailability: "कृपया किराया और उपलब्धता साझा करें।", thankYou: "धन्यवाद।", emailSubject: "टैक्सी बुकिंग पूछताछ{route}",
  sacredEyebrow: "पवित्र महाराष्ट्र", sacredTitle: "आस्था की यात्राएँ, सुंदर ढंग से नियोजित।", sacredDescription: "महाराष्ट्र के पाँच पूजनीय ज्योतिर्लिंगों की यात्रा करें। हर पवित्र पड़ाव पर ठहरने के समय के साथ आरामदायक यात्रा की योजना बनाने में हम आपकी मदद करेंगे।", sacredTrail: "पाँच पवित्र पड़ाव · एक आरामदायक यात्रा", planPilgrimage: "मंदिर यात्रा की योजना बनाएँ", sacredStop: "ज्योतिर्लिंग {number}",
  jyotirlingaBhimashankarName: "भीमाशंकर ज्योतिर्लिंग", jyotirlingaBhimashankarPlace: "पुणे जिला · सह्याद्रि पहाड़ियाँ", jyotirlingaBhimashankarDescription: "जंगलों से घिरे सह्याद्रि और धुंधले पहाड़ी रास्तों के बीच स्थित शांत पत्थर का मंदिर।", jyotirlingaTrimbakeshwarName: "त्र्यंबकेश्वर ज्योतिर्लिंग", jyotirlingaTrimbakeshwarPlace: "नासिक जिला · ब्रह्मगिरि की तलहटी", jyotirlingaTrimbakeshwarDescription: "ब्रह्मगिरि के नीचे गोदावरी के उद्गम क्षेत्र के पास बना पूजनीय काले पत्थर का मंदिर।", jyotirlingaGrishneshwarName: "घृष्णेश्वर ज्योतिर्लिंग", jyotirlingaGrishneshwarPlace: "छत्रपति संभाजीनगर · एलोरा के पास", jyotirlingaGrishneshwarDescription: "बारीक नक्काशी वाला लाल पत्थर का मंदिर, एलोरा मंदिर यात्रा के लिए आदर्श पड़ाव।", jyotirlingaAundhaNagnathName: "औंढा नागनाथ ज्योतिर्लिंग", jyotirlingaAundhaNagnathPlace: "हिंगोली जिला · मराठवाड़ा", jyotirlingaAundhaNagnathDescription: "मराठवाड़ा के खुले और शांत परिदृश्य में स्थित कालातीत हेमाडपंती मंदिर।", jyotirlingaParliVaijnathName: "परली वैजनाथ ज्योतिर्लिंग", jyotirlingaParliVaijnathPlace: "बीड जिला · मराठवाड़ा", jyotirlingaParliVaijnathDescription: "महाराष्ट्र तीर्थयात्रा के दौरान शांत चिंतन के लिए पहाड़ियों से घिरा सुंदर मंदिर।"
};

const marathi: Omit<Translation, UjjainTranslationKey> = {
  home: "मुख्यपृष्ठ", ourCars: "आमच्या गाड्या", routes: "मार्ग", aboutUs: "आमच्याबद्दल", contact: "संपर्क", bookCab: "कॅब बुक करा", navigation: "मुख्य नेव्हिगेशन", brandHome: "राजे टूर्स अँड ट्रॅव्हल्स मुख्यपृष्ठ", language: "भाषा", theme: "थीम", switchToDark: "डार्क थीम सुरू करा", switchToLight: "लाइट थीम सुरू करा",
  footerDescription: "महाराष्ट्रभर आरामदायी प्रवास. भाडे आणि उपलब्धतेसाठी राजे टूर्स अँड ट्रॅव्हल्सशी संपर्क करा.", quickLinks: "त्वरित दुवे", popularRoutes: "लोकप्रिय मार्ग", getInTouch: "संपर्क करा", allRightsReserved: "सर्व हक्क राखीव.", whatsappLabel: "व्हॉट्सअॅप",
  heroEyebrow: "तुमचा प्रवास, आमची प्राथमिकता", heroTitle: "महाराष्ट्र फिरा.", heroTitleEmphasis: "आरामात प्रवास करा.", heroDescription: "कौटुंबिक सहली, व्यावसायिक प्रवास आणि महाराष्ट्रभर आउटस्टेशन प्रवासासाठी विश्वासार्ह टॅक्सी सेवा.", easyBooking: "सोपे व्हॉट्सअॅप बुकिंग", multipleCars: "गाड्यांचे अनेक पर्याय", travelSupport: "मैत्रीपूर्ण प्रवास मदत", planJourney: "प्रवासाची योजना करा", exploreMore: "आणखी\nफिरा",
  bookingEyebrow: "तुमचा प्रवास सुरू करा", bookingTitle: "तुम्हाला कुठे जायचे आहे?", bookingDescription: "तुमचा मार्ग, पसंतीची गाडी, प्रवासाची तारीख आणि पिकअपची वेळ निवडा, नंतर आमच्याशी संपर्क करण्याचा मार्ग निवडा.", pickupLocation: "पिकअप ठिकाण", selectFrom: "पिकअप शहर निवडा", destination: "गंतव्य", selectTo: "गंतव्य शहर निवडा", travelDate: "प्रवासाची तारीख", endDate: "परतीची तारीख (ऐच्छिक)", pickupTime: "पिकअपची वेळ", sameCityError: "पिकअप आणि गंतव्य वेगवेगळे असणे आवश्यक आहे.", endDateError: "परतीची तारीख प्रवासाच्या तारखेला किंवा त्यानंतरची असणे आवश्यक आहे.", malePassengers: "पुरुष प्रवासी (ऐच्छिक)", femalePassengers: "महिला प्रवासी (ऐच्छिक)", count: "संख्या", selectCar: "तुमची गाडी निवडा", bookNow: "आता बुक करा", bookingNote: "तुमची बुकिंग चौकशी कशी पाठवायची ते निवडा.", closeOptions: "संपर्क पर्याय बंद करा", tripEyebrow: "तुमचा प्रवास, तुमचा मार्ग", contactChoiceTitle: "तुम्हाला आमच्याशी कसा संपर्क करायचा आहे?", contactChoiceDescription: "तुमच्या निवडलेल्या प्रवासाची माहिती तयार आहे. चौकशी पुढे सुरू ठेवण्यासाठी पर्याय निवडा.", route: "मार्ग", car: "गाडी", travelDatesTime: "प्रवासाच्या तारखा व वेळ", passengers: "प्रवासी", atTime: "{time} वाजता", passengerSummary: "{male} पुरुष, {female} महिला (एकूण {total})", notSpecified: "नमूद केलेले नाही", whatsappDetail: "चॅटमध्ये तुमच्या प्रवासाची माहिती पाठवा", instagramDetail: "डीएम पाठवण्यासाठी आमचे प्रोफाइल उघडा", emailDetail: "ईमेलने तुमच्या प्रवासाची माहिती पाठवा", instagramNote: "इंस्टाग्राम संदेश आधीच भरत नाही, म्हणून तुमच्या डीएममध्ये वर दाखवलेली प्रवासाची माहिती समाविष्ट करा.",
  travelYourWay: "तुमच्या पद्धतीने प्रवास", chooseRide: "तुमच्यासाठी योग्य गाडी निवडा", findRide: "तुमची गाडी शोधा", popularJourneys: "लोकप्रिय प्रवास", whereNext: "तुम्ही पुढे कुठे जाणार?", planTrip: "सहलीची योजना करा", popularRoute: "लोकप्रिय मार्ग", enquireAvailability: "उपलब्धतेसाठी चौकशी करा", enquireFromTo: "{from} ते {to} प्रवासासाठी चौकशी करा", rajeWay: "राजे पद्धत", simplePlanTitle: "चांगला प्रवास सोप्या योजनेने सुरू होतो.", simplePlanDescription: "तुम्ही कुठून प्रवास करत आहात, कुठे जायचे आहे, तुमच्या सहलीसाठी कोणती गाडी योग्य आहे आणि कधी प्रवास करायचा हे सांगा. नंतर संपर्काचा मार्ग निवडा.", simpleEnquiry: "सोप्या चौकशी", simpleEnquiryDescription: "काही क्लिकमध्ये तुमचा मार्ग, गाडीची पसंती आणि प्रवासाची वेळ सांगा.", carChoices: "गाड्यांचे पर्याय", carChoicesDescription: "तुमच्या प्रवासासाठी उपयुक्त वाहनांच्या श्रेणींमधून निवडा.", directConversation: "थेट संवाद", directConversationDescription: "भाडे आणि उपलब्धतेबद्दल प्रवास टीमशी थेट चर्चा करा।",
  letsTalkTravel: "प्रवासाबद्दल बोलूया", readyWhenYouAre: "तुम्ही तयार असाल तेव्हा आम्ही तयार आहोत.", contactDescription: "तुमचा मार्ग आणि पसंतीची गाडी सांगा. आम्ही उपलब्धता तपासण्यात आणि पुढील पायरी ठरवण्यात मदत करू.", serviceArea: "सेवा क्षेत्र", maharashtraIndia: "महाराष्ट्र, भारत", whatsappEnquiries: "व्हॉट्सअॅप चौकशी", startBooking: "बुकिंग सुरू करा", aboutCompany: "कंपनीबद्दल", aboutTitle: "महाराष्ट्रातील प्रवास सोपा करणे", aboutDescription: "{business} ग्राहकांना महाराष्ट्रभर टॅक्सी प्रवासासाठी चौकशी करण्यास मदत करते. तुमचा मार्ग, पसंतीची गाडी, प्रवासाची तारीख आणि पिकअपची वेळ निवडा, नंतर तुमच्या पसंतीच्या मार्गाने टीमशी संपर्क करा.", ourApproach: "आमची पद्धत", approachDescription: "स्पष्ट संवाद, सोयीस्कर वाहन पर्याय आणि सरळ चौकशी प्रक्रिया तुमच्या पुढील प्रवासाचे नियोजन सोपे करते.", contactTitle: "तुमच्या पुढील प्रवासाची योजना करा", contactPageDescription: "तुमच्या मनात एखादा मार्ग आहे का? पसंतीची गाडी, भाडे आणि उपलब्धतेसाठी राजे टूर्स अँड ट्रॅव्हल्सशी संपर्क करा.", chatWhatsApp: "व्हॉट्सअॅपवर चॅट करा", fleet: "आमचा ताफा", carsPageTitle: "तुमच्या प्रवासासाठी गाडी शोधा", carsPageDescription: "तुमच्या गटासाठी आणि प्रवासाच्या गरजेसाठी योग्य वाहन श्रेणी निवडा. प्रत्यक्ष मॉडेल आणि उपलब्धतेची खात्री आमच्या टीमकडून करा.", routesPageTitle: "शहरागणिक महाराष्ट्र फिरा", routesPageDescription: "हे काही लोकप्रिय मार्ग आहेत. तुमच्या प्रवासासाठी सेवा उपलब्धतेची खात्री करण्यासाठी आमच्याशी संपर्क करा.", viewRoute: "मार्ग पहा", taxiService: "महाराष्ट्र टॅक्सी सेवा", routeKeyword: "{from} ते {to} टॅक्सी", routeLandingDescription: "{from} ते {to} प्रवासाची योजना करत आहात? तुमची पसंतीची गाडी, प्रवासाची तारीख आणि वेळ निवडा, नंतर {business} कडे तुमची चौकशी पाठवण्याचा मार्ग निवडा.", pickup: "पिकअप", directEnquiry: "थेट चौकशी", enquireThisRoute: "या मार्गासाठी चौकशी करा", notFoundTitle: "पृष्ठ सापडले नाही", notFoundDescription: "तुम्ही शोधत असलेले पृष्ठ हलवले गेले असावे.", backHome: "मुख्यपृष्ठावर परत जा",
  whatsappGreeting: "नमस्कार {business}!", bookingEnquiry: "मला टॅक्सी बुकिंगबद्दल चौकशी करायची आहे.", pickupMessage: "पिकअप ठिकाण: {location}", destinationMessage: "गंतव्य: {location}", selectedCarMessage: "निवडलेली गाडी: {car}", travelDateMessage: "प्रवासाची तारीख: {date}", endDateMessage: "परतीची तारीख: {date}", maleMessage: "पुरुष प्रवासी: {count}", femaleMessage: "महिला प्रवासी: {count}", totalMessage: "एकूण प्रवासी: {count}", pickupTimeMessage: "पिकअपची वेळ: {time}", fareAvailability: "कृपया भाडे आणि उपलब्धता सांगा.", thankYou: "धन्यवाद.", emailSubject: "टॅक्सी बुकिंग चौकशी{route}",
  sacredEyebrow: "पवित्र महाराष्ट्र", sacredTitle: "श्रद्धेचे प्रवास, सुंदर नियोजनासह।", sacredDescription: "महाराष्ट्रातील पाच पूजनीय ज्योतिर्लिंगांना भेट द्या. प्रत्येक पवित्र ठिकाणी थांबण्यासाठी पुरेसा वेळ ठेवून आरामात प्रवासाचे नियोजन करण्यास आम्ही मदत करू।", sacredTrail: "पाच पवित्र थांबे · एक आरामदायी प्रवास", planPilgrimage: "मंदिर प्रवासाची योजना करा", sacredStop: "ज्योतिर्लिंग {number}",
  jyotirlingaBhimashankarName: "भीमाशंकर ज्योतिर्लिंग", jyotirlingaBhimashankarPlace: "पुणे जिल्हा · सह्याद्री पर्वतरांगा", jyotirlingaBhimashankarDescription: "जंगलांनी वेढलेल्या सह्याद्रीत आणि धुक्याच्या डोंगररस्त्यांमध्ये वसलेले शांत दगडी मंदिर।", jyotirlingaTrimbakeshwarName: "त्र्यंबकेश्वर ज्योतिर्लिंग", jyotirlingaTrimbakeshwarPlace: "नाशिक जिल्हा · ब्रह्मगिरी पायथा", jyotirlingaTrimbakeshwarDescription: "ब्रह्मगिरीच्या पायथ्याशी गोदावरीच्या उगमाजवळचे पूजनीय काळ्या दगडाचे मंदिर।", jyotirlingaGrishneshwarName: "घृष्णेश्वर ज्योतिर्लिंग", jyotirlingaGrishneshwarPlace: "छत्रपती संभाजीनगर · वेरूळजवळ", jyotirlingaGrishneshwarDescription: "बारकाईने कोरलेले लाल दगडाचे मंदिर, वेरूळ मंदिर प्रवासासाठी उत्तम थांबा।", jyotirlingaAundhaNagnathName: "औंढा नागनाथ ज्योतिर्लिंग", jyotirlingaAundhaNagnathPlace: "हिंगोली जिल्हा · मराठवाडा", jyotirlingaAundhaNagnathDescription: "मराठवाड्यातील खुल्या आणि शांत परिसरात वसलेले कालातीत हेमाडपंती मंदिर।", jyotirlingaParliVaijnathName: "परळी वैजनाथ ज्योतिर्लिंग", jyotirlingaParliVaijnathPlace: "बीड जिल्हा · मराठवाडा", jyotirlingaParliVaijnathDescription: "महाराष्ट्र तीर्थयात्रेतील निवांत चिंतनासाठी डोंगरांनी वेढलेले सुंदर मंदिर।"
};

const ujjainTranslations: Record<"hi" | "mr", Pick<Translation, UjjainTranslationKey>> = {
  hi: {
    sacredEyebrowExpanded: "पवित्र यात्राएँ",
    sacredDescriptionExpanded: "महाराष्ट्र के पाँच पूजनीय ज्योतिर्लिंगों के साथ उज्जैन के महाकालेश्वर की यात्रा करें। हर पवित्र पड़ाव पर ठहरने के समय के साथ आरामदायक यात्रा की योजना बनाने में हम आपकी मदद करेंगे।",
    sacredTrailExpanded: "छह पवित्र पड़ाव · एक आरामदायक यात्रा",
    jyotirlingaMahakaleshwarName: "महाकालेश्वर ज्योतिर्लिंग",
    jyotirlingaMahakaleshwarPlace: "उज्जैन · मध्य प्रदेश",
    jyotirlingaMahakaleshwarDescription: "शिप्रा नदी के तट पर स्थित पूजनीय मंदिर, जो उज्जैन की आध्यात्मिक गरिमा को आपकी तीर्थयात्रा में जोड़ता है।"
  },
  mr: {
    sacredEyebrowExpanded: "पवित्र प्रवास",
    sacredDescriptionExpanded: "महाराष्ट्रातील पाच पूजनीय ज्योतिर्लिंगांसह उज्जैनच्या महाकालेश्वराला भेट द्या. प्रत्येक पवित्र ठिकाणी थांबण्यासाठी पुरेसा वेळ ठेवून आरामात प्रवासाचे नियोजन करण्यास आम्ही मदत करू।",
    sacredTrailExpanded: "सहा पवित्र थांबे · एक आरामदायी प्रवास",
    jyotirlingaMahakaleshwarName: "महाकालेश्वर ज्योतिर्लिंग",
    jyotirlingaMahakaleshwarPlace: "उज्जैन · मध्य प्रदेश",
    jyotirlingaMahakaleshwarDescription: "शिप्रा नदीच्या काठी वसलेले पूजनीय मंदिर, जे उज्जैनची आध्यात्मिक ओळख तुमच्या तीर्थयात्रेत जोडते।"
  }
};

export const translations: Record<Language, Translation> = {
  en: english,
  hi: { ...hindi, ...ujjainTranslations.hi },
  mr: { ...marathi, ...ujjainTranslations.mr }
};

export function translate(language: Language, key: TranslationKey, values: Record<string, string | number> = {}) {
  return translations[language][key].replace(/\{(\w+)\}/g, (_, name: string) => String(values[name] ?? `{${name}}`));
}

export const localeForLanguage: Record<Language, string> = { en: "en-IN", hi: "hi-IN", mr: "mr-IN" };

const cityNames: Partial<Record<Language, Record<string, string>>> = {
  hi: {
    Mumbai: "मुंबई", Pune: "पुणे", Nashik: "नासिक", Nagpur: "नागपुर", Thane: "ठाणे", "Navi Mumbai": "नवी मुंबई", "Chhatrapati Sambhajinagar": "छत्रपति संभाजीनगर", Kolhapur: "कोल्हापुर", Solapur: "सोलापुर", Satara: "सतारा", Sangli: "सांगली", Ahilyanagar: "अहिल्यानगर", Jalgaon: "जलगाँव", Dhule: "धुले", Nanded: "नांदेड़", Latur: "लातूर", Amravati: "अमरावती", Akola: "अकोला", Wardha: "वर्धा", Chandrapur: "चंद्रपुर", Ratnagiri: "रत्नागिरी", Sindhudurg: "सिंधुदुर्ग", Alibaug: "अलीबाग", Panvel: "पनवेल", Lonavala: "लोनावला", Mahabaleshwar: "महाबलेश्वर", Shirdi: "शिरडी", Igatpuri: "इगतपुरी", Karad: "कराड", Baramati: "बारामती", Beed: "बीड", Parbhani: "परभणी", Yavatmal: "यवतमाल", Gondia: "गोंदिया", Bhandara: "भंडारा", Washim: "वाशिम", Buldhana: "बुलढाणा"
  },
  mr: {
    Mumbai: "मुंबई", Pune: "पुणे", Nashik: "नाशिक", Nagpur: "नागपूर", Thane: "ठाणे", "Navi Mumbai": "नवी मुंबई", "Chhatrapati Sambhajinagar": "छत्रपती संभाजीनगर", Kolhapur: "कोल्हापूर", Solapur: "सोलापूर", Satara: "सातारा", Sangli: "सांगली", Ahilyanagar: "अहिल्यानगर", Jalgaon: "जळगाव", Dhule: "धुळे", Nanded: "नांदेड", Latur: "लातूर", Amravati: "अमरावती", Akola: "अकोला", Wardha: "वर्धा", Chandrapur: "चंद्रपूर", Ratnagiri: "रत्नागिरी", Sindhudurg: "सिंधुदुर्ग", Alibaug: "अलिबाग", Panvel: "पनवेल", Lonavala: "लोणावळा", Mahabaleshwar: "महाबळेश्वर", Shirdi: "शिर्डी", Igatpuri: "इगतपुरी", Karad: "कराड", Baramati: "बारामती", Beed: "बीड", Parbhani: "परभणी", Yavatmal: "यवतमाळ", Gondia: "गोंदिया", Bhandara: "भंडारा", Washim: "वाशीम", Buldhana: "बुलढाणा"
  }
};

export function localizeCity(city: string, language: Language) {
  return cityNames[language]?.[city] ?? city;
}

const carCopy: Record<Language, Record<string, { name: string; seats: string; description: string }>> = {
  en: {
    Hatchback: { name: "Hatchback", seats: "3–4 passengers", description: "A practical choice for small groups." },
    Sedan: { name: "Sedan", seats: "4 passengers", description: "Comfortable everyday intercity travel." },
    "SUV / MUV": { name: "SUV / MUV", seats: "6–7 passengers", description: "Extra room for family and luggage." },
    "Premium SUV": { name: "Premium SUV", seats: "6–7 passengers", description: "A premium option for longer journeys." }
  },
  hi: {
    Hatchback: { name: "हैचबैक", seats: "3–4 यात्री", description: "छोटे समूहों के लिए व्यावहारिक विकल्प।" },
    Sedan: { name: "सेडान", seats: "4 यात्री", description: "रोज़मर्रा के इंटरसिटी सफर के लिए आरामदायक।" },
    "SUV / MUV": { name: "एसयूवी / एमयूवी", seats: "6–7 यात्री", description: "परिवार और सामान के लिए अतिरिक्त जगह।" },
    "Premium SUV": { name: "प्रीमियम एसयूवी", seats: "6–7 यात्री", description: "लंबी यात्राओं के लिए प्रीमियम विकल्प।" }
  },
  mr: {
    Hatchback: { name: "हॅचबॅक", seats: "3–4 प्रवासी", description: "लहान गटांसाठी उपयुक्त पर्याय।" },
    Sedan: { name: "सेडान", seats: "4 प्रवासी", description: "रोजच्या आंतरशहर प्रवासासाठी आरामदायी।" },
    "SUV / MUV": { name: "एसयूव्ही / एमयूव्ही", seats: "6–7 प्रवासी", description: "कुटुंब आणि सामानासाठी जास्त जागा।" },
    "Premium SUV": { name: "प्रीमियम एसयूव्ही", seats: "6–7 प्रवासी", description: "लांब प्रवासासाठी प्रीमियम पर्याय।" }
  }
};

export function getCarCopy(id: string, language: Language) {
  return carCopy[language][id] ?? carCopy.en[id];
}
