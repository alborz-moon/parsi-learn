import type { Bi } from "./i18n";

export const articleBody: Record<string, Bi[]> = {
  n1: [
    { fa: "ثبت‌نام دوره‌های زنده ترم زمستان آغاز شده و تا پایان مهلت اعلام‌شده ادامه دارد.", en: "Registration for the winter term's live courses is now open and runs until the announced deadline." },
    { fa: "دانشجویان می‌توانند پس از ورود به پنل خود، دوره را انتخاب و هزینه را به یورو، دلار یا ریال پرداخت کنند.", en: "After signing in, students can pick a course and pay in euros, US dollars or rials." },
    { fa: "ظرفیت هر کلاس محدود است؛ پس از تکمیل ظرفیت، نام شما در فهرست انتظار ثبت می‌شود.", en: "Class capacity is limited. Once a class is full, you are added to a waiting list." },
  ],
  n2: [
    { fa: "وبینار رایگان نوروز با حضور استادان مقیم ایران و اروپا برگزار می‌شود.", en: "The free Nowruz webinar features instructors based in Iran and Europe." },
    { fa: "موضوع‌ها شامل ریشه‌های تاریخی، سفره هفت‌سین و نقش نوروز در زندگی خانواده‌های مهاجر است.", en: "Topics include historical roots, the Haft-Sin table and the role of Nowruz in diaspora families." },
    { fa: "در پایان جلسه، زمان پرسش و پاسخ زنده در نظر گرفته شده است.", en: "A live Q&A closes the session." },
  ],
  n3: [
    { fa: "شاهنامه تنها یک متن ادبی نیست؛ گنجینه‌ای از واژگان، قصه‌ها و حافظه تاریخی فارسی‌زبانان است.", en: "The Shahnameh is more than a literary text: it is a store of vocabulary, stories and shared historical memory." },
    { fa: "برای فارسی‌آموزان، خواندن بخش‌های کوتاه آن همراه با شرح واژگان راهی مؤثر برای تقویت درک مطلب است.", en: "For learners, reading short passages with vocabulary notes is an effective way to build comprehension." },
  ],
  n4: [
    { fa: "دکتر کاظمی سال‌ها فارسی را به فارسی‌آموزان غیرایرانی و فرزندان مهاجران آموزش داده است.", en: "Dr. Kazemi has taught Persian for years to non-native learners and to the children of emigrants." },
    { fa: "او می‌گوید مکالمه از جلسه اول باید بخشی از کلاس باشد و آموزش الفبا نباید آن را عقب بیندازد.", en: "She says conversation should be part of the class from the first session, and teaching the alphabet should not delay it." },
  ],
};

export const faq: { q: Bi; a: Bi }[] = [
  { q: { fa: "چطور در یک دوره ثبت‌نام کنم؟", en: "How do I enroll in a course?" }, a: { fa: "ابتدا حساب بسازید، سپس در صفحه دوره روی «ثبت‌نام و پرداخت» بزنید.", en: "Create an account, then press “Enroll and pay” on the course page." } },
  { q: { fa: "گواهینامه چگونه استعلام می‌شود؟", en: "How is a certificate verified?" }, a: { fa: "شناسه یکتا یا QR Code گواهینامه را در صفحه استعلام وارد کنید.", en: "Enter the certificate's unique ID, or scan its QR code, on the verification page." } },
  { q: { fa: "از چه ارزهایی پشتیبانی می‌شود؟", en: "Which currencies are supported?" }, a: { fa: "یورو، دلار آمریکا و ریال ایران.", en: "Euro, US dollar and Iranian rial." } },
  { q: { fa: "اگر کلاس را از دست بدهم چه می‌شود؟", en: "What if I miss a live class?" }, a: { fa: "در صورت فعال‌بودن ضبط جلسه، فایل آن در پنل شما قرار می‌گیرد.", en: "If recording is enabled for the course, the session appears in your panel afterwards." } },
  { q: { fa: "چطور درخواست بورسیه بدهم؟", en: "How do I apply for a scholarship?" }, a: { fa: "هنگام ثبت‌نام گزینه «درخواست بورسیه» را انتخاب کنید یا از بخش پشتیبانی تیکت بزنید.", en: "Choose “Scholarship request” at checkout, or open a ticket in Support." } },
];

export const ticketCategories: { key: string; label: Bi }[] = [
  { key: "finance", label: { fa: "مسائل مالی", en: "Billing" } },
  { key: "education", label: { fa: "مسائل آموزشی", en: "Learning" } },
  { key: "technical", label: { fa: "مشکلات فنی", en: "Technical" } },
  { key: "identity", label: { fa: "احراز هویت و مدارک", en: "Identity and documents" } },
  { key: "enroll", label: { fa: "مشکلات ثبت‌نام", en: "Enrollment" } },
  { key: "cert", label: { fa: "مشکلات گواهینامه", en: "Certificates" } },
];

export type ExamQ = { id: string; q: Bi; options: Bi[]; answer: number };
export const exam: ExamQ[] = [
  { id: "e1", q: { fa: "پایتخت ایران کدام شهر است؟", en: "Which city is the capital of Iran?" }, options: [{ fa: "تهران", en: "Tehran" }, { fa: "اصفهان", en: "Isfahan" }, { fa: "شیراز", en: "Shiraz" }], answer: 0 },
  { q: { fa: "«کتاب» در انگلیسی یعنی چه؟", en: "What does “ketāb” mean in English?" }, id: "e2", options: [{ fa: "قلم", en: "Pen" }, { fa: "کتاب", en: "Book" }, { fa: "میز", en: "Table" }], answer: 1 },
  { id: "e3", q: { fa: "شب یلدا در کدام فصل است؟", en: "In which season is Yalda night?" }, options: [{ fa: "بهار", en: "Spring" }, { fa: "تابستان", en: "Summer" }, { fa: "پاییز/زمستان", en: "Autumn/Winter" }], answer: 2 },
  { id: "e4", q: { fa: "شاعر شاهنامه کیست؟", en: "Who composed the Shahnameh?" }, options: [{ fa: "فردوسی", en: "Ferdowsi" }, { fa: "حافظ", en: "Hafez" }, { fa: "سعدی", en: "Saadi" }], answer: 0 },
  { id: "e5", q: { fa: "جمع «کتاب» کدام است؟", en: "What is the plural of “ketāb”?" }, options: [{ fa: "کتاب‌ها", en: "ketāb-hā" }, { fa: "کتابان", en: "ketābān" }, { fa: "کتابات", en: "ketābāt" }], answer: 0 },
];

export const plans: { key: string; name: Bi; monthlyEUR: number; yearlyEUR: number; features: Bi[]; highlight?: boolean }[] = [
  { key: "free", name: { fa: "رایگان", en: "Free" }, monthlyEUR: 0, yearlyEUR: 0, features: [{ fa: "دوره‌ها و وبینارهای عمومی", en: "Public courses and webinars" }, { fa: "پروفایل و پیگیری پیشرفت", en: "Profile and progress tracking" }] },
  { key: "learner", name: { fa: "زبان‌آموز", en: "Learner" }, monthlyEUR: 19, yearlyEUR: 190, highlight: true, features: [{ fa: "دسترسی به همه دوره‌های ضبط‌شده", en: "All recorded courses" }, { fa: "تخفیف ۲۰٪ کلاس‌های زنده", en: "20% off live classes" }, { fa: "زیرنویس چندزبانه", en: "Multilingual subtitles" }] },
  { key: "family", name: { fa: "خانواده", en: "Family" }, monthlyEUR: 29, yearlyEUR: 290, features: [{ fa: "تا ۴ عضو خانواده", en: "Up to 4 family members" }, { fa: "همه امکانات طرح زبان‌آموز", en: "Everything in Learner" }, { fa: "برنامه مخصوص کودکان", en: "Children's programme" }] },
];

export const captions: Bi[] = [
  { fa: "سلام، به این درس خوش آمدید.", en: "Hello, and welcome to this lesson." },
  { fa: "امروز با هم چند واژه تازه یاد می‌گیریم.", en: "Today we will learn a few new words together." },
  { fa: "جمله را یک بار دیگر تکرار کنید.", en: "Repeat the sentence once more." },
  { fa: "آفرین! به پایان درس رسیدیم.", en: "Well done! We have reached the end of the lesson." },
];
