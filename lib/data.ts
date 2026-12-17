import type { Bi } from "./i18n";
import type { Category, Certificate, Course, Instructor, Mode, NewsItem, Payment } from "./types";

export type { Category, Certificate, Course, Instructor, Level, Mode, NewsItem, Payment } from "./types";



export const categories: Category[] = [
  { key: "persian", title: { fa: "زبان فارسی", en: "Persian language" }, desc: { fa: "مقدماتی تا پیشرفته", en: "Beginner to advanced" } },
  { key: "culture", title: { fa: "فرهنگ ایرانی", en: "Iranian culture" }, desc: { fa: "آداب، رسوم و سبک زندگی", en: "Customs, traditions and daily life" } },
  { key: "history", title: { fa: "تاریخ ایران", en: "History of Iran" }, desc: { fa: "تاریخ و تمدن ایران", en: "History and civilization" } },
  { key: "literature", title: { fa: "ادبیات فارسی", en: "Persian literature" }, desc: { fa: "شعر، نویسندگان و متون ادبی", en: "Poetry, authors and classic texts" } },
  { key: "islamic", title: { fa: "معارف اسلامی", en: "Islamic studies" }, desc: { fa: "آموزش‌های مذهبی و دینی", en: "Religious and theological education" } },
  { key: "academic", title: { fa: "دروس آکادمیک", en: "Academic courses" }, desc: { fa: "دروس رسمی و دانشگاهی ایران", en: "Official Iranian university courses" } },
  { key: "science", title: { fa: "علوم و ریاضیات", en: "Science & mathematics" }, desc: { fa: "علوم پایه و آموزش تخصصی", en: "Foundational and specialized science" } },
  { key: "art", title: { fa: "هنر و معماری", en: "Art & architecture" }, desc: { fa: "موسیقی، معماری و صنایع‌دستی", en: "Music, architecture and crafts" } },
  { key: "geography", title: { fa: "جغرافیای ایران", en: "Geography of Iran" }, desc: { fa: "استان‌ها و مناطق جغرافیایی", en: "Provinces and regions" } },
  { key: "knowing", title: { fa: "شناخت ایران", en: "Understanding Iran" }, desc: { fa: "قوانین، ساختارها و نهادها", en: "Laws, structures and institutions" } },
  { key: "fiqh", title: { fa: "دروس فقهی و حوزوی", en: "Fiqh & seminary studies" }, desc: { fa: "فقه، اصول، تفسیر، حدیث و علوم قرآنی", en: "Fiqh, usul, tafsir, hadith, Quranic sciences" } },
];

export const instructors: Instructor[] = [
  { id: "i1", name: { fa: "دکتر مینا کاظمی", en: "Dr. Mina Kazemi" }, field: { fa: "زبان‌شناسی و آموزش فارسی", en: "Linguistics & Persian teaching" }, country: { fa: "ایران", en: "Iran" }, students: 1240, rating: 4.9 },
  { id: "i2", name: { fa: "پارسا نیک‌نژاد", en: "Parsa Niknejad" }, field: { fa: "آموزش کودکان", en: "Children's education" }, country: { fa: "آلمان", en: "Germany" }, students: 860, rating: 4.8 },
  { id: "i3", name: { fa: "دکتر علی رضوی", en: "Dr. Ali Razavi" }, field: { fa: "ادبیات کلاسیک", en: "Classical literature" }, country: { fa: "ایران", en: "Iran" }, students: 970, rating: 4.9 },
  { id: "i4", name: { fa: "استاد کیان شریفی", en: "Kian Sharifi" }, field: { fa: "موسیقی ایرانی", en: "Iranian music" }, country: { fa: "کانادا", en: "Canada" }, students: 410, rating: 4.7 },
  { id: "i5", name: { fa: "استاد سید حسین موسوی", en: "Sayyed Hossein Mousavi" }, field: { fa: "فقه و اصول", en: "Fiqh & usul" }, country: { fa: "ایران", en: "Iran" }, students: 530, rating: 4.8 },
  { id: "i6", name: { fa: "دکتر نگار فرهادی", en: "Dr. Negar Farhadi" }, field: { fa: "ریاضیات و تاریخ علم", en: "Mathematics & history of science" }, country: { fa: "فرانسه", en: "France" }, students: 690, rating: 4.8 },
];

export const modeLabel: Record<Mode, Bi> = {
  live: { fa: "کلاس زنده", en: "Live class" },
  recorded: { fa: "ضبط‌شده", en: "Recorded" },
  hybrid: { fa: "ترکیبی", en: "Hybrid" },
  webinar: { fa: "وبینار", en: "Webinar" },
};

export const courses: Course[] = [
  {
    id: "persian-a1",
    title: { fa: "فارسی مقدماتی (A1)", en: "Persian for beginners (A1)" },
    cat: "persian", level: "A1", mode: "live",
    teachingLang: { fa: "فارسی و انگلیسی", en: "Persian & English" },
    instructor: "i1", priceEUR: 120, hours: 48, seats: 25, enrolled: 21,
    start: { fa: "۱۰ دی ۱۴۰۵", en: "31 Dec 2026" },
    desc: { fa: "الفبا، مکالمه‌های روزمره و ساختار ساده جمله برای کسانی که از صفر شروع می‌کنند.", en: "Alphabet, everyday conversation and basic sentence structure for true beginners." },
    syllabus: [
      { fa: "الفبا و تلفظ", en: "Alphabet and pronunciation" },
      { fa: "معرفی خود و دیگران", en: "Introducing yourself and others" },
      { fa: "اعداد، زمان و خرید", en: "Numbers, time and shopping" },
      { fa: "افعال پرکاربرد زمان حال", en: "Common present-tense verbs" },
      { fa: "مکالمه در رستوران و خیابان", en: "Conversation at a restaurant and on the street" },
    ],
    rating: 4.9,
  },
  {
    id: "persian-kids",
    title: { fa: "فارسی برای کودکان", en: "Persian for children" },
    cat: "persian", level: "A1", mode: "hybrid",
    teachingLang: { fa: "فارسی و آلمانی", en: "Persian & German" },
    instructor: "i2", priceEUR: 90, hours: 36, seats: 15, enrolled: 15,
    start: { fa: "۱۷ دی ۱۴۰۵", en: "7 Jan 2027" },
    desc: { fa: "یادگیری زبان با بازی، قصه و آواز برای کودکان ۶ تا ۱۱ سال.", en: "Learning through games, stories and songs for children aged 6 to 11." },
    syllabus: [
      { fa: "حروف و صداها با بازی", en: "Letters and sounds through play" },
      { fa: "قصه‌های کوتاه تصویری", en: "Short illustrated stories" },
      { fa: "ترانه‌های کودکانه", en: "Children's songs" },
      { fa: "جشن‌ها و مناسبت‌های ایرانی", en: "Iranian festivals and occasions" },
    ],
    rating: 4.8,
  },
  {
    id: "persian-b1",
    title: { fa: "فارسی میانی (B1)", en: "Intermediate Persian (B1)" },
    cat: "persian", level: "B1", mode: "live",
    teachingLang: { fa: "فارسی", en: "Persian" },
    instructor: "i1", priceEUR: 140, hours: 56, seats: 20, enrolled: 12,
    start: { fa: "۲۴ دی ۱۴۰۵", en: "14 Jan 2027" },
    desc: { fa: "تقویت مکالمه، درک شنیداری و خواندن متن‌های کوتاه روزنامه‌ای و ادبی.", en: "Strengthen conversation, listening and reading of short news and literary texts." },
    syllabus: [
      { fa: "زمان‌های گذشته و آینده", en: "Past and future tenses" },
      { fa: "درک مطلب از خبر", en: "Reading comprehension from news" },
      { fa: "نوشتن ایمیل و نامه", en: "Writing emails and letters" },
      { fa: "ضرب‌المثل‌ها و اصطلاحات", en: "Proverbs and idioms" },
    ],
    rating: 4.9,
  },
  {
    id: "shahnameh",
    title: { fa: "شاهنامه‌خوانی", en: "Reading the Shahnameh" },
    cat: "literature", level: "B2", mode: "recorded",
    teachingLang: { fa: "فارسی", en: "Persian" },
    instructor: "i3", priceEUR: 70, hours: 30, seats: 500, enrolled: 233,
    start: { fa: "هر زمان", en: "Anytime" },
    desc: { fa: "روایت داستان‌های اصلی شاهنامه همراه با شرح واژگان و زمینه تاریخی.", en: "The major tales of the Shahnameh with vocabulary notes and historical context." },
    syllabus: [
      { fa: "از کیومرث تا فریدون", en: "From Keyumars to Fereydun" },
      { fa: "داستان رستم و سهراب", en: "The story of Rostam and Sohrab" },
      { fa: "سیاوش و کاووس", en: "Siavash and Kay Kavus" },
      { fa: "پایان پادشاهی ساسانی", en: "The end of the Sasanian dynasty" },
    ],
    rating: 4.9,
  },
  {
    id: "iran-history",
    title: { fa: "تاریخ و تمدن ایران", en: "History and civilization of Iran" },
    cat: "history", level: "all", mode: "recorded",
    teachingLang: { fa: "فارسی با زیرنویس انگلیسی", en: "Persian with English subtitles" },
    instructor: "i3", priceEUR: 0, hours: 20, seats: 1000, enrolled: 612,
    start: { fa: "هر زمان", en: "Anytime" },
    desc: { fa: "مروری بر هخامنشیان تا دوران معاصر؛ دوره رایگان عمومی.", en: "An overview from the Achaemenids to the modern era. Free public course." },
    syllabus: [
      { fa: "هخامنشیان و پارسه", en: "The Achaemenids and Persepolis" },
      { fa: "اشکانیان و ساسانیان", en: "The Parthians and Sasanians" },
      { fa: "دوران اسلامی و ایران‌زمین", en: "The Islamic era and Greater Iran" },
      { fa: "صفویه تا قاجار", en: "Safavids to Qajars" },
    ],
    rating: 4.7,
  },
  {
    id: "radif-music",
    title: { fa: "آشنایی با ردیف و دستگاه‌های موسیقی ایرانی", en: "Introduction to radif and Iranian modal systems" },
    cat: "art", level: "all", mode: "hybrid",
    teachingLang: { fa: "فارسی و انگلیسی", en: "Persian & English" },
    instructor: "i4", priceEUR: 110, hours: 32, seats: 30, enrolled: 18,
    start: { fa: "۱ بهمن ۱۴۰۵", en: "21 Jan 2027" },
    desc: { fa: "شنیدن و شناخت هفت دستگاه و آوازهای اصلی با تمرین گوش.", en: "Hear and recognize the seven dastgahs and main avazes with ear training." },
    syllabus: [
      { fa: "مبانی مقام و گوشه", en: "Fundamentals of mode and gusheh" },
      { fa: "شور و ماهور", en: "Shur and Mahur" },
      { fa: "همایون و سه‌گاه", en: "Homayoun and Segah" },
      { fa: "تمرین شنیداری", en: "Listening practice" },
    ],
    rating: 4.7,
  },
  {
    id: "fiqh-intro",
    title: { fa: "مبانی فقه و اصول", en: "Foundations of fiqh and usul" },
    cat: "fiqh", level: "all", mode: "live",
    teachingLang: { fa: "فارسی و عربی", en: "Persian & Arabic" },
    instructor: "i5", priceEUR: 130, hours: 40, seats: 40, enrolled: 27,
    start: { fa: "۸ بهمن ۱۴۰۵", en: "28 Jan 2027" },
    desc: { fa: "آشنایی با منابع استنباط، قواعد اصولی و روش مطالعه فقه.", en: "Sources of derivation, principles of usul and how to study fiqh." },
    syllabus: [
      { fa: "ادله احکام", en: "Sources of rulings" },
      { fa: "مباحث الفاظ", en: "Linguistic principles" },
      { fa: "قواعد فقهی", en: "Juridical maxims" },
      { fa: "مطالعه نمونه‌های فقهی", en: "Case studies" },
    ],
    rating: 4.8,
  },
  {
    id: "calculus-1",
    title: { fa: "ریاضی عمومی ۱", en: "General Mathematics 1" },
    cat: "science", level: "all", mode: "recorded",
    teachingLang: { fa: "فارسی با زیرنویس فرانسوی", en: "Persian with French subtitles" },
    instructor: "i6", priceEUR: 85, hours: 45, seats: 300, enrolled: 144,
    start: { fa: "هر زمان", en: "Anytime" },
    desc: { fa: "حد، مشتق و انتگرال مطابق سرفصل دانشگاه‌های ایران.", en: "Limits, derivatives and integrals following the Iranian university syllabus." },
    syllabus: [
      { fa: "حد و پیوستگی", en: "Limits and continuity" },
      { fa: "مشتق و کاربردها", en: "Derivatives and applications" },
      { fa: "انتگرال", en: "Integrals" },
      { fa: "دنباله‌ها و سری‌ها", en: "Sequences and series" },
    ],
    rating: 4.8,
  },
  {
    id: "nowruz-webinar",
    title: { fa: "وبینار: نوروز و آیین‌های ایرانی", en: "Webinar: Nowruz and Iranian rituals" },
    cat: "culture", level: "all", mode: "webinar",
    teachingLang: { fa: "فارسی و انگلیسی", en: "Persian & English" },
    instructor: "i2", priceEUR: 0, hours: 2, seats: 300, enrolled: 187,
    start: { fa: "۱۵ اسفند ۱۴۰۵", en: "6 Mar 2027" },
    desc: { fa: "نشست آنلاین رایگان درباره ریشه‌ها و آداب نوروز برای خانواده‌ها.", en: "A free online session on the roots and customs of Nowruz for families." },
    syllabus: [
      { fa: "ریشه‌های تاریخی نوروز", en: "Historical roots of Nowruz" },
      { fa: "سفره هفت‌سین", en: "The Haft-Sin table" },
      { fa: "پرسش و پاسخ زنده", en: "Live Q&A" },
    ],
    rating: 4.9,
  },
];

export const news: NewsItem[] = [
  { id: "n1", title: { fa: "آغاز ثبت‌نام ترم زمستان", en: "Winter term registration is open" }, summary: { fa: "ثبت‌نام دوره‌های زنده زبان فارسی تا ۵ دی ادامه دارد.", en: "Registration for live Persian courses stays open until late December." }, tag: { fa: "اطلاعیه", en: "Announcement" }, date: { fa: "۲۵ آذر ۱۴۰۵", en: "16 Dec 2026" } },
  { id: "n2", title: { fa: "وبینار نوروز برای خانواده‌ها", en: "Nowruz webinar for families" }, summary: { fa: "نشستی رایگان با مشارکت استادان مقیم اروپا و ایران.", en: "A free session with instructors based in Europe and Iran." }, tag: { fa: "رویداد", en: "Event" }, date: { fa: "۲۰ آذر ۱۴۰۵", en: "11 Dec 2026" } },
  { id: "n3", title: { fa: "چرا شاهنامه هنوز خوانده می‌شود؟", en: "Why the Shahnameh is still read" }, summary: { fa: "یادداشتی کوتاه درباره جایگاه حماسه ملی در یادگیری زبان فارسی.", en: "A short essay on the national epic's role in learning Persian." }, tag: { fa: "مقاله", en: "Article" }, date: { fa: "۱۸ آذر ۱۴۰۵", en: "9 Dec 2026" } },
  { id: "n4", title: { fa: "معرفی استاد: دکتر مینا کاظمی", en: "Instructor profile: Dr. Mina Kazemi" }, summary: { fa: "گفت‌وگو درباره تدریس فارسی به فارسی‌آموزان غیرایرانی.", en: "An interview on teaching Persian to non-native learners." }, tag: { fa: "مصاحبه", en: "Interview" }, date: { fa: "۱۲ آذر ۱۴۰۵", en: "3 Dec 2026" } },
];

export const certificates: Certificate[] = [
  { id: "PL-2026-000124", holder: "Sara Ahmadi", course: { fa: "تاریخ و تمدن ایران", en: "History and civilization of Iran" }, issued: { fa: "۲۰ آذر ۱۴۰۵", en: "11 Dec 2026" }, status: "valid" },
  { id: "PL-2026-000087", holder: "Daniel Moreau", course: { fa: "فارسی مقدماتی (A1)", en: "Persian for beginners (A1)" }, issued: { fa: "۱۰ آبان ۱۴۰۵", en: "1 Nov 2026" }, status: "valid" },
  { id: "PL-2026-000051", holder: "Leyla Hosseini", course: { fa: "شاهنامه‌خوانی", en: "Reading the Shahnameh" }, issued: { fa: "۵ مهر ۱۴۰۵", en: "27 Sep 2026" }, status: "revoked", note: { fa: "گواهینامه به‌دلیل خطا در نام دارنده ابطال و مجدداً صادر شد.", en: "Revoked because of an error in the holder's name; a corrected certificate was reissued." } },
];

export const payments: Payment[] = [
  { id: "INV-2041", item: { fa: "فارسی مقدماتی (A1)", en: "Persian for beginners (A1)" }, amountEUR: 120, method: { fa: "درگاه بین‌المللی", en: "International gateway" }, date: { fa: "۲ آذر ۱۴۰۵", en: "23 Nov 2026" }, status: "paid" },
  { id: "INV-2042", item: { fa: "شاهنامه‌خوانی", en: "Reading the Shahnameh" }, amountEUR: 70, method: { fa: "کارت‌به‌کارت", en: "Bank card transfer" }, date: { fa: "۱۰ آذر ۱۴۰۵", en: "1 Dec 2026" }, status: "pending" },
  { id: "INV-2043", item: { fa: "فارسی برای کودکان", en: "Persian for children" }, amountEUR: 90, method: { fa: "درگاه بین‌المللی", en: "International gateway" }, date: { fa: "۱۲ آذر ۱۴۰۵", en: "3 Dec 2026" }, status: "refunded" },
];

export const monthlyRevenue: number[] = [8200, 9100, 8700, 10400, 11800, 12100, 13400, 12900, 15100, 16200, 17300, 18450];
export const monthLabels: Bi[] = [
  { fa: "ژان", en: "Jan" }, { fa: "فور", en: "Feb" }, { fa: "مار", en: "Mar" }, { fa: "آور", en: "Apr" },
  { fa: "مه", en: "May" }, { fa: "ژوئن", en: "Jun" }, { fa: "ژوئ", en: "Jul" }, { fa: "اوت", en: "Aug" },
  { fa: "سپت", en: "Sep" }, { fa: "اکت", en: "Oct" }, { fa: "نوا", en: "Nov" }, { fa: "دسا", en: "Dec" },
];

export const countryShare: { name: Bi; pct: number }[] = [
  { name: { fa: "آلمان", en: "Germany" }, pct: 22 },
  { name: { fa: "آمریکا", en: "United States" }, pct: 19 },
  { name: { fa: "کانادا", en: "Canada" }, pct: 14 },
  { name: { fa: "ترکیه", en: "Türkiye" }, pct: 12 },
  { name: { fa: "ایران", en: "Iran" }, pct: 11 },
  { name: { fa: "سایر", en: "Other" }, pct: 22 },
];

export function findCourse(id: string): Course | undefined {
  return courses.find((c) => c.id === id);
}
export function findInstructor(id: string): Instructor | undefined {
  return instructors.find((i) => i.id === id);
}
export function findCategory(key: string): Category | undefined {
  return categories.find((c) => c.key === key);
}
