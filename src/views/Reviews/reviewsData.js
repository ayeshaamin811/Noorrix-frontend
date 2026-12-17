// Customer reviews shown on /reviews.
//
// For now these are copied by hand from our Autotrader dealer page (Autotrader
// collects its dealer reviews through Feefo) and from our Google Business
// Profile. Copy each review word for word and keep the newest at the top.
//
// Each review's source picks its logo from REVIEW_SOURCES below. Reviews from
// our own "Leave a Review" form could later be added as another source.

export const AUTOTRADER_PROFILE_URL =
  "https://www.autotrader.co.uk/dealers/bedfordshire/bedford/noorrix-motors-ltd-10050205";

// label: the platform's name.
// logo: image in /public.
// logoIsIcon: true when the logo is a square symbol (Google's "G") rather than
//   a wide wordmark, so it's drawn a little taller to read at the same weight.
// url: the page with all our reviews on that platform. When it's set, the hero
//   gets a "See all reviews on …" button for it.
export const REVIEW_SOURCES = {
  autotrader: {
    label: "Autotrader",
    logo: "/autoTraderLogo.svg",
    url: AUTOTRADER_PROFILE_URL,
  },
  google: {
    label: "Google",
    logo: "/assets/images/google-logo.svg",
    logoIsIcon: true,
    // Paste our Google Maps link here (Maps → our listing → Share → Copy link).
    url: "",
  },
};

// date: when the review was left, as YYYY-MM-DD. When only the month is known
//       (Google shows "a month ago"), give YYYY-MM and the card shows the month.
// rating: whole stars, 1 to 5.
// title: optional headline the customer gave the review. Kept for reference;
//        the cards don't show it.
export const reviews = [
  {
    id: "at-endurance-i",
    source: "autotrader",
    name: "Endurance I",
    rating: 5,
    date: "2026-12-07",
    title: "Great experience",
    text: "Collected my car Honda jazz from them yesterday after buying day before. Price was ok and the car itself drives well at present, the vehicle was quite dirty on my arrival, but it was washed before I collected it. The seller seems professional, approachable and respectful. He answered questions, spent time showing me how to use the car, helped me sort out the road tax before I moved off.",
  },
  {
    id: "at-liz-r",
    source: "autotrader",
    name: "Liz R",
    rating: 5,
    date: "2026-11-30",
    text: "Friendly and knowledgeable seller. Very happy with purchase and pricing. Would highly recommend",
  },
  {
    id: "at-colleen-c",
    source: "autotrader",
    name: "Colleen C",
    rating: 4,
    date: "2026-11-28",
    title: "We were very comfortable in engaging with the dealers of Noorrix Motors Ltd",
    text: "The dealers were very helpful. They explained everything about the car, allowed us to ask questions and we took our time in looking thoroughly at the car without any pressure. They support us with a test drive and MOT was booked for the necessary work to be done which supported our decision to purchase the car.",
  },
  {
    id: "at-anonymous-infiniti",
    source: "autotrader",
    name: "Anonymous",
    rating: 5,
    date: "2026-11-24",
    title: "Infiniti Q70S Car Purchase",
    text: "Very pleased with our purchase, Infiniti Q70S. Car as described. Ali very likeable and honest and looked after us during the buying process.",
  },
  {
    id: "g-lethal-bro",
    source: "google",
    name: "Lethal Bro",
    rating: 5,
    // Google showed "a month ago" on 17 December 2026.
    date: "2026-11",
    text: "I had a pleasant experience purchasing a used car here. The car was well presented and the staff were helpful throughout. Faheem brother supported me well.Thanks alot!",
  },
  {
    id: "g-omer-mohiuddin",
    source: "google",
    name: "Omer Mohiuddin",
    rating: 5,
    // Google showed "a month ago" on 17 December 2026.
    date: "2026-11",
    text: "Top-tier service and honest communication. Helped us find the right car and made the entire process simple and transparent. Highly recommended.",
  },
  {
    id: "at-john-c",
    source: "autotrader",
    name: "John C",
    rating: 5,
    date: "2026-10-26",
    title: "Excellent garage",
    text: "Superb customer service, felt genuine and appreciative of my custom.",
  },
  {
    id: "at-riley-m",
    source: "autotrader",
    name: "Riley M",
    rating: 5,
    date: "2026-10-10",
    title: "White mazda 2",
    text: "Really good customer service couldn’t have asked for any better. Really nice and friendly people",
  },
  {
    id: "at-jimmy-n",
    source: "autotrader",
    name: "Jimmy N",
    rating: 5,
    date: "2026-10-02",
    text: "Very good service",
  },
  {
    id: "g-fahad-jamil",
    source: "google",
    name: "Fahad Jamil",
    rating: 5,
    // Google showed "4 months ago" on 17 December 2026.
    date: "2026-08",
    text: "Great experience, the car was exactly as described, the staff were friendly helpful and the whole process was smooth. Really happy with my purchase. Highly recommend!\nThanks again 🙂",
  },
  {
    id: "at-sergiu-t",
    source: "autotrader",
    name: "Sergiu T",
    rating: 5,
    date: "2026-08-07",
    text: "I bought a car and it is very well...Very good service and friendly staff. Thank you Noorrix Motors. Recommended 👌",
  },
  {
    id: "at-lucy-b",
    source: "autotrader",
    name: "Lucy B",
    rating: 5,
    date: "2026-08-02",
    title: "Great",
    text: "I bought my first car from NOORRIX MOTORS since passing my test and had a great experience. Really friendly workers and had no issues with the car.",
  },
  {
    id: "at-hector-r",
    source: "autotrader",
    name: "Hector R",
    rating: 5,
    date: "2026-08-02",
    text: "Best guys in town had a very good experience with these lads. Gave me what’s shown in the add and also the staff was very generous with us. 100% recommend.",
  },
  {
    id: "at-jan-b",
    source: "autotrader",
    name: "Jan B",
    rating: 5,
    date: "2026-07-17",
    title: "New car",
    text: "Very good experience staff is very helpful ,happy with the three new car",
  },
  {
    id: "at-anonymous-2026-07-13",
    source: "autotrader",
    name: "Anonymous",
    rating: 5,
    date: "2026-07-13",
    text: "Excellent service from Noorrix Motors! The team looked after me really well, and the car is in excellent condition. It drives perfectly, and I’m very happy with my purchase. Highly recommended! ⭐ ⭐",
  },
  {
    id: "at-antony-j",
    source: "autotrader",
    name: "Antony J",
    rating: 5,
    date: "2026-07-09",
    title: "Vauxhall",
    text: "Today i was in norrix auto for my new car . I get the car in very good condition and also in cheap prices . And thanks to faheem for hospitality. Very highly recommended ❤️",
  },
  {
    id: "at-jusaya-m",
    source: "autotrader",
    name: "Jusaya M",
    rating: 5,
    date: "2026-07-07",
    title: "Very very good experience",
    text: "I would like to recommend this garage to whoever’s need realiable car . The guy are very honerable but the main thing us that i get the cheap and low mileage car ❤️ thanks to noorixx",
  },
  {
    id: "at-muhammad-w",
    source: "autotrader",
    name: "Muhammad W",
    rating: 5,
    date: "2026-06-29",
    text: "Great service and smooth purchase",
  },
  {
    id: "at-anonymous-2026-06-29",
    source: "autotrader",
    name: "Anonymous",
    rating: 5,
    date: "2026-06-29",
    text: "Just bought my Ford fiesta",
  },
  {
    id: "at-anonymous-2026-06-20",
    source: "autotrader",
    name: "Anonymous",
    rating: 5,
    date: "2026-06-20",
    title: "Amazing customer service",
    text: "Bought a car from this company, the man’s name is hamza who helped me and gave me the best deal, very polite and professional amazing customer service would highly recommend",
  },
];
