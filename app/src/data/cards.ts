/**
 * Tüm kartlar burada. Yeni kart eklemek için ilgili kategoriye bir satır yaz:
 *
 *   { id: 'lion', en: 'Lion', tr: 'Aslan', color: 'orange', art: 'lion' },
 *
 * art  : Fluent Emoji adı. Başka set için "circle-flags:tr" gibi önek kullan.
 *        "custom:apricot" ise art/custom/apricot.svg dosyasını kullanır.
 *
 * ex   : örnek cümle ve Türkçesi. art yoksa ex zorunludur.
 *
 * Her kelime burada bir kez durur; okul temaları (school.ts) kelimeleri id ile çağırır.
 * Sonra tools/audio klasöründe `npm start` çalıştır: kelimenin ve cümlenin sesini üretir.
 */

export type Color =
  | 'red' | 'orange' | 'yellow' | 'green' | 'teal'
  | 'blue' | 'purple' | 'pink' | 'brown' | 'slate'

export type Art =
  | string
  /** Ana çizimin köşesine küçük ikinci çizim koyar (ör. aşçı + ekmek = fırıncı). */
  | { base: string; badge: string }
  /** Çizimin bir noktasını halkayla işaretler. x, y ve size yüzde cinsinden. */
  | { base: string; x: number; y: number; size?: number }
  | { number: number }
  | { month: number; icon: string }

export interface Card {
  id: string
  en: string
  tr: string
  color: Color
  /** Çizimi olmayan kart, kelimeyi örnek cümlesiyle gösterir. */
  art?: Art
  /** Örnek cümle ve Türkçesi. */
  ex?: [en: string, tr: string]
  /** Kalıp kartı: cümlenin değişebilen parçasının seçenekleri. */
  slots?: Slot[]
}

export interface Slot {
  /** Cümlenin tamamı; değişen parça köşeli ayraç içinde: "Can I have [a tea], please?" */
  en: string
  tr: string
  art: string
}

export interface Category {
  id: string
  name: string
  color: Color
  icon: string
  cards: Card[]
}

const BODY = 'custom:body'
const HEAD = 'custom:bust'

export const categories: Category[] = [
  {
    id: 'hayvanlar', name: 'Hayvanlar', color: 'orange', icon: 'lion',
    cards: [
      { id: 'lion', en: 'Lion', tr: 'Aslan', color: 'orange', art: 'lion', ex: ['A lion sleeps for most of the day.', 'Aslan günün çoğunu uyuyarak geçirir.'] },
      { id: 'fish', en: 'Fish', tr: 'Balık', color: 'blue', art: 'fish' },
      { id: 'bird', en: 'Bird', tr: 'Kuş', color: 'teal', art: 'bird', ex: ['A small bird is singing in the tree.', 'Ağaçta küçük bir kuş ötüyor.'] },
      { id: 'cat', en: 'Cat', tr: 'Kedi', color: 'yellow', art: 'cat' },
      { id: 'cow', en: 'Cow', tr: 'İnek', color: 'slate', art: 'cow' },
      { id: 'dog', en: 'Dog', tr: 'Köpek', color: 'brown', art: 'dog' },
      { id: 'duck', en: 'Duck', tr: 'Ördek', color: 'green', art: 'duck' },
      { id: 'elephant', en: 'Elephant', tr: 'Fil', color: 'slate', art: 'elephant', ex: ['An elephant drinks water with its trunk.', 'Fil suyu hortumuyla içer.'] },
      { id: 'fox', en: 'Fox', tr: 'Tilki', color: 'orange', art: 'fox' },
      { id: 'turtle', en: 'Turtle', tr: 'Kaplumbağa', color: 'green', art: 'turtle' },
      { id: 'sheep', en: 'Sheep', tr: 'Koyun', color: 'pink', art: 'ewe' },
      { id: 'wolf', en: 'Wolf', tr: 'Kurt', color: 'slate', art: 'wolf', ex: ['A wolf lives in a family group.', 'Kurt aile grubu içinde yaşar.'] },
      { id: 'monkey', en: 'Monkey', tr: 'Maymun', color: 'brown', art: 'monkey', ex: ['The monkey is eating a banana.', 'Maymun muz yiyor.'] },
      { id: 'mouse', en: 'Mouse', tr: 'Fare', color: 'purple', art: 'mouse' },
      { id: 'rabbit', en: 'Rabbit', tr: 'Tavşan', color: 'pink', art: 'rabbit' },
      { id: 'shark', en: 'Shark', tr: 'Köpek balığı', color: 'blue', art: 'shark', ex: ['A shark never stops swimming.', 'Köpek balığı yüzmeyi hiç bırakmaz.'] },
      { id: 'snake', en: 'Snake', tr: 'Yılan', color: 'green', art: 'snake', ex: ['A snake has no legs.', 'Yılanın bacakları yoktur.'] },
      { id: 'tiger', en: 'Tiger', tr: 'Kaplan', color: 'orange', art: 'tiger-face', ex: ['A tiger hunts alone at night.', 'Kaplan gece tek başına avlanır.'] },
      { id: 'bear', en: 'Bear', tr: 'Ayı', color: 'brown', art: 'bear', ex: ['The bear is looking for honey.', 'Ayı bal arıyor.'] },
      { id: 'giraffe', en: 'Giraffe', tr: 'Zürafa', color: 'yellow', art: 'giraffe', ex: ['A giraffe has a very long neck.', 'Zürafanın çok uzun bir boynu vardır.'] },
      { id: 'zebra', en: 'Zebra', tr: 'Zebra', color: 'slate', art: 'zebra', ex: ['Every zebra has different stripes.', 'Her zebranın çizgileri farklıdır.'] },
      { id: 'penguin', en: 'Penguin', tr: 'Penguen', color: 'blue', art: 'penguin', ex: ['A penguin can swim, but it can\'t fly.', 'Penguen yüzebilir ama uçamaz.'] },
      { id: 'parrot', en: 'Parrot', tr: 'Papağan', color: 'green', art: 'parrot', ex: ['My parrot can say my name.', 'Papağanım adımı söyleyebiliyor.'] },
      { id: 'crocodile', en: 'Crocodile', tr: 'Timsah', color: 'green', art: 'crocodile', ex: ['A crocodile waits quietly in the river.', 'Timsah nehirde sessizce bekler.'] },
      { id: 'gorilla', en: 'Gorilla', tr: 'Goril', color: 'slate', art: 'gorilla', ex: ['A gorilla eats leaves and fruit.', 'Goril yaprak ve meyve yer.'] },
      { id: 'leopard', en: 'Leopard', tr: 'Leopar', color: 'yellow', art: 'leopard', ex: ['The leopard is sleeping on a branch.', 'Leopar bir dalda uyuyor.'] },
      { id: 'whale', en: 'Whale', tr: 'Balina', color: 'blue', art: 'spouting-whale', ex: ['A whale is a mammal, not a fish.', 'Balina balık değil, memelidir.'] },
      { id: 'eagle', en: 'Eagle', tr: 'Kartal', color: 'brown', art: 'eagle', ex: ['An eagle can see a mouse from the sky.', 'Kartal gökyüzünden bir fareyi görebilir.'] },
      { id: 'seal', en: 'Seal', tr: 'Fok', color: 'slate', art: 'seal', ex: ['The seal is lying on the ice.', 'Fok buzun üstünde yatıyor.'] },
      { id: 'seagull', en: 'Seagull', tr: 'Martı', color: 'teal', ex: ['A seagull took my simit!', 'Bir martı simidimi kaptı!'] },
    ],
  },
  {
    id: 'doga', name: 'Doğa', color: 'green', icon: 'national-park',
    cards: [
      { id: 'insect', en: 'Insect', tr: 'Böcek', color: 'green', art: 'beetle', ex: ['An insect has six legs.', 'Böceğin altı bacağı vardır.'] },
      { id: 'reptile', en: 'Reptile', tr: 'Sürüngen', color: 'teal', art: 'lizard', ex: ['A snake is a reptile.', 'Yılan bir sürüngendir.'] },
      { id: 'mammal', en: 'Mammal', tr: 'Memeli', color: 'pink', ex: ['A mammal feeds its babies with milk.', 'Memeli, yavrusunu sütle besler.'] },
      { id: 'tail', en: 'Tail', tr: 'Kuyruk', color: 'orange', ex: ['A monkey has a long tail.', 'Maymunun uzun bir kuyruğu vardır.'] },
      { id: 'tusk', en: 'Tusk', tr: 'Fil dişi', color: 'slate', ex: ['An elephant has two long tusks.', 'Filin iki uzun dişi vardır.'] },
      { id: 'paw', en: 'Paw', tr: 'Pati', color: 'brown', art: 'paw-prints', ex: ['The cat is washing its paw.', 'Kedi patisini temizliyor.'] },
      { id: 'wing', en: 'Wing', tr: 'Kanat', color: 'blue', art: 'wing', ex: ['The bird has a broken wing.', 'Kuşun kanadı kırık.'] },
      { id: 'farm', en: 'Farm', tr: 'Çiftlik', color: 'red', ex: ['My grandpa has cows on his farm.', 'Dedemin çiftliğinde inekleri var.'] },
      { id: 'field', en: 'Field', tr: 'Tarla', color: 'yellow', ex: ['The horses are running in the field.', 'Atlar tarlada koşuyor.'] },
      { id: 'forest', en: 'Forest', tr: 'Orman', color: 'green', art: 'deciduous-tree', ex: ['Bears live in the forest.', 'Ayılar ormanda yaşar.'] },
      { id: 'jungle', en: 'Jungle', tr: 'Yağmur ormanı', color: 'teal', art: 'palm-tree', ex: ['It rains a lot in the jungle.', 'Yağmur ormanına çok yağmur yağar.'] },
      { id: 'river', en: 'River', tr: 'Nehir', color: 'blue', ex: ['We swim in the river in summer.', 'Yazın nehirde yüzeriz.'] },
      { id: 'coast', en: 'Coast', tr: 'Kıyı', color: 'orange', art: 'beach-with-umbrella', ex: ['They have a house on the coast.', 'Kıyıda bir evleri var.'] },
      { id: 'savanna', en: 'Savanna', tr: 'Savan', color: 'yellow', ex: ['Zebras and lions live in the savanna.', 'Zebralar ve aslanlar savanda yaşar.'] },
      { id: 'ocean', en: 'Ocean', tr: 'Okyanus', color: 'blue', art: 'water-wave', ex: ['The ocean is very deep.', 'Okyanus çok derindir.'] },
      { id: 'sky', en: 'Sky', tr: 'Gökyüzü', color: 'teal', art: 'sun-behind-cloud', ex: ['There isn\'t a cloud in the sky.', 'Gökyüzünde tek bulut yok.'] },
      { id: 'national-park', en: 'National park', tr: 'Milli park', color: 'green', art: 'national-park', ex: ['You can\'t hunt in a national park.', 'Milli parkta avlanamazsın.'] },
      { id: 'attack', en: 'Attack', tr: 'Saldırmak', color: 'red', ex: ['Tigers attack from behind.', 'Kaplanlar arkadan saldırır.'] },
      { id: 'move', en: 'Move', tr: 'Hareket etmek', color: 'purple', ex: ['Don\'t move! There is a bee on your arm.', 'Kıpırdama! Kolunda arı var.'] },
      { id: 'hunt', en: 'Hunt', tr: 'Avlanmak', color: 'brown', ex: ['Owls hunt at night.', 'Baykuşlar gece avlanır.'] },
      { id: 'run', en: 'Run', tr: 'Koşmak', color: 'orange', art: 'person-running', ex: ['I run in the park every morning.', 'Her sabah parkta koşarım.'] },
      { id: 'survive', en: 'Survive', tr: 'Hayatta kalmak', color: 'green', ex: ['Camels can survive without water for days.', 'Develer susuz günlerce hayatta kalabilir.'] },
      { id: 'talk', en: 'Talk', tr: 'Konuşmak', color: 'blue', art: 'speaking-head', ex: ['Can we talk after class?', 'Dersten sonra konuşabilir miyiz?'] },
      { id: 'fly', en: 'Fly', tr: 'Uçmak', color: 'teal', art: 'dove', ex: ['Penguins can\'t fly.', 'Penguenler uçamaz.'] },
      { id: 'climb', en: 'Climb', tr: 'Tırmanmak', color: 'slate', art: 'person-climbing', ex: ['Cats can climb trees.', 'Kediler ağaca tırmanabilir.'] },
      { id: 'swing', en: 'Swing', tr: 'Sallanmak', color: 'pink', ex: ['The monkeys swing from tree to tree.', 'Maymunlar ağaçtan ağaca sallanır.'] },
      { id: 'wild', en: 'Wild', tr: 'Vahşi', color: 'red', ex: ['Don\'t feed wild animals.', 'Vahşi hayvanları beslemeyin.'] },
      { id: 'huge', en: 'Huge', tr: 'Devasa', color: 'blue', ex: ['The whale was huge, like a bus.', 'Balina devasaydı, otobüs gibiydi.'] },
      { id: 'enormous', en: 'Enormous', tr: 'Kocaman', color: 'purple', ex: ['They live in an enormous house.', 'Kocaman bir evde yaşıyorlar.'] },
      { id: 'furry', en: 'Furry', tr: 'Tüylü', color: 'brown', art: 'poodle', ex: ['My cat is small and furry.', 'Kedim küçük ve tüylü.'] },
      { id: 'quiet', en: 'Quiet', tr: 'Sessiz', color: 'slate', art: 'shushing-face', ex: ['Please be quiet in the library.', 'Kütüphanede lütfen sessiz ol.'] },
      { id: 'scary', en: 'Scary', tr: 'Korkutucu', color: 'purple', ex: ['That film was too scary for me.', 'O film benim için fazla korkutucuydu.'] },
      { id: 'quick', en: 'Quick', tr: 'Çabuk', color: 'yellow', art: 'high-voltage', ex: ['Let\'s have a quick breakfast.', 'Çabucak bir kahvaltı yapalım.'] },
      { id: 'strong', en: 'Strong', tr: 'Güçlü', color: 'orange', art: 'flexed-biceps', ex: ['My sister is stronger than me.', 'Ablam benden güçlü.'] },
      { id: 'dangerous', en: 'Dangerous', tr: 'Tehlikeli', color: 'red', art: 'warning', ex: ['It\'s dangerous to swim here.', 'Burada yüzmek tehlikeli.'] },
      { id: 'fast', en: 'Fast', tr: 'Hızlı', color: 'blue', art: 'racing-car', ex: ['This train is very fast.', 'Bu tren çok hızlı.'] },
      { id: 'slow', en: 'Slow', tr: 'Yavaş', color: 'green', art: 'snail', ex: ['My computer is slow today.', 'Bilgisayarım bugün yavaş.'] },
    ],
  },
  {
    id: 'meyveler', name: 'Meyveler', color: 'red', icon: 'strawberry',
    cards: [
      { id: 'pineapple', en: 'Pineapple', tr: 'Ananas', color: 'yellow', art: 'pineapple' },
      { id: 'apple', en: 'Apple', tr: 'Elma', color: 'red', art: 'red-apple' },
      { id: 'pear', en: 'Pear', tr: 'Armut', color: 'green', art: 'pear' },
      { id: 'banana', en: 'Banana', tr: 'Muz', color: 'yellow', art: 'banana' },
      { id: 'cherry', en: 'Cherry', tr: 'Kiraz', color: 'red', art: 'cherries' },
      { id: 'strawberry', en: 'Strawberry', tr: 'Çilek', color: 'pink', art: 'strawberry' },
      { id: 'watermelon', en: 'Watermelon', tr: 'Karpuz', color: 'green', art: 'watermelon' },
      { id: 'grape', en: 'Grape', tr: 'Üzüm', color: 'purple', art: 'grapes' },
      { id: 'apricot', en: 'Apricot', tr: 'Kayısı', color: 'orange', art: 'custom:apricot' },
      { id: 'kiwi', en: 'Kiwi', tr: 'Kivi', color: 'brown', art: 'kiwi-fruit' },
      { id: 'melon', en: 'Melon', tr: 'Kavun', color: 'teal', art: 'melon' },
      { id: 'orange', en: 'Orange', tr: 'Portakal', color: 'orange', art: 'tangerine' },
      { id: 'peach', en: 'Peach', tr: 'Şeftali', color: 'pink', art: 'peach' },
    ],
  },
  {
    id: 'sebzeler', name: 'Sebzeler', color: 'green', icon: 'carrot',
    cards: [
      { id: 'chili-pepper', en: 'Chili Pepper', tr: 'Acı Biber', color: 'red', art: 'hot-pepper' },
      { id: 'pumpkin', en: 'Pumpkin', tr: 'Bal Kabağı', color: 'orange', art: 'custom:pumpkin' },
      { id: 'broccoli', en: 'Broccoli', tr: 'Brokoli', color: 'green', art: 'broccoli' },
      { id: 'tomato', en: 'Tomato', tr: 'Domates', color: 'red', art: 'tomato' },
      { id: 'courgette', en: 'Courgette', tr: 'Kabak', color: 'green', art: 'custom:courgette' },
      { id: 'cauliflower', en: 'Cauliflower', tr: 'Karnabahar', color: 'teal', art: 'custom:cauliflower' },
      { id: 'mushroom', en: 'Mushroom', tr: 'Mantar', color: 'brown', art: 'mushroom' },
      { id: 'sweetcorn', en: 'Sweetcorn', tr: 'Mısır', color: 'yellow', art: 'ear-of-corn' },
      { id: 'potato', en: 'Potato', tr: 'Patates', color: 'brown', art: 'potato' },
      { id: 'eggplant', en: 'Eggplant', tr: 'Patlıcan', color: 'purple', art: 'eggplant' },
      { id: 'cucumber', en: 'Cucumber', tr: 'Salatalık', color: 'green', art: 'cucumber' },
      { id: 'garlic', en: 'Garlic', tr: 'Sarımsak', color: 'slate', art: 'garlic' },
      { id: 'carrot', en: 'Carrot', tr: 'Havuç', color: 'orange', art: 'carrot' },
      { id: 'onion', en: 'Onion', tr: 'Soğan', color: 'brown', art: 'onion' },
      { id: 'radish', en: 'Radish', tr: 'Turp', color: 'pink', art: 'custom:radish' },
      { id: 'beans', en: 'Beans', tr: 'Fasulye', color: 'brown', art: 'beans' },
      { id: 'lettuce', en: 'Lettuce', tr: 'Marul', color: 'green', art: 'leafy-green' },
    ],
  },
  {
    id: 'duygular', name: 'Duygular', color: 'yellow', icon: 'grinning-face-with-smiling-eyes',
    cards: [
      { id: 'happy', en: 'Happy', tr: 'Mutlu', color: 'yellow', art: 'grinning-face-with-smiling-eyes' },
      { id: 'sad', en: 'Sad', tr: 'Üzgün', color: 'blue', art: 'crying-face' },
      { id: 'angry', en: 'Angry', tr: 'Kızgın', color: 'red', art: 'angry-face' },
      { id: 'scared', en: 'Scared', tr: 'Korkmuş', color: 'purple', art: 'fearful-face' },
      { id: 'anxious', en: 'Anxious', tr: 'Endişeli', color: 'teal', art: 'anxious-face-with-sweat' },
      { id: 'stressed', en: 'Stressed', tr: 'Stresli', color: 'orange', art: 'exploding-head' },
      { id: 'sleepy', en: 'Sleepy', tr: 'Uykulu', color: 'slate', art: 'sleeping-face' },
      { id: 'tired', en: 'Tired', tr: 'Yorgun', color: 'brown', art: 'weary-face' },
      { id: 'sick', en: 'Sick', tr: 'Hasta', color: 'green', art: 'face-with-thermometer' },
    ],
  },
  {
    id: 'hava-durumu', name: 'Hava Durumu', color: 'blue', icon: 'sun-behind-cloud',
    cards: [
      { id: 'sunny', en: 'Sunny', tr: 'Güneşli', color: 'yellow', art: 'sun' },
      { id: 'cloudy', en: 'Cloudy', tr: 'Bulutlu', color: 'slate', art: 'cloud' },
      { id: 'partly-cloudy', en: 'Partly Cloudy', tr: 'Parçalı Bulutlu', color: 'blue', art: 'sun-behind-cloud' },
      { id: 'rainy', en: 'Rainy', tr: 'Yağmurlu', color: 'blue', art: 'cloud-with-rain' },
      { id: 'snowy', en: 'Snowy', tr: 'Karlı', color: 'teal', art: 'cloud-with-snow' },
      { id: 'stormy', en: 'Stormy', tr: 'Fırtınalı', color: 'purple', art: 'cloud-with-lightning-and-rain' },
      { id: 'foggy', en: 'Foggy', tr: 'Sisli', color: 'slate', art: 'foggy' },
      { id: 'windy', en: 'Windy', tr: 'Rüzgarlı', color: 'teal', art: 'wind-face' },
      { id: 'rainbow', en: 'Rainbow', tr: 'Gökkuşağı', color: 'pink', art: 'rainbow' },
      { id: 'tornado', en: 'Tornado', tr: 'Hortum', color: 'slate', art: 'tornado' },
    ],
  },
  {
    id: 'meslekler', name: 'Meslekler', color: 'teal', icon: 'artist',
    cards: [
      { id: 'architect', en: 'Architect', tr: 'Mimar', color: 'blue', art: { base: 'office-worker', badge: 'triangular-ruler' } },
      { id: 'artist', en: 'Artist', tr: 'Ressam', color: 'pink', art: 'artist' },
      { id: 'chef', en: 'Chef', tr: 'Aşçı', color: 'red', art: 'cook' },
      { id: 'lawyer', en: 'Lawyer', tr: 'Avukat', color: 'purple', art: { base: 'office-worker', badge: 'balance-scale' } },
      { id: 'baker', en: 'Baker', tr: 'Fırıncı', color: 'orange', art: { base: 'cook', badge: 'baguette-bread' } },
      { id: 'farmer', en: 'Farmer', tr: 'Çiftçi', color: 'green', art: 'farmer' },
      { id: 'doctor', en: 'Doctor', tr: 'Doktor', color: 'teal', art: 'health-worker' },
      { id: 'engineer', en: 'Engineer', tr: 'Mühendis', color: 'yellow', art: { base: 'construction-worker', badge: 'gear' } },
      { id: 'teacher', en: 'Teacher', tr: 'Öğretmen', color: 'brown', art: 'teacher' },
      { id: 'police', en: 'Police', tr: 'Polis', color: 'blue', art: 'police-officer' },
    ],
  },
  {
    id: 'vucut', name: 'Vücut', color: 'pink', icon: 'flexed-biceps',
    cards: [
      { id: 'body', en: 'Body', tr: 'Vücut', color: 'teal', art: BODY },
      { id: 'head', en: 'Head', tr: 'Kafa', color: 'orange', art: { base: BODY, x: 50, y: 12, size: 27 } },
      { id: 'hair', en: 'Hair', tr: 'Saç', color: 'brown', art: { base: HEAD, x: 50, y: 15, size: 36 } },
      { id: 'face', en: 'Face', tr: 'Yüz', color: 'pink', art: { base: HEAD, x: 50, y: 44, size: 54 } },
      { id: 'eye', en: 'Eye', tr: 'Göz', color: 'blue', art: 'eye' },
      { id: 'ear', en: 'Ear', tr: 'Kulak', color: 'orange', art: 'ear' },
      { id: 'nose', en: 'Nose', tr: 'Burun', color: 'pink', art: 'nose' },
      { id: 'mouth', en: 'Mouth', tr: 'Ağız', color: 'red', art: 'mouth' },
      { id: 'cheeks', en: 'Cheeks', tr: 'Yanak', color: 'pink', art: { base: HEAD, x: 35, y: 53, size: 17 } },
      { id: 'chin', en: 'Chin', tr: 'Çene', color: 'purple', art: { base: HEAD, x: 50, y: 67, size: 17 } },
      { id: 'neck', en: 'Neck', tr: 'Boyun', color: 'teal', art: { base: HEAD, x: 50, y: 77, size: 19 } },
      { id: 'shoulder', en: 'Shoulder', tr: 'Omuz', color: 'blue', art: { base: BODY, x: 35, y: 32, size: 16 } },
      { id: 'chest', en: 'Chest', tr: 'Göğüs', color: 'red', art: { base: BODY, x: 50, y: 37, size: 19 } },
      { id: 'belly', en: 'Belly', tr: 'Karın', color: 'orange', art: { base: BODY, x: 50, y: 49, size: 19 } },
      { id: 'arm', en: 'Arm', tr: 'Kol', color: 'brown', art: 'flexed-biceps' },
      { id: 'elbow', en: 'Elbow', tr: 'Dirsek', color: 'green', art: { base: BODY, x: 27, y: 47, size: 16 } },
      { id: 'hand', en: 'Hand', tr: 'El', color: 'yellow', art: 'hand-with-fingers-splayed' },
      { id: 'finger', en: 'Finger', tr: 'Parmak', color: 'purple', art: 'index-pointing-up' },
      { id: 'hips', en: 'Hips', tr: 'Kalça', color: 'slate', art: { base: BODY, x: 38, y: 60, size: 17 } },
      { id: 'leg', en: 'Leg', tr: 'Bacak', color: 'teal', art: 'leg' },
      { id: 'knee', en: 'Knee', tr: 'Diz', color: 'green', art: { base: 'leg', x: 70, y: 43, size: 27 } },
      { id: 'ankle', en: 'Ankle', tr: 'Ayak Bileği', color: 'blue', art: { base: 'leg', x: 62, y: 76, size: 21 } },
      { id: 'foot', en: 'Foot', tr: 'Ayak', color: 'brown', art: 'foot' },
      { id: 'toe', en: 'Toe', tr: 'Ayak Parmağı', color: 'pink', art: { base: 'foot', x: 13, y: 80, size: 22 } },
    ],
  },
  {
    id: 'organlar', name: 'Organlar', color: 'red', icon: 'anatomical-heart',
    cards: [
      { id: 'lung', en: 'Lung', tr: 'Akciğer', color: 'pink', art: 'lungs' },
      { id: 'heart', en: 'Heart', tr: 'Kalp', color: 'red', art: 'anatomical-heart' },
      { id: 'brain', en: 'Brain', tr: 'Beyin', color: 'purple', art: 'brain' },
      { id: 'liver', en: 'Liver', tr: 'Karaciğer', color: 'brown', art: 'custom:liver' },
      { id: 'kidney', en: 'Kidney', tr: 'Böbrek', color: 'orange', art: 'custom:kidney' },
      { id: 'stomach', en: 'Stomach', tr: 'Mide', color: 'teal', art: 'custom:stomach' },
      { id: 'intestine', en: 'Intestine', tr: 'Bağırsak', color: 'slate', art: 'custom:intestine' },
    ],
  },
  {
    id: 'sayilar', name: 'Sayılar', color: 'purple', icon: 'input-numbers',
    cards: [
      { id: 'zero', en: 'Zero', tr: 'Sıfır', color: 'slate', art: { number: 0 } },
      { id: 'one', en: 'One', tr: 'Bir', color: 'orange', art: { number: 1 } },
      { id: 'two', en: 'Two', tr: 'İki', color: 'blue', art: { number: 2 } },
      { id: 'three', en: 'Three', tr: 'Üç', color: 'green', art: { number: 3 } },
      { id: 'four', en: 'Four', tr: 'Dört', color: 'red', art: { number: 4 } },
      { id: 'five', en: 'Five', tr: 'Beş', color: 'teal', art: { number: 5 } },
      { id: 'six', en: 'Six', tr: 'Altı', color: 'pink', art: { number: 6 } },
      { id: 'seven', en: 'Seven', tr: 'Yedi', color: 'yellow', art: { number: 7 } },
      { id: 'eight', en: 'Eight', tr: 'Sekiz', color: 'purple', art: { number: 8 } },
      { id: 'nine', en: 'Nine', tr: 'Dokuz', color: 'brown', art: { number: 9 } },
      { id: 'ten', en: 'Ten', tr: 'On', color: 'blue', art: { number: 10 } },
    ],
  },
  {
    id: 'aylar', name: 'Aylar', color: 'teal', icon: 'calendar',
    cards: [
      { id: 'january', en: 'January', tr: 'Ocak', color: 'blue', art: { month: 1, icon: 'snowman' } },
      { id: 'february', en: 'February', tr: 'Şubat', color: 'teal', art: { month: 2, icon: 'snowflake' } },
      { id: 'march', en: 'March', tr: 'Mart', color: 'green', art: { month: 3, icon: 'seedling' } },
      { id: 'april', en: 'April', tr: 'Nisan', color: 'purple', art: { month: 4, icon: 'umbrella-with-rain-drops' } },
      { id: 'may', en: 'May', tr: 'Mayıs', color: 'pink', art: { month: 5, icon: 'tulip' } },
      { id: 'june', en: 'June', tr: 'Haziran', color: 'red', art: { month: 6, icon: 'cherries' } },
      { id: 'july', en: 'July', tr: 'Temmuz', color: 'yellow', art: { month: 7, icon: 'sunflower' } },
      { id: 'august', en: 'August', tr: 'Ağustos', color: 'orange', art: { month: 8, icon: 'beach-with-umbrella' } },
      { id: 'september', en: 'September', tr: 'Eylül', color: 'brown', art: { month: 9, icon: 'backpack' } },
      { id: 'october', en: 'October', tr: 'Ekim', color: 'orange', art: { month: 10, icon: 'maple-leaf' } },
      { id: 'november', en: 'November', tr: 'Kasım', color: 'brown', art: { month: 11, icon: 'fallen-leaf' } },
      { id: 'december', en: 'December', tr: 'Aralık', color: 'green', art: { month: 12, icon: 'evergreen-tree' } },
    ],
  },
  {
    id: 'gok-cisimleri', name: 'Gök Cisimleri', color: 'slate', icon: 'ringed-planet',
    cards: [
      { id: 'sun', en: 'Sun', tr: 'Güneş', color: 'yellow', art: 'sun' },
      { id: 'moon', en: 'Moon', tr: 'Ay', color: 'slate', art: 'full-moon' },
      { id: 'mercury', en: 'Mercury', tr: 'Merkür', color: 'brown', art: 'custom:mercury' },
      { id: 'venus', en: 'Venus', tr: 'Venüs', color: 'orange', art: 'custom:venus' },
      { id: 'earth', en: 'Earth', tr: 'Dünya', color: 'green', art: 'globe-showing-europe-africa' },
      { id: 'mars', en: 'Mars', tr: 'Mars', color: 'red', art: 'custom:mars' },
      { id: 'jupiter', en: 'Jupiter', tr: 'Jüpiter', color: 'brown', art: 'custom:jupiter' },
      { id: 'saturn', en: 'Saturn', tr: 'Satürn', color: 'purple', art: 'ringed-planet' },
      { id: 'uranus', en: 'Uranus', tr: 'Uranüs', color: 'teal', art: 'custom:uranus' },
      { id: 'neptune', en: 'Neptune', tr: 'Neptün', color: 'blue', art: 'custom:neptune' },
      { id: 'pluto', en: 'Pluto', tr: 'Plüton', color: 'pink', art: 'custom:pluto' },
    ],
  },
  {
    id: 'ulkeler', name: 'Ülkeler', color: 'blue', icon: 'globe-with-meridians',
    cards: [
      { id: 'turkiye', en: 'Türkiye', tr: 'Türkiye', color: 'red', art: 'circle-flags:tr' },
      { id: 'germany', en: 'Germany', tr: 'Almanya', color: 'slate', art: 'circle-flags:de' },
      { id: 'america', en: 'America', tr: 'Amerika', color: 'blue', art: 'circle-flags:us' },
      { id: 'argentina', en: 'Argentina', tr: 'Arjantin', color: 'teal', art: 'circle-flags:ar' },
      { id: 'brazil', en: 'Brazil', tr: 'Brezilya', color: 'green', art: 'circle-flags:br' },
      { id: 'china', en: 'China', tr: 'Çin', color: 'red', art: 'circle-flags:cn' },
      { id: 'egypt', en: 'Egypt', tr: 'Mısır', color: 'yellow', art: 'circle-flags:eg' },
      { id: 'england', en: 'England', tr: 'İngiltere', color: 'red', art: 'circle-flags:gb-eng' },
      { id: 'morocco', en: 'Morocco', tr: 'Fas', color: 'pink', art: 'circle-flags:ma' },
      { id: 'france', en: 'France', tr: 'Fransa', color: 'blue', art: 'circle-flags:fr' },
      { id: 'spain', en: 'Spain', tr: 'İspanya', color: 'orange', art: 'circle-flags:es' },
      { id: 'italy', en: 'Italy', tr: 'İtalya', color: 'green', art: 'circle-flags:it' },
      { id: 'south-korea', en: 'South Korea', tr: 'Güney Kore', color: 'purple', art: 'circle-flags:kr' },
      { id: 'russia', en: 'Russia', tr: 'Rusya', color: 'brown', art: 'circle-flags:ru' },
    ],
  },
]

/** Bir kartın kullandığı tüm çizim adları. */
export function artNames(art: Art | undefined): string[] {
  if (!art) return []
  if (typeof art === 'string') return [art]
  if ('number' in art) return []
  if ('month' in art) return [art.icon]
  return 'badge' in art ? [art.base, art.badge] : [art.base]
}

/** "circle-flags:tr" -> "circle-flags-tr.webp" */
export const artFile = (name: string) => `${name.replace(':', '-')}.webp`
