/**
 * Tüm kartlar burada. Yeni kart eklemek için ilgili kategoriye bir satır yaz:
 *
 *   { id: 'lion', en: 'Lion', tr: 'Aslan', color: 'orange', art: 'lion' },
 *
 * art  : Fluent Emoji adı. Başka set için "circle-flags:tr" gibi önek kullan.
 *        "custom:apricot" ise art/custom/apricot.svg dosyasını kullanır.
 * audio: public/audio/<id>.mp3 varsa true. Yoksa tarayıcının sesi okur.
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
  art: Art
  audio?: boolean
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
      { id: 'lion', en: 'Lion', tr: 'Aslan', color: 'orange', art: 'lion', audio: true },
      { id: 'fish', en: 'Fish', tr: 'Balık', color: 'blue', art: 'fish', audio: true },
      { id: 'bird', en: 'Bird', tr: 'Kuş', color: 'teal', art: 'bird', audio: true },
      { id: 'cat', en: 'Cat', tr: 'Kedi', color: 'yellow', art: 'cat', audio: true },
      { id: 'cow', en: 'Cow', tr: 'İnek', color: 'slate', art: 'cow', audio: true },
      { id: 'dog', en: 'Dog', tr: 'Köpek', color: 'brown', art: 'dog', audio: true },
      { id: 'duck', en: 'Duck', tr: 'Ördek', color: 'green', art: 'duck', audio: true },
      { id: 'elephant', en: 'Elephant', tr: 'Fil', color: 'slate', art: 'elephant', audio: true },
      { id: 'fox', en: 'Fox', tr: 'Tilki', color: 'orange', art: 'fox', audio: true },
      { id: 'turtle', en: 'Turtle', tr: 'Kaplumbağa', color: 'green', art: 'turtle', audio: true },
      { id: 'sheep', en: 'Sheep', tr: 'Koyun', color: 'pink', art: 'ewe', audio: true },
      { id: 'wolf', en: 'Wolf', tr: 'Kurt', color: 'slate', art: 'wolf', audio: true },
      { id: 'monkey', en: 'Monkey', tr: 'Maymun', color: 'brown', art: 'monkey', audio: true },
      { id: 'mouse', en: 'Mouse', tr: 'Fare', color: 'purple', art: 'mouse' },
      { id: 'rabbit', en: 'Rabbit', tr: 'Tavşan', color: 'pink', art: 'rabbit', audio: true },
      { id: 'shark', en: 'Shark', tr: 'Köpekbalığı', color: 'blue', art: 'shark', audio: true },
      { id: 'snake', en: 'Snake', tr: 'Yılan', color: 'green', art: 'snake', audio: true },
    ],
  },
  {
    id: 'meyveler', name: 'Meyveler', color: 'red', icon: 'strawberry',
    cards: [
      { id: 'pineapple', en: 'Pineapple', tr: 'Ananas', color: 'yellow', art: 'pineapple', audio: true },
      { id: 'apple', en: 'Apple', tr: 'Elma', color: 'red', art: 'red-apple', audio: true },
      { id: 'pear', en: 'Pear', tr: 'Armut', color: 'green', art: 'pear', audio: true },
      { id: 'banana', en: 'Banana', tr: 'Muz', color: 'yellow', art: 'banana', audio: true },
      { id: 'cherry', en: 'Cherry', tr: 'Kiraz', color: 'red', art: 'cherries', audio: true },
      { id: 'strawberry', en: 'Strawberry', tr: 'Çilek', color: 'pink', art: 'strawberry', audio: true },
      { id: 'watermelon', en: 'Watermelon', tr: 'Karpuz', color: 'green', art: 'watermelon', audio: true },
      { id: 'grape', en: 'Grape', tr: 'Üzüm', color: 'purple', art: 'grapes' },
      { id: 'apricot', en: 'Apricot', tr: 'Kayısı', color: 'orange', art: 'custom:apricot', audio: true },
      { id: 'kiwi', en: 'Kiwi', tr: 'Kivi', color: 'brown', art: 'kiwi-fruit', audio: true },
      { id: 'melon', en: 'Melon', tr: 'Kavun', color: 'teal', art: 'melon', audio: true },
      { id: 'orange', en: 'Orange', tr: 'Portakal', color: 'orange', art: 'tangerine' },
      { id: 'peach', en: 'Peach', tr: 'Şeftali', color: 'pink', art: 'peach', audio: true },
    ],
  },
  {
    id: 'sebzeler', name: 'Sebzeler', color: 'green', icon: 'carrot',
    cards: [
      { id: 'chili-pepper', en: 'Chili Pepper', tr: 'Acı Biber', color: 'red', art: 'hot-pepper' },
      { id: 'pumpkin', en: 'Pumpkin', tr: 'Bal Kabağı', color: 'orange', art: 'custom:pumpkin' },
      { id: 'broccoli', en: 'Broccoli', tr: 'Brokoli', color: 'green', art: 'broccoli' },
      { id: 'tomato', en: 'Tomato', tr: 'Domates', color: 'red', art: 'tomato', audio: true },
      { id: 'courgette', en: 'Courgette', tr: 'Kabak', color: 'green', art: 'custom:courgette' },
      { id: 'cauliflower', en: 'Cauliflower', tr: 'Karnabahar', color: 'teal', art: 'custom:cauliflower' },
      { id: 'mushroom', en: 'Mushroom', tr: 'Mantar', color: 'brown', art: 'mushroom' },
      { id: 'sweetcorn', en: 'Sweetcorn', tr: 'Mısır', color: 'yellow', art: 'ear-of-corn' },
      { id: 'potato', en: 'Potato', tr: 'Patates', color: 'brown', art: 'potato', audio: true },
      { id: 'eggplant', en: 'Eggplant', tr: 'Patlıcan', color: 'purple', art: 'eggplant' },
      { id: 'cucumber', en: 'Cucumber', tr: 'Salatalık', color: 'green', art: 'cucumber', audio: true },
      { id: 'garlic', en: 'Garlic', tr: 'Sarımsak', color: 'slate', art: 'garlic' },
      { id: 'carrot', en: 'Carrot', tr: 'Havuç', color: 'orange', art: 'carrot', audio: true },
      { id: 'onion', en: 'Onion', tr: 'Soğan', color: 'brown', art: 'onion' },
      { id: 'radish', en: 'Radish', tr: 'Turp', color: 'pink', art: 'custom:radish' },
      { id: 'beans', en: 'Beans', tr: 'Fasulye', color: 'brown', art: 'beans' },
      { id: 'lettuce', en: 'Lettuce', tr: 'Marul', color: 'green', art: 'leafy-green' },
    ],
  },
  {
    id: 'duygular', name: 'Duygular', color: 'yellow', icon: 'grinning-face-with-smiling-eyes',
    cards: [
      { id: 'happy', en: 'Happy', tr: 'Mutlu', color: 'yellow', art: 'grinning-face-with-smiling-eyes', audio: true },
      { id: 'sad', en: 'Sad', tr: 'Üzgün', color: 'blue', art: 'crying-face', audio: true },
      { id: 'angry', en: 'Angry', tr: 'Kızgın', color: 'red', art: 'angry-face', audio: true },
      { id: 'scared', en: 'Scared', tr: 'Korkmuş', color: 'purple', art: 'fearful-face', audio: true },
      { id: 'anxious', en: 'Anxious', tr: 'Endişeli', color: 'teal', art: 'anxious-face-with-sweat', audio: true },
      { id: 'stressed', en: 'Stressed', tr: 'Stresli', color: 'orange', art: 'exploding-head' },
      { id: 'sleepy', en: 'Sleepy', tr: 'Uykulu', color: 'slate', art: 'sleeping-face' },
      { id: 'tired', en: 'Tired', tr: 'Yorgun', color: 'brown', art: 'weary-face', audio: true },
      { id: 'sick', en: 'Sick', tr: 'Hasta', color: 'green', art: 'face-with-thermometer' },
    ],
  },
  {
    id: 'hava-durumu', name: 'Hava Durumu', color: 'blue', icon: 'sun-behind-cloud',
    cards: [
      { id: 'sunny', en: 'Sunny', tr: 'Güneşli', color: 'yellow', art: 'sun', audio: true },
      { id: 'cloudy', en: 'Cloudy', tr: 'Bulutlu', color: 'slate', art: 'cloud', audio: true },
      { id: 'partly-cloudy', en: 'Partly Cloudy', tr: 'Parçalı Bulutlu', color: 'blue', art: 'sun-behind-cloud', audio: true },
      { id: 'rainy', en: 'Rainy', tr: 'Yağmurlu', color: 'blue', art: 'cloud-with-rain', audio: true },
      { id: 'snowy', en: 'Snowy', tr: 'Karlı', color: 'teal', art: 'cloud-with-snow', audio: true },
      { id: 'stormy', en: 'Stormy', tr: 'Fırtınalı', color: 'purple', art: 'cloud-with-lightning-and-rain', audio: true },
      { id: 'foggy', en: 'Foggy', tr: 'Sisli', color: 'slate', art: 'foggy', audio: true },
      { id: 'windy', en: 'Windy', tr: 'Rüzgarlı', color: 'teal', art: 'wind-face', audio: true },
      { id: 'rainbow', en: 'Rainbow', tr: 'Gökkuşağı', color: 'pink', art: 'rainbow', audio: true },
      { id: 'tornado', en: 'Tornado', tr: 'Hortum', color: 'slate', art: 'tornado', audio: true },
    ],
  },
  {
    id: 'meslekler', name: 'Meslekler', color: 'teal', icon: 'artist',
    cards: [
      { id: 'architect', en: 'Architect', tr: 'Mimar', color: 'blue', art: { base: 'office-worker', badge: 'triangular-ruler' }, audio: true },
      { id: 'artist', en: 'Artist', tr: 'Ressam', color: 'pink', art: 'artist', audio: true },
      { id: 'chef', en: 'Chef', tr: 'Aşçı', color: 'red', art: 'cook', audio: true },
      { id: 'lawyer', en: 'Lawyer', tr: 'Avukat', color: 'purple', art: { base: 'office-worker', badge: 'balance-scale' }, audio: true },
      { id: 'baker', en: 'Baker', tr: 'Fırıncı', color: 'orange', art: { base: 'cook', badge: 'baguette-bread' }, audio: true },
      { id: 'farmer', en: 'Farmer', tr: 'Çiftçi', color: 'green', art: 'farmer', audio: true },
      { id: 'doctor', en: 'Doctor', tr: 'Doktor', color: 'teal', art: 'health-worker', audio: true },
      { id: 'engineer', en: 'Engineer', tr: 'Mühendis', color: 'yellow', art: { base: 'construction-worker', badge: 'gear' }, audio: true },
      { id: 'teacher', en: 'Teacher', tr: 'Öğretmen', color: 'brown', art: 'teacher', audio: true },
      { id: 'police', en: 'Police', tr: 'Polis', color: 'blue', art: 'police-officer', audio: true },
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
      { id: 'zero', en: 'Zero', tr: 'Sıfır', color: 'slate', art: { number: 0 }, audio: true },
      { id: 'one', en: 'One', tr: 'Bir', color: 'orange', art: { number: 1 }, audio: true },
      { id: 'two', en: 'Two', tr: 'İki', color: 'blue', art: { number: 2 }, audio: true },
      { id: 'three', en: 'Three', tr: 'Üç', color: 'green', art: { number: 3 }, audio: true },
      { id: 'four', en: 'Four', tr: 'Dört', color: 'red', art: { number: 4 }, audio: true },
      { id: 'five', en: 'Five', tr: 'Beş', color: 'teal', art: { number: 5 }, audio: true },
      { id: 'six', en: 'Six', tr: 'Altı', color: 'pink', art: { number: 6 }, audio: true },
      { id: 'seven', en: 'Seven', tr: 'Yedi', color: 'yellow', art: { number: 7 }, audio: true },
      { id: 'eight', en: 'Eight', tr: 'Sekiz', color: 'purple', art: { number: 8 }, audio: true },
      { id: 'nine', en: 'Nine', tr: 'Dokuz', color: 'brown', art: { number: 9 }, audio: true },
      { id: 'ten', en: 'Ten', tr: 'On', color: 'blue', art: { number: 10 }, audio: true },
    ],
  },
  {
    id: 'aylar', name: 'Aylar', color: 'teal', icon: 'calendar',
    cards: [
      { id: 'january', en: 'January', tr: 'Ocak', color: 'blue', art: { month: 1, icon: 'snowman' }, audio: true },
      { id: 'february', en: 'February', tr: 'Şubat', color: 'teal', art: { month: 2, icon: 'snowflake' }, audio: true },
      { id: 'march', en: 'March', tr: 'Mart', color: 'green', art: { month: 3, icon: 'seedling' }, audio: true },
      { id: 'april', en: 'April', tr: 'Nisan', color: 'purple', art: { month: 4, icon: 'umbrella-with-rain-drops' }, audio: true },
      { id: 'may', en: 'May', tr: 'Mayıs', color: 'pink', art: { month: 5, icon: 'tulip' }, audio: true },
      { id: 'june', en: 'June', tr: 'Haziran', color: 'red', art: { month: 6, icon: 'cherries' }, audio: true },
      { id: 'july', en: 'July', tr: 'Temmuz', color: 'yellow', art: { month: 7, icon: 'sunflower' }, audio: true },
      { id: 'august', en: 'August', tr: 'Ağustos', color: 'orange', art: { month: 8, icon: 'beach-with-umbrella' }, audio: true },
      { id: 'september', en: 'September', tr: 'Eylül', color: 'brown', art: { month: 9, icon: 'backpack' }, audio: true },
      { id: 'october', en: 'October', tr: 'Ekim', color: 'orange', art: { month: 10, icon: 'maple-leaf' }, audio: true },
      { id: 'november', en: 'November', tr: 'Kasım', color: 'brown', art: { month: 11, icon: 'fallen-leaf' }, audio: true },
      { id: 'december', en: 'December', tr: 'Aralık', color: 'green', art: { month: 12, icon: 'evergreen-tree' }, audio: true },
    ],
  },
  {
    id: 'gok-cisimleri', name: 'Gök Cisimleri', color: 'slate', icon: 'ringed-planet',
    cards: [
      { id: 'sun', en: 'Sun', tr: 'Güneş', color: 'yellow', art: 'sun', audio: true },
      { id: 'moon', en: 'Moon', tr: 'Ay', color: 'slate', art: 'full-moon' },
      { id: 'mercury', en: 'Mercury', tr: 'Merkür', color: 'brown', art: 'custom:mercury', audio: true },
      { id: 'venus', en: 'Venus', tr: 'Venüs', color: 'orange', art: 'custom:venus', audio: true },
      { id: 'earth', en: 'Earth', tr: 'Dünya', color: 'green', art: 'globe-showing-europe-africa', audio: true },
      { id: 'mars', en: 'Mars', tr: 'Mars', color: 'red', art: 'custom:mars', audio: true },
      { id: 'jupiter', en: 'Jupiter', tr: 'Jüpiter', color: 'brown', art: 'custom:jupiter', audio: true },
      { id: 'saturn', en: 'Saturn', tr: 'Satürn', color: 'purple', art: 'ringed-planet', audio: true },
      { id: 'uranus', en: 'Uranus', tr: 'Uranüs', color: 'teal', art: 'custom:uranus', audio: true },
      { id: 'neptune', en: 'Neptune', tr: 'Neptün', color: 'blue', art: 'custom:neptune', audio: true },
      { id: 'pluto', en: 'Pluto', tr: 'Plüton', color: 'pink', art: 'custom:pluto' },
    ],
  },
  {
    id: 'ulkeler', name: 'Ülkeler', color: 'blue', icon: 'globe-with-meridians',
    cards: [
      { id: 'germany', en: 'Germany', tr: 'Almanya', color: 'slate', art: 'circle-flags:de', audio: true },
      { id: 'america', en: 'America', tr: 'Amerika', color: 'blue', art: 'circle-flags:us', audio: true },
      { id: 'argentina', en: 'Argentina', tr: 'Arjantin', color: 'teal', art: 'circle-flags:ar', audio: true },
      { id: 'brazil', en: 'Brazil', tr: 'Brezilya', color: 'green', art: 'circle-flags:br', audio: true },
      { id: 'china', en: 'China', tr: 'Çin', color: 'red', art: 'circle-flags:cn', audio: true },
      { id: 'egypt', en: 'Egypt', tr: 'Mısır', color: 'yellow', art: 'circle-flags:eg', audio: true },
      { id: 'england', en: 'England', tr: 'İngiltere', color: 'red', art: 'circle-flags:gb-eng', audio: true },
      { id: 'morocco', en: 'Morocco', tr: 'Fas', color: 'pink', art: 'circle-flags:ma', audio: true },
      { id: 'france', en: 'France', tr: 'Fransa', color: 'blue', art: 'circle-flags:fr', audio: true },
      { id: 'spain', en: 'Spain', tr: 'İspanya', color: 'orange', art: 'circle-flags:es', audio: true },
      { id: 'italy', en: 'Italy', tr: 'İtalya', color: 'green', art: 'circle-flags:it', audio: true },
      { id: 'south-korea', en: 'South Korea', tr: 'Güney Kore', color: 'purple', art: 'circle-flags:kr', audio: true },
      { id: 'russia', en: 'Russia', tr: 'Rusya', color: 'brown', art: 'circle-flags:ru', audio: true },
    ],
  },
]

/** Bir kartın kullandığı tüm çizim adları. */
export function artNames(art: Art): string[] {
  if (typeof art === 'string') return [art]
  if ('number' in art) return []
  if ('month' in art) return [art.icon]
  return 'badge' in art ? [art.base, art.badge] : [art.base]
}

/** "circle-flags:tr" -> "circle-flags-tr.webp" */
export const artFile = (name: string) => `${name.replace(':', '-')}.webp`
