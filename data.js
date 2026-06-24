const rightsData = [
    {
        id: 1,
        title: "Article 21A: Education",
        icon: "ri-book-read-fill",
        color: "#1CB0F6",
        shortDesc: "The incredible superpower to learn freely!",
        detail: "Article 21A is a special law added to the Constitution to make sure EVERY child from age 6 to 14 gets to go to school without paying a single rupee! The government promises to give you free books, a uniform, and even a mid-day meal so your brain gets big and strong.",
        story: "Once upon a time in a bustling city, there lived a young boy named Rahul. Rahul was fascinated by the stars and wanted to learn how to build rockets, but his family had very little money. His parents thought he would have to start working early. However, a kind teacher visited his home and explained the magic of Article 21A! She told them that the law guaranteed Rahul a free seat in a great school nearby. Thanks to this powerful constitutional right, Rahul enrolled without paying any fees. He got a brand-new uniform, crispy notebooks, and lunch every day. Today, Rahul is top of his science class and is already designing his very first model rocket!",
        flashcardQuiz: [
            { q: "Which exact age group is protected by Article 21A?", options: ["0 to 6 years", "6 to 14 years", "14 to 18 years", "Any Kids"], a: 1 },
            { q: "What does Article 21A promise to children?", options: ["Free Toys", "Free Education", "Free Internet", "Free Phones"], a: 1 },
            { q: "Is education a fundamental right for these children?", options: ["Yes, absolutely", "No", "Only for rich kids", "Only in cities"], a: 0 }
        ]
    },
    {
        id: 2,
        title: "Article 24: No Child Labour",
        icon: "ri-user-unfollow-fill",
        color: "#FF4B4B",
        shortDesc: "Your right to play, not work!",
        detail: "Article 24 is a super shield that stops bad companies from making children under 14 work in dangerous factories or mines. The law says kids should be holding pencils and toys, not heavy tools!",
        story: "Sita was 10 years old and had never seen the inside of a classroom. Instead, she worked inside a dusty matchbox factory where the air made her cough. One day, an inspector visited the factory. Recognizing that Sita was just a child, the inspector utilized Article 24 of the Constitution. The factory owner was immediately shut down and punished by the law for employing a child in such dangerous conditions! The inspector brought Sita to a beautiful, colorful school. For the first time, Sita held a paintbrush and painted a bright, shining sun—experiencing her true right to play and learn safely.",
        flashcardQuiz: [
            { q: "What does Article 24 prohibit entirely?", options: ["Doing homework", "Child labour under 14", "Watching TV", "Sleeping late"], a: 1 },
            { q: "Can a 12-year-old child be made to work in a dangerous mine?", options: ["Yes, if they want", "No, it is strictly banned!", "Only on weekends", "With permission"], a: 1 },
            { q: "What should children under 14 be doing instead of dangerous work?", options: ["Learning and playing", "Working in offices", "Driving cars", "Cooking for restaurants"], a: 0 }
        ]
    },
    {
        id: 3,
        title: "POCSO Act: Safety",
        icon: "ri-shield-star-fill",
        color: "#FFC800",
        shortDesc: "The ultimate law to keep you totally safe.",
        detail: "The POCSO Act is an incredibly strong set of rules designed specifically to protect children under 18 from any kind of abuse. It makes sure that kids can instantly report bad behavior to police and get justice fast!",
        story: "Aisha loved taking the bus home because she liked looking out the window at the tall buildings. But one day, a stranger started trying to touch her in an uncomfortable way. Aisha was scared, but she remembered the absolute golden rule her teacher taught her: Nobody has the right to touch you if you don't want them to. She immediately yelled 'Stop!' and ran to the bus driver. Because of the extremely strict POCSO Act (Protection of Children from Sexual Offences), the police were able to use special child-friendly courts to arrest the stranger instantly, ensuring he could never hurt Aisha or any other child ever again.",
        flashcardQuiz: [
            { q: "Who does the POCSO Act aggressively protect?", options: ["Trees", "Animals", "Children under 18", "Senior Citizens"], a: 2 },
            { q: "What is your best action if a stranger makes you uncomfortable?", options: ["Stay quiet", "Tell a trusted adult right away!", "Run away far", "Cry alone"], a: 1 },
            { q: "Does the POCSO Act use child-friendly courts?", options: ["Yes, to help kids easily speak up", "No", "Only for adults", "Sometimes"], a: 0 }
        ]
    },
    {
        id: 4,
        title: "Article 19: Speak Up",
        icon: "ri-mic-fill",
        color: "#58CC02",
        shortDesc: "Your powerful voice matters!",
        detail: "Article 19 gives you the amazing superpower of Freedom of Speech and Expression. This means you are legally allowed to share your opinions peacefully, write stories, draw art, and stand up for what you believe in!",
        story: "The local playground was turning into a giant garbage dump because the city forgot to clean it. 12-year-old Rohan was furious because he and his friends couldn't play football anymore. Instead of staying quiet, Rohan used his right under Article 19! He painted a massive, beautiful poster that said 'Save Our Playground' and wrote a brilliant letter to the local newspaper about why kids need clean air to breathe. The newspaper published it, and the Mayor saw it the very next morning. Because Rohan used his freedom of speech, the Mayor immediately ordered trucks to clean the park. Rohan's voice literally saved the playground!",
        flashcardQuiz: [
            { q: "What freedom does Article 19 primarily guarantee you?", options: ["Freedom of Speech & Expression", "Freedom to fly", "Freedom to break rules", "Freedom from homework"], a: 0 },
            { q: "Can you express your opinion by drawing a poster?", options: ["Absolutely!", "No, only writing", "Only adults can", "It is illegal"], a: 0 },
            { q: "Does freedom of expression mean you can say bad things to hurt others?", options: ["Yes", "No, it must be peaceful and respectful", "Only online", "Sometimes"], a: 1 }
        ]
    }
];

const rightsData_hi = [
    {
        id: 1,
        title: "अनुच्छेद 21A: शिक्षा का अधिकार",
        icon: "ri-book-read-fill",
        color: "#1CB0F6",
        shortDesc: "मुफ्त में सीखने की अद्भुत महाशक्ति!",
        detail: "अनुच्छेद 21A एक विशेष कानून है जो यह सुनिश्चित करता है कि 6 से 14 वर्ष के प्रत्येक बच्चे को स्कूल जाने का अवसर मिले, वह भी बिना कोई पैसा दिए! सरकार मुफ्त किताबें, स्कूल ड्रेस और भोजन भी प्रदान करती है।",
        story: "एक बड़े शहर में राहुल नाम का एक लड़का रहता था। उसे आसमान के तारे बहुत पसंद थे और वह रॉकेट बनाना सीखना चाहता था। लेकिन उसके परिवार के पास पैसे नहीं थे। उसके माता-पिता को लगा कि उसे बचपन से ही काम करना पड़ेगा। तभी एक दयालु शिक्षिका उनके घर आईं और उन्होंने अनुच्छेद 21A के बारे में बताया! उन्होंने बताया कि कानून के तहत राहुल को मुफ्त शिक्षा का अधिकार है। राहुल का दाखिला मुफ्त में हो गया। उसे नई ड्रेस, किताबें और रोज़ खाना मिलने लगा। आज राहुल विज्ञान में सबसे आगे है और अपना पहला रॉकेट मॉडल बना रहा है!",
        flashcardQuiz: [
            { q: "अनुच्छेद 21A के तहत किस आयु वर्ग के बच्चों को सुरक्षा मिलती है?", options: ["0 से 6 वर्ष", "6 से 14 वर्ष", "14 से 18 वर्ष", "सभी बच्चे"], a: 1 },
            { q: "अनुच्छेद 21A बच्चों से क्या वादा करता है?", options: ["मुफ्त खिलौने", "मुफ्त शिक्षा", "मुफ्त इंटरनेट", "मुफ्त फोन"], a: 1 },
            { q: "क्या शिक्षा इन बच्चों का एक मौलिक अधिकार है?", options: ["हाँ, बिल्कुल", "नहीं", "केवल अमीर बच्चों के लिए", "केवल शहरों में"], a: 0 }
        ]
    },
    {
        id: 2,
        title: "अनुच्छेद 24: बाल श्रम निषेध",
        icon: "ri-user-unfollow-fill",
        color: "#FF4B4B",
        shortDesc: "आपका अधिकार खेलने का है, काम करने का नहीं!",
        detail: "अनुच्छेद 24 एक सुरक्षा कवच है जो 14 वर्ष से कम उम्र के बच्चों को खतरनाक कारखानों या खदानों में काम करने से रोकता है। कानून कहता है कि बच्चों के हाथों में खिलौने और किताबें होनी चाहिए, भारी औजार नहीं!",
        story: "सीता 10 साल की थी और उसने कभी स्कूल नहीं देखा था। वह माचिस की फैक्टरी में काम करती थी जहाँ धूल के कारण उसे बहुत खांसी होती थी। एक दिन, एक सरकारी अधिकारी वहाँ आए। उन्होंने देखा कि सीता बहुत छोटी है और उन्होंने संविधान के अनुच्छेद 24 का उपयोग किया। कारखाने को तुरंत बंद कर दिया गया और मालिक को सजा मिली! अधिकारी सीता को एक सुंदर स्कूल में ले गए। पहली बार सीता ने हाथ में ब्रश पकड़ा और एक सुंदर उगता हुआ सूरज बनाया—अपने खेलने और सुरक्षित सीखने के अधिकार का अनुभव किया।",
        flashcardQuiz: [
            { q: "अनुच्छेद 24 किस पर पूरी तरह प्रतिबंध लगाता है?", options: ["गृहकार्य करने पर", "14 वर्ष से कम उम्र में बाल श्रम पर", "टीव्ही देखने पर", "देर से सोने पर"], a: 1 },
            { q: "क्या 12 साल के बच्चे से खदान में काम कराया जा सकता है?", options: ["हाँ, यदि वे चाहें", "नहीं, यह पूरी तरह प्रतिबंधित है!", "केवल सप्ताहांत पर", "अनुमति लेकर"], a: 1 },
            { q: "खतरनाक काम करने के बजाय 14 साल से कम उम्र के बच्चों को क्या करना चाहिए?", options: ["पढ़ना और खेलना", "दफ्तरों में काम", "गाड़ी चलाना", "होटल में खाना बनाना"], a: 0 }
        ]
    },
    {
        id: 3,
        title: "पॉक्सो (POCSO) कानून: सुरक्षा",
        icon: "ri-shield-star-fill",
        color: "#FFC800",
        shortDesc: "आपको पूरी तरह सुरक्षित रखने का सबसे मजबूत कानून।",
        detail: "पॉक्सो कानून 18 वर्ष से कम उम्र के बच्चों को किसी भी तरह के शोषण से बचाने के लिए बनाया गया है। यह सुनिश्चित करता है कि बच्चे पुलिस को तुरंत रिपोर्ट कर सकें और उन्हें जल्दी न्याय मिले!",
        story: "आयशा को बस से घर जाना पसंद था। लेकिन एक दिन, एक अजनबी उसे गलत तरीके से छूने की कोशिश करने लगा। आयशा डर गई, लेकिन उसे शिक्षिका की बात याद आई: किसी को भी आपको छूने का अधिकार नहीं है यदि आप नहीं चाहते। वह तुरंत चिल्लाई 'रुको!' और बस ड्राइवर के पास भाग गई। सख्त पॉक्सो कानून के कारण पुलिस ने उस अजनबी को तुरंत गिरफ्तार कर लिया, जिससे आयशा और अन्य बच्चे सुरक्षित हो गए।",
        flashcardQuiz: [
            { q: "पॉक्सो कानून किसकी सुरक्षा करता है?", options: ["पेड़-पौधे", "जानवर", "18 वर्ष से कम उम्र के बच्चे", "बुजुर्ग"], a: 2 },
            { q: "यदि कोई अजनबी आपको असहज महसूस कराए तो क्या करना चाहिए?", options: ["शांत रहना चाहिए", "तुरंत किसी भरोसेमंद वयस्क को बताना चाहिए!", "दूर भाग जाना चाहिए", "अकेले रोना चाहिए"], a: 1 },
            { q: "क्या पॉक्सो कानून बच्चों के अनुकूल अदालतों का उपयोग करता है?", options: ["हाँ, ताकि बच्चे आसानी से अपनी बात कह सकें", "नहीं", "केवल वयस्कों के लिए", "कभी-कभी"], a: 0 }
        ]
    },
    {
        id: 4,
        title: "अनुच्छेद 19: आवाज़ उठाएँ",
        icon: "ri-mic-fill",
        color: "#58CC02",
        shortDesc: "आपकी आवाज़ बहुत महत्वपूर्ण है!",
        detail: "अनुच्छेद 19 आपको अभिव्यक्ति की स्वतंत्रता देता है। इसका मतलब है कि आप शांतिपूर्वक अपनी राय दे सकते हैं, कहानियां लिख सकते हैं, कला बना सकते हैं और अपने अधिकारों के लिए बोल सकते हैं!",
        story: "रोहन के घर के पास का खेल का मैदान कचरे के ढेर में बदल रहा था। 12 साल का रोहन बहुत परेशान था क्योंकि वह और उसके दोस्त फुटबॉल नहीं खेल पा रहे थे। रोहन ने अनुच्छेद 19 के तहत अपने अधिकार का उपयोग किया! उसने एक बड़ा पोस्टर बनाया 'हमारा मैदान बचाओ' और अखबार के संपादक को पत्र लिखा। पत्र अखबार में छपा और शहर के मेयर ने इसे देखा। मेयर ने तुरंत सफाई के आदेश दिए। रोहन की आवाज़ ने उनका खेल का मैदान बचा लिया!",
        flashcardQuiz: [
            { q: "अनुच्छेद 19 मुख्य रूप से आपको क्या अधिकार देता है?", options: ["भाषण और अभिव्यक्ति की स्वतंत्रता", "उड़ने की स्वतंत्रता", "नियम तोड़ने की स्वतंत्रता", "गृहकार्य न करने की स्वतंत्रता"], a: 0 },
            { q: "क्या आप पोस्टर बनाकर अपनी बात व्यक्त कर सकते हैं?", options: ["हाँ, बिल्कुल!", "नहीं, केवल लिखकर", "केवल बड़े लोग कर सकते हैं", "यह अवैध है"], a: 0 },
            { q: "क्या अभिव्यक्ति की स्वतंत्रता का मतलब दूसरों को ठेस पहुंचाना है?", options: ["हाँ", "नहीं, यह शांतिपूर्ण और सम्मानजनक होना चाहिए", "केवल ऑनलाइन", "कभी-कभी"], a: 1 }
        ]
    }
];

const rightsData_kn = [
    {
        id: 1,
        title: "ಅನುಚ್ಛೇದ 21A: ಶಿಕ್ಷಣದ ಹಕ್ಕು",
        icon: "ri-book-read-fill",
        color: "#1CB0F6",
        shortDesc: "ಉಚಿತವಾಗಿ ಕಲಿಯುವ ಅದ್ಭುತ ಶಕ್ತಿ!",
        detail: "ಅನುಚ್ಛೇದ 21A ಪ್ರಕಾರ 6 ರಿಂದ 14 ವರ್ಷದ ಪ್ರತಿಯೊಬ್ಬ ಮಗುವಿಗೆ ಉಚಿತ ಮತ್ತು ಕಡ್ಡಾಯ ಶಿಕ್ಷಣ ಸಿಗಬೇಕು. ಸರ್ಕಾರವು ಉಚಿತ ಪುಸ್ತಕಗಳು, ಗಣವೇಷ ಮತ್ತು ಮಧ್ಯಾಹ್ನದ ಊಟವನ್ನು ನೀಡುತ್ತದೆ.",
        story: "ಒಂದು ಸುಂದರ ನಗರದಲ್ಲಿ ರಾಹುಲ್ ಎಂಬ ಬಾಲಕನಿದ್ದನು. ನಕ್ಷತ್ರಗಳ ಬಗ್ಗೆ ಕಲಿಯುವುದು ಅವನಿಗೆ ತುಂಬಾ ಇಷ್ಟವಾಗಿತ್ತು. ಆದರೆ ಅವನ ಕುಟುಂಬದ ಹತ್ತಿರ ಹಣವಿರಲಿಲ್ಲ. ಆದರೆ ಒಬ್ಬರು ಶಿಕ್ಷಕರು ಅವನ ಮನೆಗೆ ಬಂದು ಅನುಚ್ಛೇದ 21A ಬಗ್ಗೆ ತಿಳಿಸಿದರು! ಅದರಂತೆ ರಾಹುಲ್ ಶಾಲೆಗೆ ಉಚಿತವಾಗಿ ಸೇರಿದನು. ಅವನಿಗೆ ಹೊಸ ಬಟ್ಟೆಗಳು, ಪುಸ್ತಕಗಳು ಮತ್ತು ಊಟ ಸಿಕ್ಕಿತು. ಇಂದು ರಾಹುಲ್ ವಿಜ್ಞಾನ ತರಗತಿಯಲ್ಲಿ ಎಲ್ಲರಿಗಿಂತ ಮುಂದಿದ್ದಾನೆ!",
        flashcardQuiz: [
            { q: "ಅನುಚ್ಛೇದ 21A ಯಾವ ವಯಸ್ಸಿನ ಮಕ್ಕಳಿಗೆ ರಕ್ಷಣೆ ನೀಡುತ್ತದೆ?", options: ["0 ರಿಂದ 6 ವರ್ಷ", "6 ರಿಂದ 14 ವರ್ಷ", "14 ರಿಂದ 18 ವರ್ಷ", "ಎಲ್ಲಾ ಮಕ್ಕಳು"], a: 1 },
            { q: "ಅನುಚ್ಛೇದ 21A ಮಕ್ಕಳೊಂದಿಗೆ ಏನು ಭರವಸೆ ನೀಡುತ್ತದೆ?", options: ["ಉಚಿತ ಆಟಿಕೆಗಳು", "ಉಚಿತ ಶಿಕ್ಷಣ", "ಉಚಿತ ಇಂಟರ್ನೆಟ್", "ಉಚಿತ ಫೋನ್"], a: 1 },
            { q: "ಶಿಕ್ಷಣವು ಮಕ್ಕಳ ಮೂಲಭೂತ ಹಕ್ಕಾಗಿದೆಯೇ?", options: ["ಹೌದು, ಖಂಡಿತವಾಗಿ", "ಇಲ್ಲ", "ಕೇವಲ ಶ್ರೀಮಂತ ಮಕ್ಕಳಿಗೆ", "ಕೇವಲ ನಗರಗಳಲ್ಲಿ"], a: 0 }
        ]
    },
    {
        id: 2,
        title: "ಅನುಚ್ಛೇದ 24: ಬಾಲಕಾರ್ಮಿಕ ಪದ್ಧತಿ ನಿಷೇಧ",
        icon: "ri-user-unfollow-fill",
        color: "#FF4B4B",
        shortDesc: "ನಿಮ್ಮ ಹಕ್ಕು ಆಟವಾಡುವುದು, ಕೆಲಸ ಮಾಡುವುದಲ್ಲ!",
        detail: "ಅನುಚ್ಛೇದ 24 ರ ಪ್ರಕಾರ 14 ವರ್ಷದೊಳಗಿನ ಮಕ್ಕಳನ್ನು ಯಾವುದೇ ಅಪಾಯಕಾರಿ ಕಾರ್ಖಾನೆ ಅಥವಾ ಗಣಿಗಳಲ್ಲಿ ಕೆಲಸಕ್ಕೆ ಇಟ್ಟುಕೊಳ್ಳುವಂತಿಲ್ಲ. ಮಕ್ಕಳ ಕೈಯಲ್ಲಿ ಆಟಿಕೆ ಮತ್ತು ಪುಸ್ತಕಗಳು ಇರಬೇಕು, ಭಾರವಾದ ಉಪಕರಣಗಳಲ್ಲ!",
        story: "ಸೀತಾಳಿಗೆ 10 ವರ್ಷ ವಯಸ್ಸು, ಅವಳು ಎಂದೂ ಶಾಲೆಗೆ ಹೋಗಿರಲಿಲ್ಲ. ಬದಲಾಗಿ ಬೆಂಕಿಪೆಟ್ಟಿಗೆ ಕಾರ್ಖಾನೆಯಲ್ಲಿ ಕೆಲಸ ಮಾಡುತ್ತಿದ್ದಳು. ಒಂದು ದಿನ ಇನ್ಸ್ಪೆಕ್ಟರ್ ಕಾರ್ಖಾನೆಗೆ ಬಂದು ಸೀತಾಳನ್ನು ನೋಡಿ ಅನುಚ್ಛೇದ 24 ರ ಅಡಿಯಲ್ಲಿ ಕಾರ್ಖಾನೆಯನ್ನು ಮುಚ್ಚಿಸಿದರು ಮತ್ತು ಮಾಲೀಕನಿಗೆ ಶಿಕ್ಷೆ ನೀಡಿದರು. ನಂತರ ಸೀತಾಳನ್ನು ಶಾಲೆಗೆ ಸೇರಿಸಿದರು. ಸೀತಾ ಈಗ ಸಂತೋಷದಿಂದ ಕಲಿಯುತ್ತಿದ್ದಾಳೆ.",
        flashcardQuiz: [
            { q: "ಅನುಚ್ಛೇದ 24 ಯಾವುದನ್ನು ಸಂಪೂರ್ಣವಾಗಿ ನಿಷೇಧಿಸುತ್ತದೆ?", options: ["ಮನೆಗೆಲಸ ಮಾಡುವುದನ್ನು", "14 ವರ್ಷದೊಳಗಿನ ಬಾಲಕಾರ್ಮಿಕ ಪದ್ಧತಿಯನ್ನು", "ಟಿವಿ ನೋಡುವುದನ್ನು", "ತಡವಾಗಿ ಮಲಗುವುದನ್ನು"], a: 1 },
            { q: "12 ವರ್ಷದ ಮಗುವನ್ನು ಗಣಿಯಲ್ಲಿ ಕೆಲಸಕ್ಕೆ ಇಡಬಹುದೇ?", options: ["ಹೌದು, ಅವರ ಇಷ್ಟದಂತೆ", "ಇಲ್ಲ, ಇದು ಕಾನೂನುಬಾಹಿರ!", "ಕೇವಲ ವಾರಾಂತ್ಯದಲ್ಲಿ", "ಅನುಮತಿ ಪಡೆದು"], a: 1 },
            { q: "ಅಪಾಯಕಾರಿ ಕೆಲಸದ ಬದಲಾಗಿ ಮಕ್ಕಳು ಏನು ಮಾಡಬೇಕು?", options: ["ಕಲಿಯಬೇಕು ಮತ್ತು ಆಟವಾಡಬೇಕು", "ಕಚೇರಿ ಕೆಲಸ", "ಕಾರು ಚಲಾಯಿಸುವುದು", "ಹೋಟೆಲ್‌ನಲ್ಲಿ ಕೆಲಸ"], a: 0 }
        ]
    },
    {
        id: 3,
        title: "ಪೋಕ್ಸೋ (POCSO) ಕಾಯ್ದೆ: ಸುರಕ್ಷತೆ",
        icon: "ri-shield-star-fill",
        color: "#FFC800",
        shortDesc: "ನಿಮ್ಮನ್ನು ಸುರಕ್ಷಿತವಾಗಿಡಲು ಇರುವ ಅತ್ಯಂತ ಬಲವಾದ ಕಾನೂನು.",
        detail: "ಪೋಕ್ಸೋ ಕಾಯ್ದೆಯು 18 ವರ್ಷದೊಳಗಿನ ಮಕ್ಕಳನ್ನು ಲೈಂಗಿಕ ದೌರ್ಜನ್ಯದಿಂದ ರಕ್ಷಿಸಲು ಇರುವ ಕಾನೂನು ಆಗಿದೆ. ಇದು ಮಕ್ಕಳಿಗೆ ನ್ಯಾಯ ಸಿಗುವಂತೆ ಮಾಡುತ್ತದೆ.",
        story: "ಆಯಿಷಾ ಶಾಲೆಯಿಂದ ಬಸ್‌ನಲ್ಲಿ ಮನೆಗೆ ಬರುತ್ತಿದ್ದಳು. ಆದರೆ ಒಂದು ದಿನ ಅಪರಿಚಿತ ವ್ಯಕ್ತಿಯೊಬ್ಬ ಅವಳನ್ನು ಕೆಟ್ಟದಾಗಿ ಮುಟ್ಟಲು ಪ್ರಯತ್ನಿಸಿದನು. ಆಯಿಷಾ ಹೆದರದೆ 'ನಿಲ್ಲಿಸಿ!' ಎಂದು ಜೋರಾಗಿ ಕೂಗಿ ಬಸ್ ಚಾಲಕನಿಗೆ ತಿಳಿಸಿದಳು. ಪೋಕ್ಸೋ ಕಾಯ್ದೆಯ ಅಡಿಯಲ್ಲಿ ಪೊಲೀಸರು ಆ ವ್ಯಕ್ತಿಯನ್ನು ತಕ್ಷಣ ಬಂಧಿಸಿದರು.",
        flashcardQuiz: [
            { q: "ಪೋಕ್ಸೋ ಕಾಯ್ದೆಯು ಯಾರನ್ನು ರಕ್ಷಿಸುತ್ತದೆ?", options: ["ಮರಗಳನ್ನು", "ಪ್ರಾಣಿಗಳನ್ನು", "18 ವರ್ಷದೊಳಗಿನ ಮಕ್ಕಳನ್ನು", "ಹಿರಿಯ ನಾಗರಿಕರನ್ನು"], a: 2 },
            { q: "ಅಪರಿಚಿತ ವ್ಯಕ್ತಿ ನಿಮಗೆ ಅಸಹಜ ಮುಟ್ಟುವಿಕೆ ಮಾಡಿದರೆ ಏನು ಮಾಡಬೇಕು?", options: ["ಸುಮ್ಮನಿರಬೇಕು", "ನಂಬಿಕಸ್ಥ ಹಿರಿಯರಿಗೆ ತಕ್ಷಣ ತಿಳಿಸಬೇಕು!", "ದೂರ ಓಡಿ ಹೋಗಬೇಕು", "ಒಂಟಿಯಾಗಿ ಅಳಬೇಕು"], a: 1 },
            { q: "ಪೋಕ್ಸೋ ಕಾನೂನಿನಲ್ಲಿ ಮಕ್ಕಳ ಸ್ನೇಹಿ ನ್ಯಾಯಾಲಯಗಳಿವೆಯೇ?", options: ["ಹೌದು, ಮಕ್ಕಳು ಸುಲಭವಾಗಿ ಮಾತನಾಡಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ", "ಇಲ್ಲ", "ಕೇವಲ ಹಿರಿಯರಿಗೆ", "ಕೆಲವೊಮ್ಮೆ"], a: 0 }
        ]
    },
    {
        id: 4,
        title: "ಅನುಚ್ಛೇದ 19: ಧ್ವನಿ ಎತ್ತಿ",
        icon: "ri-mic-fill",
        color: "#58CC02",
        shortDesc: "ನಿಮ್ಮ ಧ್ವನಿ ತುಂಬಾ ಮುಖ್ಯವಾಗಿದೆ!",
        detail: "ಅನುಚ್ಛೇದ 19 ನಿಮಗೆ ವಾಕ್ ಮತ್ತು ಅಭಿವ್ಯಕ್ತಿ ಸ್ವಾತಂತ್ರ್ಯವನ್ನು ನೀಡುತ್ತದೆ. ನೀವು ನಿಮ್ಮ ಅಭಿಪ್ರಾಯಗಳನ್ನು ಶಾಂತಿಯುತವಾಗಿ ಹೇಳಬಹುದು, ಬರೆಯಬಹುದು ಮತ್ತು ಚಿತ್ರಿಸಬಹುದು!",
        story: "ರೋಹನ್ ಮನೆಯ ಪಕ್ಕದಲ್ಲಿದ್ದ ಆಟದ ಮೈದಾನ ಕಸದ ತೊಟ್ಟಿಯಾಗಿ ಮಾರ್ಪಟ್ಟಿತ್ತು. 12 ವರ್ಷದ ರೋಹನ್ ಸುಮ್ಮನೆ ಕೂರದೆ ಅನುಚ್ಛೇದ 19 ರ ಅಡಿಯಲ್ಲಿ 'ನಮ್ಮ ಮೈದಾನ ಉಳಿಸಿ' ಎಂದು ಪೋಸ್ಟರ್ ಬರೆದು ಮೇಯರ್ ಅವರಿಗೆ ಪತ್ರ ಬರೆದನು. ಮೇಯರ್ ತಕ್ಷಣ ಕ್ರಮ ಕೈಗೊಂಡು ಮೈದಾನವನ್ನು ಸ್ವಚ್ಛಗೊಳಿಸಿದರು. ರೋಹನ್‌ನ ಧ್ವನಿ ಮೈದಾನವನ್ನು ಉಳಿಸಿತು!",
        flashcardQuiz: [
            { q: "ಅನುಚ್ಛೇದ 19 ಮುಖ್ಯವಾಗಿ ನಿಮಗೆ ಯಾವ ಸ್ವಾತಂತ್ರ್ಯ ನೀಡುತ್ತದೆ?", options: ["ವಾಕ್ ಮತ್ತು ಅಭಿವ್ಯಕ್ತಿ ಸ್ವಾತಂತ್ರ್ಯ", "ಹಾರುವ ಸ್ವಾತಂತ್ರ್ಯ", "ನಿಯಮ ಮುರಿಯುವ ಸ್ವಾತಂತ್ರ್ಯ", "ಮನೆಗೆಲಸ ಮಾಡದಿರುವ ಸ್ವಾತಂತ್ರ್ಯ"], a: 0 },
            { q: "ಚಿತ್ರ ಬಿಡಿಸುವ ಮೂಲಕ ಅಭಿಪ್ರಾಯ ಹೇಳಬಹುದೇ?", options: ["ಹೌದು, ಖಂಡಿತವಾಗಿ!", "ಇಲ್ಲ, ಕೇವಲ ಬರೆಯುವ ಮೂಲಕ", "ಕೇವಲ ದೊಡ್ಡವರು ಮಾತ್ರ", "ಇದು ತಪ್ಪು"], a: 0 },
            { q: "ಅಭಿವ್ಯಕ್ತಿ ಸ್ವಾತಂತ್ರ್ಯ ಎಂದರೆ ಇತರರಿಗೆ ಕೆಟ್ಟದಾಗಿ ಬೈಯಬಹುದೇ?", options: ["ಹೌದು", "ಇಲ್ಲ, ಇದು ಗೌರವಯುತವಾಗಿರಬೇಕು", "ಕೇವಲ ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ", "ಕೆಲವೊಮ್ಮೆ"], a: 1 }
        ]
    }
];

const ISLANDS_DATA = [
  {
    id: "art21a",
    name: "Article 21A Center",
    subtitle: "Education District",
    color: 0x1CB0F6,
    colorHex: "#1CB0F6",
    x: -800, z: -800,
    size: 220,
    icon: "🏫",
    isLarge: true,
    sections: [
      {
        name: "Central School",
        x: -850, z: -950, size: 85,
        color: 0x0C8BD4, colorHex: "#0C8BD4",
        quizzes: [
          { question: "Under Article 21A, the government promises what to 6-14 year olds?", options: ["Free laptops", "Free and Compulsory Education", "Free toys"], answer: 1, funFact: "Once enacted, millions of kids went to school for the first time!" },
          { question: "Can a government school charge you an admission fee under this law?", options: ["Yes", "No, it must be totally free!"], answer: 1, funFact: "It includes uniforms and lunch so parents don't worry about money." },
          { question: "What year did education become a fundamental right?", options: ["1950", "2002", "2020"], answer: 1, funFact: "The 86th Constitutional Amendment in 2002 made this magic happen!" }
        ]
      },
      {
        name: "City Library",
        x: -600, z: -700, size: 75,
        color: 0x0569A5, colorHex: "#0569A5",
        quizzes: [
          { question: "The RTE (Right to Education) Act strictly bans what in schools?", options: ["Recess", "Physical Punishment", "Homework"], answer: 1, funFact: "Your mental and physical safety is guaranteed in the classroom." },
          { question: "If a child has a disability, do they get free education too?", options: ["No", "Yes, absolutely!"], answer: 1, funFact: "The law promises special provisions to ensure every single child can learn." }
        ]
      }
    ]
  },
  {
    id: "art24",
    name: "Safe Kids Zone",
    subtitle: "No Labour District",
    color: 0xFF4B4B,
    colorHex: "#FF4B4B",
    x: 900, z: -850,
    size: 240,
    icon: "🛡️",
    isLarge: true,
    sections: [
      {
        name: "Playground Axis",
        x: 950, z: -700, size: 90,
        color: 0xD32F2F, colorHex: "#D32F2F",
        quizzes: [
          { question: "Article 24 prohibits children from doing what?", options: ["Playing basketball", "Working in dangerous factories", "Reading late"], answer: 1, funFact: "Childhood is meant for development, not dangerous labor." },
          { question: "What is the age limit set by Article 24 for hazardous factories?", options: ["10 years", "14 years", "18 years"], answer: 1, funFact: "Nobody under 14 is allowed in a factory, mine, or risky job." },
          { question: "If someone forces a 12-year-old to work in a firecracker factory, what happens?", options: ["They get a warning", "They face massive fines & jail time"], answer: 1, funFact: "The law punishes exploiters very severely." }
        ]
      }
    ]
  },
  {
    id: "pocso",
    name: "POCSO Precinct",
    subtitle: "Absolute Safety",
    color: 0xFFC800,
    colorHex: "#FFC800",
    x: -100, z: 200,
    size: 210,
    icon: "🚓",
    isLarge: true,
    sections: [
      {
        name: "Childline Hub",
        x: -50, z: 320, size: 85,
        color: 0xE6A800, colorHex: "#E6A800",
        quizzes: [
          { question: "What emergency number should you call if any child is in danger?", options: ["911", "1098", "100"], answer: 1, funFact: "1098 is India's 24-hour magical rescue line for kids!" },
          { question: "POCSO protects children up to what age?", options: ["12", "14", "18"], answer: 2, funFact: "It shields everyone under 18 from terrible offenses." },
          { question: "If you feel 'bad touch', what is the legally right thing to do?", options: ["Keep it a secret", "Tell a trusted adult right now!"], answer: 1, funFact: "The law requires adults to listen and protect you instantly." }
        ]
      }
    ]
  },
  {
    id: "art19",
    name: "Freedom Park",
    subtitle: "Civic Expression",
    color: 0x58CC02,
    colorHex: "#58CC02",
    x: -900, z: 800,
    size: 230,
    icon: "📣",
    isLarge: true,
    sections: [
      {
        name: "Speaker's Corner",
        x: -900, z: 980, size: 85,
        color: 0x46A801, colorHex: "#46A801",
        quizzes: [
          { question: "Article 19 guarantees Freedom of...", options: ["Pancakes", "Speech and Expression", "Invisibility"], answer: 1, funFact: "You can write, speak, or draw your opinions to the whole world!" },
          { question: "Does Freedom of Speech mean you can tell dangerous lies?", options: ["Yes", "No, it has reasonable restrictions"], answer: 1, funFact: "Your freedom stops where another person's safety begins." },
          { question: "Can a kid peacefully protest a polluted park?", options: ["Yes, absolutely", "No, only adults"], answer: 0, funFact: "Your voice is equally loud in the eyes of the Constitution." }
        ]
      }
    ]
  }
];

const ISLANDS_DATA_hi = [
  {
    id: "art21a",
    name: "अनुच्छेद 21A केंद्र",
    subtitle: "शिक्षा जिला",
    color: 0x1CB0F6,
    colorHex: "#1CB0F6",
    x: -800, z: -800,
    size: 220,
    icon: "🏫",
    isLarge: true,
    sections: [
      {
        name: "केंद्रीय विद्यालय",
        x: -850, z: -950, size: 85,
        color: 0x0C8BD4, colorHex: "#0C8BD4",
        quizzes: [
          { question: "अनुच्छेद 21A के तहत, सरकार 6-14 साल के बच्चों से क्या वादा करती है?", options: ["मुफ्त लैपटॉप", "मुफ्त और अनिवार्य शिक्षा", "मुफ्त खिलौने"], answer: 1, funFact: "इस कानून के लागू होने के बाद लाखों बच्चे पहली बार स्कूल गए!" },
          { question: "क्या कोई सरकारी स्कूल इस कानून के तहत आपसे प्रवेश शुल्क ले सकता है?", options: ["हाँ", "नहीं, यह पूरी तरह मुफ्त होना चाहिए!"], answer: 1, funFact: "इसमें स्कूल ड्रेस और भोजन भी शामिल है ताकि माता-पिता को चिंता न हो।" },
          { question: "शिक्षा किस वर्ष एक मौलिक अधिकार बनी?", options: ["1950", "2002", "2020"], answer: 1, funFact: "2002 में 86वें संविधान संशोधन ने यह बड़ा बदलाव किया!" }
        ]
      },
      {
        name: "नगर पुस्तकालय",
        x: -600, z: -700, size: 75,
        color: 0x0569A5, colorHex: "#0569A5",
        quizzes: [
          { question: "शिक्षा का अधिकार (RTE) कानून स्कूलों में किस पर प्रतिबंध लगाता है?", options: ["लंच टाइम", "शारीरिक दंड/पिटाई", "गृहकार्य"], answer: 1, funFact: "कक्षा में आपकी मानसिक और शारीरिक सुरक्षा की गारंटी है।" },
          { question: "यदि किसी बच्चे को कोई दिव्यांगता है, तो क्या उन्हें भी मुफ्त शिक्षा मिलेगी?", options: ["नहीं", "हाँ, बिल्कुल!"], answer: 1, funFact: "कानून प्रत्येक बच्चे की पढ़ाई सुनिश्चित करने के लिए विशेष प्रावधान करता है।" }
        ]
      }
    ]
  },
  {
    id: "art24",
    name: "सुरक्षित बाल क्षेत्र",
    subtitle: "बाल श्रम निषेध जिला",
    color: 0xFF4B4B,
    colorHex: "#FF4B4B",
    x: 900, z: -850,
    size: 240,
    icon: "🛡️",
    isLarge: true,
    sections: [
      {
        name: "क्रीड़ांगन क्षेत्र",
        x: 950, z: -700, size: 90,
        color: 0xD32F2F, colorHex: "#D32F2F",
        quizzes: [
          { question: "अनुच्छेद 24 बच्चों को क्या करने से रोकता है?", options: ["बास्केटबॉल खेलना", "खतरनाक कारखानों में काम करना", "देर तक पढ़ना"], answer: 1, funFact: "बचपन विकास के लिए है, खतरनाक श्रम के लिए नहीं।" },
          { question: "अनुच्छेद 24 के अनुसार खतरनाक फैक्ट्रियों में काम करने की न्यूनतम उम्र क्या है?", options: ["10 वर्ष", "14 वर्ष", "18 वर्ष"], answer: 1, funFact: "14 वर्ष से कम उम्र का कोई भी बच्चा खतरनाक काम नहीं कर सकता।" },
          { question: "यदि कोई 12 वर्ष के बच्चे से पटाखा कारखाने में काम कराता है, तो क्या होगा?", options: ["उन्हें चेतावनी मिलेगी", "उन्हें भारी जुर्माना और जेल की सजा होगी"], answer: 1, funFact: "कानून शोषण करने वालों को कड़ी सजा देता है।" }
        ]
      }
    ]
  },
  {
    id: "pocso",
    name: "पॉक्सो क्षेत्र",
    subtitle: "पूर्ण सुरक्षा जिला",
    color: 0xFFC800,
    colorHex: "#FFC800",
    x: -100, z: 200,
    size: 210,
    icon: "🚓",
    isLarge: true,
    sections: [
      {
        name: "चाइल्डलाइन हब",
        x: -50, z: 320, size: 85,
        color: 0xE6A800, colorHex: "#E6A800",
        quizzes: [
          { question: "यदि कोई बच्चा खतरे में है, तो आपको किस आपातकालीन नंबर पर कॉल करना चाहिए?", options: ["911", "1098", "100"], answer: 1, funFact: "1098 भारत की 24 घंटे काम करने वाली बच्चों की जादुई हेल्पलाइन है!" },
          { question: "पॉक्सो कानून किस उम्र तक के बच्चों की सुरक्षा करता है?", options: ["12 वर्ष", "14 वर्ष", "18 वर्ष"], answer: 2, funFact: "यह 18 वर्ष से कम उम्र के सभी बच्चों को बुरे व्यवहार से बचाता है।" },
          { question: "यदि आप 'गलत स्पर्श' (bad touch) महसूस करें, तो सही कदम क्या है?", options: ["इसे गुप्त रखें", "तुरंत किसी भरोसेमंद बड़े को बताएं!"], answer: 1, funFact: "कानूनन बड़ों को आपकी बात सुननी होगी और आपकी रक्षा करनी होगी।" }
        ]
      }
    ]
  },
  {
    id: "art19",
    name: "स्वतंत्रता पार्क",
    subtitle: "नागरिक अभिव्यक्ति जिला",
    color: 0x58CC02,
    colorHex: "#58CC02",
    x: -900, z: 800,
    size: 230,
    icon: "📣",
    isLarge: true,
    sections: [
      {
        name: "अभिव्यक्ति कोना",
        x: -900, z: 980, size: 85,
        color: 0x46A801, colorHex: "#46A801",
        quizzes: [
          { question: "अनुच्छेद 19 किसकी स्वतंत्रता की गारंटी देता है?", options: ["पेनकेक्स की", "भाषण और अभिव्यक्ति की", "अदृश्य होने की"], answer: 1, funFact: "आप अपनी राय लिखकर, बोलकर या चित्र बनाकर दुनिया से साझा कर सकते हैं!" },
          { question: "क्या अभिव्यक्ति की स्वतंत्रता का मतलब खतरनाक झूठ बोलना है?", options: ["हाँ", "नहीं, इसमें उचित प्रतिबंध शामिल हैं"], answer: 1, funFact: "आपकी स्वतंत्रता वहाँ समाप्त होती है जहाँ दूसरे की सुरक्षा शुरू होती है।" },
          { question: "क्या कोई बच्चा प्रदूषित पार्क के खिलाफ शांतिपूर्ण विरोध कर सकता है?", options: ["हाँ, बिल्कुल", "नहीं, केवल बड़े"], answer: 0, funFact: "संविधान की नज़र में आपकी आवाज़ भी उतनी ही महत्वपूर्ण है।" }
        ]
      }
    ]
  }
];

const ISLANDS_DATA_kn = [
  {
    id: "art21a",
    name: "ಅನುಚ್ಛೇದ 21A ಕೇಂದ್ರ",
    subtitle: "ಶಿಕ್ಷಣ ವಲಯ",
    color: 0x1CB0F6,
    colorHex: "#1CB0F6",
    x: -800, z: -800,
    size: 220,
    icon: "🏫",
    isLarge: true,
    sections: [
      {
        name: "ಕೇಂದ್ರೀಯ ಶಾಲೆ",
        x: -850, z: -950, size: 85,
        color: 0x0C8BD4, colorHex: "#0C8BD4",
        quizzes: [
          { question: "ಅನುಚ್ಛೇದ 21A ಅಡಿಯಲ್ಲಿ, ಸರ್ಕಾರವು 6-14 ವರ್ಷದ ಮಕ್ಕಳಿಗೆ ಏನನ್ನು ಭರವಸೆ ನೀಡುತ್ತದೆ?", options: ["ಉಚಿತ ಲ್ಯಾಪ್‌ಟಾಪ್‌ಗಳು", "ಉಚಿತ ಮತ್ತು ಕಡ್ಡಾಯ ಶಿಕ್ಷಣ", "ಉಚಿತ ಆಟಿಕೆಗಳು"], answer: 1, funFact: "ಈ ಹಕ್ಕು ಜಾರಿಗೆ ಬಂದ ಮೇಲೆ ಲಕ್ಷಾಂತರ ಮಕ್ಕಳು ಮೊದಲ ಬಾರಿಗೆ ಶಾಲೆಗೆ ಹೋದರು!" },
          { question: "ಈ ಕಾಯ್ದೆಯಡಿ ಸರ್ಕಾರಿ ಶಾಲೆಯು ಪ್ರವೇಶ ಶುಲ್ಕವನ್ನು ವಿಧಿಸಬಹುದೇ?", options: ["ಹೌದು", "ಇಲ್ಲ, ಇದು ಸಂಪೂರ್ಣ ಉಚಿತವಾಗಿರಬೇಕು!"], answer: 1, funFact: "ಇದರಲ್ಲಿ ಬಟ್ಟೆ ಮತ್ತು ಊಟ ಸೇರಿರುವುದರಿಂದ ಪೋಷಕರಿಗೆ ಆರ್ಥಿಕ ಹೊರೆ ಇರುವುದಿಲ್ಲ." },
          { question: "ಶಿಕ್ಷಣವು ಯಾವಾಗ ಮೂಲಭೂತ ಹಕ್ಕಾಯಿತು?", options: ["1950", "2002", "2020"], answer: 1, funFact: "2002 ರಲ್ಲಿ 86ನೇ ಸಂವಿಧಾನ ತಿದ್ದುಪಡಿ ಈ ಬದಲಾವಣೆಯನ್ನು ತಂದಿತು!" }
        ]
      },
      {
        name: "ನಗರ ಗ್ರಂಥಾಲಯ",
        x: -600, z: -700, size: 75,
        color: 0x0569A5, colorHex: "#0569A5",
        quizzes: [
          { question: "RTE (ಶಿಕ್ಷಣದ ಹಕ್ಕು) ಕಾಯ್ದೆಯು ಶಾಲೆಗಳಲ್ಲಿ ಏನನ್ನು ನಿಷೇಧಿಸುತ್ತದೆ?", options: ["ಆಟದ ಸಮಯ", "ದೈಹಿಕ ಶಿಕ್ಷೆ/ಹೊಡೆಯುವುದು", "ಮನೆಗೆಲಸ"], answer: 1, funFact: "ತರಗತಿಯಲ್ಲಿ ನಿಮ್ಮ ದೈಹಿಕ ಮತ್ತು ಮಾನಸಿಕ ಸುರಕ್ಷತೆಗೆ ಗ್ಯಾರಂಟಿ ಇರುತ್ತದೆ." },
          { question: "ವಿಕಲಚೇತನ ಮಗುವಿಗೆ ಉಚಿತ ಶಿಕ್ಷಣ ಸಿಗುತ್ತದೆಯೇ?", options: ["ಇಲ್ಲ", "ಹೌದು, ಖಂಡಿತವಾಗಿ!"], answer: 1, funFact: "ಪ್ರತಿಯೊಬ್ಬ ಮಗುವೂ ಕಲಿಯಲು ಅನುಕೂಲವಾಗುವಂತೆ ಕಾನೂನಿನಲ್ಲಿ ವಿಶೇಷ ಅವಕಾಶಗಳಿವೆ." }
        ]
      }
    ]
  },
  {
    id: "art24",
    name: "ಸುರಕ್ಷಿತ ಮಕ್ಕಳ ವಲಯ",
    subtitle: "ಬಾಲಕಾರ್ಮಿಕ ಮುಕ್ತ ವಲಯ",
    color: 0xFF4B4B,
    colorHex: "#FF4B4B",
    x: 900, z: -850,
    size: 240,
    icon: "🛡️",
    isLarge: true,
    sections: [
      {
        name: "ಆಟದ ಮೈದಾನ",
        x: 950, z: -700, size: 90,
        color: 0xD32F2F, colorHex: "#D32F2F",
        quizzes: [
          { question: "ಅನುಚ್ಛೇದ 24 ಮಕ್ಕಳು ಏನನ್ನು ಮಾಡುವುದನ್ನು ತಡೆಯುತ್ತದೆ?", options: ["ಬಾಸ್ಕೆಟ್‌ಬಾಲ್ ಆಡುವುದು", "ಅಪಾಯಕಾರಿ ಕಾರ್ಖಾನೆಗಳಲ್ಲಿ ಕೆಲಸ ಮಾಡುವುದು", "ತಡವಾಗಿ ಓದುವುದು"], answer: 1, funFact: "ಬಾಲ್ಯವು ಕಲಿಯಲು ಮತ್ತು ಬೆಳೆಯಲು ಮೀಸಲಾಗಿದೆ, ದುಡಿಯುವುದಕ್ಕಲ್ಲ." },
          { question: "ಅಪಾಯಕಾರಿ ಉದ್ಯೋಗಗಳಿಗೆ ಅನುಚ್ಛೇದ 24 ನಿಗದಿಪಡಿಸಿದ ವಯಸ್ಸಿನ ಮಿತಿ ಎಷ್ಟು?", options: ["10 ವರ್ಷ", "14 ವರ್ಷ", "18 ವರ್ಷ"], answer: 1, funFact: "14 ವರ್ಷದೊಳಗಿನ ಯಾವುದೇ ಮಗುವನ್ನು ಅಪಾಯಕಾರಿ ಕೆಲಸಕ್ಕೆ ಇಟ್ಟುಕೊಳ್ಳುವಂತಿಲ್ಲ." },
          { question: "12 ವರ್ಷದ ಮಗುವನ್ನು ಪಟಾಕಿ ಕಾರ್ಖಾನೆಯಲ್ಲಿ ಕೆಲಸಕ್ಕೆ ಇಟ್ಟರೆ ಏನಾಗುತ್ತದೆ?", options: ["ಕೇವಲ ಎಚ್ಚರಿಕೆ ನೀಡಲಾಗುತ್ತದೆ", "ದಂಡ ಮತ್ತು ಜೈಲು ಶಿಕ್ಷೆಯಾಗುತ್ತದೆ"], answer: 1, funFact: "ಮಕ್ಕಳನ್ನು ದುಡಿಸಿಕೊಳ್ಳುವ ಮಾಲೀಕರಿಗೆ ಕಠಿಣ ಶಿಕ್ಷೆ ವಿಧಿಸಲಾಗುತ್ತದೆ." }
        ]
      }
    ]
  },
  {
    id: "pocso",
    name: "ಪೋಕ್ಸೋ ವಲಯ",
    subtitle: "ಸಂಪೂರ್ಣ ಸುರಕ್ಷತೆ",
    color: 0xFFC800,
    colorHex: "#FFC800",
    x: -100, z: 200,
    size: 210,
    icon: "🚓",
    isLarge: true,
    sections: [
      {
        name: "ಚೈಲ್ಡ್‌ಲೈನ್ ಹಬ್",
        x: -50, z: 320, size: 85,
        color: 0xE6A800, colorHex: "#E6A800",
        quizzes: [
          { question: "ಯಾವುದೇ ಮಗು ಆಪತ್ತಿನಲ್ಲಿದ್ದಾಗ ನೀವು ಯಾವ ಸಂಖ್ಯೆಗೆ ಕರೆ ಮಾಡಬೇಕು?", options: ["911", "1098", "100"], answer: 1, funFact: "1098 ಎಂಬುದು ಭಾರತದ 24 ಗಂಟೆಯ ಮಕ್ಕಳ ಸಹಾಯವಾಣಿಯಾಗಿದೆ!" },
          { question: "ಪೋಕ್ಸೋ ಕಾಯ್ದೆಯು ಯಾವ ವಯಸ್ಸಿನವರೆಗೆ ರಕ್ಷಣೆ ನೀಡುತ್ತದೆ?", options: ["12", "14", "18"], answer: 2, funFact: "ಇದು 18 ವರ್ಷದೊಳಗಿನ ಎಲ್ಲಾ ಮಕ್ಕಳನ್ನು ರಕ್ಷಿಸುತ್ತದೆ." },
          { question: "ಯಾರಾದರೂ ನಿಮಗೆ ತೊಂದರೆ ಕೊಡುವಂತೆ ಮುಟ್ಟಿದರೆ ಏನು ಮಾಡುವಿರಿ?", options: ["ರಹಸ್ಯವಾಗಿಡುವಿರಿ", "ನಂಬಿಕಸ್ಥ ಹಿರಿಯರಿಗೆ ತಕ್ಷಣ ತಿಳಿಸುವಿರಿ!"], answer: 1, funFact: "ಹಿರಿಯರು ನಿಮ್ಮ ಮಾತನ್ನು ಕೇಳಿ ನಿಮಗೆ ರಕ್ಷಣೆ ನೀಡಬೇಕು ಎಂದು ಕಾನೂನು ಹೇಳುತ್ತದೆ." }
        ]
      }
    ]
  },
  {
    id: "art19",
    name: "ಸ್ವಾತಂತ್ರ್ಯ ಉದ್ಯಾನ",
    subtitle: "ಅಭಿವ್ಯಕ್ತಿ ಸ್ವಾತಂತ್ರ್ಯ",
    color: 0x58CC02,
    colorHex: "#58CC02",
    x: -900, z: 800,
    size: 230,
    icon: "📣",
    isLarge: true,
    sections: [
      {
        name: "ಭಾಷಣದ ಮೂಲೆ",
        x: -900, z: 980, size: 85,
        color: 0x46A801, colorHex: "#46A801",
        quizzes: [
          { question: "ಅನುಚ್ಛೇದ 19 ನಿಮಗೆ ಯಾವ ಸ್ವಾತಂತ್ರ್ಯ ನೀಡುತ್ತದೆ?", options: ["ತಿಂಡಿ ತಿನ್ನುವ ಸ್ವಾತಂತ್ರ್ಯ", "ವಾಕ್ ಮತ್ತು ಅಭಿವ್ಯಕ್ತಿ ಸ್ವಾತಂತ್ರ್ಯ", "ಕಾಣದಂತೆ ಮಾಯವಾಗುವ ಸ್ವಾತಂತ್ರ್ಯ"], answer: 1, funFact: "ನಿಮ್ಮ ಅಭಿಪ್ರಾಯಗಳನ್ನು ಬರೆಯುವ, ಮಾತನಾಡುವ ಅಥವಾ ಚಿತ್ರಿಸುವ ಮೂಲಕ ತಿಳಿಸಬಹುದು!" },
          { question: "ವಾಕ್ ಸ್ವಾತಂತ್ರ್ಯ ಎಂದರೆ ಅಪಾಯಕಾರಿ ಸುಳ್ಳುಗಳನ್ನು ಹೇಳಬಹುದೇ?", options: ["ಹೌದು", "ಇಲ್ಲ, ಇದಕ್ಕೆ ಸೂಕ್ತ ನಿರ್ಬಂಧಗಳಿವೆ"], answer: 1, funFact: "ನಿಮ್ಮ ಸ್ವಾತಂತ್ರ್ಯವು ಇತರರ ಸುರಕ್ಷತೆಗೆ ಧಕ್ಕೆ ತರಬಾರದು." },
          { question: "ಮಾಲಿನ್ಯದ ವಿರುದ್ಧ ಮಗು ಶಾಂತಿಯುತ ಪ್ರತಿಭಟನೆ ಮಾಡಬಹುದೇ?", options: ["ಹೌದು, ಖಂಡಿತವಾಗಿ", "ಇಲ್ಲ, ಕೇವಲ ಹಿರಿಯರು"], answer: 0, funFact: "ಸಂವಿಧಾನದ ಮುಂದೆ ನಿಮ್ಮ ಧ್ವನಿಯೂ ಅಷ್ಟೇ ಮುಖ್ಯವಾಗಿದೆ." }
        ]
      }
    ]
  }
];

const STRANGER_QUESTIONS = [
  {
    dialogue: "Hey kid! I lost my little black puppy. He is so cute! Can you help me find him? I have a flashlight in the back of my van.",
    options: [
      { text: "Say 'No' loudly, walk away immediately, and tell a trusted adult.", correct: true, feedback: "Excellent! Never go with a stranger, even if they ask for help or have a cute animal." },
      { text: "Sure, let's look for him! I love puppies.", correct: false, feedback: "⚠️ Danger! Crucial Rule: Adults should ask other children for help, never kids. This is a common trick strangers use." }
    ]
  },
  {
    dialogue: "Hi there! Your mom had an emergency at work and asked me to pick you up. Quick, get in my car, she is waiting!",
    options: [
      { text: "Ask for the secret family code/password, or refuse and call your parents/teacher.", correct: true, feedback: "Great job! Always set a secret password with parents. If a stranger doesn't know it, never go with them." },
      { text: "Oh no! Let's go quickly.", correct: false, feedback: "⚠️ Danger! Never trust a stranger who claims your parents sent them. Verify with a teacher or call your parents first." }
    ]
  },
  {
    dialogue: "Hello explorer! I have some premium chocolates and some cool games on my tablet in my car. Want to come check them out?",
    options: [
      { text: "Politely say no, stay in the open public area, and tell a teacher/parent.", correct: true, feedback: "Perfect! Never accept gifts, food, candy, or tablets from anyone you don't know." },
      { text: "Wow, yes please! I want to play games and eat chocolates.", correct: false, feedback: "⚠️ Danger! Strangers use gifts, toys, and sweets to lure children away. Always decline!" }
    ]
  },
  {
    dialogue: "Hey, can you show me where the nearest school is? Just hop in my car and direct me, it will only take a minute.",
    options: [
      { text: "Point in the direction of the school from a safe distance, but refuse to enter their car.", correct: true, feedback: "Correct! Keep a safe distance and never get inside a stranger's car for any reason." },
      { text: "Okay, I will sit in the front seat and show you the way.", correct: false, feedback: "⚠️ Danger! Never get into a stranger's vehicle, even to show directions. Point from outside." }
    ]
  },
  {
    dialogue: "Hey! You've been chosen for a top-secret VIP mission. Just step behind this building with me and I will give you your first secret spy gadget!",
    options: [
      { text: "Refuse, walk away to a busy public area, and tell a parent/teacher.", correct: true, feedback: "Perfect! Never go to isolated or quiet spaces with a stranger, no matter how exciting the game sounds." },
      { text: "Awesome, a secret spy mission! Let's go.", correct: false, feedback: "⚠️ Danger! Strangers invent exciting games or challenges to lead you away from public areas. Never follow them." }
    ]
  },
  {
    dialogue: "Hey kid, I'm setting up a free unlimited Wi-Fi hotspot in my tent/car. If you want the password, just come inside for a minute.",
    options: [
      { text: "Say no and stay in the open. You don't need a stranger's Wi-Fi.", correct: true, feedback: "Excellent! Never go inside a stranger's tent, vehicle, or room for Wi-Fi, toys, or devices." },
      { text: "Cool! I need to upload some game scores, let's go inside.", correct: false, feedback: "⚠️ Danger! Never enter a stranger's private space (like a car or tent) for any reason, including free internet." }
    ]
  },
  {
    dialogue: "Hey there! I am a professional photographer. You look like a star! Come over to my photography van, and I'll take a photoshoot of you.",
    options: [
      { text: "Refuse immediately and tell a trusted adult. Never go to secluded spaces with strangers.", correct: true, feedback: "Smart! Never let a stranger take photos of you or lure you into their private vehicles." },
      { text: "Wow, I want to be famous! Let's do the photoshoot in the van.", correct: false, feedback: "⚠️ Danger! Never enter a stranger's van or go to a secluded spot for photos or promises of fame." }
    ]
  },
  {
    dialogue: "Hey, I need someone to help me hand out free ice creams. If you help me lift the cooler in the back of my truck, I'll give you three giant ice creams for free!",
    options: [
      { text: "Refuse and find a teacher or parent immediately.", correct: true, feedback: "Great decision! Adults do not ask children to help them with heavy tasks or enter their vehicles." },
      { text: "I love ice cream and helping! I'll help you lift it inside the truck.", correct: false, feedback: "⚠️ Danger! Never help a stranger by stepping inside or reaching into their vehicle. Tell a parent or teacher." }
    ]
  }
];

const STRANGER_QUESTIONS_hi = [
  {
    dialogue: "अरे बच्चे! मेरा छोटा काला कुत्ता खो गया है। वह बहुत प्यारा है! क्या तुम उसे ढूंढने में मेरी मदद करोगे? मेरे पास मेरी वैन के पीछे एक टॉर्च है।",
    options: [
      { text: "ज़ोर से 'नहीं' कहें, तुरंत चले जाएं, और किसी भरोसेमंद बड़े को बताएं।", correct: true, feedback: "बहुत बढ़िया! कभी भी किसी अजनबी के साथ न जाएं, भले ही वे मदद मांगें या उनके पास कोई प्यारा जानवर हो।" },
      { text: "ज़रूर, चलो उसे ढूंढते हैं! मुझे पिल्ले बहुत पसंद हैं।", correct: false, feedback: "⚠️ खतरा! महत्वपूर्ण नियम: वयस्कों को अन्य वयस्कों से मदद मांगनी चाहिए, बच्चों से नहीं। यह अजनबियों की एक आम चाल है।" }
    ]
  },
  {
    dialogue: "नमस्ते! तुम्हारी माँ को ऑफिस में कुछ काम था, उन्होंने मुझे तुम्हें लेने के लिए भेजा है। जल्दी आओ, मेरी कार में बैठो, वे इंतज़ार कर रही हैं!",
    options: [
      { text: "गुप्त पारिवारिक कोड/पासवर्ड पूछें, या इनकार करें और माता-पिता/शिक्षक को फोन करें।", correct: true, feedback: "अच्छा काम! हमेशा माता-पिता के साथ एक गुप्त पासवर्ड तय करें। यदि अजनबी को यह नहीं पता है, तो कभी न जाएं।" },
      { text: "ओह नहीं! चलो जल्दी चलते हैं।", correct: false, feedback: "⚠️ खतरा! कभी भी किसी अजनबी पर विश्वास न करें जो दावा करता है कि आपके माता-पिता ने भेजा है। पहले शिक्षक से पुष्टि करें या माता-पिता को फोन करें।" }
    ]
  },
  {
    dialogue: "नमस्ते एक्सप्लोरर! मेरे पास कुछ बढ़िया चॉकलेट और मेरी कार में टैबलेट पर कुछ अच्छे गेम्स हैं। क्या तुम उन्हें देखना चाहते हो?",
    options: [
      { text: "विनम्रता से मना करें, खुले सार्वजनिक क्षेत्र में रहें, और किसी शिक्षक/माता-पिता को बताएं।", correct: true, feedback: "बिल्कुल सही! किसी भी ऐसे व्यक्ति से उपहार, भोजन, कैंडी या टैबलेट स्वीकार न करें जिसे आप नहीं जानते हैं।" },
      { text: "वाह, हाँ ज़रूर! मैं गेम्स खेलना और चॉकलेट खाना चाहता हूँ।", correct: false, feedback: "⚠️ खतरा! अजनबी बच्चों को लुभाने के लिए उपहार, खिलौने और मिठाई का उपयोग करते हैं। हमेशा मना करें!" }
    ]
  },
  {
    dialogue: "अरे, क्या तुम मुझे बता सकते हो कि पास का स्कूल कहाँ है? बस मेरी कार में बैठ जाओ और रास्ता दिखाओ, इसमें केवल एक मिनट लगेगा।",
    options: [
      { text: "सुरक्षित दूरी से स्कूल की दिशा में इशारा करें, लेकिन कार में बैठने से साफ मना करें।", correct: true, feedback: "सही! सुरक्षित दूरी बनाए रखें और किसी भी कारण से किसी अजनबी की कार के अंदर न बैठें।" },
      { text: "ठीक है, मैं आगे की सीट पर बैठूँगा और आपको रास्ता दिखाऊँगा।", correct: false, feedback: "⚠️ खतरा! रास्ता दिखाने के लिए भी कभी अजनबी के वाहन में न बैठें। बाहर से इशारा करें।" }
    ]
  },
  {
    dialogue: "अरे! तुम्हें एक गुप्त वीआईपी मिशन के लिए चुना गया है। बस इस इमारत के पीछे मेरे साथ आओ और मैं तुम्हें पहला जासूसी गैजेट दूंगा!",
    options: [
      { text: "मना करें, किसी भीड़भाड़ वाले सार्वजनिक क्षेत्र में चले जाएं, और माता-पिता/शिक्षक को बताएं।", correct: true, feedback: "बिल्कुल सही! कभी भी किसी अजनबी के साथ सुनसान या शांत जगह पर न जाएं, चाहे वह खेल कितना भी रोमांचक क्यों न लगे।" },
      { text: "बहुत बढ़िया, एक गुप्त जासूसी मिशन! चलो चलते हैं।", correct: false, feedback: "⚠️ खतरा! अजनबी आपको सार्वजनिक क्षेत्रों से दूर ले जाने के लिए रोमांचक खेल या चुनौतियों का बहाना बनाते हैं। उनके पीछे कभी न जाएं।" }
    ]
  },
  {
    dialogue: "अरे बच्चे, मैं अपने तंबू/कार में एक मुफ्त असीमित वाई-फाई हॉटस्पॉट सेटअप कर रहा हूँ। पासवर्ड चाहिए तो बस एक मिनट के लिए अंदर आओ।",
    options: [
      { text: "नहीं कहें और खुले में रहें। आपको किसी अजनबी के वाई-फाई की आवश्यकता नहीं है।", correct: true, feedback: "बहुत अच्छे! वाई-फाई, खिलौनों या उपकरणों के लिए कभी भी अजनबी के तंबू, वाहन या कमरे के अंदर न जाएं।" },
      { text: "बढ़िया! मुझे गेम के स्कोर अपलोड करने हैं, चलो अंदर चलते हैं।", correct: false, feedback: "⚠️ खतरा! किसी भी कारण से कभी भी किसी अजनबी के निजी स्थान (जैसे कार या तंबू) में प्रवेश न करें, जिसमें मुफ्त इंटरनेट भी शामिल है।" }
    ]
  },
  {
    dialogue: "अरे वहाँ! मैं एक पेशेवर फोटोग्राफर हूँ। तुम बिल्कुल स्टार दिखते हो! मेरी फोटोग्राफी वैन के पास आओ, और मैं तुम्हारा फोटो शूट करूँगा।",
    options: [
      { text: "तुरंत मना करें और किसी भरोसेमंद वयस्क को बताएं। अजनबियों के साथ कभी भी सुनसान जगहों पर न जाएं।", correct: true, feedback: "होशियार! कभी भी किसी अजनबी को अपनी तस्वीरें न लेने दें या उनके निजी वाहनों में न जाएं।" },
      { text: "वाह, मैं प्रसिद्ध होना चाहता हूँ! चलो वैन में फोटो शूट करते हैं।", correct: false, feedback: "⚠️ खतरा! फ़ोटो या प्रसिद्धि के वादों के लिए कभी भी अजनबी की वैन में प्रवेश न करें या किसी सुनसान जगह पर न जाएं।" }
    ]
  },
  {
    dialogue: "अरे, मुझे मुफ्त आइसक्रीम बांटने में मदद के लिए किसी की जरूरत है। अगर तुम ट्रक के पीछे कूलर उठाने में मेरी मदद करोगे, तो मैं तुम्हें तीन बड़ी आइसक्रीम मुफ्त दूंगा!",
    options: [
      { text: "मना करें और तुरंत किसी शिक्षक या माता-पिता को ढूंढें।", correct: true, feedback: "बहुत बढ़िया निर्णय! वयस्क बच्चों से भारी काम में मदद नहीं मांगते हैं और न ही उन्हें अपने वाहनों में बुलाते हैं।" },
      { text: "मुझे आइसक्रीम और मदद करना पसंद है! मैं ट्रक के अंदर कूलर उठाने में मदद करूँगा।", correct: false, feedback: "⚠️ खतरा! कभी भी किसी अजनबी के वाहन के अंदर जाकर या हाथ डालकर मदद न करें। माता-पिता या शिक्षक को बताएं।" }
    ]
  }
];

const STRANGER_QUESTIONS_kn = [
  {
    dialogue: "ಹೇ ಮಗು! ನನ್ನ ಸಣ್ಣ ಕಪ್ಪು ನಾಯಿಮರಿ ಕಳೆದುಹೋಗಿದೆ. ಅದು ತುಂಬಾ ಮುದ್ದಾಗಿದೆ! ಅದನ್ನು ಹುಡುಕಲು ಸಹಾಯ ಮಾಡುವಿರಾ? ನನ್ನ ವ್ಯಾನ್‌ನಲ್ಲಿ ಬ್ಯಾಟರಿ ಇದೆ.",
    options: [
      { text: "ಜೋರಾಗಿ 'ಇಲ್ಲ' ಎಂದು ಹೇಳಿ ತಕ್ಷಣ ದೂರ ಹೋಗಿ, ನಂಬಿಕಸ್ಥ ಹಿರಿಯರಿಗೆ ತಿಳಿಸಿ.", correct: true, feedback: "ಅತ್ಯುತ್ತಮ! ಅಪರಿಚಿತರು ಸಹಾಯ ಕೇಳಿದರೂ ಅಥವಾ ಮುದ್ದಾದ ಪ್ರಾಣಿ ತೋರಿಸಿದರೂ ಅವರೊಂದಿಗೆ ಹೋಗಬೇಡಿ." },
      { text: "ಖಂಡಿತ, ಹುಡುಕೋಣ! ನನಗೆ ನಾಯಿಮರಿಗಳೆಂದರೆ ಇಷ್ಟ.", correct: false, feedback: "⚠️ ಅಪಾಯ! ಮುಖ್ಯ ನಿಯಮ: ಹಿರಿಯರು ಸಹಾಯಕ್ಕಾಗಿ ಬೇರೆ ಹಿರಿಯರನ್ನು ಕೇಳಬೇಕು, ಮಕ್ಕಳನ್ನಲ್ಲ. ಇದು ಅಪರಿಚಿತರ ತಂತ್ರವಾಗಿದೆ." }
    ]
  },
  {
    dialogue: "ನಮಸ್ತೆ! ನಿಮ್ಮ ಅಮ್ಮನಿಗೆ ಆಫೀಸ್‌ನಲ್ಲಿ ತುರ್ತು ಕೆಲಸವಿದೆ, ನಿಮ್ಮನ್ನು ಕರೆದುಕೊಂಡು ಬರಲು ನನಗೆ ಹೇಳಿದ್ದಾರೆ. ಬೇಗ ಕಾರು ಹತ್ತಿ, ಅವರು ಕಾಯುತ್ತಿದ್ದಾರೆ!",
    options: [
      { text: "ರಹಸ್ಯ ಕೌಟುಂಬಿಕ ಕೋಡ್/ಪಾಸ್‌ವರ್ಡ್ ಕೇಳಿ, ಇಲ್ಲವೇ ನಿರಾಕರಿಸಿ ಪೋಷಕರು/ಶಿಕ್ಷಕರಿಗೆ ಕರೆ ಮಾಡಿ.", correct: true, feedback: "ತುಂಬಾ ಒಳ್ಳೆಯದು! ಪೋಷಕರೊಂದಿಗೆ ಯಾವಾಗಲೂ ರಹಸ್ಯ ಕೋಡ್ ಹೊಂದಿರಿ. ಅಪರಿಚಿತರಿಗೆ ಅದು ತಿಳಿಯದಿದ್ದರೆ ಹೋಗಬೇಡಿ." },
      { text: "ಅಯ್ಯೋ ಹೌದಾ! ಬೇಗ ಹೋಗೋಣ.", correct: false, feedback: "⚠️ ಅಪಾಯ! ಪೋಷಕರು ಕಳುಹಿಸಿದ್ದಾರೆಂದು ಹೇಳುವ ಅಪರಿಚಿತರನ್ನು ಎಂದಿಗೂ ನಂಬಬೇಡಿ. ಪೋಷಕರಿಗೆ ಕರೆ ಮಾಡಿ ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ." }
    ]
  },
  {
    dialogue: "ಹಲೋ ಎಕ್ಸ್‌ಪ್ಲೋರರ್! ನನ್ನ ಕಾರಿನಲ್ಲಿ ರುಚಿಕರವಾದ ಚಾಕೊಲೇಟ್‌ಗಳು ಮತ್ತು ಟ್ಯಾಬ್ಲೆಟ್‌ನಲ್ಲಿ ಆಟಗಳಿವೆ. ನೋಡಲು ಬರುವಿರಾ?",
    options: [
      { text: "ನಯವಾಗಿ ನಿರಾಕರಿಸಿ, ಸಾರ್ವಜನಿಕ ಸ್ಥಳದಲ್ಲೇ ಇರಿ ಮತ್ತು ಶಿಕ್ಷಕರಿಗೆ/ಪೋಷಕರಿಗೆ ತಿಳಿಸಿ.", correct: true, feedback: "ಅತ್ಯುತ್ತಮ! ಪರಿಚಯವಿಲ್ಲದವರಿಂದ ಯಾವುದೇ ಉಡುಗೊರೆ, ಆಹಾರ, ಚಾಕೊಲೇಟ್ ಅಥವಾ ಟ್ಯಾಬ್ಲೆಟ್‌ಗಳನ್ನು ಪಡೆಯಬೇಡಿ." },
      { text: "ಹೌದಾ, ನನಗೆ ಚಾಕೊಲೇಟ್ ಮತ್ತು ಆಟಗಳೆಂದರೆ ಇಷ್ಟ, ಬರುವೆ.", correct: false, feedback: "⚠️ ಅಪಾಯ! ಉಡುಗೊರೆ ಮತ್ತು ಆಟಿಕೆಗಳ ಆಸೆ ತೋರಿಸಿ ಅಪರಿಚಿತರು ಮಕ್ಕಳನ್ನು ಸೆಳೆಯುತ್ತಾರೆ. ನಿರಾಕರಿಸಿ!" }
    ]
  },
  {
    dialogue: "ಹೇ, ಹತ್ತಿರದ ಶಾಲೆ ಎಲ್ಲಿದೆ ಎಂದು ತೋರಿಸುವಿರಾ? ಕಾರಿನೊಳಗೆ ಕುಳಿತು ದಾರಿ ತೋರಿಸಿ, ಒಂದು ನಿಮಿಷ ಸಾಕಷ್ಟೇ.",
    options: [
      { text: "ಸುರಕ್ಷಿತ ದೂರದಿಂದ ಶಾಲೆ ಇರುವ ದಿಕ್ಕನ್ನು ತೋರಿಸಿ, ಕಾರಿನೊಳಗೆ ಹೋಗಲು ನಿರಾಕರಿಸಿ.", correct: true, feedback: "ಸರಿ! ಸುರಕ್ಷಿತ ಅಂತರ ಕಾಯ್ದುಕೊಳ್ಳಿ ಮತ್ತು ಯಾವುದೇ ಕಾರಣಕ್ಕೂ ಅಪರಿಚಿತರ ಕಾರಿನೊಳಗೆ ಹೋಗಬೇಡಿ." },
      { text: "ಸರಿ, ನಾನು ಮುಂದಿನ ಸೀಟಿನಲ್ಲಿ ಕುಳಿತು ದಾರಿ ತೋರಿಸುವೆ.", correct: false, feedback: "⚠️ ಅಪಾಯ! ದಾರಿ ತೋರಿಸಲು ಕೂಡ ಅಪರಿಚಿತರ ಕಾರಿನೊಳಗೆ ಕೂರಬೇಡಿ. ಹೊರಗಿನಿಂದಲೇ ದಿಕ್ಕನ್ನು ತೋರಿಸಿ." }
    ]
  },
  {
    dialogue: "ಹೇ! ನಿಮ್ಮನ್ನು ರಹಸ್ಯ ವಿಐಪಿ ಮಿಷನ್‌ಗೆ ಆಯ್ಕೆ ಮಾಡಲಾಗಿದೆ. ಈ ಕಟ್ಟಡದ ಹಿಂಭಾಗಕ್ಕೆ ಬನ್ನಿ, ನಿಮ್ಮ ಮೊದಲ ಸ್ಪೈ ಗ್ಯಾಜೆಟ್ ನೀಡುವೆ!",
    options: [
      { text: "ನಿರಾಕರಿಸಿ, ಸಾರ್ವಜನಿಕ ಸ್ಥಳಕ್ಕೆ ಹೋಗಿ, ಮತ್ತು ಪೋಷಕರು ಅಥವಾ ಶಿಕ್ಷಕರಿಗೆ ತಿಳಿಸಿ.", correct: true, feedback: "ಸರಿಯಾದ ನಿರ್ಧಾರ! ಆಟ ಎಷ್ಟೇ ರೋಮಾಂಚಕವಾಗಿದ್ದರೂ ಅಪರಿಚಿತರೊಂದಿಗೆ ಒಂಟಿ ಜಾಗಕ್ಕೆ ಹೋಗಬೇಡಿ." },
      { text: "ವಾಹ್, ರಹಸ್ಯ ಸ್ಪೈ ಮಿಷನ್! ಹೋಗೋಣ.", correct: false, feedback: "⚠️ ಅಪಾಯ! ಅಪರಿಚಿತರು ನಿಮ್ಮನ್ನು ಸಾರ್ವಜನಿಕ ಸ್ಥಳದಿಂದ ದೂರ ಕರೆಯಲು ಇಂತಹ ಆಟಗಳ ಆಸೆ ತೋರಿಸುತ್ತಾರೆ. ಹೋಗಬೇಡಿ." }
    ]
  },
  {
    dialogue: "ಹೇ ಮಗು, ನನ್ನ ಕಾರಿನಲ್ಲಿ ಉಚಿತ ಅನ್‌ಲಿಮಿಟೆಡ್ ವೈ-ಫೈ ಇದೆ. ಪಾಸ್‌ವರ್ಡ್ ಬೇಕಿದ್ದರೆ ಒಂದು ನಿಮಿಷ ಕಾರಿನೊಳಗೆ ಬನ್ನಿ.",
    options: [
      { text: "ಬೇಡ ಎಂದು ಹೇಳಿ ದೂರ ಇರಿ. ನಿಮಗೆ ಅಪರಿಚಿತರ ವೈ-ಫೈ ಅಗತ್ಯವಿಲ್ಲ.", correct: true, feedback: "ಉತ್ತಮ ನಿರ್ಧಾರ! ವೈ-ಫೈ ಅಥವಾ ಫೋನ್‌ಗಾಗಿ ಅಪರಿಚಿತರ ಕಾರು, ಡೇರೆ ಅಥವಾ ಕೊಠಡಿಯೊಳಗೆ ಹೋಗಬೇಡಿ." },
      { text: "ಸೂಪರ್! ನನಗೆ ಗೇಮ್ ಸ್ಕೋರ್ ಅಪ್‌ಲೋಡ್ ಮಾಡಬೇಕಿತ್ತು, ಒಳಗೆ ಬರುವೆ.", correct: false, feedback: "⚠️ ಅಪಾಯ! ಉಚಿತ ಇಂಟರ್ನೆಟ್‌ಗಾಗಿಯೂ ಅಪರಿಚಿತರ ಖಾಸಗಿ ಜಾಗಕ್ಕೆ (ಕಾರು/ಡೇರೆ) ಹೋಗಬೇಡಿ." }
    ]
  },
  {
    dialogue: "ಹೇ! ನಾನು ವೃತ್ತಿಪರ ಛಾಯಾಗ್ರಾಹಕ. ನೀವು ನೋಡಲು ಸ್ಟಾರ್ ತರಹ ಇದ್ದೀರಾ! ನನ್ನ ವ್ಯಾನ್ ಬಳಿ ಬನ್ನಿ, ಫೋಟೋಶೂಟ್ ಮಾಡುವೆ.",
    options: [
      { text: "ತಕ್ಷಣ ನಿರಾಕರಿಸಿ ಹಿರಿಯರಿಗೆ ತಿಳಿಸಿ. ಅಪರಿಚಿತರೊಂದಿಗೆ ಒಂಟಿ ಜಾಗಕ್ಕೆ ಹೋಗಬೇಡಿ.", correct: true, feedback: "ಬುದ್ಧಿವಂತಿಕೆ! ಅಪರಿಚಿತರು ನಿಮ್ಮ ಫೋಟೋ ತೆಗೆದುಕೊಳ್ಳಲು ಬಿಡಬೇಡಿ ಮತ್ತು ಅವರ ವಾಹನಗಳ ಬಳಿ ಹೋಗಬೇಡಿ." },
      { text: "ನನಗೆ ಪ್ರಸಿದ್ಧನಾಗಲು ಇಷ್ಟ! ವ್ಯಾನ್‌ನಲ್ಲಿ ಫೋಟೋಶೂಟ್ ಮಾಡಿಸೋಣ.", correct: false, feedback: "⚠️ ಅಪಾಯ! ಫೋಟೋ ಅಥವಾ ಪ್ರಸಿದ್ಧಿಯ ಆಸೆಗೆ ಬಿದ್ದು ಅಪರಿಚಿತರ ವ್ಯಾನ್ ಒಳಗೆ ಹೋಗಬೇಡಿ." }
    ]
  },
  {
    dialogue: "ಹೇ, ಉಚಿತ ಐಸ್‌ಕ್ರೀಮ್ ಹಂಚಲು ನನಗೆ ಸಹಾಯ ಬೇಕು. ವ್ಯಾನ್‌ನಲ್ಲಿರುವ ಬಾಕ್ಸ್ ಎತ್ತಲು ಸಹಾಯ ಮಾಡಿದರೆ ಮೂರು ಐಸ್‌ಕ್ರೀಮ್ ಉಚಿತ ನೀಡುವೆ!",
    options: [
      { text: "ನಿರಾಕರಿಸಿ ತಕ್ಷಣ ಪೋಷಕರು ಅಥವಾ ಶಿಕ್ಷಕರನ್ನು ಹುಡುಕಿ.", correct: true, feedback: "ಉತ್ತಮ ನಿರ್ಧಾರ! ಹಿರಿಯರು ಮಕ್ಕಳ ಹತ್ತಿರ ಭಾರವಾದ ಕೆಲಸಕ್ಕೆ ಸಹಾಯ ಕೇಳುವುದಿಲ್ಲ ಮತ್ತು ವಾಹನದ ಒಳಗೆ ಕರೆಯುವುದಿಲ್ಲ." },
      { text: "ನನಗೆ ಐಸ್‌ಕ್ರೀಮ್ ಮತ್ತು ಸಹಾಯ ಮಾಡುವುದು ಇಷ್ಟ! ಸಹಾಯ ಮಾಡುವೆ.", correct: false, feedback: "⚠️ ಅಪಾಯ! ಅಪರಿಚಿತರ ವಾಹನದ ಒಳಗೆ ಹೋಗಿ ಸಹಾಯ ಮಾಡಲು ಒಪ್ಪಬೇಡಿ. ಶಿಕ್ಷಕರಿಗೆ ತಿಳಿಸಿ." }
    ]
  }
];

window.setLanguage = function(lang) {
  localStorage.setItem('nyaaysetu_lang', lang);
  if (lang === 'hindi') {
    window.activeRightsData = rightsData_hi;
    window.activeIslandsData = ISLANDS_DATA_hi;
    window.activeStrangerQuestions = STRANGER_QUESTIONS_hi;
  } else if (lang === 'kannada') {
    window.activeRightsData = rightsData_kn;
    window.activeIslandsData = ISLANDS_DATA_kn;
    window.activeStrangerQuestions = STRANGER_QUESTIONS_kn;
  } else {
    window.activeRightsData = rightsData;
    window.activeIslandsData = ISLANDS_DATA;
    window.activeStrangerQuestions = STRANGER_QUESTIONS;
  }
};

window.setLanguage(localStorage.getItem('nyaaysetu_lang') || 'english');

