import type { Tour } from "./types";

// Tours and packages. Place facts are researched (sources per tour).
// Fares are SAMPLE fares for the prototype.

const UPDATED = "2026-12-15";

export const tours: Tour[] = [
  {
    slug: "deoghar-local-darshan",
    name: "Deoghar local darshan",
    nameHi: "देवघर दर्शन",
    category: "Local",
    duration: "Half day (4 hrs) or full day (8 hrs)",
    startsFrom: ["Your Deoghar hotel", "Jasidih Junction", "Deoghar Airport"],
    summary: "Baba Baidyanath Dham, Naulakha Mandir, Tapovan, Trikut Pahar, Satsang Ashram and Nandan Pahar at your pace.",
    itinerary: [
      {
        title: "Baba Baidyanath Dham",
        detail:
          "Early darshan at one of the twelve Jyotirlingas. The car drops you at the nearest permitted point and waits with your belongings.",
      },
      {
        title: "Naulakha Mandir",
        detail:
          "Radha-Krishna temple about 2 km from Baidyanath, built by Rani Charushila, a disciple of Balananda Brahmachari. Its name comes from its reported cost of nine lakh rupees.",
      },
      {
        title: "Satsang Ashram",
        detail:
          "The ashram of Sri Sri Thakur Anukulchandra's followers, a calm campus with a museum, about 2–3 km from the town centre.",
      },
      {
        title: "Nandan Pahar",
        detail:
          "Small hill on the edge of town with a Nandi temple, a children's park and wide views over Deoghar, good in the late afternoon.",
      },
      {
        title: "Tapovan",
        detail:
          "Caves and hill shrines about 8–10 km out, with the Taponath Mahadev temple, where Balananda Brahmachari is said to have meditated. Expect monkeys and some climbing.",
      },
      {
        title: "Trikut Pahar (full day)",
        detail:
          "Three-peaked hill about 15–20 km away on the Dumka road with the Trikutachal Mahadev temple. The ropeway has been closed since the April 2022 accident; check locally for its current status.",
      },
      {
        title: "Rikhiapeeth (on request)",
        detail:
          "The tapobhumi of Swami Satyananda Saraswati, founder of the Bihar School of Yoga. Visiting arrangements vary, so we confirm before you go.",
      },
    ],
    includes: [
      "AC car and driver for 4 hrs / 40 km (half day) or 8 hrs / 80 km (full day)",
      "Waiting at every stop",
      "Pickup and drop at your hotel",
    ],
    excludes: ["Temple, park and ropeway tickets", "Guide fee (optional add-on)", "Puja and special darshan fees"],
    guideAddOn: true,
    fareFrom: { sedan: 1600, mpv: 2000, "suv-premium": 2800, "tempo-traveller": 4200 },
    fareBasis: "Half day, 4 hrs / 40 km",
    suitedVehicles: ["sedan", "mpv", "suv-premium", "tempo-traveller"],
    prefill: { tripType: "local", pickup: "Hotel / Home in Deoghar" },
    overview:
      "Most visitors come to Deoghar for Baba Baidyanath, one of the twelve Jyotirlingas, and then discover how much else sits within a short drive. This package keeps the same car and driver with you for half a day or a full day, so you can see the main temples without haggling at every stop. A typical half day covers early darshan at Baidyanath, Naulakha Mandir with its Belur-inspired architecture, the Satsang Ashram and Nandan Pahar at sunset. A full day adds the caves and hill shrines of Tapovan and the drive out to Trikut Pahar on the Dumka road. We are careful about one thing: the Trikut ropeway has been closed since the April 2022 accident, and its reopening has been promised more than once, so we never sell it as part of the trip. The driver plans the order around crowds and temple timings, which change on festival days, and an optional local guide can explain the stories behind each place.",
    faqs: [
      {
        q: "Is the Trikut Pahar ropeway working?",
        a: "It has been closed since the accident in April 2022. Reopening has been announced at various times, so check locally before you go. The temple and the hill are still worth the drive.",
      },
      {
        q: "What are the Baidyanath temple timings?",
        a: "The temple opens very early, around 4 AM, with a break in the afternoon, but timings change on festival days and during the Shravani Mela. Your driver will confirm on the day.",
      },
      {
        q: "Half day or full day: which should I choose?",
        a: "Half day covers Baidyanath, Naulakha, Satsang Ashram and Nandan Pahar. Choose full day if you also want Tapovan and Trikut Pahar.",
      },
      {
        q: "Can I add a guide?",
        a: "Yes. Tick 'Add local tourist guide' in the booking form and we will arrange one for the temples you visit.",
      },
    ],
    related: ["tours/baidyanath-basukinath-twin-temple", "routes/deoghar-airport-to-baba-baidyanath-dham", "cabs/deoghar"],
    indexable: true,
    sources: [
      "https://deoghar.nic.in/tourist-places/",
      "https://en.wikivoyage.org/wiki/Deoghar",
      "https://www.makemytrip.com/tripideas/places/deoghar",
      "https://www.aiimsdeoghar.edu.in/about/deoghar",
      "https://newsarenaindia.com/states/four-years-on-trikut-ropeway-tragedy-victims-await-justice/76680",
      "https://www.hexahome.in/blog/guides/baidyanath-dham-deoghar-nearest-railway-station/",
    ],
    updatedAt: UPDATED,
    seo: {
      title: "Deoghar local darshan by cab, half or full day",
      description:
        "See Baba Baidyanath Dham, Naulakha Mandir, Satsang Ashram, Nandan Pahar, Tapovan and Trikut Pahar with one car and driver for the day.",
    },
  },
  {
    slug: "baidyanath-basukinath-twin-temple",
    name: "Baidyanath–Basukinath twin-temple day",
    nameHi: "बाबा बैद्यनाथ–बासुकीनाथ दर्शन",
    category: "Pilgrim",
    duration: "Full day (about 10 hrs)",
    startsFrom: ["Your Deoghar hotel", "Jasidih Junction", "Deoghar Airport"],
    summary: "Both temples in one day, timed around the crowds, with an optional Trikut Pahar stop on the way back.",
    itinerary: [
      {
        title: "Early start for Baba Baidyanath",
        detail: "Pickup before dawn for morning darshan, when queues are usually shortest. The driver waits near the drop point.",
      },
      {
        title: "Breakfast and drive to Basukinath",
        detail: "About 42–45 km on the four-lane NH-114A, normally 45 minutes to an hour.",
      },
      {
        title: "Darshan at Baba Basukinath",
        detail: "Time at the temple in Dumka district. The driver knows where vehicles can park and meets you at an agreed spot.",
      },
      {
        title: "Optional stop at Trikut Pahar",
        detail: "On the way back, the Trikutachal Mahadev temple and the three-peaked hill. The ropeway is closed; check locally.",
      },
      {
        title: "Drop at your hotel or station",
        detail: "Back in Deoghar by evening, or straight to Jasidih Junction or the airport for an onward journey.",
      },
    ],
    includes: ["AC car and driver for the day (up to 10 hrs / 120 km)", "Waiting at both temples", "Hotel, station or airport pickup"],
    excludes: ["Puja and special darshan fees", "Guide fee (optional add-on)", "Meals"],
    guideAddOn: true,
    fareFrom: { sedan: 2600, mpv: 3300, "suv-premium": 4500, "tempo-traveller": 6500 },
    fareBasis: "Full day, up to 10 hrs / 120 km",
    suitedVehicles: ["sedan", "mpv", "suv-premium", "tempo-traveller"],
    prefill: { tripType: "local", pickup: "Hotel / Home in Deoghar" },
    overview:
      "Tradition holds that a pilgrimage to Baba Baidyanath is completed by darshan at Baba Basukinath, about 42 to 45 km away in Dumka district. This one-day package does both without rushing. We start early so you reach Baidyanath when queues are usually at their shortest, then drive to Basukinath on NH-114A, which has been widened to four lanes with a separate path for kanwariyas and now takes roughly 45 minutes to an hour. After darshan, families often stop at Trikut Pahar on the way back. The value of a fixed car is mostly practical: elders can rest between temples, belongings stay safely in the car, and the driver handles parking and pickup points that change with the crowds. For groups of eight or more, the 12-seat Tempo Traveller keeps everyone together. On Mondays and through Sawan, start even earlier and expect slower roads. Tell us if anyone needs a wheelchair or help with steps, and we will plan the drop points accordingly.",
    faqs: [
      {
        q: "Can both temples really be done in one day?",
        a: "Yes, comfortably, with an early start. The drive between them is about 45 minutes to an hour on the four-lane road.",
      },
      {
        q: "Which day is busiest?",
        a: "Mondays, festival days and every day of the Shravani Mela. On those days we start earlier and plan for longer queues.",
      },
      {
        q: "Can we start from the station or airport?",
        a: "Yes. We can pick you up from Jasidih Junction or Deoghar Airport and take your luggage along for the day.",
      },
    ],
    related: ["routes/deoghar-to-basukinath", "tours/deoghar-local-darshan", "cabs/basukinath"],
    indexable: true,
    sources: [
      "https://www.thedailyjagran.com/india/jharkhand-deoghar-basukinath-four-lane-highway-to-open-ahead-of-shravani-mela-cut-travel-time-to-45-minutes-10321196",
      "https://en.wikipedia.org/wiki/Deoghar_district",
      "https://www.rome2rio.com/s/Deoghar/Basukinath",
    ],
    updatedAt: UPDATED,
    seo: {
      title: "Baidyanath and Basukinath in one day by cab",
      description:
        "One-day cab package for darshan at Baba Baidyanath and Baba Basukinath, timed around crowds, with an optional Trikut Pahar stop.",
    },
  },
  {
    slug: "ranchi-arrival-deoghar-darshan",
    name: "Ranchi arrival with Deoghar darshan",
    nameHi: "रांची से देवघर दर्शन",
    category: "Pilgrim",
    duration: "1–2 days",
    startsFrom: ["Ranchi Airport (IXR)", "Ranchi Junction (RNC)", "Hatia (HTE)"],
    summary: "Fly or train into Ranchi, ride to Deoghar with planned stops, and have darshan the next morning with the same car.",
    itinerary: [
      {
        title: "Pickup in Ranchi",
        detail: "Meet-and-greet at Birsa Munda Airport or the station, with the flight or train tracked.",
      },
      {
        title: "Drive towards Deoghar",
        detail: "About 250–275 km. A planned tea and meal stop; the driver picks the route on the day.",
      },
      {
        title: "Optional detours",
        detail: "Maa Chhinnamastika temple at Rajrappa, near Ramgarh, adds roughly one to two hours. Tell us when you book.",
      },
      {
        title: "Evening check-in at Deoghar",
        detail: "Drop at your hotel or dharamshala, with the driver staying in Deoghar overnight.",
      },
      {
        title: "Morning darshan and local sights",
        detail: "Baba Baidyanath Dham at dawn, then Naulakha Mandir or Basukinath, and drop at Jasidih or Deoghar Airport.",
      },
    ],
    includes: ["AC car and driver for the trip", "Driver's stay and allowance", "Airport or station pickup in Ranchi"],
    excludes: ["Tolls and parking", "Hotels and meals", "Temple and puja fees"],
    guideAddOn: true,
    fareFrom: { sedan: 7500, mpv: 9200, "suv-premium": 12000, "tempo-traveller": 16500 },
    fareBasis: "Ranchi pickup, Deoghar overnight, next-day darshan and drop",
    suitedVehicles: ["sedan", "mpv", "suv-premium", "tempo-traveller"],
    prefill: { tripType: "outstation", pickup: "Ranchi Airport (IXR)", drop: "Hotel near Baba Baidyanath Dham" },
    overview:
      "Ranchi's Birsa Munda Airport has many more flights than Deoghar, so for a lot of families the practical way to reach Baba Baidyanath is to fly into Ranchi and drive. This package turns that long transfer into a planned pilgrimage. We meet you at the airport or station in Ranchi, drive the roughly 250 to 275 km to Deoghar with a proper meal stop, and keep the same car and driver for darshan the next morning. Devotees who wish to visit Maa Chhinnamastika at Rajrappa can add it as a detour near Ramgarh. On day two the driver takes you for early darshan at Baidyanath, then on to Naulakha Mandir or Basukinath, and finally to Jasidih Junction or Deoghar Airport for your onward journey. One driver who already knows your family, your luggage and your plans is far more relaxing than three separate taxis. If you prefer to rest in Ranchi first, the same package works over three days at the daily outstation rate.",
    faqs: [
      {
        q: "Can we start the same evening we land in Ranchi?",
        a: "We recommend a morning start because the drive is 6–7 hours. For evening arrivals, stay overnight in Ranchi and we will pick you up at dawn.",
      },
      {
        q: "Is the Rajrappa detour worth it?",
        a: "For devotees of Maa Chhinnamastika, yes. It adds roughly one to two hours, so it works best with an early start.",
      },
      {
        q: "Where does the driver stay overnight?",
        a: "In Deoghar. The driver's stay and allowance are included in the package.",
      },
    ],
    related: ["routes/ranchi-airport-to-deoghar", "cabs/ranchi", "tours/deoghar-local-darshan"],
    indexable: true,
    sources: [
      "https://www.uber.com/in/en/r/intercity/ranchi-jharkhand-to-deoghar-jharkhand/",
      "https://www.makemytrip.com/car-rental/ranchi-deoghar-cab-services.html",
      "https://www.rome2rio.com/s/Rajrappa/Deoghar",
      "https://www.ixigo.com/flights/airport/birsa-munda-airport-pune-ixr",
    ],
    updatedAt: UPDATED,
    seo: {
      title: "Ranchi to Deoghar darshan package by cab",
      description:
        "Ranchi airport or station pickup, a planned drive to Deoghar and next-morning darshan at Baba Baidyanath with the same car and driver.",
    },
  },
  {
    slug: "bodh-gaya-rajgir-nalanda-circuit",
    name: "Bodh Gaya, Rajgir and Nalanda circuit",
    nameHi: "बोधगया–राजगीर–नालंदा यात्रा",
    category: "Heritage",
    duration: "2–3 days",
    startsFrom: ["Deoghar", "Gaya Airport (GAY)", "Patna Airport (PAT)"],
    summary: "Two UNESCO World Heritage sites and Rajgir's hills in one unhurried loop, with the same car throughout.",
    itinerary: [
      {
        title: "Day 1: Deoghar to Bodh Gaya",
        detail: "About 235 km, 5–6 hours. Evening at the Mahabodhi Temple, a UNESCO World Heritage Site, and the Bodhi tree.",
      },
      {
        title: "Day 2: Bodh Gaya to Rajgir",
        detail:
          "Morning among Bodh Gaya's monasteries, then about 75–80 km to Rajgir for the Vishwa Shanti Stupa by ropeway and the Brahmakund hot springs.",
      },
      {
        title: "Day 3: Nalanda and onward",
        detail:
          "Nalanda Mahavihara ruins and museum, 12–15 km from Rajgir, with an optional stop at Pawapuri's Jal Mandir. Then back to Deoghar or on to Patna Airport.",
      },
    ],
    includes: ["AC car and driver for 3 days", "Driver's stay and daily allowance", "Interstate permit for Bihar"],
    excludes: ["Hotels and meals", "Monument, ropeway and safari tickets", "Tolls and parking", "Guide fee (optional add-on)"],
    guideAddOn: true,
    season: { label: "Best October to March" },
    fareFrom: { sedan: 16500, mpv: 20500, "suv-premium": 27000, "tempo-traveller": 38000 },
    fareBasis: "3 days, Deoghar to Deoghar, up to 750 km",
    suitedVehicles: ["sedan", "mpv", "suv-premium", "tempo-traveller"],
    prefill: { tripType: "outstation", pickup: "Hotel / Home in Deoghar", drop: "Gaya / Bodh Gaya" },
    overview:
      "Within a day's drive of Deoghar are two UNESCO World Heritage Sites and one of India's oldest pilgrimage towns. The Mahabodhi Temple in Bodh Gaya marks the place of the Buddha's enlightenment; the ruins of Nalanda Mahavihara are what remains of a university that drew scholars from across Asia; and Rajgir, between them, has the white Vishwa Shanti Stupa on Ratnagiri hill, reached by ropeway, along with hot springs and the newer glass bridge in the nature safari area. This circuit keeps one car and driver with you for two or three days, which is simpler and usually cheaper than booking one-way taxis between each town. The winter months from October to March are the best season, and also the busiest, when monasteries in Bodh Gaya fill with pilgrims from across Asia. We can end the trip back in Deoghar or drop you at Patna or Gaya airport for the flight home.",
    faqs: [
      {
        q: "Two days or three?",
        a: "Two days is possible if you skip Pawapuri and keep Bodh Gaya short. Three days lets you see each place properly, especially with elders.",
      },
      {
        q: "Can the trip end at an airport?",
        a: "Yes. Patna Airport (PAT) is the usual end point after Nalanda, or Gaya Airport (GAY) if you reverse the circuit.",
      },
      {
        q: "Do we need a guide?",
        a: "Not strictly, but a guide adds a lot at Nalanda and the Mahabodhi Temple. Add one when you book.",
      },
      {
        q: "Are monument tickets included?",
        a: "No. Entry, ropeway and safari tickets are paid on the spot so you only pay for what you visit.",
      },
    ],
    related: ["routes/deoghar-to-gaya-bodh-gaya", "routes/deoghar-to-rajgir-nalanda", "cabs/bodh-gaya", "cabs/rajgir"],
    indexable: true,
    sources: [
      "https://tourism.bihar.gov.in/en/destinations/nalanda",
      "https://www.hexahome.in/blog/guides/bodh-gaya-mahabodhi-temple-nearest-railway-station/",
      "https://en.wikipedia.org/wiki/Rajgir",
      "https://trawell.in/bihar/nalanda/pawapuri",
      "https://housing.com/news/rajgir-glass-bridge-bihar",
      "https://wanderlog.com/drive/between/2121/1365/deoghar-to-bodh-gaya-drive",
    ],
    updatedAt: UPDATED,
    seo: {
      title: "Bodh Gaya, Rajgir and Nalanda circuit from Deoghar",
      description:
        "2–3 day cab circuit from Deoghar to Bodh Gaya, Rajgir and Nalanda with one car and driver, ending in Deoghar or at Patna or Gaya airport.",
    },
  },
  {
    slug: "shravani-mela-special",
    name: "Shravani Mela special",
    nameHi: "श्रावणी मेला विशेष",
    category: "Seasonal",
    duration: "Per day, through Sawan",
    startsFrom: ["Sultanganj", "Deoghar", "Jasidih Junction", "Deoghar Airport"],
    summary: "Day packages for families of kanwariyas: Sultanganj pickups, Deoghar drops at permitted points and the Basukinath run.",
    itinerary: [
      {
        title: "Plan with us 6–8 weeks ahead",
        detail: "Share your dates, group size and whether anyone is walking the kanwar path. Sawan cars sell out early.",
      },
      {
        title: "Sultanganj support",
        detail: "Drop or pickup at Sultanganj, with bags and supplies carried ahead to Deoghar.",
      },
      {
        title: "Deoghar arrival",
        detail: "Drop at the nearest permitted point; during the Mela vehicles are kept well away from the temple.",
      },
      {
        title: "Basukinath darshan",
        detail: "The run to Basukinath on NH-114A, planned around peak pilgrim hours.",
      },
      {
        title: "Station and airport transfers",
        detail: "Early-morning and late-night pickups at Jasidih Junction and Deoghar Airport.",
      },
    ],
    includes: ["AC car and Mela-experienced driver for the day (up to 10 hrs / 150 km)", "Route planning around diversions", "WhatsApp updates for the family"],
    excludes: ["Tolls and parking", "Interstate charges for Sultanganj (Bihar)", "Temple and puja fees"],
    guideAddOn: false,
    season: { label: "Sawan 2027 (expected about 19 July – 17 August)", start: "2027-07-19", end: "2027-08-17" },
    fareFrom: { sedan: 3200, mpv: 4000, "suv-premium": 5200, "tempo-traveller": 7500 },
    fareBasis: "Per day in Sawan, up to 10 hrs / 150 km",
    suitedVehicles: ["sedan", "mpv", "suv-premium", "tempo-traveller"],
    prefill: { tripType: "outstation", pickup: "Sultanganj (Ajgaibinath)", drop: "Hotel near Baba Baidyanath Dham" },
    overview:
      "The Shravani Mela is the biggest event in Deoghar's year. Through the month of Sawan, lakhs of kanwariyas carry Ganga water from Sultanganj on a walk of about 105 km to offer it at Baba Baidyanath, and many continue to Basukinath. In 2027 Sawan is expected to run from about 19 July to 17 August; the district administration announces the official dates. The Mela changes how the town works. Autos and e-rickshaws are confined to set zones, heavy vehicles move at night, and in recent years VIP and out-of-turn darshan were suspended for the whole month. For families, the hard part is logistics: getting elders and luggage to Deoghar, meeting walkers who arrive exhausted, and reaching Basukinath without losing a day in traffic. These day packages put an experienced driver and a car at your disposal, with routes planned around the diversions. We open bookings about eight weeks before Sawan and advise booking early.",
    faqs: [
      {
        q: "When is the Shravani Mela in 2027?",
        a: "It follows the month of Sawan, expected from about 19 July to 17 August 2027. The Deoghar administration confirms the official dates closer to the time, so check before you travel.",
      },
      {
        q: "Can the car take us close to the temple during the Mela?",
        a: "No private vehicle can. The police keep vehicles at set points. We drop you at the nearest permitted point and agree a pickup spot in advance.",
      },
      {
        q: "Is VIP darshan available during Sawan?",
        a: "In recent years the administration suspended VIP and out-of-turn darshan for the whole month. We cannot arrange special darshan and do not sell it.",
      },
      {
        q: "When should we book?",
        a: "As early as possible. We open Sawan bookings about eight weeks before the Mela begins.",
      },
    ],
    related: ["routes/sultanganj-to-deoghar", "routes/deoghar-to-basukinath", "tours/baidyanath-basukinath-twin-temple"],
    indexable: false,
    sources: [
      "https://www.prokerala.com/festivals/kanwar-yatra.html",
      "https://www.hindu-blog.com/2008/07/shravan-month-kanwar-yatra-and-mela.html",
      "https://deoghar.nic.in/shrawani-mela-2/",
      "https://ianslive.in/world-famous-shravani-mela-begins-in-deoghar-lakhs-of-kanwariyas-embark-on-108-km-pilgrimage--20250710133107",
      "https://www.prabhatkhabar.com/state/jharkhand/deoghar/shravani-mela-traffic-route-before-visiting-deoghar/amp",
      "https://nomadlawyer.org/shravani-mela-deoghar-baba-baidyanath-dham-logistics-2026",
    ],
    updatedAt: UPDATED,
    seo: {
      title: "Shravani Mela 2027 cab packages, Deoghar",
      description:
        "Sawan day packages for kanwariya families: Sultanganj support, drops at permitted points in Deoghar and the Basukinath run. Book early.",
    },
  },
];

export function getTour(slug: string): Tour | undefined {
  return tours.find((t) => t.slug === slug);
}
