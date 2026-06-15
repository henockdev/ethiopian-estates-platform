export type Property = {
  id: string;
  ref: string;
  title: string;
  titleAm: string;
  location: string;
  locationAm: string;
  category: "villa" | "penthouse" | "compound" | "land";
  priceETB: number;
  priceUSD: number;
  beds: number;
  baths: number;
  area: number;
  hero: string;
  gallery: string[];
  description: string;
  descriptionAm: string;
  featured?: boolean;
  status?: "Available" | "Under offer" | "Private";
};

export const properties: Property[] = [
  {
    id: "bole-villa-01",
    ref: "HEN-014",
    title: "The Saris Villa",
    titleAm: "የሳሪስ ቪላ",
    location: "Bole Arabsa",
    locationAm: "ቦሌ አረብሳ",
    category: "villa",
    priceETB: 185_000_000,
    priceUSD: 3_350_000,
    beds: 6,
    baths: 7,
    area: 820,
    hero: "https://images.pexels.com/photos/16573669/pexels-photo-16573669.jpeg?auto=compress&cs=tinysrgb&w=1600",
    gallery: [
      "https://images.pexels.com/photos/8082229/pexels-photo-8082229.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/7031712/pexels-photo-7031712.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/8142459/pexels-photo-8142459.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
    description:
      "A walled garden compound on a quiet lane behind Bole Arabsa, with a heated 22-metre pool, a separate guest pavilion, and a double-height living hall finished in hand-trowelled lime.",
    descriptionAm:
      "በቦሌ አረብሳ ውስጥ በጸጥታ በሚገኝ መንገድ ላይ ያለ የተዘጋ አትክልት ኮምፓውንድ። 22 ሜትር ሙቅ የሚያደርግ ገንዳ፣ ለእንግዳ የተለየ ፓቪሊዮን እና በእጅ የተሸራተ � lime የተጠናቀቀ ሁለት ወለል ያለው የመኖሪያ አዳራሽ ይዟል።",
    featured: true,
  },
  {
    id: "cmc-penthouse",
    ref: "HEN-021",
    title: "The CMC Penthouse",
    titleAm: "የሲኤምሲ ፔንትሃውስ",
    location: "CMC, Mickey Leland",
    locationAm: "ሲኤምሲ፣ ሚኪ ሌላንድ",
    category: "penthouse",
    priceETB: 92_000_000,
    priceUSD: 1_670_000,
    beds: 4,
    baths: 5,
    area: 410,
    hero: "https://images.pexels.com/photos/7031407/pexels-photo-7031407.jpeg?auto=compress&cs=tinysrgb&w=1600",
    gallery: [
      "https://images.pexels.com/photos/8082324/pexels-photo-8082324.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/8146154/pexels-photo-8146154.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/7546291/pexels-photo-7546291.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
    description:
      "Two full floors above the city, with a wraparound terrace framing Entoto at sunset. Private lift, on-call butler service, and a hand-finished walnut library.",
    descriptionAm:
      "ከከተማው ላይ ሁለት ሙሉ ወለሎች። በፀሐይ መጥላት ላይ እንጦጦን የሚያዩበት ቴራስ። የግል ሊፍት፣ በጥሪ የሚደርስ አገልግሎት እና በእጅ የተሰራ የዎልኑት ቤተ መጽሐፍት።",
    featured: true,
  },
  {
    id: "sarbet-residence",
    ref: "HEN-008",
    title: "Sarbet House",
    titleAm: "የሳርቤት ቤት",
    location: "Sarbet, Old Airport Road",
    locationAm: "ሳርቤት፣ የድሮ አየር ማረፊያ መንገድ",
    category: "villa",
    priceETB: 145_000_000,
    priceUSD: 2_630_000,
    beds: 5,
    baths: 6,
    area: 690,
    hero: "https://images.pexels.com/photos/13752348/pexels-photo-13752348.jpeg?auto=compress&cs=tinysrgb&w=1600",
    gallery: [
      "https://images.pexels.com/photos/8082229/pexels-photo-8082229.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/26859049/pexels-photo-26859049.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
    description:
      "A contemporary reinvention of the Sarbet townhouse, with a sunken garden, gym pavilion, and a stone-walled kitchen finished in Calacatta marble.",
    descriptionAm:
      "የሳርቤት ታውን ሃውስ ዘመናዊ እንደገና መተርጎም። የተዘፋ አትክልት፣ የአካል ብቃት ፓቪሊዮን እና በካላካታ እብነ በረድ የተጠናቀቀ የድንጋይ ግድግዳ ያለው ወጥ ቤት።",
    featured: true,
  },
  {
    id: "entoto-compound",
    ref: "HEN-033",
    title: "The Entoto Compound",
    titleAm: "የእንጦጦ ኮምፓውንድ",
    location: "Entoto Ridge",
    locationAm: "የእንጦጦ ደጋ",
    category: "compound",
    priceETB: 240_000_000,
    priceUSD: 4_350_000,
    beds: 7,
    baths: 8,
    area: 1240,
    hero: "https://images.pexels.com/photos/31817157/pexels-photo-31817157.jpeg?auto=compress&cs=tinysrgb&w=1600",
    gallery: [
      "https://images.pexels.com/photos/8134745/pexels-photo-8134745.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/31737859/pexels-photo-31737859.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
    description:
      "A three-building compound on the Entoto ridge, designed by a Berlin studio and finished over four years. Suitable for a principal residence or a discreet private office.",
    descriptionAm:
      "በእንጦጦ ደጋ ላይ በሚገኝ ሶስት ሕንፃዎች የተሰራ ኮምፓውንድ። በበርሊን ስቱዲዮ የተነደፈ እና በአራት ዓመታት ውስጥ የተጠናቀቀ።",
    status: "Under offer",
  },
  {
    id: "old-airport-penthouse",
    ref: "HEN-019",
    title: "Old Airport Penthouse",
    titleAm: "የድሮ አየር ማረፊያ ፔንትሃውስ",
    location: "Old Airport, Bole",
    locationAm: "ድሮ አየር ማረፊያ፣ ቦሌ",
    category: "penthouse",
    priceETB: 78_000_000,
    priceUSD: 1_415_000,
    beds: 3,
    baths: 4,
    area: 320,
    hero: "https://images.pexels.com/photos/16811460/pexels-photo-16811460.png?auto=compress&cs=tinysrgb&w=1600",
    gallery: [
      "https://images.pexels.com/photos/8082324/pexels-photo-8082324.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/35021550/pexels-photo-35021550.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
    description:
      "A single-floor penthouse with a 14-metre sky terrace and a private plunge pool, finished by Studio Fuse Addis.",
    descriptionAm:
      "14 ሜትር ስፋት ያለው የሰማያዊ ቴራስ እና የግል የመዋኛ ገንዳ ያለው ነጠላ ወለል ፔንትሃውስ። በስቱዲዮ ፉዝ አዲስ የተጠናቀቀ።",
  },
  {
    id: "kazanchis-residence",
    ref: "HEN-027",
    title: "Kazanchis Residence",
    titleAm: "የካዛንቺስ መኖሪያ ቤት",
    location: "Kazanchis",
    locationAm: "ካዛንቺስ",
    category: "villa",
    priceETB: 168_000_000,
    priceUSD: 3_045_000,
    beds: 5,
    baths: 6,
    area: 740,
    hero: "https://images.pexels.com/photos/8134745/pexels-photo-8134745.jpeg?auto=compress&cs=tinysrgb&w=1600",
    gallery: [
      "https://images.pexels.com/photos/6587896/pexels-photo-6587896.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
    description:
      "A new-build villa in the diplomatic quarter, with a swimming lane, a detached studio, and full staff quarters.",
    descriptionAm:
      "በዲፕሎማሲያዊ ክፍለ ከተማ ውስጥ አዲስ የተሰራ ቪላ። የመዋኛ ሩጫ፣ ለተለየ ስቱዲዮ እና ሙሉ የሰራተኞች ክፍሎች።",
  },
  {
    id: "ayat-residence",
    ref: "HEN-040",
    title: "Ayat Hillside",
    titleAm: "የአያት ደጃፅ",
    location: "Ayat, East Bole",
    locationAm: "አያት፣ ምሥራቅ ቦሌ",
    category: "villa",
    priceETB: 132_000_000,
    priceUSD: 2_390_000,
    beds: 5,
    baths: 5,
    area: 620,
    hero: "https://images.pexels.com/photos/31737862/pexels-photo-31737862.jpeg?auto=compress&cs=tinysrgb&w=1600",
    gallery: [
      "https://images.pexels.com/photos/6957104/pexels-photo-6957104.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
    description:
      "A hillside villa on the eastern flank of the city, finished in basalt and cedar, with a north-facing lap pool.",
    descriptionAm:
      "በከተማው ምሥራቃዊ ጎን ላይ ባሕላዊ ድንጋይ እና ሳዳን የተጠናቀቀ የደጃፅ ቪላ።",
  },
  {
    id: "gerji-land",
    ref: "HEN-051",
    title: "Gerji Estate Plot",
    titleAm: "የገርጂ መሬት ስፋት",
    location: "Gerji, CMC",
    locationAm: "ገርጂ፣ ሲኤምሲ",
    category: "land",
    priceETB: 95_000_000,
    priceUSD: 1_720_000,
    beds: 0,
    baths: 0,
    area: 2100,
    hero: "https://images.pexels.com/photos/3709404/pexels-photo-3709404.jpeg?auto=compress&cs=tinysrgb&w=1600",
    gallery: [],
    description:
      "A 2,100 sqm titled plot with approved architectural plans for a principal residence by Addis-based studio A.R.T.",
    descriptionAm:
      "በአዲስ አበባ ስቱዲዮ A.R.T የተፀደቁ የሥርዓት ዕቅዶች ያሉት 2,100 ሜ² የተመዘገበ መሬት።",
    status: "Private",
  },
];

export type Agent = {
  id: string;
  name: string;
  nameAm: string;
  role: string;
  roleAm: string;
  bio: string;
  bioAm: string;
  initials: string;
  deals: string;
  years: number;
};

export const agents: Agent[] = [
  {
    id: "henok-tesfaye",
    name: "Henok Tesfaye",
    nameAm: "ሄኖክ ተስፋዬ",
    role: "Founder & Senior Partner",
    roleAm: "መስራች እና ከፍተኛ አጋር",
    bio: "Founded the house in 2014 after eight years in private banking. Henok leads all principal-level mandates and chairs the firm's investment committee.",
    bioAm: "ቤቱን ከ2014 ጀምሮ ለስምንት ዓመታት በግል ባንኪንግ ውስጥ ከቆዩ በኋላ መስራች ናቸው።",
    initials: "HT",
    deals: "ETB 1.4B transacted",
    years: 12,
  },
  {
    id: "selamawit-kassa",
    name: "Selamawit Kassa",
    nameAm: "ሰላማዊት ካሳ",
    role: "Partner, Bole & Old Airport",
    roleAm: "አጋር፣ ቦሌ እና ድሮ አየር ማረፊያ",
    bio: "Selamawit has represented buyers and sellers on 64 transactions across Bole, Old Airport, and Kazanchis since joining the firm in 2017.",
    bioAm: "ከ2017 ጀምሮ በቦሌ፣ ድሮ አየር ማረፊያ እና ካዛንቺስ ውስጥ 64 ግብይቶችን ወክላ አልፋለች።",
    initials: "SK",
    deals: "64 closed",
    years: 8,
  },
  {
    id: "dawit-mekonnen",
    name: "Dawit Mekonnen",
    nameAm: "ዳዊት ሜኮነን",
    role: "Partner, Compounds & Land",
    roleAm: "አጋር፣ ኮምፓውንድ እና መሬት",
    bio: "Dawit leads the firm's compounds desk and runs the rural & estate division. He has closed some of the largest titled transactions in the firm's history.",
    bioAm: "የኮምፓውንድ ዴስክን ይመራል እና የገጠር ክፍልን ያስተዳድራል።",
    initials: "DM",
    deals: "ETB 1.1B transacted",
    years: 10,
  },
  {
    id: "betlehem-tadesse",
    name: "Betlehem Tadesse",
    nameAm: "ቤተልሔም ታደሰ",
    role: "Director, Diaspora Desk",
    roleAm: "ዳይሬክተር፣ ዲያስፖራ ዴስክ",
    bio: "Betlehem runs the firm's cross-border desk, advising Ethiopian diaspora clients across North America, Europe, and the Gulf.",
    bioAm: "የድንበር መሻገሪያ ዴስክን ትመራለች እና በሰሜን አሜሪካ፣ አውሮፓ እና በአረብ ክልል ያሉ ደንበኞችን ትምክራለች።",
    initials: "BT",
    deals: "27 cross-border mandates",
    years: 7,
  },
  {
    id: "yonas-abera",
    name: "Yonas Abera",
    nameAm: "ዮናስ አበራ",
    role: "Senior Advisor, Penthouses",
    roleAm: "ከፍተኛ አማካሪ፣ ፔንትሃውስ",
    bio: "Yonas specialises in the high-rise and penthouse market, with a deep network of developer relationships in Addis and Dubai.",
    bioAm: "ዮናስ በከፍተኛ ሕንፃዎች እና ፔንትሃውስ ገበያ ላይ ይለማመዳል።",
    initials: "YA",
    deals: "41 closed",
    years: 9,
  },
  {
    id: "hanna-girma",
    name: "Hanna Girma",
    nameAm: "ሃና ግርማ",
    role: "Client Services Lead",
    roleAm: "የደንበኞች አገልግሎት መሪ",
    bio: "Hanna is the first voice you will hear when you call the house. She manages the firm's client intake and after-care practice.",
    bioAm: "ሃና የመጀመሪያዋ ድምፅ ናት ቤቱን ስትደውሉ የምትሰማው።",
    initials: "HG",
    deals: "320+ families served",
    years: 6,
  },
];

export type Testimonial = {
  id: string;
  quote: string;
  quoteAm: string;
  name: string;
  nameAm: string;
  role: string;
  roleAm: string;
  city: string;
  cityAm: string;
  initials: string;
};

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    quote:
      "HenokDev represented us on the purchase of our family home in Bole. Fourteen months from the first conversation to the keys in hand. The team never once lost the thread.",
    quoteAm:
      "ሄኖክ ዲቭ በቦሌ ውስጥ የቤተሰብ ቤታችንን በመግዛት ወክለናል። ከመጀመሪያው ውይይት እስከ ቁልፎቹ እጃችን ድረስ አስራ አራት ወር። ቡድኑ በፍጹም ክር አልጣም።",
    name: "A. Worku",
    nameAm: "አ. ወርቁ",
    role: "Family principal, Bole",
    roleAm: "የቤተሰብ ባለቤት፣ ቦሌ",
    city: "Addis Ababa",
    cityAm: "አዲስ አበባ",
    initials: "AW",
  },
  {
    id: "t2",
    quote:
      "I have bought and sold seven properties around the world. The HenokDev experience is the only one I would describe as truly considered.",
    quoteAm:
      "በዓለም ዙሪያ ሰባት ንብረቶችን ገዝቼ ሸጥኩልም። የሄኖክ ዲቭ ተሞክሮ ብቻዬን ሊገምግምበት የሚገባ ነው።",
    name: "M. Demissie",
    nameAm: "ም. ደምሴ",
    role: "Diaspora principal, Toronto",
    roleAm: "ዲያስፖራ ባለቤት፣ ቶሮንቶ",
    city: "Toronto",
    cityAm: "ቶሮንቶ",
    initials: "MD",
  },
  {
    id: "t3",
    quote:
      "Discretion is the most expensive thing in our market. HenokDev has it in spades. My sale was never on a public portal and never will be.",
    quoteAm:
      "በገበያችን ውስጥ ጸጥታ በጣም ውድ ነገር ነው። ሄኖክ ዲቭ ይህን በብዛት ይዟል።",
    name: "R. Bekele",
    nameAm: "ር. በቀለ",
    role: "Private seller, Sarbet",
    roleAm: "የግል ሻጭ፣ ሳርቤት",
    city: "Addis Ababa",
    cityAm: "አዲስ አበባ",
    initials: "RB",
  },
  {
    id: "t4",
    quote:
      "We use HenokDev for every acquisition on the continent. The diligence, the introductions, the patience — it's a level above any firm we have worked with.",
    quoteAm:
      "በአህጉራችን ላይ ለሁሉም ግዢ ሄኖክ ዲቭን እንጠቀማለን።",
    name: "L. Ayalew",
    nameAm: "ል. አያሌው",
    role: "Family office, Nairobi",
    roleAm: "የቤተሰብ ቢሮ፣ ናይሮቢ",
    city: "Nairobi",
    cityAm: "ናይሮቢ",
    initials: "LA",
  },
];

export type JournalEntry = {
  id: string;
  category: string;
  categoryAm: string;
  title: string;
  titleAm: string;
  excerpt: string;
  excerptAm: string;
  readTime: string;
  date: string;
  dateAm: string;
  cover: string;
};

export const journal: JournalEntry[] = [
  {
    id: "j1",
    category: "Market Letter",
    categoryAm: "የገበያ ደብዳቤ",
    title: "Bole, Q3: the quiet repricing of Addis's most-watched lane",
    titleAm: "ቦሌ፣ ሩብ 3: የአዲስ አበባ በጣም የሚከታተለው የመንገድ ጸጥታ ዋጋ እንደገና መዳረር",
    excerpt:
      "Why three off-market compounds in Bole Arabsa traded within 6% of each other last quarter — and what the next six months are likely to bring.",
    excerptAm:
      "ባለፈው ሩብ ዓመት ሶስት ኮምፓውንዶች በቦሌ አረብሳ ውስጥ እርስ በእርስ በ6% ውስጥ ለምን ተለዋወጡ — እና በሚቀጥሉት ስድስት ወር ውስጥ ምን ሊመጣ እንደሚችል።",
    readTime: "8 min read",
    date: "12 March 2025",
    dateAm: "12 ማርች 2025",
    cover: "https://images.pexels.com/photos/35368884/pexels-photo-35368884.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    id: "j2",
    category: "Neighbourhood",
    categoryAm: "አካባቢ",
    title: "Sarbet, after dark: notes from a street that's changing quietly",
    titleAm: "ሳርቤት፣ ከማታ በኋላ፡ በጸጥታ እየተቀየረ ካለ መንገድ ላይ ያሉ ማስታወሻዎች",
    excerpt:
      "An evening walk through the old embassies, the new bistros, and the two or three doorways that, in our view, define this corner of the city.",
    excerptAm:
      "በድሮ ኤምባሲዎች፣ አዲስ ቢስትሮች እና በእይታችን የከተማዋን የሚገምቱ ሁለት ወይም ሶስት በሮች ውስጥ የምሽት ተራራዎ።",
    readTime: "6 min read",
    date: "28 February 2025",
    dateAm: "28 ፌብሩዋሪ 2025",
    cover: "https://images.pexels.com/photos/36200692/pexels-photo-36200692.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    id: "j3",
    category: "Firm Note",
    categoryAm: "የቤቱ ማስታወሻ",
    title: "On buying from abroad: a primer for the diaspora principal",
    titleAm: "ከውጭ ሆኖ ማዘዝ፡ ለዲያስፖራ ባለቤት መግቢያ",
    excerpt:
      "A practical, unhurried guide to the eight things every diaspora buyer should have in place before they wire a deposit.",
    excerptAm:
      "ከተቀማጭ ገንዘብ ከመላኩ በፊት ሁሉም የዲያስፖራ ገዢ ማዘጋጀት ያለባቸው ስምንት ነገሮች ላይ ተግባራዊ፣ ያልተናነሰ መመሪያ።",
    readTime: "11 min read",
    date: "14 February 2025",
    dateAm: "14 ፌብሩዋሪ 2025",
    cover: "https://images.pexels.com/photos/37098149/pexels-photo-37098149.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
];

export type Service = {
  id: string;
  number: string;
  title: string;
  titleAm: string;
  body: string;
  bodyAm: string;
  points: string[];
  pointsAm: string[];
};

export const services: Service[] = [
  {
    id: "acquisition",
    number: "01",
    title: "Acquisition Advisory",
    titleAm: "የግዢ ምክር",
    body: "For buyers. We define a brief, source off-market, qualify, and negotiate. You see only the properties that match.",
    bodyAm: "ለገዢዎች። ባህሪ እንቀምጣለን፣ ከገበያ ውጭ ምንጭ እንፈልጋለን፣ እናረምዳለን።",
    points: ["Brief & budget architecture", "Off-market sourcing", "Negotiation & title", "After-care & rental"],
    pointsAm: ["ባህሪ እና በጀት", "ከገበያ ውጭ ምንጭ", "ድርድር እና ማረጋገጫ", "ከዚያ በኋላ እንክብካቤ"],
  },
  {
    id: "disposal",
    number: "02",
    title: "Discreet Disposal",
    titleAm: "በጸጥታ ማስወገድ",
    body: "For sellers. We list in private registers, qualify every enquiry, and only introduce when a buyer has been fully briefed.",
    bodyAm: "ለሻጮች። በግልጽ መዝገቦች ውስጥ እናስቀምጣለን፣ እያንዳንዱን ጥያቄ እናረምዳለን።",
    points: ["Private register listing", "Buyer qualification", "Reserve setting", "Closing & handover"],
    pointsAm: ["የግል መዝገብ", "የገዢ ማረጋገጫ", "የዋጋ ማዘጋጀት", "መዝጊያ እና ማስረከብ"],
  },
  {
    id: "stewardship",
    number: "03",
    title: "Generational Stewardship",
    titleAm: "በትውልድ ምክር",
    body: "For families. Cross-border structuring, succession planning, and the long-term asset strategy that protects a property across generations.",
    bodyAm: "ለቤተሰቦች። ድንበር መሻገር፣ ተዳፋት ዕቅድ እና የረጅም ጊዜ ስትራቴጂ።",
    points: ["Cross-border structuring", "Succession planning", "Title & heritage", "Annual asset review"],
    pointsAm: ["ድንበር መሻገር", "ተዳፋት ዕቅድ", "ማረጋገጫ", "አመታዊ ግምገማ"],
  },
  {
    id: "interior",
    number: "04",
    title: "Studio & Interior",
    titleAm: "ስቱዲዮ እና ውስጥ",
    body: "For renovations. Our in-house studio, in partnership with selected architects in Addis, Berlin, and Milan, scopes and delivers works on behalf of the client.",
    bodyAm: "ለማደስ። ቤታችን ስቱዲዮ በአዲስ፣ በበርሊን እና በሚላን ላሉ የተመረጡ አርክቴክቶች ጋር በመተባበር ይሰራል።",
    points: ["Scope & concept", "Architect shortlist", "Tender & oversight", "Handover & snagging"],
    pointsAm: ["ስኮፕ እና ፅንሰ-ሀሳብ", "የአርክቴክት ዝርዝር", "ጨረታ እና ቁጥጥር", "ማስረከብ"],
  },
];

export type FAQ = {
  id: string;
  question: string;
  questionAm: string;
  answer: string;
  answerAm: string;
};

export const faqs: FAQ[] = [
  {
    id: "f1",
    question: "How do I begin a search with HenokDev Estates?",
    questionAm: "ከሄኖክ ዲቭ እስቴትስ ጋር ፍተሻ እንዴት ላስጀምር?",
    answer:
      "The first step is a private conversation — by phone, video, or in person at our Bole office. A senior partner will take the call, take a brief, and outline what the next two to four weeks could look like. There is no fee for the introduction.",
    answerAm:
      "የመጀመሪያው እርምጃ የግል ውይይት ነው — በስልክ፣ ቪዲዮ ወይም በቦሌ ቢሮች ውስጥ በአካል። ከፍተኛ አጋር ጥሪውን ይወስዳል፣ ባህሪ ይወስዳል።",
  },
  {
    id: "f2",
    question: "Are listings shared on public portals?",
    questionAm: "ዝርዝሮች በሕዝብ ፖርታሎች ላይ ይጋራሉ?",
    answer:
      "No. Approximately 90% of the properties we represent are never advertised. They are shared privately with qualified, briefed clients on a one-by-one basis.",
    answerAm:
      "አይደለም። የምናወክ ንብረቶች በ90% ገደማ በፍፁም አይታዩም።",
  },
  {
    id: "f3",
    question: "Do you work with diaspora buyers?",
    questionAm: "ከዲያስፖራ ገዢዎች ጋር ይሠራሉ?",
    answer:
      "Yes. Roughly a third of our work is with Ethiopian and Eritrean diaspora principals in North America, Europe, and the Gulf. Our diaspora desk manages cross-border payments, power of attorney, and remote inspections.",
    answerAm:
      "አዎ። ስራችን ሶስተኛው በግምት ከሰሜን አሜሪካ፣ አውሮፓ እና ከአረብ ክልል ጋር ነው።",
  },
  {
    id: "f4",
    question: "What does it cost to work with HenokDev?",
    questionAm: "ከሄኖክ ዲቭ ጋር ለመስራት ምን ያህል ያስወጣል?",
    answer:
      "We charge a representation fee for buyers, structured against the final transaction. For sellers, we charge a listing fee plus a success fee on closing. Both are discussed openly during the introductory call.",
    answerAm:
      "ለገዢዎች የውክልና ክፍያ እንሰበስባለን። ለሻጮች የዝርዝር ክፍያ እና የስኬት ክፍያ።",
  },
  {
    id: "f5",
    question: "Can HenokDev manage a renovation?",
    questionAm: "ሄኖክ ዲቭ ማደስ ማስተዳደር ይችላል?",
    answer:
      "Yes. Our studio works with a small shortlist of architects and contractors in Addis, Berlin, and Milan. We can scope, tender, and oversee a renovation on the client's behalf.",
    answerAm:
      "አዎ። ስቱዲዮች በአዲስ፣ በበርሊን እና በሚላን ውስጥ ካሉ አርክቴክቶች ጋር ይሠራል።",
  },
  {
    id: "f6",
    question: "How long does a typical search take?",
    questionAm: "የመደበኛ ፍተሻ ምን ያህል ጊዜ ይወስዳል?",
    answer:
      "Most buyers close within 90 to 180 days, with the first qualified shortlist typically presented in the second or third week. Time to close depends on title, due diligence, and the pace of the principal.",
    answerAm:
      "አብዛኞቹ ገዢዎች በ90 እስከ 180 ቀናት ውስጥ ይዘጋሉ።",
  },
];
