import type { ThemeSource } from './school.ts'

/**
 * 5. sınıfın sekiz teması. Kelimeler MEB programındaki liste ve ders kitabının sözlüğüdür; cards.ts içindeki kartları id ile çağırır;
 * kalıplar phrases.ts içindeki bir durumdur. Cümleleri ve yazılı sorularını biz yazdık.
 */
export const grade5: Record<number, ThemeSource> = {
  1: {
    title: 'School Life',
    about: 'Okul, kulüpler, ülkeler',
    words: [
      {
        name: 'İnsanlar, yerler ve kurallar', color: 'orange',
        parts: [
          { id: 'insanlar-yerler', name: 'İnsanlar ve yerler', icon: 'school', words: 'headmaster secretary coach assistant department administration-department gate library canteen lab science-lab conference-hall sports-field notice-board fountain' },
          { id: 'kurallar', name: 'Okul kuralları', icon: 'loudspeaker', words: 'rule law obey respect protect safe uniform high-heels noise shout shouting fight chew-gum' },
        ],
      },
      {
        name: 'Okul kulüpleri', color: 'purple',
        parts: [
          { id: 'kulupler', name: 'Kulüpler', icon: 'paintbrush', words: 'school-club art-club music-club drama-club film-club ballet-club folk-dance-club sports-club chess-club maths-club science-club technology-club environment-club' },
          { id: 'etkinlikler', name: 'Kulüpte ve törende', icon: 'framed-picture', words: 'organise arrange solve national-day art-exhibition historical ancient own species utterance' },
        ],
      },
      {
        name: 'Ülkeler', color: 'teal',
        parts: [
          { id: 'turk-dunyasi', name: 'Türk dünyası', icon: 'circle-flags:tr', words: 'country turkiye azerbaijan kazakhstan kyrgyzstan uzbekistan turkmenistan northern-cyprus' },
          { id: 'avrupa', name: 'Avrupa', icon: 'circle-flags:it', words: 'uk england scotland germany france italy spain greece russia' },
          { id: 'uzak-ulkeler', name: 'Amerika, Asya, Avustralya', icon: 'circle-flags:jp', words: 'usa canada mexico brazil argentina china japan south-korea thailand australia' },
        ],
      },
    ],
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
    reading: {
      title: 'The Quiet Club',
      text: [
        'Ozan is a student at Green Hill School. His school has got twelve clubs, but Ozan isn’t in a club. He doesn’t like singing and he doesn’t like playing football. He likes reading in quiet places.',
        'One day he talks to the headmaster. “I want to organise a new club,” he says. “It is the Quiet Club!” The headmaster smiles. “That is a great idea, Ozan.”',
        'Now the Quiet Club meets in the library every Tuesday. Marta is from Spain and Timur is from Kazakhstan. The club has got three rules. You mustn’t shout, you can’t use your phone and you always bring a book!',
      ],
      items: [
        { say: 'Ozan likes reading in quiet places.', proof: 'He likes reading in quiet places.' },
        { say: 'Ozan likes playing football.', proof: 'he doesn’t like playing football.', fix: { sample: 'Ozan doesn’t like playing football.', needs: /does(n.?t| not) like|likes reading/i } },
        { say: 'The Quiet Club meets in the canteen.', proof: 'Now the Quiet Club meets in the library every Tuesday.', fix: { sample: 'The Quiet Club meets in the library.', needs: /library/i } },
        { say: 'Timur is from Kazakhstan.', proof: 'Marta is from Spain and Timur is from Kazakhstan.' },
        { say: 'The club has got three rules.', proof: 'The club has got three rules.' },
        { say: 'You can shout in the club.', proof: 'You mustn’t shout', fix: { sample: 'You mustn’t shout in the club.', needs: /(mustn.?t|can.?t|must not|cannot) shout/i } },
      ],
    },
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
    words: [
      {
        name: 'Sınıf kuralları', color: 'orange',
        parts: [
          { id: 'kurallar', name: 'Kurallar', icon: 'person-raising-hand', words: 'attention raise-a-hand follow careful carefully quietly slowly loudly shout running rubbish smile' },
          { id: 'sinifta', name: 'Sınıfta yaptıklarımız', icon: 'handshake', words: 'bring forget borrow lend tidy hang leave hold-on teamwork' },
        ],
      },
      {
        name: 'Dersler', color: 'purple',
        parts: [
          { id: 'dersler', name: 'Dersler', icon: 'abacus', words: 'maths science turkish english foreign-language social-studies religion-and-morals it' },
          { id: 'sanat-spor', name: 'Sanat, spor, seçmeli', icon: 'artist-palette', words: 'art music drama pe elective-lesson wrestling horseback-riding horseback-javelin' },
        ],
      },
      {
        name: 'Günler ve saat', color: 'teal',
        parts: [
          { id: 'gunler', name: 'Günler', icon: 'calendar', words: 'day week monday tuesday wednesday thursday friday weekday saturday sunday weekend' },
          { id: 'saat', name: 'Saat ve ders programı', icon: 'four-oclock', words: 'timetable morning noon afternoon oclock quarter half-past past-time minute start finish break lunch double-lessons' },
        ],
      },
      {
        name: 'Sınıf eşyaları', color: 'yellow',
        parts: [
          { id: 'siniftaki-esyalar', name: 'Sınıftaki eşyalar', icon: 'seat', words: 'board smart-board desk seat bookcase bookshelf poster rubbish-bin' },
          { id: 'cantamda', name: 'Çantamda neler var?', icon: 'backpack', words: 'school-bag pencil-case notebook dictionary sheet rubber ruler crayon glue scissors board-marker material' },
        ],
      },
    ],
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
    reading: {
      title: 'The Wrong Lesson',
      text: [
        'It is Monday morning and the first lesson is Maths. It starts at half past eight. Mert has a new timetable on his desk. He looks at it and smiles. “Great! I have Art now,” he says.',
        'He goes to the art room. There are crayons, scissors and big sheets of paper on the tables, but there are no students. Mert waits for ten minutes. Then his friend Ela opens the door. “Mert! The teacher wants you in the Maths lesson!” she says.',
        'Mert looks at his timetable again. It is for Tuesday! He can’t run in the corridor, so he walks to the classroom. “I’m sorry,” he says quietly. The teacher smiles and gives him a board marker. “Write this on the board, please: Today is Monday!”',
      ],
      items: [
        { say: 'The first lesson on Monday is Art.', proof: 'It is Monday morning and the first lesson is Maths.', fix: { sample: 'The first lesson on Monday is Maths.', needs: /maths/i } },
        { say: 'The lesson starts at half past eight.', proof: 'It starts at half past eight.' },
        { say: 'There are scissors in the art room.', proof: 'There are crayons, scissors and big sheets of paper on the tables' },
        { say: 'Mert waits for an hour.', proof: 'Mert waits for ten minutes.', fix: { sample: 'Mert waits for ten minutes.', needs: /\b(ten|10) minutes/i } },
        { say: 'Ela opens the door.', proof: 'Then his friend Ela opens the door.' },
        { say: 'Mert runs to the classroom.', proof: 'he walks to the classroom.', fix: { sample: 'Mert walks to the classroom.', needs: /walks/i } },
      ],
    },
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
          { id: 'nasil-bir-giysi', name: 'Nasıl bir giysi?', icon: 'smiling-face-with-sunglasses', words: 'comfortable loose thick dark bright light-colour different ordinary fancy cool trendy stylish fashionable' },
          { id: 'giyim-moda', name: 'Giyim ve moda', icon: 'dress', words: 'clothing casual-clothes outfit costume fashion fashion-show wear try-on own create' },
        ],
      },
      {
        name: 'Günlük işler', color: 'teal',
        parts: [
          { id: 'evde', name: 'Evde', icon: 'open-book', words: 'read book magazine draw music watch-verb computer video-game smile fairy' },
          { id: 'disarida', name: 'Dışarıda', icon: 'world-map', words: 'go-out go-shopping travel map path find adventure adventurer' },
          { id: 'ne-siklikla', name: 'Ne zaman, ne sıklıkla?', icon: 'maple-leaf', words: 'always sometimes rarely never daily general spring summer autumn winter rainy' },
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
    words: [
      {
        name: 'Ailenin günlük işleri', color: 'orange',
        parts: [
          { id: 'aile', name: 'Aile ve görevler', icon: 'house-with-garden', words: 'member couple job role task organise organisation focus tidying pet-care take-care get-on-well' },
          { id: 'evde', name: 'Evde bir gün', icon: 'cooking', words: 'weekend breakfast brush tidy garden flower newspaper diary resting relax' },
          { id: 'kimin', name: 'Kimin? Nasıl?', icon: 'backpack', words: 'mine yours his hers usual unusual everyday specific active' },
        ],
      },
      {
        name: 'Ailece hobiler', color: 'green',
        parts: [
          { id: 'hobiler', name: 'Hobiler', icon: 'person-biking', words: 'hobby cooking dancing swimming cycling fishing camping playing-football playing-golf join' },
          { id: 'hobi-esyalari', name: 'Hobi eşyaları', icon: 'guitar', words: 'board-game computer-game computer bicycle scooter guitar piano camera photo photograph tent' },
          { id: 'birlikte', name: 'Birlikte gidilen yerler', icon: 'basket', words: 'visit holiday beach forest climb have-a-picnic barbecue party festival museum art-museum' },
        ],
      },
    ],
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
    reading: {
      title: 'Who Is Playing the Piano?',
      text: [
        'It is Saturday evening. The Kaya family usually plays board games at this time, but today they are doing different things. Mum is reading the newspaper. Dad is cooking soup. Ece is writing in her diary.',
        'Then they hear music. Someone is playing the piano in the living room! “It’s Grandpa, isn’t it?” asks Ece. “No, he is sleeping,” says Dad. “And Grandma is taking photos in the garden.”',
        'They open the door slowly. Minnoş, the cat, is walking on the piano! Everyone is laughing now. Ece takes her camera. “The piano isn’t ours, it’s hers,” she says. “She has got a new hobby!”',
      ],
      items: [
        { say: 'The family usually plays board games on Saturday evening.', proof: 'The Kaya family usually plays board games at this time' },
        { say: 'Dad is reading the newspaper.', proof: 'Dad is cooking soup.', fix: { sample: 'Dad is cooking soup.', needs: /cooking|mum is reading/i } },
        { say: 'Ece is writing in her diary.', proof: 'Ece is writing in her diary.' },
        { say: 'Grandpa is playing the piano.', proof: '“No, he is sleeping,” says Dad.', fix: { sample: 'Grandpa is sleeping.', needs: /sleeping|cat|minno/i } },
        { say: 'Grandma is taking photos at the beach.', proof: '“And Grandma is taking photos in the garden.”', fix: { sample: 'Grandma is taking photos in the garden.', needs: /garden/i } },
        { say: 'The cat is walking on the piano.', proof: 'Minnoş, the cat, is walking on the piano!' },
      ],
    },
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
    words: [
      {
        name: 'Mahalle ve şehir', color: 'blue',
        parts: [
          { id: 'mahalle', name: 'Mahallemiz', icon: 'houses', words: 'neighbourhood town corner shop playground gym sports-centre double-decker-bus site location information' },
          { id: 'gezilecek-yerler', name: 'Gezilecek yerler', icon: 'castle', words: 'square castle tower mosque museum art-gallery cinema street-fair skyscraper coast' },
          { id: 'nasil-bir-yer', name: 'Nasıl bir yer?', icon: 'glowing-star', words: 'crowded quiet peaceful modern traditional ancient brand-new famous local social close expensive best' },
          { id: 'sehirde', name: 'Şehirde neler yapılır?', icon: 'camera-with-flash', words: 'cycle fish-verb jump joke hire guide experience attend attend-an-event take-a-tour take-a-photograph easily' },
        ],
      },
      {
        name: 'Evler', color: 'yellow',
        parts: [
          { id: 'odalar', name: 'Evler ve odalar', icon: 'office-building', words: 'flat caravan floor hall corridor sitting-room dining-room kitchen bedroom bathroom toilet' },
          { id: 'ici-disi', name: 'Evin içi dışı', icon: 'house-with-garden', words: 'inside outside garden balcony terrace garage lift roof ground top bottom' },
          { id: 'mobilya', name: 'Mobilyalar', icon: 'couch-and-lamp', words: 'furniture table chair sofa armchair bed pillow lamp wardrobe cupboard bookcase shelf' },
          { id: 'mutfak', name: 'Mutfakta', icon: 'fork-and-knife', words: 'fridge oven dishwasher plate knife fork spoon' },
          { id: 'neyden', name: 'Neyden yapılmış, nasıl?', icon: 'wood', words: 'wooden metal steel plastic glass handmade wide bright light comfortable repair' },
        ],
      },
    ],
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
    reading: {
      title: 'Two Homes',
      text: [
        'Emir and İrem are cousins, but their homes are very different. Emir’s home is a flat in a skyscraper. There is a lift, a gym and a cinema in the building. The flat is modern and bright, but the street is always crowded.',
        'İrem’s home is a caravan near the forest! It is smaller than Emir’s flat, but it is very comfortable. There are two beds, a table, a small fridge and a cupboard in it. İrem cycles to the town every morning.',
        'In summer, the cousins change homes for a week. İrem sleeps in the skyscraper and Emir sleeps in the caravan. “The caravan is more peaceful than my flat,” says Emir. “But where is the lift?”',
      ],
      items: [
        { say: 'Emir’s home is a flat.', proof: 'Emir’s home is a flat in a skyscraper.' },
        { say: 'There is a museum in Emir’s building.', proof: 'There is a lift, a gym and a cinema in the building.', fix: { sample: 'There is a cinema in Emir’s building.', needs: /\b(cinema|gym|lift)\b/i } },
        { say: 'The caravan is bigger than the flat.', proof: 'It is smaller than Emir’s flat', fix: { sample: 'The caravan is smaller than the flat.', needs: /smaller than|flat is bigger/i } },
        { say: 'There are two beds in the caravan.', proof: 'There are two beds, a table, a small fridge and a cupboard in it.' },
        { say: 'İrem goes to the town by bus.', proof: 'İrem cycles to the town every morning.', fix: { sample: 'İrem cycles to the town.', needs: /cycles|by (bike|bicycle)/i } },
        { say: 'The caravan is more peaceful than the flat.', proof: '“The caravan is more peaceful than my flat,” says Emir.' },
      ],
    },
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
    words: [
      {
        name: 'Yiyecekler', color: 'green',
        parts: [
          { id: 'temel', name: 'Temel yiyecekler', icon: 'bread', words: 'bread pasta flour sugar salt oil butter dairy meat beef tuna beans corn nuts' },
          { id: 'malzemeler', name: 'Sebze, sos ve baharat', icon: 'garlic', words: 'ingredient lettuce mushroom pepper garlic lemon spices cinnamon sauce dough baking-powder' },
          { id: 'tatli-icecek', name: 'Tatlılar ve içecekler', icon: 'pancakes', words: 'dessert sweet biscuit jam tart pie pancake croissant drink fruit-juice soda-water' },
          { id: 'nasil-yemek', name: 'Nasıl bir yemek?', icon: 'star-struck', words: 'fresh healthy tasty delicious special home-made boiled grilled sweet-taste light fatty put-on-weight lose-weight' },
        ],
      },
      {
        name: 'Tarifler', color: 'orange',
        parts: [
          { id: 'pisirme', name: 'Yemek yapma', icon: 'cooking', words: 'recipe need contain prepare wash cut slice mash stir heat boil cook dry taste' },
          { id: 'olcu', name: 'Ne kadar, nasıl?', icon: 'spoon', words: 'amount bit teaspoon tablespoon top bottom side at-the-top-of carefully slowly quickly' },
        ],
      },
      {
        name: 'Restoranda sipariş', color: 'pink',
        parts: [
          { id: 'menu', name: 'Menüde', icon: 'pot-of-food', words: 'meal dish starter soup salad main-dish mashed-potato plate bowl cuisine' },
          { id: 'restoranda', name: 'Restoranda', icon: 'cook', words: 'chef waiter customer reservation order service quality tasting empty tip' },
          { id: 'siparis', name: 'Sipariş ve ödeme', icon: 'credit-card', words: 'book-verb reserve book-a-table order-verb recommend serve smell pay pay-in-cash' },
        ],
      },
    ],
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
    reading: {
      title: 'The Wrong Spoon',
      text: [
        'Today Bora is the chef. He wants to make pancakes for his family. “Can I use the oven, Mum?” he asks. “You don’t need the oven for pancakes,” says Mum. “Have you got all the ingredients?”',
        'Bora reads the recipe. He has got some flour, two eggs and some milk. There isn’t any sugar, so he puts some jam in the bowl. The recipe says: “Add a teaspoon of salt.” Bora takes a tablespoon and adds the salt! Then he cooks the pancakes slowly.',
        'The pancakes look delicious. Dad tastes one and then he drinks three glasses of water. “How much salt is there in this pancake?” he asks. Bora looks at his spoon and laughs. “Would you like some fruit juice, Dad?”',
      ],
      items: [
        { say: 'Bora wants to make a pie.', proof: 'He wants to make pancakes for his family.', fix: { sample: 'Bora wants to make pancakes.', needs: /pancake/i } },
        { say: 'Bora has got two eggs.', proof: 'He has got some flour, two eggs and some milk.' },
        { say: 'There isn’t any sugar.', proof: 'There isn’t any sugar' },
        { say: 'The recipe needs a tablespoon of salt.', proof: '“Add a teaspoon of salt.”', fix: { sample: 'The recipe needs a teaspoon of salt.', needs: /teaspoon/i } },
        { say: 'Bora cooks the pancakes quickly.', proof: 'Then he cooks the pancakes slowly.', fix: { sample: 'Bora cooks the pancakes slowly.', needs: /slowly/i } },
        { say: 'Dad drinks three glasses of water.', proof: 'Dad tastes one and then he drinks three glasses of water.' },
      ],
    },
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
    words: [
      {
        name: 'Hayvanlar', color: 'orange',
        parts: [
          { id: 'vahsi', name: 'Vahşi hayvanlar', icon: 'lion', words: 'lion tiger leopard cheetah bear wolf elephant giraffe zebra monkey gorilla' },
          { id: 'turler', name: 'Diğer hayvanlar', icon: 'parrot', words: 'bird eagle parrot penguin seagull whale shark seal mammal snake crocodile reptile insect bee' },
          { id: 'vucut', name: 'Hayvanın vücudu', icon: 'paw-prints', words: 'tail paw wing feather tusk flipper furry' },
        ],
      },
      {
        name: 'Hayvanların özellikleri', color: 'blue',
        parts: [
          { id: 'nasil', name: 'Nasıl bir hayvan?', icon: 'flexed-biceps', words: 'wild huge enormous strong weak fast quick slow quiet scary dangerous' },
          { id: 'ne-yapar', name: 'Hayvanlar ne yapar?', icon: 'dove', words: 'move run fly climb swing talk hunt attack survive communicate interact curiosity' },
        ],
      },
      {
        name: 'Yaşam alanları', color: 'green',
        parts: [
          { id: 'yerler', name: 'Yaşadıkları yerler', icon: 'deciduous-tree', words: 'habitat national-park forest jungle savanna grass mountain river coast ocean sky farm field' },
        ],
      },
    ],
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
    reading: {
      title: 'The Smallest Guide',
      text: [
        'A huge elephant, a fast cheetah and a small bee live in the savanna. The cheetah is the fastest animal there. The elephant is stronger than a lion. “We don’t need small animals,” they say.',
        'One hot day, there is no water in the river. The cheetah can run fast, but it can’t find water. The elephant is strong, but it is very tired. The bee flies high in the sky. She can see a lake behind the mountain! “You must follow me,” she says.',
        'The animals walk all night. In the morning they drink from the lake. “You are the smallest animal here,” says the elephant, “but you are the best guide!”',
      ],
      items: [
        { say: 'The elephant is the fastest animal there.', proof: 'The cheetah is the fastest animal there.', fix: { sample: 'The cheetah is the fastest animal there.', needs: /cheetah is the fastest|elephant is strong/i } },
        { say: 'There is no water in the river.', proof: 'there is no water in the river.' },
        { say: 'The cheetah can find water.', proof: 'it can’t find water.', fix: { sample: 'The cheetah can’t find water.', needs: /(can.?t|cannot|can not) find/i } },
        { say: 'The lake is behind the forest.', proof: 'She can see a lake behind the mountain!', fix: { sample: 'The lake is behind the mountain.', needs: /mountain/i } },
        { say: 'The animals walk all night.', proof: 'The animals walk all night.' },
        { say: 'The bee is the smallest animal there.', proof: '“You are the smallest animal here,” says the elephant' },
      ],
    },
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
    words: [
      {
        name: 'Yeryüzü', color: 'blue',
        parts: [
          { id: 'yer-sekilleri', name: 'Yer şekilleri', icon: 'desert', words: 'continent island desert sand-dune valley canyon hill rock lake river ocean coral-reef' },
          { id: 'iklim', name: 'İklim ve doğa', icon: 'thermometer', words: 'climate season temperature sky rise deer giant' },
        ],
      },
      {
        name: 'Tatil', color: 'orange',
        parts: [
          { id: 'tatil', name: 'Tatil ve yolculuk', icon: 'beach-with-umbrella', words: 'holiday summer-holiday half-term-holiday trip journey tour sightseeing sightseeing-tour jolly destination tourism' },
          { id: 'yerler', name: 'Gezilecek yerler', icon: 'ferris-wheel', words: 'beach seaside sandcastle seashell museum tower bridge zoo amusement-park national-park view' },
          { id: 'nasil', name: 'Nasıl bir yer?', icon: 'star-struck', words: 'amazing fun magical historical famous peaceful calm' },
        ],
      },
      {
        name: 'Tatil planı', color: 'green',
        parts: [
          { id: 'plan', name: 'Plan yaparken', icon: 'luggage', words: 'need recommend invite involve including opportunity book-verb pack' },
          { id: 'yapilanlar', name: 'Tatilde yapılanlar', icon: 'diving-mask', words: 'visit explore rest relax riding-a-camel scuba-diving snorkelling make-a-wish' },
        ],
      },
    ],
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
    reading: {
      title: 'Grandpa’s Dream',
      text: [
        'The half-term holiday starts next week. Selin’s grandpa is seventy years old and he has got a dream. He wants to see the sea! He lives in a small village near a lake, and the coast is far from his home.',
        'The family is making a plan now. They are going to travel to İzmir by train. They aren’t going to stay in a hotel, because Aunt Nur has got a house near the beach. Selin is going to build a giant sandcastle and her brother is going to collect seashells.',
        '“What are you going to do at the seaside, Grandpa?” asks Selin. Grandpa is packing his bag. There is only one thing in it: his sunglasses. “I’m not going to rest,” he says. “I’m going to swim every day!”',
      ],
      items: [
        { say: 'Grandpa lives near the sea.', proof: 'He lives in a small village near a lake', fix: { sample: 'Grandpa lives near a lake.', needs: /lake/i } },
        { say: 'They are going to travel by plane.', proof: 'They are going to travel to İzmir by train.', fix: { sample: 'They are going to travel by train.', needs: /train/i } },
        { say: 'Aunt Nur has got a house near the beach.', proof: 'Aunt Nur has got a house near the beach.' },
        { say: 'Selin is going to build a sandcastle.', proof: 'Selin is going to build a giant sandcastle' },
        { say: 'There is a book in Grandpa’s bag.', proof: 'There is only one thing in it: his sunglasses.', fix: { sample: 'There are sunglasses in Grandpa’s bag.', needs: /sunglasses/i } },
        { say: 'Grandpa is going to swim every day.', proof: '“I’m going to swim every day!”' },
      ],
    },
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
