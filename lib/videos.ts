/* Short lessons in Urdu (Video Toolkit/domino-reel-v3 and competition-reel-v3), each with its own watch page
   under /videos. The site is in English, so each has an English transcript beside the spoken Urdu (Roman). */
import type { FilmId } from "@/components/films/films";

export type Lesson = {
  slug: string;
  title: string;
  /** what the visitor reads before pressing play */
  summary: string;
  seoTitle: string;
  seconds: number;
  src: string;
  poster: string;
  posterAlt: string;
  english: string[];
  urdu: string[];
};

export const LESSONS_ADDED = "2026-12-22";

export const lessons: Lesson[] = [
  {
    slug: "domino-effect-business-growth",
    title: "The domino effect in business",
    seoTitle: "The domino effect in business growth (Urdu video)",
    summary: "A 5 mm domino can start a chain that ends taller than 400 metres. Customers work the same way: one happy customer, one good review, then the next.",
    seconds: 66,
    src: "/reels/domino.mp4",
    poster: "/reels/domino.webp",
    posterAlt: "A row of dominoes growing from tiny to taller than a tower, with a green ball on the last one",
    english: [
      "Do you see this tiny dot? In front of it stands one domino, only 5 millimetres tall. About the size of a grain of rice.",
      "Just one gentle push, and now watch what happens. Each domino can knock down one that is one and a half times bigger.",
      "The seventh is the size of a thumb. The tenth, a book. The twentieth, a three-storey house. And the twenty-ninth? The maths says taller than 400 metres. About as tall as the Empire State Building.",
      "Everyone looks at the big building. Nobody looks at the small dot that took the first step.",
      "Your business is just the same. One happy customer, then a good review, then a new customer, and then their friend.",
      "But one reply goes out late, one promise is broken, and the chain stops right there.",
      "Fill that empty space and the chain starts moving again. The first step is always small. Take it today.",
      "For a growth review of your business, visit the Jadeed Solutions website.",
    ],
    urdu: [
      "Yeh chhota sa nuqta dekh rahe hain? Is ke samne aik domino hai, sirf 5 millimetre ka. Chawal ke daane jitna.",
      "Bas aik halka sa dhakka, aur ab dekhein kya hota hai. Har domino, apne se derh guna bare ko gira sakta hai.",
      "Saatwan, angoothe jitna. Daswan, aik kitaab jitna. Beeswan, teen manzila makaan jitna. Aur untiswan? Hisaab kehta hai, 400 meter se bhi ooncha. Empire State Building jitna.",
      "Sab is bari building ko dekhte hain. Is chhote se nuqte ko koi nahi dekhta, jis ne pehla qadam uthaya tha.",
      "Aap ka karobar bhi aisa hi hai. Aik khush customer, phir aik achha review, phir aik naya gahak, aur phir us ka dost.",
      "Lekin aik jawab der se gaya, aik wada toot gaya, to silsila wahin ruk jata hai.",
      "Bas is khaali jagah ko bhar dein. Silsila phir chal parta hai. Pehla qadam chhota hi hota hai. Bas, aaj utha lein.",
      "Apne karobar ka growth review lene ke liye, Jadeed Solutions ki website par aayein.",
    ],
  },
  {
    slug: "stand-apart-from-competition",
    title: "Stand apart from the competition",
    seoTitle: "How to stand apart from competitors (Urdu video)",
    summary: "If 100 people sell the same thing, do not be number 101. Build something people truly need, and become known for it.",
    seconds: 36,
    src: "/reels/competition.mp4",
    poster: "/reels/competition.webp",
    posterAlt: "One green ball standing apart from a crowd of white balls",
    english: [
      "I believe it is better to stand apart from the competition than to fight it.",
      "If 100 people are doing the same work, do not do that work, however profitable it looks.",
      "Build an identity of your own, one that truly helps people. Then, whether you sell a product or a service, you will benefit too.",
      "Yes, it takes time. There are no guidelines, and you have to do the research yourself.",
      "But in my experience, on this path everything gets easier as you go.",
    ],
    urdu: [
      "Mera maanna hai ke competition se larne ke bajaye, us se alag ho jana behtar hai.",
      "Agar 100 log aik hi kaam kar rahe hain, to aap wo kaam na karein, chahe us mein kitna hi faida ho.",
      "Apni aik alag pehchaan banayein, aisi pehchaan, jis se logon ko waqai faida ho. Phir chahe aap ki product ho ya service, faida aap ko bhi hoga.",
      "Haan, is mein waqt lagta hai. Guidelines nahi miltin, research khud karni parti hai.",
      "Lekin mera tajurba hai ke isi raaste par chal kar, har cheez aasan hoti jati hai.",
    ],
  },
];

export const getLesson = (slug: string) => lessons.find((l) => l.slug === slug);

/** The partnership films, each with the page that explains the same thing in writing. */
export const filmPages: { id: FilmId; href: string; page: string }[] = [
  { id: "how-it-works", href: "/how-it-works", page: "How it works" },
  { id: "pricing", href: "/pricing", page: "Pricing" },
  { id: "services", href: "/services", page: "Services" },
  { id: "fit", href: "/apply", page: "Apply" },
  { id: "no-promises", href: "/why-partnership", page: "Why a partnership" },
  { id: "leaving", href: "/profit-share-handbook", page: "Full terms" },
  { id: "reporting", href: "/reporting", page: "How reporting works" },
  { id: "independent", href: "/go-independent", page: "Going independent" },
  { id: "alpha-movers", href: "/case-studies/alpha-movers", page: "Alpha Movers case study" },
  { id: "team", href: "/about", page: "About us" },
];
