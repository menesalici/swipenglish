import type { ThemeSource } from './school.ts'

/**
 * 5. sınıfın sekiz teması. Kelimeler MEB programındaki liste ve ders kitabının sözlüğüdür; cards.ts içindeki kartları id ile çağırır;
 * kalıplar phrases.ts içindeki bir durumdur. Cümleleri ve yazılı sorularını biz yazdık.
 */
export const grade5: Record<number, ThemeSource> = {
  1: {
    title: 'School Life',
    about: 'Okul, kulüpler, ülkeler',
    words: 'department gate noise uniform lab sports-field secretary coach assistant shouting conference-hall canteen library notice-board administration-department fight drama-club maths-club technology-club environment-club art-club music-club sports-club chess-club science-club film-club ballet-club folk-dance-club organise solve arrange turkiye azerbaijan kazakhstan kyrgyzstan uzbekistan turkmenistan northern-cyprus usa uk canada australia france italy spain argentina brazil china japan mexico russia south-korea country greece scotland thailand headmaster rule obey respect protect law safe school-club science-lab national-day art-exhibition fountain high-heels chew-gum species utterance',
    talk: 'okulda',
    grammar: [
      {
        name: 'am / is / are',
        examples: [['I *am* from Türkiye.', 'Ben Türkiye’denim.'], ['She *is* in the chess club.', 'O satranç kulübünde.']],
        rule: 'I ile am; he, she, it ve tek kişiyle is; you, we, they ile are kullanılır.',
        order: [['They are in the music club.', 'is'], ['My teacher is in the library.', 'are']],
      },
      {
        name: 'mustn’t / can’t',
        examples: [['You *mustn’t* run in the classroom.', 'Sınıfta koşmamalısın.'], ['You *can’t* eat in the library.', 'Kütüphanede yemek yiyemezsin.']],
        rule: 'İkisi de yasak anlatır. Arkasından fiil yalın gelir: mustn’t run.',
        order: [['You mustn’t shout in the library.', 'shouting'], ['We can’t fight at school.', 'to']],
      },
      {
        name: 'like + -ing',
        examples: [['Do you *like reading* books?', 'Kitap okumayı sever misin?'], ['I *like playing* chess.', 'Satranç oynamayı severim.']],
        rule: 'Neyi yapmayı sevdiğini söylerken like’tan sonraki fiil -ing alır: reading, playing.',
        order: [['Do you like drawing pictures?', 'draw'], ['I like learning new words.', 'learn']],
      },
      {
        name: 'a / an / the',
        examples: [['Aylin is *a* student in *an* art club.', 'Aylin bir resim kulübünde öğrenci.'], ['*The* coach is in *the* gym.', 'Antrenör spor salonunda.']],
        rule: 'Herhangi bir şey için a; kelime a, e, i, o, u sesiyle başlıyorsa an. Hangisi olduğu belliyse the.',
        order: [['There is an assistant at the gate.', 'a'], ['He is a student at this school.', 'an']],
      },
    ],
    exam: {
      title: 'Blue Lake School',
      text: [
        'Hello! My name is Elif and I’m from Türkiye. I’m a student at Blue Lake School. There are students from ten countries here. My best friend Kenji is from Japan.',
        'Our school has got a big library, a science lab and a sports field. I’m in the music club, but Kenji is in the chess club because he likes solving problems. We mustn’t run in the corridors and we can’t eat in the library.',
      ],
      questions: [
        { skill: 'Okuma', points: 15, ask: 'Where is Kenji from?', needs: [/japan/i], sample: 'He is from Japan.' },
        { skill: 'Okuma', points: 15, ask: 'Why is Kenji in the chess club?', needs: [/solv/i, /problem/i], sample: 'Because he likes solving problems.' },
        { skill: 'Kelime', points: 15, ask: 'We buy food and eat lunch here at school. Which place is it?', needs: [/canteen/i], sample: 'It is the canteen.' },
        { skill: 'Gramer', points: 15, ask: 'Look at the table. Where are they from? Write two sentences.', long: true, table: [['Name', 'Country'], ['Ayşe', 'Türkiye'], ['Pedro', 'Spain']], needs: [/ay[sş]e.*(\bis|.s) from t[uü]rk/i, /pedro.*(\bis|.s) from spain/i], sample: 'Ayşe is from Türkiye. Pedro is from Spain.' },
        { skill: 'Gramer', points: 15, ask: 'Write two rules for your school. Use “mustn’t” and “can’t”.', long: true, needs: [/\bmustn.?t\b|\bmust not\b/i, /\bcan.?t\b|\bcannot\b/i], sample: 'You mustn’t run in the corridor. You can’t shout in the library.' },
        {
          skill: 'Yazma', points: 25, long: true,
          ask: 'Write an e-mail to a new friend (4–5 sentences). Who are you? Where are you from? What is your favourite school club? What do you like doing?',
          sample: 'Hi! My name is Deniz and I’m from Türkiye. I’m a student in year 5. My favourite school club is the film club. I like watching films and taking photos. What about you?',
          checklist: ['En az 4 cümle yazdım', 'Adımı ve ülkemi yazdım', 'Kulübümü yazdım', 'like + -ing kullandım', 'Büyük harf ve noktalara baktım'],
        },
      ],
    },
  },
  2: {
    title: 'Classroom Life',
    about: 'Sınıf, dersler, günler, saat',
    words: 'rubbish attention running careful shout smile raise-a-hand follow borrow lend tidy leave forget bring hang hold-on quietly loudly carefully slowly maths turkish science social-studies foreign-language english religion-and-morals art music pe it drama timetable day week weekday weekend morning afternoon noon break lunch double-lessons start finish rubbish-bin board poster seat bookshelf rubber dictionary board-marker pencil-case material sheet notebook desk monday tuesday wednesday thursday friday saturday sunday half-past past-time oclock quarter minute crayon glue scissors ruler school-bag smart-board elective-lesson teamwork wrestling horseback-riding horseback-javelin',
    talk: 'sinifta',
    grammar: [
      {
        name: 'What time …?',
        examples: [['*What time* is it?', 'Saat kaç?'], ['*What time does* the lesson start?', 'Ders saat kaçta başlıyor?']],
        rule: 'Saati sorarken What time is it? Bir şeyin saatini sorarken What time does … start?',
        order: [['What time does the film start?', 'starts'], ['It starts at half past nine.', 'start']],
      },
      {
        name: 'There is / There are',
        examples: [['*There is* a dictionary on the desk.', 'Sıranın üstünde bir sözlük var.'], ['*There are* thirty students in my class.', 'Sınıfımda otuz öğrenci var.']],
        rule: '“Var” derken bir tane için there is, birden çok için there are. Soruda yer değişir: Is there …?',
        order: [['There are two posters on the wall.', 'is'], ['Is there a Maths lesson today?', 'are']],
      },
      {
        name: 'me / you / him / her',
        examples: [['Can you help *me*?', 'Bana yardım eder misin?'], ['Ask *her* the question.', 'Soruyu ona sor.']],
        rule: 'İşten etkilenen kişi için I yerine me, he yerine him, she yerine her, we yerine us, they yerine them.',
        order: [['Can you give me your rubber?', 'she'], ['Our teacher always helps us.', 'we']],
      },
      {
        name: 'have / don’t have',
        examples: [['We *have* Art every Monday.', 'Her pazartesi resim dersimiz var.'], ['We *don’t have* Maths on Friday.', 'Cuma günü matematiğimiz yok.']],
        rule: 'Derslerimizi have ile söyleriz. “Yok” için don’t have; he, she, it ile doesn’t have.',
        order: [['We have English every Tuesday.', 'has'], ['They don’t have lessons at weekends.', 'doesn’t']],
      },
    ],
    exam: {
      title: 'A Day in Class 5/B',
      text: [
        'Hi! I’m Kerem. I’m in class 5/B and there are twenty-eight students in my class. Our first lesson starts at half past eight. On Wednesday we have double Art lessons in the morning. I love drawing, so Wednesday is my favourite day.',
        'We have lunch at noon. After lunch we have PE. We raise a hand before we speak and we tidy our desks before we leave.',
      ],
      questions: [
        { skill: 'Okuma', points: 15, ask: 'How many students are there in Kerem’s class?', needs: [/twenty.?eight|\b28\b/i], sample: 'There are twenty-eight students.' },
        { skill: 'Okuma', points: 15, ask: 'Why is Wednesday Kerem’s favourite day?', needs: [/draw|\bart\b/i], sample: 'Because he has Art and he loves drawing.' },
        { skill: 'Kelime', points: 15, ask: 'You throw rubbish in it. There is one in every classroom. What is it?', needs: [/\bbin\b/i], sample: 'It is a rubbish bin.' },
        { skill: 'Gramer', points: 15, ask: 'Look at the table. What time does the Science lesson start? Write a full sentence.', table: [['Lesson', 'Time'], ['Maths', '08:30'], ['Science', '10:15'], ['Music', '13:00']], needs: [/starts at/i, /quarter past ten|10[:.]15|ten fifteen/i], sample: 'The Science lesson starts at quarter past ten.' },
        { skill: 'Gramer', points: 15, ask: 'What is there in your classroom? Write two sentences. Use “There is” and “There are”.', long: true, needs: [/there is|there.s/i, /there are/i], sample: 'There is a board on the wall. There are twenty desks in my classroom.' },
        {
          skill: 'Yazma', points: 25, long: true,
          ask: 'Write 4–5 sentences about your school day. What time does it start? Which lessons do you have? What is your favourite lesson? Why?',
          sample: 'My school day starts at half past eight. I have Turkish and Maths in the morning. We have lunch at twelve o’clock. My favourite lesson is Science because I like doing experiments. I leave school at quarter past three.',
          checklist: ['En az 4 cümle yazdım', 'Saat yazdım', 'En az iki ders yazdım', 'because ile nedenini söyledim', 'Büyük harf ve noktalara baktım'],
        },
      ],
    },
  },
  3: {
    title: 'Personal Life',
    about: 'Vücut, giysiler, günlük işler',
    words: [
      {
        name: 'Vücut ve dış görünüş', color: 'orange',
        parts: [
          { id: 'vucut', name: 'Vücudum', icon: 'flexed-biceps', words: 'head hair face eye nose tooth teeth neck body arm hand finger leg foot' },
          { id: 'gorunus', name: 'Dış görünüş', icon: 'person-curly-hair', words: 'tall short medium-height height average thin curly straight wavy round oval square-shape' },
        ],
      },
      {
        name: 'Giysiler', color: 'pink',
        parts: [
          { id: 'giysiler', name: 'Giysiler', icon: 't-shirt', words: 't-shirt shirt jumper jacket coat raincoat dress skirt trousers jeans shorts sock shoes boots' },
          { id: 'aksesuarlar', name: 'Aksesuarlar', icon: 'womans-hat', words: 'accessories hat cap scarf headscarf gloves glasses sunglasses belt bow umbrella' },
          { id: 'canta-taki', name: 'Çanta, takı ve kumaş', icon: 'handbag', words: 'bag handbag backpack watch ring earrings necklace silver fabric cotton silk wool recycled' },
          { id: 'nasil-bir-giysi', name: 'Nasıl bir giysi?', icon: 'smiling-face-with-sunglasses', words: 'comfortable loose thick dark light-colour different ordinary fancy cool trendy stylish fashionable' },
          { id: 'giyim-moda', name: 'Giyim ve moda', icon: 'dress', words: 'clothing casual-clothes outfit costume fashion fashion-show wear try-on own create' },
        ],
      },
      {
        name: 'Günlük işler', color: 'teal',
        parts: [
          { id: 'evde', name: 'Evde', icon: 'open-book', words: 'read book magazine draw music watch-verb computer video-game smile fairy' },
          { id: 'disarida', name: 'Dışarıda', icon: 'world-map', words: 'go-out go-shopping travel map path find adventure adventurer' },
          { id: 'ne-siklikla', name: 'Ne zaman, ne sıklıkla?', icon: 'maple-leaf', words: 'always sometimes rarely never daily general spring summer autumn winter' },
        ],
      },
    ],
    talk: 'giyim',
    grammar: [
      {
        name: 'wear / wears',
        examples: [['I *wear* jeans at weekends.', 'Hafta sonları kot pantolon giyerim.'], ['She *wears* a blue coat in winter.', 'O kışın mavi bir palto giyer.']],
        rule: 'Her zaman yaptığımız işlerde he, she, it ile fiil -s alır: wears, reads, goes.',
        order: [['My brother wears a cap every day.', 'wear'], ['They read magazines at the weekend.', 'reads']],
      },
      {
        name: 'always / never',
        examples: [['He *always* wears comfortable shoes.', 'O her zaman rahat ayakkabı giyer.'], ['I *never* go out without my watch.', 'Saatim olmadan asla dışarı çıkmam.']],
        rule: 'always (her zaman), usually (genelde), sometimes (bazen), rarely (nadiren), never (asla) fiilden önce gelir.',
        order: [['She always wears a scarf in winter.', 'wear'], ['We rarely go shopping on Monday.', 'goes']],
      },
      {
        name: 'doesn’t she? / don’t you?',
        examples: [['She likes hats, *doesn’t she?*', 'Şapkaları sever, değil mi?'], ['You don’t play chess, *do you?*', 'Satranç oynamazsın, değil mi?']],
        rule: '“Değil mi?” demek için cümle olumluysa sona olumsuz, olumsuzsa sona olumlu soru eklenir.',
        order: [['He reads a lot, doesn’t he?', 'don’t'], ['You like music, don’t you?', 'doesn’t']],
      },
      {
        name: 'my / your / his / her',
        examples: [['This is *my* bag and that is *her* bag.', 'Bu benim çantam, o da onun çantası.'], ['*Their* shoes are new.', 'Onların ayakkabıları yeni.']],
        rule: 'I: my, you: your, he: his, she: her, it: its, we: our, they: their. Arkasından eşya gelir.',
        order: [['Emre loves his new jacket.', 'he'], ['We hang our coats here.', 'we’re']],
      },
    ],
    reading: {
      title: 'The Yellow Raincoat',
      text: [
        'Defne is twelve years old. She is of medium height and she has got short, straight hair. She always wears her yellow raincoat, in winter and in summer! It is old and very big, but it is comfortable.',
        'Every day after school, Defne goes out with her dog, Limon. They walk on a path near the river. There is a map, a book and a sandwich in her backpack. She sometimes draws the birds there. She never plays video games on sunny days.',
        'Her brother Kaan is very different. He loves fashion and he usually wears trendy jackets and sunglasses. “You look like a banana!” he says. But Kaan hasn’t got a raincoat. On rainy days he smiles and asks, “Can I wear your raincoat, please?”',
      ],
      items: [
        { say: 'Defne has got long, wavy hair.', proof: 'she has got short, straight hair.', fix: { sample: 'Defne has got short, straight hair.', needs: /short.*straight|straight.*short/i } },
        { say: 'Defne wears her raincoat in summer.', proof: 'She always wears her yellow raincoat, in winter and in summer!' },
        { say: 'Defne and her dog walk near the river.', proof: 'They walk on a path near the river.' },
        { say: 'There is a computer in Defne’s backpack.', proof: 'There is a map, a book and a sandwich in her backpack.', fix: { sample: 'There is a map in Defne’s backpack.', needs: /\b(map|book|sandwich)\b/i } },
        { say: 'Defne always plays video games on sunny days.', proof: 'She never plays video games on sunny days.', fix: { sample: 'Defne never plays video games on sunny days.', needs: /\bnever plays?\b|does(n.?t| not) play/i } },
        { say: 'Kaan likes trendy clothes.', proof: 'He loves fashion and he usually wears trendy jackets and sunglasses.' },
      ],
    },
    exam: {
      title: 'My Cousin Ada',
      text: [
        'This is my cousin Ada. She is tall and she has got long, wavy hair and brown eyes. She loves fashion, but she never wears fancy clothes at school. She usually wears jeans, a T-shirt and comfortable shoes.',
        'In winter she always wears the red scarf from our grandma. At weekends Ada draws new outfits in her notebook. She wants to have a fashion show one day.',
      ],
      questions: [
        { skill: 'Okuma', points: 15, ask: 'What does Ada usually wear at school?', needs: [/jeans/i, /shirt/i, /shoes/i], sample: 'She usually wears jeans, a T-shirt and comfortable shoes.' },
        { skill: 'Okuma', points: 15, ask: 'What does Ada do at weekends?', needs: [/draw/i, /outfit|cloth/i], sample: 'She draws new outfits in her notebook.' },
        { skill: 'Kelime', points: 15, ask: 'It’s cold outside. You wear them on your hands. What are they?', needs: [/gloves/i], sample: 'They are gloves.' },
        { skill: 'Gramer', points: 15, ask: 'Look at the table. Write two sentences about Can. Use “always” and “never”.', long: true, table: [['Can', 'How often?'], ['wear a hat', 'always'], ['read magazines', 'never']], needs: [/always wears/i, /never reads/i], sample: 'Can always wears a hat. He never reads magazines.' },
        { skill: 'Gramer', points: 15, ask: 'Complete the sentence: “She wears glasses, … ?”', needs: [/doesn.?t she/i], sample: 'She wears glasses, doesn’t she?' },
        {
          skill: 'Yazma', points: 25, long: true,
          ask: 'Write 4–5 sentences about a friend or someone in your family. What does this person look like? What does this person usually wear? What does this person do every day?',
          sample: 'My best friend is Mert. He is tall and thin and he has got curly hair. He usually wears a blue jumper and jeans. He always reads on the bus. He sometimes plays video games with me.',
          checklist: ['En az 4 cümle yazdım', 'Görünüşünü anlattım', 'En az iki giysi yazdım', 'always, usually ya da sometimes kullandım', 'he ve she ile fiile -s ekledim'],
        },
      ],
    },
  },
  4: {
    title: 'Family Life',
    about: 'Ailece yapılanlar, hobiler',
    words: 'couple role task focus resting tidying pet-care organisation brush take-care organise everyday specific hers his mine yours board-game beach barbecue bicycle camera festival guitar hobby holiday member museum photograph photo tent party computer-game forest scooter piano cooking camping cycling dancing fishing playing-golf swimming playing-football have-a-picnic relax join active usual breakfast flower job diary newspaper art-museum get-on-well unusual',
    talk: 'ailece',
    grammar: [
      {
        name: 'is / are + -ing',
        examples: [['She *is brushing* her teeth.', 'O dişlerini fırçalıyor.'], ['We *are having* a picnic.', 'Piknik yapıyoruz.']],
        rule: 'Şu anda olan iş için am, is ya da are, arkasından fiil + -ing.',
        order: [['My dad is playing the guitar.', 'plays'], ['They are swimming in the lake.', 'swim']],
      },
      {
        name: 'usually … but today …',
        examples: [['I *usually walk* to school.', 'Okula genelde yürürüm.'], ['Today I *am going* by bus.', 'Bugün otobüsle gidiyorum.']],
        rule: 'Her zamanki iş için yalın hâl (walk, walks); bugün ya da şu an için am/is/are + -ing.',
        order: [['She is wearing a dress today.', 'wears'], ['We are eating pizza tonight.', 'eat']],
      },
      {
        name: 'isn’t she? / aren’t you?',
        examples: [['She is dancing, *isn’t she?*', 'Dans ediyor, değil mi?'], ['They aren’t sleeping, *are they?*', 'Uyumuyorlar, değil mi?']],
        rule: 'is ile isn’t, are ile aren’t sona gelir. Cümle olumsuzsa sondaki soru olumlu olur.',
        order: [['Your dad is fishing, isn’t he?', 'aren’t'], ['You are having fun, aren’t you?', 'isn’t']],
      },
      {
        name: 'mine / yours / his / hers',
        examples: [['This is my guitar. It is *mine*.', 'Bu benim gitarım. O benim.'], ['The camera is *hers*.', 'Fotoğraf makinesi onun.']],
        rule: 'Eşyanın adını tekrar etmemek için: my yerine mine, your yerine yours, her yerine hers. his aynı kalır.',
        order: [['The blue tent is mine.', 'my'], ['The red scooter is yours.', 'your']],
      },
    ],
    exam: {
      title: 'A Strange Sunday',
      text: [
        'It is Sunday and my family is in the garden. We usually stay at home on Sundays, but today is different. My dad usually reads, but now he is dancing with our dog! My mum is playing my guitar.',
        'My grandma is riding a scooter and my grandpa is taking photos of her. And me? I’m writing this under a tree. We are having so much fun!',
      ],
      questions: [
        { skill: 'Okuma', points: 15, ask: 'What is the father doing now?', needs: [/danc/i], sample: 'He is dancing with the dog.' },
        { skill: 'Okuma', points: 15, ask: 'Who is taking photos?', needs: [/grandpa|grandfather/i], sample: 'The grandpa is taking photos.' },
        { skill: 'Kelime', points: 15, ask: 'You sleep in it when you go camping. What is it?', needs: [/\btent\b/i], sample: 'It is a tent.' },
        { skill: 'Gramer', points: 15, ask: 'Look at the table. Write two sentences about Zeynep.', long: true, table: [['Zeynep', ''], ['usually', 'walk to school'], ['today', 'go by bus']], needs: [/usually walks/i, /is going|.s going/i], sample: 'Zeynep usually walks to school. Today she is going by bus.' },
        { skill: 'Gramer', points: 15, ask: 'Write the short form: “This is my bicycle. This is …” and “That is her camera. That is …”', long: true, needs: [/\bmine\b/i, /\bhers\b/i], sample: 'This is mine. That is hers.' },
        {
          skill: 'Yazma', points: 25, long: true,
          ask: 'Imagine a family photo. Write 4–5 sentences about it. Where are you? What is everyone doing?',
          sample: 'This is a photo of my family. We are at the beach. My mum is swimming and my dad is making lunch. My sister is playing with our cat. I am taking the photo.',
          checklist: ['En az 4 cümle yazdım', 'Nerede olduğumuzu yazdım', 'En az üç kişiyi anlattım', 'am, is ya da are + -ing kullandım', 'Büyük harf ve noktalara baktım'],
        },
      ],
    },
  },
  5: {
    title: 'Life in the Neighbourhood & City',
    about: 'Şehirdeki yerler, evin bölümleri',
    words: 'corner square gym coast street-fair hall sports-centre art-gallery shop castle tower site museum mosque town cycle fish-verb jump guide joke experience attend social ancient close famous crowded quiet modern traditional peaceful brand-new local best easily take-a-tour attend-an-event take-a-photograph hire flat kitchen bathroom bedroom sitting-room dining-room toilet garden garage balcony terrace corridor floor lift roof bookcase sofa armchair bed cupboard fridge oven lamp knife spoon fork plate wardrobe dishwasher shelf ground repair wide wooden metal plastic bright light comfortable bottom top glass steel handmade inside outside neighbourhood playground cinema skyscraper caravan double-decker-bus location information furniture table chair pillow expensive',
    talk: 'mahallede',
    grammar: [
      {
        name: 'smaller than / more … than',
        examples: [['A flat is *smaller than* a castle.', 'Daire kaleden daha küçüktür.'], ['The sofa is *more comfortable than* the chair.', 'Kanepe sandalyeden daha rahat.']],
        rule: 'Kısa sıfata -er than eklenir: smaller than. Uzun sıfatta more … than. good ise better than olur.',
        order: [['The town is quieter than the city.', 'more'], ['My bed is more comfortable than yours.', 'most']],
      },
      {
        name: 'There is / Is there …?',
        examples: [['*There is* a lamp on the shelf.', 'Rafta bir lamba var.'], ['*Is there* a gym near here?', 'Buraya yakın bir spor salonu var mı?']],
        rule: 'Bir şeyin olduğunu there is / there are ile söyleriz. Soru için başa alırız: Is there …? Are there …?',
        order: [['There are two beds in this room.', 'is'], ['Are there any museums in your town?', 'is']],
      },
      {
        name: '’s (kimin?)',
        examples: [['This is *Anna’s* bicycle.', 'Bu Anna’nın bisikleti.'], ['My *brother’s* room is very small.', 'Erkek kardeşimin odası çok küçük.']],
        rule: 'Bir şeyin kime ait olduğunu söylemek için kişinin adına ’s eklenir, sonra eşya gelir.',
        order: [['My grandma’s house is near the coast.', 'grandma'], ['This is Ali’s new lamp.', 'Ali']],
      },
      {
        name: 'cycle / cycles',
        examples: [['We *cycle* to the park every Saturday.', 'Her cumartesi parka bisikletle gideriz.'], ['She *doesn’t live* in a flat.', 'O dairede oturmuyor.']],
        rule: 'Her zaman yapılan işte he, she, it ile fiil -s alır. “-mez” derken doesn’t, sonra fiil yalın kalır.',
        order: [['My uncle fishes here every Sunday.', 'fish'], ['She doesn’t like crowded places.', 'likes']],
      },
    ],
    exam: {
      title: 'Our New Flat',
      text: [
        'Dear Ece, we have a new flat in a small town on the coast. It is smaller than our old house, but it is brighter and more modern. There are two bedrooms, a kitchen and a wide balcony. My sister’s room is next to mine.',
        'The town is very quiet in winter, but it is crowded in summer. There is an old castle near our flat and a street fair every Saturday. I cycle to the beach with my dad. Come and see us! Love, Duru',
      ],
      questions: [
        { skill: 'Okuma', points: 15, ask: 'Is the new flat bigger than the old house?', needs: [/\bno\b|smaller|isn.?t|is not/i], sample: 'No, it isn’t. It is smaller.' },
        { skill: 'Okuma', points: 15, ask: 'What can you see near the flat?', needs: [/castle/i], sample: 'You can see an old castle.' },
        { skill: 'Kelime', points: 15, ask: 'It is in the kitchen. It is cold inside. We put milk and cheese in it. What is it?', needs: [/fridge|refrigerator/i], sample: 'It is a fridge.' },
        { skill: 'Gramer', points: 15, ask: 'Look at the table. Compare the two towns. Use “quieter than” and “more crowded than”.', long: true, table: [['Town', 'People'], ['Greenbay', '300'], ['Bigton', '200 000']], needs: [/greenbay\b.*\bquieter than\b.*bigton/i, /bigton\b.*\bmore crowded than\b.*greenbay/i], sample: 'Greenbay is quieter than Bigton. Bigton is more crowded than Greenbay.' },
        { skill: 'Gramer', points: 15, ask: 'What is there in your bedroom? Write two sentences. Use “There is” and “There are”.', long: true, needs: [/there is|there.s/i, /there are/i], sample: 'There is a bed in my bedroom. There are ten books on the shelf.' },
        {
          skill: 'Yazma', points: 25, long: true,
          ask: 'Write 4–5 sentences about your neighbourhood. What is there? Is it quiet or crowded? What do you do there?',
          sample: 'I live in a small neighbourhood in Konya. There is a park and there are two shops on my street. It is quieter than the city centre. I cycle with my friends every evening. I like my neighbourhood because it is peaceful.',
          checklist: ['En az 4 cümle yazdım', 'There is ya da There are kullandım', 'En az iki yer yazdım', 'Bir karşılaştırma yaptım', 'Büyük harf ve noktalara baktım'],
        },
      ],
    },
  },
  6: {
    title: 'Life in the World',
    about: 'Yemekler, restoran, tarifler',
    words: 'dairy nuts beef beans sweet biscuit jam oil lemon top bottom bit amount soup salad spices sugar butter salt pasta flour bread tuna tart garlic meat plate recipe boil cut wash dry heat taste contain need mash prepare slice cook fresh home-made boiled healthy light sweet-taste fatty special carefully slowly quickly put-on-weight lose-weight at-the-top-of sauce tip bowl chef dessert drink order service side tasting quality meal main-dish starter order-verb serve book-verb pay smell recommend reserve empty tasty delicious book-a-table pay-in-cash waiter customer reservation dish cuisine ingredient pepper corn mashed-potato fruit-juice soda-water pancake croissant pie cinnamon baking-powder dough grilled stir teaspoon tablespoon',
    talk: 'restoranda',
    grammar: [
      {
        name: 'Can I …?',
        examples: [['*Can I* pay in cash?', 'Nakit ödeyebilir miyim?'], ['*Can we* sit here?', 'Buraya oturabilir miyiz?']],
        rule: 'İzin isterken Can I ya da Can we, sonra fiil yalın gelir. Cevap: Sure. ya da Sorry, you can’t.',
        order: [['Can I have the menu, please?', 'having'], ['Can we order a dessert?', 'to']],
      },
      {
        name: 'have got / has got',
        examples: [['We *have got* a special menu today.', 'Bugün özel bir menümüz var.'], ['She *has got* a new recipe.', 'Onun yeni bir tarifi var.']],
        rule: '“…m var, …n var” demek için have got; he, she, it ile has got. Soru: Have you got …?',
        order: [['The chef has got a secret recipe.', 'have'], ['Have you got a free table?', 'has']],
      },
      {
        name: 'How many / How much',
        examples: [['*How many* lemons do you need?', 'Kaç limona ihtiyacın var?'], ['*How much* flour is there?', 'Ne kadar un var?']],
        rule: 'Sayabildiğin şeyler için how many (lemons, eggs); sayamadıkların için how much (flour, sugar, water).',
        order: [['How many eggs do we need?', 'much'], ['How much sugar is there?', 'many']],
      },
      {
        name: 'some / any',
        examples: [['There is *some* butter in the fridge.', 'Buzdolabında biraz tereyağı var.'], ['There isn’t *any* bread.', 'Hiç ekmek yok.']],
        rule: 'Olumlu cümlede some, olumsuz cümlede ve çoğu soruda any kullanılır.',
        order: [['We need some fresh vegetables.', 'any'], ['There aren’t any nuts in this cake.', 'some']],
      },
    ],
    exam: {
      title: 'The Green Spoon',
      text: [
        'Welcome to The Green Spoon! Our chef, Selin, has got a special menu today. Start with a bowl of hot soup and home-made bread. The main dish is beef with mashed potatoes. Selin cooks the beef slowly with fresh spices.',
        'For dessert, we recommend the lemon cake. It is light and it doesn’t contain any nuts. You can pay in cash or by card. We are very busy at weekends, so please book a table.',
      ],
      questions: [
        { skill: 'Okuma', points: 15, ask: 'What is the main dish today?', needs: [/beef/i, /potato/i], sample: 'It is beef with mashed potatoes.' },
        { skill: 'Okuma', points: 15, ask: 'Why do people need to book a table at weekends?', needs: [/busy/i], sample: 'Because the restaurant is very busy.' },
        { skill: 'Kelime', points: 15, ask: 'We eat it after the main dish. It is usually sweet. What is it?', needs: [/dess?ert/i], sample: 'It is dessert.' },
        { skill: 'Gramer', points: 15, ask: 'Look at the recipe. Write two questions. Use “How many” and “How much”.', long: true, table: [['For a cake', ''], ['eggs', '3'], ['sugar', '1 glass']], needs: [/how many eggs/i, /how much sugar/i], sample: 'How many eggs do we need? How much sugar do we need?' },
        { skill: 'Gramer', points: 15, ask: 'You are in a restaurant. Ask for the menu and ask to pay by card. Use “Can I … ?”', long: true, needs: [/can i (have|see|get|look at) (the|a|your) menu/i, /can i pay/i], sample: 'Can I have the menu, please? Can I pay by card?' },
        {
          skill: 'Yazma', points: 25, long: true,
          ask: 'Write 4–5 sentences about your favourite dish. What is in it? How do you prepare it? When do you eat it?',
          sample: 'My favourite dish is menemen. We need eggs, tomatoes, peppers and some salt. First, cut the tomatoes and cook them slowly. Then add the eggs. We eat it with fresh bread on Sundays.',
          checklist: ['En az 4 cümle yazdım', 'En az üç malzeme yazdım', 'Nasıl yapıldığını anlattım', 'Ne zaman yediğimizi yazdım', 'Büyük harf ve noktalara baktım'],
        },
      ],
    },
  },
  7: {
    title: 'Life in Nature',
    about: 'Hayvanlar ve yaşadıkları yerler',
    words: 'lion tiger bear wolf giraffe monkey elephant zebra penguin parrot snake crocodile gorilla leopard whale eagle shark seal seagull bird insect reptile mammal tail tusk paw wing farm field forest jungle river coast savanna ocean sky national-park attack move hunt run survive talk fly climb swing wild huge enormous furry quiet scary quick strong dangerous fast slow bee cheetah feather flipper grass mountain habitat weak curiosity communicate interact',
    talk: 'hayvan-sohbeti',
    grammar: [
      {
        name: 'can / can’t',
        examples: [['Penguins *can* swim.', 'Penguenler yüzebilir.'], ['Penguins *can’t* fly.', 'Penguenler uçamaz.']],
        rule: 'can “yapabilir”, can’t “yapamaz” demek. Arkasından fiil yalın gelir: can swim.',
        order: [['An eagle can see a mouse.', 'sees'], ['Elephants can’t climb trees.', 'don’t']],
      },
      {
        name: 'must',
        examples: [['We *must* protect the forest.', 'Ormanı korumalıyız.'], ['You *must* be quiet here.', 'Burada sessiz olmalısın.']],
        rule: 'must “yapmak zorunda, yapmalı” demek. Arkasından yine yalın fiil gelir.',
        order: [['We must keep the river clean.', 'keeps'], ['Visitors must stay on the path.', 'to']],
      },
      {
        name: 'Where …?',
        examples: [['*Where do* bears live?', 'Ayılar nerede yaşar?'], ['*Where can* we see seals?', 'Fokları nerede görebiliriz?']],
        rule: 'Where “nerede” demek. Hemen ardından do, does ya da can, sonra kişi veya hayvan gelir.',
        order: [['Where do zebras live?', 'does'], ['Where can I find a parrot?', 'do']],
      },
      {
        name: 'bigger than / the biggest',
        examples: [['A bear is *bigger than* a wolf.', 'Ayı kurttan daha büyüktür.'], ['The whale is *the biggest* animal.', 'Balina en büyük hayvandır.']],
        rule: 'İki şeyi karşılaştırırken -er than, “en” derken the -est. Uzun sıfatlarda more … than ve the most.',
        order: [['A giraffe is taller than a zebra.', 'more'], ['Sharks are more dangerous than seals.', 'most']],
      },
    ],
    exam: {
      title: 'Green Valley National Park',
      text: [
        'Welcome to Green Valley National Park! Bears, wolves and eagles live here. You can see the bears near the river in the morning. The wolves are very quiet in the day, but you can hear them at night.',
        'Visitors must stay on the path. You can take photos, but you can’t feed the animals. Our food is bad for them.',
      ],
      questions: [
        { skill: 'Okuma', points: 15, ask: 'Where can you see the bears in the morning?', needs: [/river/i], sample: 'You can see them near the river.' },
        { skill: 'Okuma', points: 15, ask: 'Why can’t visitors feed the animals?', needs: [/bad|not good|isn.?t good|unhealthy/i], sample: 'Because our food is bad for them.' },
        { skill: 'Kelime', points: 15, ask: 'It is black and white. It can swim, but it can’t fly. It lives in cold places. What is it?', needs: [/penguin/i], sample: 'It is a penguin.' },
        { skill: 'Gramer', points: 15, ask: 'Look at the table. Compare the two animals. Use “faster than”.', table: [['Animal', 'Speed'], ['Giraffe', '55 km/h'], ['Elephant', '40 km/h']], needs: [/giraffes?\b.*\bfaster than\b.*elephant/i], sample: 'A giraffe is faster than an elephant.' },
        { skill: 'Gramer', points: 15, ask: 'Write two rules for the park. Use “must” and “can’t”.', long: true, needs: [/\bmust\b/i, /\bcan.?t\b|\bcannot\b/i], sample: 'You must be quiet. You can’t swim in the river.' },
        {
          skill: 'Yazma', points: 25, long: true,
          ask: 'Write 4–5 sentences about your favourite wild animal. What does it look like? Where does it live? What can it do?',
          sample: 'My favourite wild animal is the tiger. It is big, strong and orange. It lives in the jungle. It can run fast and climb trees. It is stronger than a wolf.',
          checklist: ['En az 4 cümle yazdım', 'Nasıl göründüğünü anlattım', 'Nerede yaşadığını yazdım', 'can kullandım', 'Büyük harf ve noktalara baktım'],
        },
      ],
    },
  },
  8: {
    title: 'Life in the Universe & Future',
    about: 'Yeryüzü, tatil ve planlar',
    words: 'climate continent desert valley lake ocean rock season sky temperature sand-dune river coral-reef canyon island rise tourism holiday summer-holiday half-term-holiday pack recommend need explore visit fun peaceful historical magical amazing famous calm including opportunity tower tour journey trip sightseeing beach museum zoo amusement-park view bridge jolly seaside destination sandcastle seashell invite involve rest book-verb relax hill deer giant sightseeing-tour riding-a-camel scuba-diving snorkelling make-a-wish',
    talk: 'tatil',
    grammar: [
      {
        name: 'going to',
        examples: [['I *am going to* visit a museum.', 'Bir müzeyi ziyaret edeceğim.'], ['We *are going to* pack tonight.', 'Bu akşam bavul hazırlayacağız.']],
        rule: 'Planlarımızı am, is ya da are + going to + yalın fiil ile anlatırız.',
        order: [['She is going to swim in the lake.', 'swims'], ['They are going to explore the island.', 'exploring']],
      },
      {
        name: 'isn’t / aren’t going to',
        examples: [['He *isn’t going to* stay at home.', 'O evde kalmayacak.'], ['We *aren’t going to* travel by car.', 'Arabayla gitmeyeceğiz.']],
        rule: '“Yapmayacak” derken not, am/is/are ile birleşir: I’m not, isn’t, aren’t going to.',
        order: [['We aren’t going to sleep in a tent.', 'isn’t'], ['My dad isn’t going to work tomorrow.', 'aren’t']],
      },
      {
        name: 'What are you going to …?',
        examples: [['*What are you going to* do tomorrow?', 'Yarın ne yapacaksın?'], ['*Where is she going to* stay?', 'O nerede kalacak?']],
        rule: 'Soruda am, is, are kişiden önce gelir: What are you going to do? Where is he going to stay?',
        order: [['What are you going to do in summer?', 'is'], ['Where is Elif going to stay?', 'are']],
      },
      {
        name: 'Let’s / We should',
        examples: [['*Let’s* book a sightseeing tour.', 'Bir gezi turu ayırtalım.'], ['We *should* pack our hats.', 'Şapkalarımızı almalıyız.']],
        rule: 'Öneri için Let’s, tavsiye için should. İkisinden sonra da fiil yalın gelir.',
        order: [['Let’s visit the old bridge.', 'visiting'], ['You should take your sunglasses.', 'to']],
      },
    ],
    exam: {
      title: 'Our Holiday Plan',
      text: [
        'Hi Mina! The half-term holiday starts on Saturday and I’m so excited. My family and I are going to travel to Kapadokya by train. We are going to stay in an old stone house in a quiet valley.',
        'On Sunday we are going to get up early and watch the sun rise. My brother wants to ride a horse, but I’m going to take photos of the amazing rocks. It is cold there, so we are going to pack our coats and gloves. What are you going to do? Love, Arda',
      ],
      questions: [
        { skill: 'Okuma', points: 15, ask: 'How are they going to travel?', needs: [/train/i], sample: 'They are going to travel by train.' },
        { skill: 'Okuma', points: 15, ask: 'Why are they going to pack their coats and gloves?', needs: [/cold/i], sample: 'Because it is cold there.' },
        { skill: 'Kelime', points: 15, ask: 'There is water all around it. You go there by boat or by plane. What is it?', needs: [/island/i], sample: 'It is an island.' },
        { skill: 'Gramer', points: 15, ask: 'Look at Lara’s plan. Write two sentences. Use “going to”.', long: true, table: [['Day', 'Plan'], ['Monday', 'visit a museum'], ['Tuesday', 'swim in the lake']], needs: [/going to visit/i, /going to swim/i], sample: 'Lara is going to visit a museum on Monday. She is going to swim in the lake on Tuesday.' },
        { skill: 'Gramer', points: 15, ask: 'Your friend has got a holiday plan. Ask two questions. Use “Where” and “What” with “going to”.', long: true, needs: [/where (are|is) \w+ going to/i, /what (are|is) \w+ going to/i], sample: 'Where are you going to stay? What are you going to do there?' },
        {
          skill: 'Yazma', points: 25, long: true,
          ask: 'Write 4–5 sentences about your dream holiday. Where are you going to go? Who with? What are you going to do there?',
          sample: 'I’m going to go to Antalya with my family this summer. We are going to stay near the beach. I’m going to swim every day and collect seashells. My sister is going to build sandcastles. It is going to be an amazing holiday!',
          checklist: ['En az 4 cümle yazdım', 'Nereye gideceğimi yazdım', 'Kiminle gideceğimi yazdım', 'En az üç kez going to kullandım', 'Büyük harf ve noktalara baktım'],
        },
      ],
    },
  },
}
