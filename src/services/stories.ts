export interface StoryData {
  title: string;
  storyText: string;
  images: string[];
}

function getEmojiImg(emoji: string, c1: string, c2: string): string {
  const svg = `<svg width="800" height="600" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${c1}" />
        <stop offset="100%" stop-color="${c2}" />
      </linearGradient>
    </defs>
    <rect width="100%" height="100%" fill="url(#g)"/>
    <text x="50%" y="50%" font-size="250" text-anchor="middle" dominant-baseline="central">${emoji}</text>
  </svg>`;
  return `data:image/svg+xml;base64,${btoa(unescape(encodeURIComponent(svg)))}`;
}

export async function getStory(themeId: string, language: string): Promise<StoryData> {
  return STATIC_STORIES[themeId]?.[language] || STATIC_STORIES['krishna']['en'];
}

const STATIC_STORIES: Record<string, Record<string, StoryData>> = {
  krishna: {
    en: {
      title: "Little Krishna's Butter",
      storyText: "Hello Roohi! Today we are going to hear a wonderful story about Little baby Krishna.\n\nLittle Krishna loved his friends, but he loved fresh butter even more! One day, his mother kept fresh butter in a clay pot high up on the ceiling. Krishna giggled and called his friends.\n\nThey made a small human pyramid, and little Krishna climbed up carefully to grab the butter. 'Yum! This is so creamy,' he thought.\n\nHe shared it with all his friends, and even a little monkey who was watching. Roohi, isn't it nice to share sweet things?\n\nGood night and Jai Shree Krishna, Roohi.",
      images: [
        getEmojiImg("🍯", "#fef08a", "#fde047"),
        getEmojiImg("🪈", "#bfdbfe", "#93c5fd")
      ]
    },
    hi: {
      title: "नन्हे कृष्णा का माखन",
      storyText: "नमस्ते रूही! आज हम नन्हे लाला कृष्णा की एक प्यारी कहानी सुनेंगे।\n\nबाल कृष्ण को अपने दोस्तों से बहुत प्यार था, लेकिन उन्हें माखन सबसे ज्यादा पसंद था! एक दिन, उनकी माँ यशोदा ने मिट्टी के बर्तन में ताजा माखन बहुत ऊँचाई पर रख दिया।\n\nकान्हा मुस्कुराये और उन्होंने अपने दोस्तों को बुलाया। सबने मिलकर एक छोटी सी पिरामिड बनाई, और नन्हें कान्हा उस पर चढ़कर माखन तक पहुँच गए। 'वाह! यह कितना स्वादिष्ट है,' उन्होंने सोचा।\n\nकान्हा ने माखन अपने सभी दोस्तों को खिलाया। रूही, मिल-बांट कर खाना बहुत अच्छी बात है ना?\n\nशुभ रात्रि और जय श्री कृष्ण, रूही।",
      images: [
        getEmojiImg("🍯", "#fef08a", "#fde047"),
        getEmojiImg("🪈", "#bfdbfe", "#93c5fd")
      ]
    },
    gu: {
      title: "નાના કૃષ્ણનું માખણ",
      storyText: "નમસ્તે રૂહી! આજે આપણે નાના લાલા કૃષ્ણની એક સુંદર વાર્તા સાંભળીશું.\n\nબાળ કૃષ્ણને તેમના મિત્રો ખૂબ ગમતા, પણ તેમને માખણ સૌથી વધારે પસંદ હતું! એક દિવસ, તેમના માતા યશોદાએ માટીના વાસણમાં તાજું માખણ ખૂબ ઊંચે મૂકી દીધું.\n\nકાનુડો હસ્યો અને તેણે પોતાના મિત્રોને બોલાવ્યા. બધાએ ભેગા થઈને એક નાનો પિરામિડ બનાવ્યો, અને નાના કૃષ્ણ ધીમેથી માખણ સુધી પહોંચી ગયા. 'વાહ! આ બહુ મીઠું છે,' તેમણે વિચાર્યું.\n\nકાનાએ તે માખણ પોતાના બધા મિત્રોને વહેંચ્યું. રૂહી, વહેંચીને ખાવું એ બહુ સારી વાત છે ને?\n\nશુભ રાત્રિ અને જય શ્રી કૃષ્ણ, રૂહી.",
      images: [
        getEmojiImg("🍯", "#fef08a", "#fde047"),
        getEmojiImg("🪈", "#bfdbfe", "#93c5fd")
      ]
    }
  },
  monkey: {
    en: {
      title: "The Wise Monkey",
      storyText: "Hello Roohi! Today we are going to hear a wonderful story about a wise monkey.\n\nIn a lush green forest, there was a large Jamun tree near a river. A friendly monkey lived there. Every day, the monkey ate sweet purple berries.\n\nOne day, a little crocodile came to the riverbank. 'Hello, my name is Crocodile. I am very hungry,' he said.\n\nThe monkey smiled and threw some yummy berries down to him. They became best friends. Roohi, kindness always makes the best friends!\n\nGood night and Jai Shree Krishna, Roohi.",
      images: [
        getEmojiImg("🐒", "#bbf7d0", "#86efac"),
        getEmojiImg("🍇", "#e9d5ff", "#d8b4fe")
      ]
    },
    hi: {
      title: "समझदार बंदर",
      storyText: "नमस्ते रूही! आज हम एक समझदार बंदर की एक प्यारी कहानी सुनेंगे।\n\nएक हरे-भरे जंगल में नदी के किनारे जामुन का एक बड़ा पेड़ था। वहाँ एक प्यारा बंदर रहता था। रोज़ बंदर मीठे-मीठे जामुन खाता था।\n\nएक दिन नदी के किनारे एक छोटा मगरमच्छ आया। 'नमस्ते, मेरा नाम मगरमच्छ है। मुझे बहुत भूख लगी है,' उसने कहा।\n\nबंदर ने मुस्कुराकर उसे मीठे जामुन दिए। वो दोनों बहुत अच्छे दोस्त बन गए। रूही, दयालु होने से हमेशा अच्छे दोस्त बनते हैं!\n\nशुभ रात्रि और जय श्री कृष्ण, रूही।",
      images: [
        getEmojiImg("🐒", "#bbf7d0", "#86efac"),
        getEmojiImg("🍇", "#e9d5ff", "#d8b4fe")
      ]
    },
    gu: {
      title: "સમજદાર વાંદરો",
      storyText: "નમસ્તે રૂહી! આજે આપણે એક સમજદાર વાંદરાની એક સુંદર વાર્તા સાંભળીશું.\n\nએક લીલાછમ જંગલમાં નદીના કિનારે જાંબુનું એક મોટું ઝાડ હતું. ત્યાં એક સારો વાંદરો રહેતો હતો. દરરોજ વાંદરો મીઠા જાંબુ ખાતો હતો.\n\nએક દિવસ નદી કિનારે એક નાનો મગર આવ્યો. 'નમસ્તે, મારું નામ મગર છે. મને બહુ ભૂખ લાગી છે,' તેણે કહ્યું.\n\nવાંદરાએ હસીને તેને મીઠા જાંબુ આપ્યા. તે બંને બહુ સારા મિત્રો બની ગયા. રૂહી, મદદ કરવાથી હંમેશા સારા મિત્રો બને છે!\n\nશુભ રાત્રિ અને જય શ્રી કૃષ્ણ, રૂહી.",
      images: [
        getEmojiImg("🐒", "#bbf7d0", "#86efac"),
        getEmojiImg("🍇", "#e9d5ff", "#d8b4fe")
      ]
    }
  },
  elephant: {
    en: {
      title: "Appu the Friendly Elephant",
      storyText: "Hello Roohi! Today we are going to hear a wonderful story about a friendly elephant.\n\nAppu the elephant had big floppy ears and a long trunk. He loved to walk in the forest.\n\nOne hot day, all the small animals felt very thirsty. The little birds and bunnies were sad.\n\nAppu smiled and went to the river. He filled his long trunk with cool water and sprayed it everywhere like a fountain! All the animals cheered.\n\nRoohi, wasn't that very kind of Appu?\n\nGood night and Jai Shree Krishna, Roohi.",
      images: [
        getEmojiImg("🐘", "#bae6fd", "#7dd3fc"),
        getEmojiImg("💦", "#93c5fd", "#60a5fa")
      ]
    },
    hi: {
      title: "अप्पू प्यारा हाथी",
      storyText: "नमस्ते रूही! आज हम एक प्यारे हाथी की एक अद्भुत कहानी सुनेंगे।\n\nअप्पू हाथी के बड़े-बड़े कान और एक लंबी सूंड थी। उसे जंगल में घूमना बहुत पसंद था।\n\nएक दिन बहुत गर्मी थी, सभी छोटे जानवरों को बहुत प्यास लगी थी। छोटी चिड़ियां और खरगोश उदास थे।\n\nअप्पू मुस्कुराया और नदी की तरफ गया। उसने अपनी लंबी सूंड में ठंडा पानी भरा और एक फव्वारे की तरह सब पर छिड़क दिया! सभी जानवर खुशी से झूम उठे।\n\nरूही, अप्पू ने कितनी अच्छी मदद की ना?\n\nशुभ रात्रि और जय श्री कृष्ण, रूही।",
      images: [
        getEmojiImg("🐘", "#bae6fd", "#7dd3fc"),
        getEmojiImg("💦", "#93c5fd", "#60a5fa")
      ]
    },
    gu: {
      title: "અપ્પુ દયાળુ હાથી",
      storyText: "નમસ્તે રૂહી! આજે આપણે એક દયાળુ હાથીની એક સરસ વાર્તા સાંભળીશું.\n\nઅપ્પુ હાથીને મોટા કાન અને એક લાંબી સૂંઢ હતી. તેને જંગલમાં ફરવાનું બહુ ગમતું હતું.\n\nએક દિવસે બહુ ગરમી હતી, બધા નાના પ્રાણીઓને બહુ તરસ લાગી હતી. નાના પક્ષીઓ અને સસલા ઉદાસ હતા.\n\nઅપ્પુ હસ્યો અને નદી તરફ ગયો. તેણે પોતાની લાંબી સૂંઢમાં ઠંડુ પાણી ભર્યું અને બધા પર ફુવારાની જેમ છાંટી દીધું! બધા પ્રાણીઓ ખુશ થઈ ગયા.\n\nરૂહી, અપ્પુએ કેટલી સરસ મદદ કરી ને?\n\nશુભ રાત્રિ અને જય શ્રી કૃષ્ણ, રૂહી.",
      images: [
        getEmojiImg("🐘", "#bae6fd", "#7dd3fc"),
        getEmojiImg("💦", "#93c5fd", "#60a5fa")
      ]
    }
  },
  peacock: {
    en: {
      title: "Piku the Dancing Peacock",
      storyText: "Hello Roohi! Today we are going to hear a wonderful story about a beautiful dancing peacock.\n\nDeep in the green jungle, there lived a proud peacock named Piku. He had the most colorful feathers, like painted rainbows.\n\nBut Piku was feeling a little lonely. Suddenly, dark clouds covered the sky and rain started falling.\n\nPiku got so happy that he opened all his feathers and started to dance! Seeing his lovely dance, all the little birds came out to sing and play with him.\n\nRoohi, joy is always wonderful to share.\n\nGood night and Jai Shree Krishna, Roohi.",
      images: [
        getEmojiImg("🦚", "#fbcfe8", "#f9a8d4"),
        getEmojiImg("🌧️", "#ddd6fe", "#c4b5fd")
      ]
    },
    hi: {
      title: "नाचता मोर पीकू",
      storyText: "नमस्ते रूही! आज हम एक सुंदर नाचते मोर की एक प्यारी कहानी सुनेंगे।\n\nहरे-भरे जंगल में पीकू नाम का एक मोर रहता था। उसके पास इन्द्रधनुष जैसे रंग-बिरंगे पंख थे।\n\nलेकिन पीकू थोड़ा अकेला महसूस कर रहा था। तभी आसमान में काले बादल छा गए और बारिश होने लगी।\n\nपीकू इतना खुश हुआ कि उसने अपने सारे पंख फैला दिए और नाचने लगा! उसका सुंदर नाच देखकर सभी छोटे पक्षी बाहर आए और उसके साथ खेलने लगे।\n\nरूही, खुशियां बांटने से दोगुनी हो जाती हैं।\n\nशुभ रात्रि और जय श्री कृष्ण, रूही।",
      images: [
        getEmojiImg("🦚", "#fbcfe8", "#f9a8d4"),
        getEmojiImg("🌧️", "#ddd6fe", "#c4b5fd")
      ]
    },
    gu: {
      title: "નાચતો મોર પીકુ",
      storyText: "નમસ્તે રૂહી! આજે આપણે એક સુંદર નાચતા મોરની એક સરસ વાર્તા સાંભળીશું.\n\nલીલાછમ જંગલમાં પીકુ નામનો એક મોર રહેતો હતો. તેની પાસે મેઘધનુષ જેવા રંગબેરંગી પીંછા હતા.\n\nપણ પીકુ થોડો એકલો અનુભવતો હતો. અચાનક આકાશમાં કાળા વાદળો છવાઈ ગયા અને વરસાદ પડવા લાગ્યો.\n\nપીકુ એટલો ખુશ થયો કે તેણે પોતાના બધા પીંછા ફેલાવી દીધા અને નાચવા લાગ્યો! તેનો આ સુંદર નાચ જોઈને બધા નાના પક્ષીઓ બહાર આવ્યા અને તેની સાથે રમવા લાગ્યા.\n\nરૂહી, ખુશીઓ વહેંચવી બહુ સારી વાત છે ને?\n\nશુભ રાત્રિ અને જય શ્રી કૃષ્ણ, રૂહી.",
      images: [
        getEmojiImg("🦚", "#fbcfe8", "#f9a8d4"),
        getEmojiImg("🌧️", "#ddd6fe", "#c4b5fd")
      ]
    }
  },
  crow: {
    en: {
      title: "The Clever Thirsty Crow",
      storyText: "Hello Roohi! Today we are going to hear a wonderful story about a clever little crow.\n\nOne sunny day, a little crow was very thirsty. He looked everywhere for water. Finally, he found a pot, but the water was all the way at the bottom.\n\nHe couldn't reach it! The little crow thought for a moment. He picked up small pebbles one by one and dropped them into the pot. Plop, plop, plop!\n\nSlowly, the water came up to the top. The crow happily drank the water and flew away.\n\nRoohi, it is always smart to think and try!\n\nGood night and Jai Shree Krishna, Roohi.",
      images: [
        getEmojiImg("🐦‍⬛", "#e2e8f0", "#cbd5e1"),
        getEmojiImg("🏺", "#fed7aa", "#fdba74")
      ]
    },
    hi: {
      title: "समझदार प्यासा कौवा",
      storyText: "नमस्ते रूही! आज हम एक समझदार प्यासे कौवे की एक कहानी सुनेंगे।\n\nएक धूप वाले दिन, एक छोटा कौवा बहुत प्यासा था। उसने पानी के लिए हर जगह देखा। आखिर में, उसे एक मटका मिला, लेकिन पानी एकदम नीचे था।\n\nवह पानी तक नहीं पहुँच पा रहा था! कौवे ने थोड़ा सोचा। उसने एक-एक करके छोटे-छोटे कंकड़ उठाये और बर्तन में डालने लगा। प्लॉप, प्लॉप, प्लॉप!\n\nधीरे-धीरे, पानी ऊपर आ गया। कौवे喂 खुशी-खुशी पानी पिया और उड़ गया।\n\nरूही, हमेशा सोच-समझकर कोशिश करना अच्छी बात है!\n\nशुभ रात्रि और जय श्री कृष्ण, रूही।",
      images: [
        getEmojiImg("🐦‍⬛", "#e2e8f0", "#cbd5e1"),
        getEmojiImg("🏺", "#fed7aa", "#fdba74")
      ]
    },
    gu: {
      title: "સમજદાર તરસ્યો કાગડો",
      storyText: "નમસ્તે રૂહી! આજે આપણે એક સમજદાર તરસ્યા કાગડાની એક વાર્તા સાંભળીશું.\n\nઉનાળાના એક દિવસે, એક નાનો કાગડો બહુ તરસ્યો હતો. તેણે પાણી માટે બધે જ જોયું. છેવટે, તેને એક માટલું મળ્યું, પણ પાણી સાવ નીચે હતું.\n\nતે પાણી સુધી પહોંચી શકતો ન હતો! કાગડાએ થોડું વિચાર્યું. તેણે ધીમે-ધીમે નાના કાંકરા લીધા અને વાસણમાં નાખવા માંડ્યા. પ્લોપ, પ્લોપ, પ્લોપ!\n\nધીમે-ધીમે, પાણી ઉપર આવી ગયું. કાગડાએ ખુશીથી પાણી પીધું અને ઉડી ગયો.\n\nરૂહી, હંમેશા વિચારીને પ્રયત્ન કરવો સારી વાત છે ને!\n\nશુભ રાત્રિ અને જય શ્રી કૃષ્ણ, રૂહી.",
      images: [
        getEmojiImg("🐦‍⬛", "#e2e8f0", "#cbd5e1"),
        getEmojiImg("🏺", "#fed7aa", "#fdba74")
      ]
    }
  },
  ganesha: {
    en: {
      title: "Baby Ganesha's Sweets",
      storyText: "Hello Roohi! Today we are going to hear a sweet story about baby Ganesha.\n\nLittle Ganesha had a big, round tummy because he loved eating sweet modaks! His mother, Maa Parvati, made a big plate of fresh, warm modaks just for him.\n\nGanesha was so happy, he did a cute little dance. Then he saw his tiny mouse friend, Mooshak, looking very hungry. 'Here you go, little friend!' Ganesha said, sharing his sweets.\n\nRoohi, sharing makes everything taste even better!\n\nGood night and Jai Shree Krishna, Roohi.",
      images: [
        getEmojiImg("🐘", "#fed7aa", "#fdba74"),
        getEmojiImg("🥟", "#fef08a", "#fde047")
      ]
    },
    hi: {
      title: "नन्हे गणेश जी के मोदक",
      storyText: "नमस्ते रूही! आज हम नन्हे गणेश जी की एक मीठी कहानी सुनेंगे।\n\nबाल गणेश का पेट बहुत गोल-मटोल था क्योंकि उन्हें मीठे मोदक बहुत पसंद थे! उनकी माँ, देवी पार्वती ने केवल उनके लिए ताज़े और गरम मोदकों की एक बड़ी थाली बनाई।\n\nगणेश जी इतने खुश हुए कि वे खुशी से नाचने लगे। तभी उन्होंने अपने छोटे चूहे दोस्त, मूषक को देखा जो भूखा लग रहा था। 'यह लो, छोटे दोस्त!' गणेश जी ने अपने मोदक शेयर करते हुए कहा।\n\nरूही, मिल-बांट कर खाने से स्वाद और भी बढ़ जाता है!\n\nशुभ रात्रि और जय श्री कृष्ण, रूही।",
      images: [
        getEmojiImg("🐘", "#fed7aa", "#fdba74"),
        getEmojiImg("🥟", "#fef08a", "#fde047")
      ]
    },
    gu: {
      title: "નાના ગણેશજીના મોદક",
      storyText: "નમસ્તે રૂહી! આજે આપણે નાના ગણેશજીની એક મીઠી વાર્તા સાંભળીશું.\n\nનાના ગણેશનું પેટ બહુ ગોળમટોળ હતું કારણ કે તેમને મીઠા મોદક બહુ ભાવતા! તેમના માતા પાર્વતીએ ખાસ તેમના માટે તાજા અને ગરમ મોદકની એક મોટી થાળી બનાવી.\n\nગણેશજી એટલા ખુશ થયા કે તેઓ સુંદર રીતે નાચવા લાગ્યા. પછી તેમણે પોતાના નાના ઉંદર મિત્ર, મૂષકને જોયો જેને ભૂખ લાગી હતી. 'આ લે, નાના મિત્ર!' ગણેશજીએ મોદક વહેંચતા કહ્યું.\n\nરૂહી, વહેંચીને ખાવાથી બધું વધારે મીઠું લાગે છે!\n\nશુભ રાત્રિ અને જય શ્રી કૃષ્ણ, રૂહી.",
      images: [
        getEmojiImg("🐘", "#fed7aa", "#fdba74"),
        getEmojiImg("🥟", "#fef08a", "#fde047")
      ]
    }
  },
  hanuman: {
    en: {
      title: "Baby Hanuman and the Sun",
      storyText: "Hello Roohi! Today we are going to hear a story about a very strong little monkey, Baby Hanuman.\n\nOne morning, baby Hanuman woke up with a grumbling tummy. He looked out the window and saw the bright golden sun in the sky. 'Wow! What a huge, juicy mango!' he thought.\n\nHe was so strong that he took a big leap and flew right into the sky! The sun gently smiled and said, 'I am the sun, little one, not a sweet mango.'\n\nHanuman laughed, flew back home, and ate a basket full of real, juicy mangoes instead. Roohi, wasn't that a funny mistake?\n\nGood night and Jai Shree Krishna, Roohi.",
      images: [
        getEmojiImg("🐒", "#fca5a5", "#f87171"),
        getEmojiImg("☀️", "#fef08a", "#fde047")
      ]
    },
    hi: {
      title: "बाल हनुमान और सूरज",
      storyText: "नमस्ते रूही! आज हम एक बहुत ताकतवर नन्हे वानर, बाल हनुमान की कहानी सुनेंगे।\n\nएक सुबह, नन्हे हनुमान बहुत भूखे उठे। उन्होंने खिड़की से बाहर देखा और आसमान में चमकता हुआ सुनहरा सूरज देखा। 'वाह! कितना बड़ा और रसदार आम है!' उन्होंने सोचा।\n\nवे इतने ताकतवर थे कि उन्होंने एक लंबी छलांग लगाई और आसमान में उड़ने लगे! सूरज ने प्यार से मुस्कुरा कर कहा, 'मैं सूरज हूँ, नन्हे दोस्त, कोई मीठा आम नहीं।'\n\nहनुमान जी जोर से हँसे, घर वापस आए और टोकरी भर कर असली मीठे आम खाए। रूही, यह कितनी मजेदार बात थी ना?\n\nशुभ रात्रि और जय श्री कृष्ण, रूही।",
      images: [
        getEmojiImg("🐒", "#fca5a5", "#f87171"),
        getEmojiImg("☀️", "#fef08a", "#fde047")
      ]
    },
    gu: {
      title: "બાળ હનુમાન અને સુરજ",
      storyText: "નમસ્તે રૂહી! આજે આપણે એક બહુ તાકાતવર વાનર, બાળ હનુમાનની વાર્તા સાંભળીશું.\n\nએક સવારે, નાના હનુમાન બહુ ભૂખ્યા ઉઠ્યા. તેમણે બારીની બહાર જોયું તો આકાશમાં ચમકતો સોનેરી સુરજ દેખાયો. 'વાહ! કેટલી મોટી અને રસદાર કેરી છે!' તેમણે વિચાર્યું.\n\nતેઓ એટલા તાકાતવર હતા કે તેમણે એક મોટો કૂદકો માર્યો અને આકાશમાં ઉડવા લાગ્યા! સુરજદાદાએ હસીને કહ્યું, 'હું સુરજ છું, નાના મિત્ર, કોઈ મીઠી કેરી નથી.'\n\nહનુમાનજી જોરથી હસ્યા, ઘરે પાછા આવ્યા અને ટોપલી ભરીને અસલી મીઠી કેરી ખાધી. રૂહી, આ કેટલી મજેદાર વાત હતી ને?\n\nશુભ રાત્રિ અને જય શ્રી કૃષ્ણ, રૂહી.",
      images: [
        getEmojiImg("🐒", "#fca5a5", "#f87171"),
        getEmojiImg("☀️", "#fef08a", "#fde047")
      ]
    }
  },
  flute: {
    en: {
      title: "Krishna's Magic Flute",
      storyText: "Hello Roohi! Today we are going to hear a lovely story about Little Krishna and his magical flute.\n\nEvery afternoon, Krishna would go to the green forest with his little cows. He loved playing his beautiful bamboo flute. The music was so sweet that magic happened!\n\nThe peacocks opened their colorful feathers and danced. The little bunnies hopped near his feet, and the cows listened quietly.\n\nEveryone felt so happy and peaceful listening to his song. Roohi, sweet music can fill our hearts with so much joy!\n\nGood night and Jai Shree Krishna, Roohi.",
      images: [
        getEmojiImg("🪈", "#99f6e4", "#5eead4"),
        getEmojiImg("🐄", "#e2e8f0", "#cbd5e1")
      ]
    },
    hi: {
      title: "कान्हा की जादुई बांसुरी",
      storyText: "नमस्ते रूही! आज हम नन्हे कान्हा और उनकी जादुई बांसुरी की एक बहुत प्यारी कहानी सुनेंगे।\n\nहर दोपहर, कान्हा अपनी छोटी गायों के साथ हरे-भरे जंगल में जाते थे। उन्हें अपनी बांसुरी बजाना बहुत पसंद था। संगीत इतना मीठा था कि जादू हो जाता था!\n\nमोरों ने अपने रंग-बिरंगे पंख फैला लिए और नाचने लगे। छोटे खरगोश उनके पैरों के पास फुदकने लगे, और गायें शांति से सुनने लगीं।\n\nकान्हा का गीत सुनकर सबको बहुत खुशी और शांति मिली। रूही, मीठा संगीत हमारे दिलों को कितनी खुशी से भर देता है!\n\nशुभ रात्रि और जय श्री कृष्ण, रूही।",
      images: [
        getEmojiImg("🪈", "#99f6e4", "#5eead4"),
        getEmojiImg("🐄", "#e2e8f0", "#cbd5e1")
      ]
    },
    gu: {
      title: "કાન્હાની જાદુઈ વાંસળી",
      storyText: "નમસ્તે રૂહી! આજે આપણે નાના કાન્હા અને તેમની જાદુઈ વાંસળીની એક બહુ સુંદર વાર્તા સાંભળીશું.\n\nરોજ બપોરે, કાન્હા પોતાની નાની ગાયો સાથે લીલાછમ જંગલમાં જતા હતા. તેમને વાંસળી વગાડવી બહુ ગમતી. સંગીત એટલું મીઠું હતું કે જાણે જાદુ થઈ જતો!\n\nમોરોએ પોતાના રંગબેરંગી પીંછા ફેલાવી દીધા અને નાચવા લાગ્યા. નાના સસલા તેમના પગ પાસે કૂદવા લાગ્યા, અને ગાયો શાંતિથી સાંભળવા લાગી.\n\nકાન્હાનું ગીત સાંભળીને બધાને બહુ ખુશી અને શાંતિ મળી. રૂહી, સંગીત આપણા હૃદયને કેટલી ખુશીથી ભરી દે છે!\n\nશુભ રાત્રિ અને જય શ્રી કૃષ્ણ, રૂહી.",
      images: [
        getEmojiImg("🪈", "#99f6e4", "#5eead4"),
        getEmojiImg("🐄", "#e2e8f0", "#cbd5e1")
      ]
    }
  }
};
