export type Locale = "en" | "am";

export type Dict = {
  nav: {
    home: string;
    about: string;
    listings: string;
    services: string;
    agents: string;
    journal: string;
    contact: string;
    book: string;
  };
  hero: {
    eyebrow: string;
    titleA: string;
    titleB: string;
    titleC: string;
    sub: string;
    primary: string;
    secondary: string;
    stats: { value: string; label: string }[];
    badge: string;
  };
  pillars: {
    eyebrow: string;
    title: string;
    sub: string;
    items: { title: string; body: string; meta: string }[];
  };
  showcase: {
    eyebrow: string;
    title: string;
    sub: string;
    filters: string[];
    view: string;
    per: string;
    beds: string;
    baths: string;
    area: string;
  };
  signature: {
    eyebrow: string;
    title: string;
    body: string;
    cta: string;
    line1: string;
    line2: string;
    line3: string;
  };
  testimonials: {
    eyebrow: string;
    title: string;
    sub: string;
  };
  journal: {
    eyebrow: string;
    title: string;
    sub: string;
    read: string;
  };
  faq: {
    eyebrow: string;
    title: string;
    sub: string;
  };
  cta: {
    eyebrow: string;
    title: string;
    sub: string;
    name: string;
    email: string;
    phone: string;
    interest: string;
    message: string;
    send: string;
    note: string;
  };
  footer: {
    tagline: string;
    explore: string;
    company: string;
    legal: string;
    rights: string;
    newsletter: string;
    newsletterSub: string;
    subscribe: string;
  };
};

export const dict: Record<Locale, Dict> = {
  en: {
    nav: {
      home: "Home",
      about: "The Vision",
      listings: "Residences",
      services: "Services",
      agents: "Advisors",
      journal: "Journal",
      contact: "Contact",
      book: "Book Consultation",
    },
    hero: {
      eyebrow: "Addis Ababa · Est. 2014",
      titleA: "Quiet addresses,",
      titleB: "lived beautifully.",
      titleC: "Curated by HenokDev.",
      sub: "A private real-estate house for discerning Ethiopian families, diaspora investors, and global principals seeking residences of consequence in Bole, CMC, Sarbet and the Entoto ridge.",
      primary: "Request a private viewing",
      secondary: "Speak with an advisor",
      badge: "By appointment only",
      stats: [
        { value: "ETB 4.2B+", label: "Transacted since 2014" },
        { value: "112", label: "Discreet listings, Addis Ababa" },
        { value: "9", label: "Senior advisors on the desk" },
      ],
    },
    pillars: {
      eyebrow: "The Henok Method",
      title: "Three disciplines, one quiet standard.",
      sub: "Every engagement is led by a senior partner and supported by a private desk handling due diligence, valuation, and negotiations end to end.",
      items: [
        {
          meta: "01 — Acquisition",
          title: "Off-market sourcing.",
          body: "We listen before we list. A typical HenokDev search begins with 14 private conversations and ends with a single signature.",
        },
        {
          meta: "02 — Stewardship",
          title: "Discreet representation.",
          body: "Your identity, your price, your timing. We never publish a seller's reserve, and we never share a buyer's name without consent.",
        },
        {
          meta: "03 — Stewardship",
          title: "Generational advisory.",
          body: "Title work, cross-border structuring, and long-term asset strategy — handled by the same desk that closed your first property with us.",
        },
      ],
    },
    showcase: {
      eyebrow: "The Current Register",
      title: "Residences we are honoured to represent.",
      sub: "Each property is visited, verified, and re-photographed by our in-house studio. Pricing is held privately and shared after a qualification call.",
      filters: ["All", "Villas", "Penthouses", "Compounds", "Land"],
      view: "Open register",
      per: "From",
      beds: "Beds",
      baths: "Baths",
      area: "Sqm",
    },
    signature: {
      eyebrow: "The HenokDev Standard",
      title: "A house that answers the phone in three languages — and never twice in the same tone.",
      body: "We were founded on a single, unfashionable belief: that buying or selling a home in Ethiopia deserves the same rigour as a private-banking relationship. Ten years later, that is still the only thing we are trying to do well.",
      cta: "Read the founder's note",
      line1: "Addis Ababa",
      line2: "Nairobi · Dubai · Toronto",
      line3: "Member, REIAE · Licensed by the Ministry of Urban Development",
    },
    testimonials: {
      eyebrow: "Words from the register",
      title: "Clients we are still working with, a decade later.",
      sub: "We do not run paid testimonials. Every line below is from a client whose third or fourth transaction we are now stewarding.",
    },
    journal: {
      eyebrow: "The Journal",
      title: "Notes from the desk.",
      sub: "Long-form writing on the Addis Ababa market, neighbourhood reports, and the occasional letter from the founder.",
      read: "Read essay",
    },
    faq: {
      eyebrow: "Common questions",
      title: "Quietly answered.",
      sub: "For questions we are asked weekly, in the language of our clients.",
    },
    cta: {
      eyebrow: "Begin a conversation",
      title: "Your next address, considered.",
      sub: "Tell us a little about what you are looking for. A senior advisor will reply within one business day, in English, Amharic, or Oromo.",
      name: "Full name",
      email: "Email",
      phone: "Phone (with country code)",
      interest: "I am interested in",
      message: "A few lines on what you are looking for",
      send: "Send to the private desk",
      note: "By submitting, you consent to HenokDev Estates contacting you regarding your enquiry. We do not share information with third parties.",
    },
    footer: {
      tagline: "A private real-estate house for Addis Ababa, founded by Henok Dev in 2014.",
      explore: "Explore",
      company: "The House",
      legal: "Legal",
      rights: "All rights reserved.",
      newsletter: "The Register",
      newsletterSub: "A short, monthly letter. Off-market listings, neighbourhood reports, and the occasional essay.",
      subscribe: "Subscribe",
    },
  },
  am: {
    nav: {
      home: "መነሻ",
      about: "ራዕይ",
      listings: "መኖሪያ ቤቶች",
      services: "አገልግሎቶች",
      agents: "አማካሪዎች",
      journal: "መጽሔት",
      contact: "አግኙን",
      book: "ምክክር ይያዙ",
    },
    hero: {
      eyebrow: "አዲስ አበባ · የተመሰረተበት 2014",
      titleA: "የጸጥታ አድራሻዎች፣",
      titleB: "በውበት የሚኖሩበት።",
      titleC: "በሄኖክ ዲቭ የተመረጡ።",
      sub: "ለሚያውቁ የኢትዮጵያ ቤተሰቦች፣ ለዲያስፖራ ኢንቨስተሮች እና ለቦሌ፣ ሲኤምሲ፣ ሳርቤት እና እንጦጦ ደጋ ላይ ቤት ለሚፈልጉ ዓለም አቀፍ ባለሀብቶች የሚሆን የግል የሪል እስቴት ቤት።",
      primary: "የግል ጉብኝት ይጠይቁ",
      secondary: "ከአማካሪ ጋር ይነጋገሩ",
      badge: "በቀጠሮ ብቻ",
      stats: [
        { value: "4.2 ቢሊዮን ብር+", label: "ከ2014 የተገኘ ግብይት" },
        { value: "112", label: "በጸጥታ የሚቀርቡ ቤቶች፣ አዲስ አበባ" },
        { value: "9", label: "ከፍተኛ አማካሪዎች" },
      ],
    },
    pillars: {
      eyebrow: "የሄኖክ ዘዴ",
      title: "ሦስት ዲሲፕሊኖች፣ አንድ የጸጥታ ደረጃ።",
      sub: "እያንዳንዱ ስምምነት በከፍተኛ አጋር የሚመራ ሲሆን በችሎታ ማረጋገጫ፣ ዋጋ እና ድርድር ላይ የሚደረገውን ድጋፍ የሚያቀርብ የግል ዴስክ ይደግፋል።",
      items: [
        {
          meta: "01 — ግዢ",
          title: "ከገበያ ውጭ ምንጭ።",
          body: "ከመዘርዘር በፊት እናዳምጣለን። የመደበኛ ሄኖክ ዲቭ ፍተሻ በ14 የግል ውይይቶች ይጀምራል እና በአንድ ፊርማ ያበቃል።",
        },
        {
          meta: "02 — ድልድይ",
          title: "በጸጥታ የሚወከል።",
          body: "መታወቂያዎ፣ ዋጋዎ፣ ጊዜዎ። የሻጭን ዋጋ ለሕዝብ አናስቀምጥም፣ የገዢንም ስም ሳይጠየቅ አናጋራም።",
        },
        {
          meta: "03 — ምክር",
          title: "በትውልድ የሚወርስ ምክር።",
          body: "የንብረት ማረጋገጫ፣ ድንበር መሻገር እና የረጅም ጊዜ ስትራቴጂ — በተመሳሳይ ዴስክ የሚመራ።",
        },
      ],
    },
    showcase: {
      eyebrow: "የአሁኑ መዝገብ",
      title: "ለመወከል የተከበረን መኖሪያዎች።",
      sub: "እያንዳንዱ ንብረት በቤታችን ስቱዲዮ ይጎበኛል፣ ይረጋገጣል እና እንደገና ይፎታል። ዋጋ በግልጽ ከተረጋገጠ ጥሪ በኋላ ብቻ ይጋራል።",
      filters: ["ሁሉም", "ቪላዎች", "ፔንትሃውስ", "ኮምፓውንድ", "መሬት"],
      view: "ሙሉ መዝገብ",
      per: "ከ",
      beds: "መኝታ",
      baths: "መታጠቢያ",
      area: "ሜ²",
    },
    signature: {
      eyebrow: "የሄኖክ ዲቭ ደረጃ",
      title: "ቤት የሚያደርግበትን ሦስት ቋንቋ የሚናገር — ግን በተመሳሳይ ድምፅ ሁለት ጊዜ የማይደረግ።",
      body: "በአንድ ቀላል እምነት ላይ የተመሰረትነው፡ ቤት መግዛት ወይም መሸጥ የግል ባንክ ግንኙነት ያህል ጥንቃቄ የሚገባው ነው። አስር ዓመታት ውስጥ፣ ያንንም ብቻ ለማድረግ እየሞከርን ነው።",
      cta: "የመስራች ማስታወሻ ያንብቡ",
      line1: "አዲስ አበባ",
      line2: "ናይሮቢ · ዱባይ · ቶሮንቶ",
      line3: "አባል የREIAE · በከተማ ልማት ሚኒስቴር የተፈቀደ",
    },
    testimonials: {
      eyebrow: "ከመዝገቡ የተመረጡ ቃላት",
      title: "ከአስር ዓመት በኋላ አሁንም ከምናሠራቸው ደንበኞች።",
      sub: "የተከፈለ ምስክር አናደርግም። ከሚከተሉት መስመሮች የተገኙት ሶስተኛ ወይም አራተኛ ግብይታቸውን እያስተዋልን ካለን ደንበኞች ናቸው።",
    },
    journal: {
      eyebrow: "መጽሔት",
      title: "ከዴስክ ማስታወሻዎች።",
      sub: "ስለ የአዲስ አበባ ገበያ ረጅም ጽሁፎች፣ የአካባቢ ሪፖርቶች እና አልፎ አልፎ ከመስራቹ ደብዳቤዎች።",
      read: "ጽሁፉን ያንብቡ",
    },
    faq: {
      eyebrow: "የተደጋገሙ ጥያቄዎች",
      title: "በጸጥታ የተመለሱ።",
      sub: "በየሳምንቱ ለሚጠየቁን ጥያቄዎች በደንበኞቻችን ቋንቋ።",
    },
    cta: {
      eyebrow: "ውይይት ይጀምሩ",
      title: "የሚቀጥለው አድራሻዎ፣ በጥንቃቄ።",
      sub: "ምን እንደሚፈልጉ በትንሽ ይንገሩን። ከፍተኛ አማካሪ በአንድ የስራ ቀን ውስጥ በእንግሊዝኛ፣ በአማርኛ ወይም በኦሮሚኛ ይመልሳል።",
      name: "ሙሉ ስም",
      email: "ኢሜይል",
      phone: "ስልክ (ከአገር ኮድ ጋር)",
      interest: "ፍላጎት አለኝ ለ",
      message: "ምን እንደምትፈልጉ በጥቂት ቃላት",
      send: "ወደ የግል ዴስክ ላክ",
      note: "በመላክ ሂደት፣ ሄኖክ ዲቭ እስቴትስ ከጥያቄዎ ጋር ለተያያዘ እንዲያገኝዎ ይስማማሉ። መረጃ ከሶስተኛ ወገን ጋር አናጋራም።",
    },
    footer: {
      tagline: "በ2014 በሄኖክ ዲቭ የተመሰረተ ለአዲስ አበባ የሚሆን የግል የሪል እስቴት ቤት።",
      explore: "ያስሱ",
      company: "ቤቱ",
      legal: "ህጋዊ",
      rights: "መብቱ የተጠበቀ ነው።",
      newsletter: "መዝገቡ",
      newsletterSub: "ወርሃዊ አጭር ደብዳቤ። ከገበያ ውጭ ያሉ ዝርዝሮች፣ የአካባቢ ሪፖርቶች እና አልፎ አልፎ ጽሁፎች።",
      subscribe: "ይመዝገቡ",
    },
  },
};
