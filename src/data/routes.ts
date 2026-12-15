import type { Route } from "./types";

// Distances and times are approximate, cross-checked against at least two sources
// (listed per route). Fares are SAMPLE fares for the prototype.
// Road conditions change: every page tells travellers to check before they travel.

const UPDATED = "2026-12-15";

export const routes: Route[] = [
  {
    slug: "deoghar-airport-to-baba-baidyanath-dham",
    from: "Deoghar Airport",
    to: "Baba Baidyanath Dham",
    fromHubCode: "DGH",
    group: "transfer",
    type: "transfer",
    distanceKm: 8,
    distanceText: "≈ 7–9 km",
    durationText: "≈ 20–30 min",
    via: "Airport road into Deoghar town",
    highlights: [
      "Meet-and-greet at arrivals with a name card",
      "Drop at your hotel or the nearest permitted point to the temple",
      "Flight tracked, so a late landing does not cost you extra",
    ],
    roadNotes:
      "A short, mostly urban run. The last stretch near the temple is narrow and busy, and on Mondays, festival days and through the Shravani Mela the police close lanes around the temple, so we drop you at the nearest permitted point and show you the walking route. Allow extra time on Monday mornings in Sawan.",
    fareFrom: { sedan: 700, mpv: 900, "suv-premium": 1300, "tempo-traveller": 2200 },
    fareBasis: "One way, airport to hotel or temple drop point",
    suitedVehicles: ["sedan", "mpv", "suv-premium", "tempo-traveller"],
    overview:
      "Deoghar Airport (DGH) opened for scheduled flights on 12 July 2022 and has made Baba Baidyanath Dham reachable in a single morning from Delhi, Kolkata and other cities. The airport sits outside town, and published figures for the drive differ: an OpenStreetMap route measures about 6.6 km to the temple complex, airline and booking sites quote about 8.5 km to the city centre, and the district website rounds it to 12 km from the main city. In practice most hotel drops near the temple take 20 to 30 minutes. This transfer is built for pilgrims who have already spent hours getting here. Your driver waits at arrivals with a name card, helps with bags, and takes you straight to your hotel or to the closest point vehicles may reach near the temple. Elderly parents get a hand at the drop point rather than a quick wave from the window. Because we track the flight, a delayed landing simply moves the pickup time. If you plan darshan the same day, tell us in the booking message and we can hold the car through darshan or take you on to Basukinath afterwards.",
    faqs: [
      {
        q: "How far is Deoghar Airport from Baba Baidyanath Dham?",
        a: "Roughly 7–9 km by road for most hotel and temple drops, which usually takes 20–30 minutes. Published figures differ (6.6 km on an OpenStreetMap route to the temple, 8.5 km to the city centre on booking sites, about 12 km from the main city on the district website), so check before you travel.",
      },
      {
        q: "Can the car go right up to the temple gate?",
        a: "Usually not. Lanes around the temple are narrow and are closed to vehicles at busy times, especially on Mondays and during the Shravani Mela. We drop you at the nearest permitted point and the driver shows you the walking route.",
      },
      {
        q: "What happens if my flight is late?",
        a: "We track the flight number you give us. Waiting for a delayed flight is included; you do not pay for the airline's delay.",
      },
      {
        q: "Can I go to the temple first and the hotel later?",
        a: "Yes. Choose a local darshan package or add a note, and the car can wait with your luggage while you have darshan.",
      },
    ],
    related: ["routes/deoghar-to-basukinath", "tours/deoghar-local-darshan", "cabs/deoghar"],
    prefill: { tripType: "transfer", pickup: "Deoghar Airport (DGH)", drop: "Hotel near Baba Baidyanath Dham" },
    indexable: true,
    sources: [
      "https://www.hexahome.in/blog/guides/baidyanath-dham-deoghar-nearest-railway-station/",
      "https://www.ixigo.com/flights/airport/deoghar-international-airport-kolkata-dgh",
      "https://deoghar.nic.in/how-to-reach/",
    ],
    updatedAt: UPDATED,
    seo: {
      title: "Deoghar Airport to Baba Baidyanath Dham cab",
      description:
        "Airport pickup at DGH with meet-and-greet, flight tracking and drop at your hotel or the nearest permitted point to Baba Baidyanath Dham.",
    },
  },
  {
    slug: "jasidih-junction-to-deoghar",
    from: "Jasidih Junction",
    to: "Deoghar",
    fromHubCode: "JSME",
    group: "transfer",
    type: "transfer",
    distanceKm: 7,
    distanceText: "≈ 7 km",
    durationText: "≈ 15–25 min",
    via: "Jasidih–Deoghar road",
    highlights: [
      "Pickup outside the station exit with a name card",
      "Train tracked, including early-morning and late-night arrivals",
      "Drop at hotel, dharamshala or the temple drop point",
    ],
    roadNotes:
      "Jasidih is Deoghar's main-line station, so many long-distance trains arrive here at odd hours. The road into town is short but slows down near the town centre in the evening. In Sawan, autos and e-rickshaws crowd the station forecourt, so your driver meets you at a fixed point that we confirm on WhatsApp before arrival.",
    fareFrom: { sedan: 600, mpv: 800, "suv-premium": 1200, "tempo-traveller": 2000 },
    fareBasis: "One way, station to hotel or temple drop point",
    suitedVehicles: ["sedan", "mpv", "suv-premium", "tempo-traveller"],
    overview:
      "Jasidih Junction (JSME) sits on the Howrah–Delhi main line and handles most of the long-distance trains for Deoghar, while the smaller Baidyanathdham (BDME) and Deoghar Junction (DGHR) stations are closer to the temple but see far fewer trains. The district website puts Jasidih about 7 km from the city, a 10 to 15 minute drive on a clear road; at peak times allow up to 25 minutes. The difficulty is rarely the distance. Trains from Delhi and Kolkata often arrive before dawn or late at night, the forecourt is crowded with touts, and families with luggage and elders need someone reliable waiting. Your driver tracks the train, waits at a meeting point we send you on WhatsApp, and handles bags. If your train runs late, the pickup moves with it. From the station we can take you to your hotel, a dharamshala, or straight to the nearest permitted drop point for an early darshan.",
    faqs: [
      {
        q: "Which station should I book for Deoghar: Jasidih, Baidyanathdham or Deoghar Junction?",
        a: "Most long-distance trains stop at Jasidih Junction (JSME), about 7 km from the city. Baidyanathdham (BDME) is roughly 2 km from the temple and Deoghar Junction (DGHR) about 3 km, but fewer trains use them. We pick up from all three.",
      },
      {
        q: "My train arrives at 3 AM. Will someone be there?",
        a: "Yes. Early and late arrivals are common at Jasidih. The driver tracks the train and waits at a meeting point we confirm on WhatsApp.",
      },
      {
        q: "How long does the drive take?",
        a: "About 10–15 minutes on a clear road and up to 25 minutes at busy times or during the Shravani Mela.",
      },
    ],
    related: ["routes/deoghar-airport-to-baba-baidyanath-dham", "cabs/jasidih", "tours/deoghar-local-darshan"],
    prefill: { tripType: "transfer", pickup: "Jasidih Junction (JSME)", drop: "Hotel near Baba Baidyanath Dham" },
    indexable: true,
    sources: [
      "https://deoghar.nic.in/how-to-reach/",
      "https://en.wikipedia.org/wiki/Jasidih_Junction_railway_station",
      "https://www.hexahome.in/blog/guides/baidyanath-dham-deoghar-nearest-railway-station/",
    ],
    updatedAt: UPDATED,
    seo: {
      title: "Jasidih Junction (JSME) to Deoghar cab",
      description:
        "Station pickup at Jasidih Junction with train tracking, a fixed meeting point and drop at your Deoghar hotel or the temple drop point.",
    },
  },
  {
    slug: "deoghar-to-basukinath",
    from: "Deoghar",
    to: "Basukinath Dham",
    group: "outstation",
    type: "outstation",
    distanceKm: 43,
    distanceText: "≈ 42–45 km",
    durationText: "≈ 45–60 min each way",
    via: "NH-114A, now four-lane between Deoghar and Basukinath",
    highlights: [
      "Return trip with up to 3 hours at Basukinath",
      "Option to stop at Trikut Pahar on the same road",
      "Driver helps you time darshan around crowds",
    ],
    roadNotes:
      "The 45 km Deoghar–Basukinath stretch of NH-114A has been widened to four lanes with a separate kanwariya path, which has cut the drive to under an hour on a normal day. In Sawan the road is shared with lakhs of pilgrims, so expect slower going and police diversions near both temples. Check before you travel.",
    fareFrom: { sedan: 2200, mpv: 2800, "suv-premium": 3800, "tempo-traveller": 5500 },
    fareBasis: "Return trip from Deoghar, up to 3 hours waiting",
    suitedVehicles: ["sedan", "mpv", "suv-premium", "tempo-traveller"],
    overview:
      "Many pilgrims consider the Deoghar visit incomplete without darshan at Baba Basukinath in Dumka district, about 42 to 45 km away. The two temples are linked by NH-114A, and the 45 km Deoghar–Basukinath section has been rebuilt as a four-lane road with a dedicated kanwariya path, so the drive that once took well over an hour now takes roughly 45 minutes to an hour on a normal day. We run it as a return trip: pickup from your hotel, darshan at Basukinath with up to three hours of waiting, and drop back in Deoghar. Trikut Pahar lies on the same side of town, so families often add a stop there. The driver knows where vehicles can park near Basukinath and which entrance tends to move faster, and can suggest an early start on Mondays, when crowds are largest. If you are travelling during the Shravani Mela, book early and expect the drive to take longer.",
    faqs: [
      {
        q: "How far is Basukinath from Deoghar?",
        a: "About 42–45 km by road. On the four-lane NH-114A the drive usually takes 45 minutes to an hour, longer on Mondays and during the Shravani Mela.",
      },
      {
        q: "Can I do Baidyanath and Basukinath in one day?",
        a: "Yes. Our twin-temple package covers both temples in a day, with an early start for Baidyanath and the drive to Basukinath afterwards.",
      },
      {
        q: "Is there a train to Basukinath?",
        a: "Yes, Basukinath station (BSKH) is on the Jasidih–Dumka line, but trains are infrequent. A cab is more flexible for a day trip.",
      },
      {
        q: "What if darshan takes longer than three hours?",
        a: "The driver waits. Extra waiting is charged per hour and the rate is shown before you confirm.",
      },
    ],
    related: ["tours/baidyanath-basukinath-twin-temple", "cabs/basukinath", "cabs/deoghar"],
    prefill: { tripType: "outstation", pickup: "Hotel / Home in Deoghar", drop: "Basukinath Dham" },
    indexable: true,
    sources: [
      "https://www.thedailyjagran.com/india/jharkhand-deoghar-basukinath-four-lane-highway-to-open-ahead-of-shravani-mela-cut-travel-time-to-45-minutes-10321196",
      "https://indianmasterminds.com/news/jharkhand-five-national-highways-nhai-four-laning-bypasses-ring-roads-252279/",
      "https://www.rome2rio.com/s/Deoghar/Basukinath",
      "https://en.wikipedia.org/wiki/Basukinath_railway_station",
    ],
    updatedAt: UPDATED,
    seo: {
      title: "Deoghar to Basukinath cab, return trip",
      description:
        "Return cab from Deoghar to Basukinath Dham on the four-lane NH-114A, with waiting for darshan and an optional Trikut Pahar stop.",
    },
  },
  {
    slug: "ranchi-airport-to-deoghar",
    from: "Ranchi Airport",
    to: "Deoghar",
    fromHubCode: "IXR",
    group: "transfer",
    type: "outstation",
    distanceKm: 260,
    distanceText: "≈ 250–275 km",
    durationText: "≈ 6–7 hrs",
    via: "Usually via Giridih and the Dumri–Deoghar road",
    highlights: [
      "Pickup at Birsa Munda Airport arrivals",
      "Planned tea and meal stop on the way",
      "Useful when Deoghar flights are full or expensive",
    ],
    roadNotes:
      "A long, mostly two-lane run with ghats and truck traffic. Daytime travel is safer and more comfortable, so for evening arrivals we suggest an overnight stay in Ranchi and an early start. No interstate charge applies because the whole route is inside Jharkhand; tolls and parking are extra.",
    fareFrom: { sedan: 6500, mpv: 8000, "suv-premium": 10500, "tempo-traveller": 14500 },
    fareBasis: "One way, airport to your Deoghar hotel",
    suitedVehicles: ["sedan", "mpv", "suv-premium"],
    overview:
      "Birsa Munda Airport (IXR) in Ranchi has far more flights than Deoghar, so many families fly into Ranchi and drive the rest. The airport is in Hinoo, about 5.5 km from the city centre, and the road journey to Deoghar is roughly 250 to 275 km depending on the route, usually six to seven hours with a meal break. Drivers commonly head north-east via Giridih and the Dumri–Deoghar road, choosing the line on the day according to road works and traffic. This is not a trip to hand to whichever taxi is waiting outside arrivals. We send a car sized for your group and luggage, a driver who knows the road, and a planned stop for tea and a meal. Families with elders often prefer the Premium SUV for its smoother ride on long two-lane stretches. If your flight lands in the evening, we recommend staying in Ranchi and starting at dawn; night driving on this route is tiring and slower.",
    faqs: [
      {
        q: "How far is Deoghar from Ranchi Airport?",
        a: "About 250–275 km by road, usually 6–7 hours including a meal stop. Exact distance depends on the route the driver takes that day.",
      },
      {
        q: "Should I fly to Ranchi or to Deoghar?",
        a: "Deoghar Airport is far closer to the temple. Ranchi makes sense when there is no convenient Deoghar flight or fares are much higher. We can quote both options.",
      },
      {
        q: "Can we stop on the way for food?",
        a: "Yes. A tea and meal stop is planned on every Ranchi trip. Tell us if you need pure-vegetarian food and the driver will choose accordingly.",
      },
      {
        q: "Is it safe to drive at night?",
        a: "We prefer daytime driving on this route. For evening arrivals we suggest an overnight halt in Ranchi and an early start.",
      },
    ],
    related: ["tours/ranchi-arrival-deoghar-darshan", "routes/deoghar-to-ranchi", "cabs/ranchi"],
    prefill: { tripType: "outstation", pickup: "Ranchi Airport (IXR)", drop: "Hotel near Baba Baidyanath Dham" },
    indexable: true,
    sources: [
      "https://www.uber.com/in/en/r/intercity/ranchi-jharkhand-to-deoghar-jharkhand/",
      "https://www.makemytrip.com/car-rental/ranchi-deoghar-cab-services.html",
      "https://www.makemytrip.com/routeplanner/ranchi-deoghar.html",
      "https://www.ixigo.com/flights/airport/birsa-munda-airport-pune-ixr",
      "https://lagatar24.com/jharkhand-cm-requests-gadkari-for-four-laning-of-basukinath-dumka-dumri-deoghar-roads/",
    ],
    updatedAt: UPDATED,
    seo: {
      title: "Ranchi Airport (IXR) to Deoghar cab",
      description:
        "Ranchi Airport to Deoghar by cab: about 250–275 km and 6–7 hours, with airport pickup, a planned meal stop and a car sized for your family.",
    },
  },
  {
    slug: "deoghar-to-ranchi",
    from: "Deoghar",
    to: "Ranchi",
    group: "outstation",
    type: "outstation",
    distanceKm: 260,
    distanceText: "≈ 250–275 km",
    durationText: "≈ 6–7 hrs",
    via: "Usually via the Dumri–Deoghar road and Giridih",
    highlights: [
      "Drop at Ranchi Airport, Ranchi Junction or Hatia",
      "Departure timed to your flight or train",
      "Optional stop at a temple or dhaba on the way",
    ],
    roadNotes:
      "Leave early. For a flight from Ranchi, we work backwards from the reporting time and add a buffer of at least an hour for traffic around Ranchi city. The route stays within Jharkhand, so no interstate charges apply.",
    fareFrom: { sedan: 6500, mpv: 8000, "suv-premium": 10500, "tempo-traveller": 14500 },
    fareBasis: "One way, Deoghar hotel to Ranchi",
    suitedVehicles: ["sedan", "mpv", "suv-premium"],
    overview:
      "Ranchi is Jharkhand's capital and the state's busiest airport, with Ranchi Junction (RNC) and Hatia (HTE) handling trains to most of India. People make this drive for very different reasons: pilgrims catching a flight home, students and families visiting Ranchi, and patients' relatives travelling between hospitals. The road distance is about 250 to 275 km and most trips take six to seven hours. Because missing a flight is the real risk, we plan the departure from your reporting time, not from a rough guess, and add a buffer for traffic on Ranchi's approach roads. The driver will suggest one comfortable stop for food and rest. If you are heading to Ranchi for a few days, the same car can stay with you; the outstation rate then applies per day with the minimum kilometres shown on the fleet page. Families travelling with elders or patients can ask for the Premium SUV, whose smoother ride and larger boot make the long run easier, and we can plan a short rest stop at a clean dhaba halfway.",
    faqs: [
      {
        q: "What time should I leave Deoghar for a flight from Ranchi?",
        a: "Plan on six to seven hours of driving plus at least an hour's buffer before the airline's reporting time. Share your flight time and we will suggest a departure time.",
      },
      {
        q: "Can you drop me at Hatia or Ranchi Junction instead of the airport?",
        a: "Yes, any address in Ranchi, including Ranchi Junction (RNC), Hatia (HTE) and hospitals.",
      },
      {
        q: "Can I keep the car in Ranchi for a few days?",
        a: "Yes. Multi-day trips are charged per day with a minimum distance per day and a driver allowance, shown on the fleet page.",
      },
    ],
    related: ["routes/ranchi-airport-to-deoghar", "cabs/ranchi", "routes/deoghar-to-dhanbad"],
    prefill: { tripType: "outstation", pickup: "Hotel / Home in Deoghar", drop: "Ranchi" },
    indexable: true,
    sources: [
      "https://www.makemytrip.com/routeplanner/deoghar-ranchi.html",
      "https://www.cleartrip.com/tourism/routes/dd/amp/deoghar-to-ranchi-route.html",
      "https://www.uber.com/in/en/r/intercity/ranchi-jharkhand-to-deoghar-jharkhand/",
    ],
    updatedAt: UPDATED,
    seo: {
      title: "Deoghar to Ranchi cab, airport and station drops",
      description:
        "Deoghar to Ranchi by cab, about 250–275 km. Departure planned from your flight or train time, with drops at IXR, Ranchi Junction or Hatia.",
    },
  },
  {
    slug: "deoghar-to-gaya-bodh-gaya",
    from: "Deoghar",
    to: "Gaya & Bodh Gaya",
    group: "outstation",
    type: "outstation",
    distanceKm: 225,
    distanceText: "≈ 215–235 km",
    durationText: "≈ 5–6 hrs",
    via: "Usually via Giridih and the GT Road (NH-19)",
    highlights: [
      "Drop in Bodh Gaya or Gaya town, or at Gaya Airport",
      "Natural start for the Bodh Gaya–Rajgir–Nalanda circuit",
      "Pind daan travellers dropped close to Vishnupad",
    ],
    roadNotes:
      "The route crosses from Jharkhand into Bihar, so an interstate permit or entry charge applies and is shown separately. The GT Road section carries heavy trucks; daytime travel is more comfortable. On the usual approach from the GT Road, Bodh Gaya comes before Gaya town.",
    fareFrom: { sedan: 6000, mpv: 7400, "suv-premium": 9800, "tempo-traveller": 13500 },
    fareBasis: "One way, Deoghar hotel to Gaya or Bodh Gaya",
    suitedVehicles: ["sedan", "mpv", "suv-premium", "tempo-traveller"],
    overview:
      "Gaya and Bodh Gaya pull two very different kinds of traveller from Deoghar. Hindu families come for pind daan at the Vishnupad temple, especially during Pitru Paksha, while Buddhist pilgrims and heritage travellers head for the Mahabodhi Temple, the UNESCO World Heritage Site that marks the Buddha's enlightenment. The road from Deoghar is about 215 km to Gaya and about 235 km to Bodh Gaya, usually five to six hours with one break. Drivers typically go via Giridih and join the GT Road before turning north. Gaya Junction is about 17 km from the Mahabodhi Temple and Gaya Airport about 7 to 11 km, so tell us exactly where you need to be. Many guests continue to Rajgir and Nalanda the next day; if that is your plan, our circuit package keeps the same car and driver for the whole trip, which is cheaper and easier than booking separate one-way cabs.",
    faqs: [
      {
        q: "How far is Bodh Gaya from Deoghar by road?",
        a: "About 235 km to Bodh Gaya and about 215 km to Gaya town, usually 5–6 hours.",
      },
      {
        q: "Are interstate charges extra?",
        a: "Yes. The trip enters Bihar, so a permit or entry charge applies. We show it separately so the base fare stays clear.",
      },
      {
        q: "Can I combine this with Rajgir and Nalanda?",
        a: "Yes. Our Bodh Gaya–Rajgir–Nalanda circuit keeps the same car for 2–3 days and is better value than separate one-way trips.",
      },
      {
        q: "We are going for pind daan. Can the driver wait?",
        a: "Yes. Book a return trip or a day package and the driver waits while you complete the rituals.",
      },
    ],
    related: ["tours/bodh-gaya-rajgir-nalanda-circuit", "cabs/gaya", "cabs/bodh-gaya"],
    prefill: { tripType: "outstation", pickup: "Hotel / Home in Deoghar", drop: "Gaya / Bodh Gaya" },
    indexable: true,
    sources: [
      "https://cabbazar.com/taxi/cab/deoghar-to-gaya",
      "https://www.makemytrip.com/car-rental/deoghar-gaya-cab-services.html",
      "https://wanderlog.com/drive/between/2121/1365/deoghar-to-bodh-gaya-drive",
      "https://www.hexahome.in/blog/guides/bodh-gaya-mahabodhi-temple-nearest-railway-station/",
    ],
    updatedAt: UPDATED,
    seo: {
      title: "Deoghar to Gaya and Bodh Gaya cab",
      description:
        "Deoghar to Bodh Gaya or Gaya by cab, about 215–235 km. For pind daan at Vishnupad or darshan at the Mahabodhi Temple, with circuit options.",
    },
  },
  {
    slug: "deoghar-to-rajgir-nalanda",
    from: "Deoghar",
    to: "Rajgir & Nalanda",
    group: "outstation",
    type: "outstation",
    distanceKm: 185,
    distanceText: "≈ 185 km to Rajgir",
    durationText: "≈ 4.5–5 hrs",
    via: "Usually via Jamui and Nawada",
    highlights: [
      "Rajgir's Vishwa Shanti Stupa and ropeway",
      "Nalanda Mahavihara ruins, about 12–15 km from Rajgir",
      "Optional stop at Pawapuri's Jal Mandir",
    ],
    roadNotes:
      "Mostly state highways through rural Bihar, with slow stretches through market towns. An interstate entry charge applies on entering Bihar. Rajgir is busiest from October to March and on winter weekends, so book hotels early.",
    fareFrom: { sedan: 5000, mpv: 6200, "suv-premium": 8200, "tempo-traveller": 11500 },
    fareBasis: "One way, Deoghar hotel to Rajgir",
    suitedVehicles: ["sedan", "mpv", "suv-premium", "tempo-traveller"],
    overview:
      "Rajgir and Nalanda sit close together in Bihar's Nalanda district and together make one of the richest heritage day-trips in eastern India. Rajgir has the Vishwa Shanti Stupa, the 1969 peace pagoda reached by ropeway, the Brahmakund hot springs and, more recently, the glass bridge in the nature safari area. About 12 to 15 km away are the ruins of Nalanda Mahavihara, the ancient university now listed by UNESCO. From Deoghar the road distance to Rajgir is about 185 km, usually four and a half to five hours. Drivers normally go via Jamui and Nawada. Most travellers stay a night in Rajgir and see Nalanda the next morning, sometimes adding Pawapuri, the Jain pilgrimage site with its marble Jal Mandir in a lotus pond. If you are also visiting Bodh Gaya, the circuit package is the better choice because the car stays with you throughout. For a one-way drop, we time the departure so you reach Rajgir by mid-afternoon, with daylight left for the stupa.",
    faqs: [
      {
        q: "How far is Rajgir from Deoghar?",
        a: "About 185 km by road, usually 4.5–5 hours with one stop.",
      },
      {
        q: "How far is Nalanda from Rajgir?",
        a: "About 12–15 km, roughly half an hour by car.",
      },
      {
        q: "Is the Rajgir ropeway open every day?",
        a: "It usually runs in daytime hours, but timings and maintenance closures change. Check locally before you go; your driver will confirm on the day.",
      },
    ],
    related: ["tours/bodh-gaya-rajgir-nalanda-circuit", "cabs/rajgir", "routes/deoghar-to-gaya-bodh-gaya"],
    prefill: { tripType: "outstation", pickup: "Hotel / Home in Deoghar", drop: "Rajgir / Nalanda" },
    indexable: true,
    sources: [
      "https://cabbazar.com/taxi/cab/deoghar-to-rajgir",
      "https://www.makemytrip.com/routeplanner/deoghar-rajgir.html",
      "https://trawell.in/itineraries/patna/2-day-trip/quick-tour-of-nalanda-rajgir",
      "https://en.wikipedia.org/wiki/Rajgir",
    ],
    updatedAt: UPDATED,
    seo: {
      title: "Deoghar to Rajgir and Nalanda cab",
      description:
        "Deoghar to Rajgir by cab, about 185 km, with Nalanda's UNESCO-listed ruins 12–15 km away and an optional stop at Pawapuri.",
    },
  },
  {
    slug: "deoghar-to-patna",
    from: "Deoghar",
    to: "Patna",
    group: "outstation",
    type: "outstation",
    distanceKm: 245,
    distanceText: "≈ 240–250 km",
    durationText: "≈ 6–7 hrs",
    via: "Usually via Jamui, then west to Patna",
    highlights: [
      "Drop at Patna Airport (PAT), Patna Junction or any address",
      "Good for hospital visits and family travel",
      "Honest advice when the train is faster",
    ],
    roadNotes:
      "The road crosses into Bihar, so an interstate charge applies. Traffic slows sharply on Patna's approach roads at office hours; for a flight, we add a generous buffer. If speed matters more than door-to-door comfort, the Jasidih–Patna train takes under four hours.",
    fareFrom: { sedan: 6300, mpv: 7800, "suv-premium": 10200, "tempo-traveller": 14000 },
    fareBasis: "One way, Deoghar hotel to Patna",
    suitedVehicles: ["sedan", "mpv", "suv-premium"],
    overview:
      "Patna is Bihar's capital and the main airport for much of the region, so this route carries pilgrims flying home, families visiting relatives, and people travelling to Patna's large hospitals. The road distance is about 240 to 250 km and most drives take six to seven hours. We are honest about the trade-off: express trains from Jasidih Junction reach Patna in under four hours, so if you travel light and have a confirmed ticket, the train may suit you better, and we are happy to drop you at Jasidih instead. The cab wins when you have elders, luggage, a hospital appointment at a specific address, or no confirmed seat. Drop points include Jay Prakash Narayan Airport (PAT), which is about 6 to 7 km from the city centre, Patna Junction, Rajendra Nagar Terminal, Patliputra Junction or any home or hospital address. For hospital visits we can also wait and bring you back to Deoghar the same day, or the next morning.",
    faqs: [
      {
        q: "How long does Deoghar to Patna take by car?",
        a: "Usually 6–7 hours for about 240–250 km, depending on traffic near Patna.",
      },
      {
        q: "Is the train faster?",
        a: "Often, yes. Express trains from Jasidih to Patna take under four hours. We will tell you honestly which option suits your trip.",
      },
      {
        q: "Can you drop at a hospital in Patna?",
        a: "Yes, any address in Patna. Tell us the appointment time and we will plan the departure around it.",
      },
    ],
    related: ["routes/deoghar-to-rajgir-nalanda", "cabs/patna", "routes/jasidih-junction-to-deoghar"],
    prefill: { tripType: "outstation", pickup: "Hotel / Home in Deoghar", drop: "Patna" },
    indexable: true,
    sources: [
      "https://www.rome2rio.com/s/Deoghar/Patna",
      "https://www.makemytrip.com/car-rental/sedan-cabs-from-deoghar-to-patna.html",
      "https://www.cleartrip.com/tourism/airports/patna-airport.html",
    ],
    updatedAt: UPDATED,
    seo: {
      title: "Deoghar to Patna cab, airport and hospital drops",
      description:
        "Deoghar to Patna by cab, about 240–250 km and 6–7 hours, with drops at Patna Airport, the main stations, homes and hospitals.",
    },
  },
  {
    slug: "deoghar-to-dhanbad",
    from: "Deoghar",
    to: "Dhanbad",
    group: "outstation",
    type: "outstation",
    distanceKm: 125,
    distanceText: "≈ 123–130 km",
    durationText: "≈ 3–3.5 hrs",
    highlights: [
      "Drop at Dhanbad Junction for Rajdhani and Shatabdi connections",
      "Business visitors to the coal belt",
      "Same-day return possible",
    ],
    roadNotes:
      "The approach to Dhanbad runs through the coal belt with heavy truck traffic, so travel times vary more than the distance suggests. The whole route is inside Jharkhand. Allow extra time for a train connection.",
    fareFrom: { sedan: 3600, mpv: 4500, "suv-premium": 6000, "tempo-traveller": 8500 },
    fareBasis: "One way, Deoghar hotel to Dhanbad",
    suitedVehicles: ["sedan", "mpv", "suv-premium"],
    overview:
      "Dhanbad is Jharkhand's coal capital and an important rail junction, which makes it a useful alternative arrival or departure point for Deoghar. Some trains that do not stop at Jasidih call at Dhanbad, and business visitors to the coal and power companies often combine meetings there with a visit to Baba Baidyanath. The road distance is about 123 to 130 km. Booking sites quote anything from two to three hours, but trucks on the coal-belt roads make three to three and a half hours a safer plan, especially for a train. We keep this route simple: pickup from your Deoghar hotel, a driver who knows the station drop points, and a buffer for traffic. For travellers arriving at Dhanbad, the same route works in reverse; tell us the train number and we will track it. Because the route stays inside Jharkhand, there is no interstate charge to add, and a same-day return is easy to arrange.",
    faqs: [
      {
        q: "How far is Dhanbad from Deoghar?",
        a: "About 123–130 km by road, usually 3–3.5 hours because of truck traffic near Dhanbad.",
      },
      {
        q: "Can you pick me up from Dhanbad station?",
        a: "Yes. Choose 'Other' as pickup, enter Dhanbad Junction and your train number, and we will track the train.",
      },
      {
        q: "Is a same-day return possible?",
        a: "Yes. Choose a return trip and the outstation day rate applies.",
      },
    ],
    related: ["routes/deoghar-to-asansol", "routes/deoghar-to-ranchi", "cabs/deoghar"],
    prefill: { tripType: "outstation", pickup: "Hotel / Home in Deoghar", drop: "Dhanbad" },
    indexable: false,
    sources: [
      "https://www.makemytrip.com/car-rental/deoghar-city-cabs.html",
      "https://www.cleartrip.com/tourism/routes/dd/amp/deoghar-to-dhanbad-route.html",
      "https://distancebetween2.com/deoghar/dhanbad",
    ],
    updatedAt: UPDATED,
    seo: {
      title: "Deoghar to Dhanbad cab",
      description:
        "Deoghar to Dhanbad by cab, about 123–130 km and 3–3.5 hours, with drops at Dhanbad Junction for train connections.",
    },
  },
  {
    slug: "deoghar-to-asansol",
    from: "Deoghar",
    to: "Asansol",
    group: "outstation",
    type: "outstation",
    distanceKm: 118,
    distanceText: "≈ 115–120 km",
    durationText: "≈ 3 hrs",
    highlights: [
      "Drop at Asansol Junction for Howrah and Delhi trains",
      "Gateway for travellers from Durgapur and Bardhaman",
      "Same-day return possible",
    ],
    roadNotes:
      "The route crosses into West Bengal before Asansol, so an interstate charge applies. Traffic builds near Asansol's market areas and the GT Road junction. Allow at least 45 minutes of buffer for a train.",
    fareFrom: { sedan: 3500, mpv: 4400, "suv-premium": 5800, "tempo-traveller": 8200 },
    fareBasis: "One way, Deoghar hotel to Asansol",
    suitedVehicles: ["sedan", "mpv", "suv-premium"],
    overview:
      "Asansol Junction is one of the big stations on the Howrah–Delhi line and the natural rail gateway for travellers coming from Durgapur, Bardhaman and the rest of western West Bengal. For Deoghar, it is a handy fallback when trains to Jasidih are full, and a common choice for Bengali pilgrims travelling with family. The road distance is about 115 to 120 km, usually around three hours. Because the trip crosses the state border, the interstate charge is shown separately in your fare so there are no surprises. We recommend Asansol over the longer Kolkata drive when a good train connection exists. The same car can also pick you up at Asansol and bring you to Deoghar; share the train number and the driver will track it. Groups heading on to Durgapur or Bardhaman can keep the same car for the whole journey and skip the change of train at Asansol altogether.",
    faqs: [
      {
        q: "How far is Asansol from Deoghar by road?",
        a: "About 115–120 km, usually around 3 hours.",
      },
      {
        q: "Is there an extra charge for entering West Bengal?",
        a: "Yes, an interstate permit or entry charge applies. It is shown separately in the fare.",
      },
      {
        q: "Should I take a train to Asansol or a cab all the way to Kolkata?",
        a: "If you have a confirmed train from Asansol, it is usually faster and cheaper. For groups with luggage or no ticket, the cab to Kolkata is simpler.",
      },
    ],
    related: ["routes/deoghar-to-kolkata", "routes/deoghar-to-dhanbad", "cabs/deoghar"],
    prefill: { tripType: "outstation", pickup: "Hotel / Home in Deoghar", drop: "Asansol" },
    indexable: false,
    sources: [
      "https://cabbazar.com/taxi/cab/deoghar-to-asansol",
      "https://distancebetween2.com/asansol/deoghar",
    ],
    updatedAt: UPDATED,
    seo: {
      title: "Deoghar to Asansol cab",
      description:
        "Deoghar to Asansol by cab, about 115–120 km and 3 hours, with drops at Asansol Junction. Interstate charge shown separately.",
    },
  },
  {
    slug: "deoghar-to-kolkata",
    from: "Deoghar",
    to: "Kolkata",
    group: "outstation",
    type: "outstation",
    distanceKm: 330,
    distanceText: "≈ 325–345 km",
    durationText: "≈ 7–8 hrs",
    via: "Usually via Asansol and the NH-19 / Durgapur Expressway",
    highlights: [
      "Door-to-door for Kolkata families with elders",
      "Drop at Howrah, Sealdah, the airport or home",
      "Two planned stops on the way",
    ],
    roadNotes:
      "A long but well-surfaced run once you join NH-19 near Asansol. Kolkata city traffic can add an hour at peak times. The trip enters West Bengal, so an interstate charge applies. We plan two stops and recommend a morning start.",
    fareFrom: { sedan: 8200, mpv: 10000, "suv-premium": 13000, "tempo-traveller": 18000 },
    fareBasis: "One way, Deoghar hotel to a Kolkata address",
    suitedVehicles: ["sedan", "mpv", "suv-premium", "tempo-traveller"],
    overview:
      "Kolkata has always sent large numbers of pilgrims to Baba Baidyanath, and many families still prefer to drive so that elders can travel at their own pace with plenty of stops. The road distance is about 325 to 345 km, usually seven to eight hours. Drivers normally head to Asansol and then follow NH-19, including the Durgapur Expressway section, into the city. Once on the highway the road is good; the slow parts are the stretch before Asansol and Kolkata's own traffic at the end. We plan two stops, usually one for breakfast or tea and one for a meal, and we drop at any address: home, Howrah or Sealdah stations, or the airport. For a family of five or six with luggage, the Family MPV or Premium SUV keeps everyone comfortable for the whole day. The interstate charge for West Bengal is listed separately, and the driver can stop at Shaktigarh or another highway town for sweets if the family wants.",
    faqs: [
      {
        q: "How long is the drive from Deoghar to Kolkata?",
        a: "About 325–345 km, usually 7–8 hours with two stops. Kolkata traffic can add time at peak hours.",
      },
      {
        q: "Which car is best for a family of six?",
        a: "The Family MPV (Ertiga) or the Premium SUV (Innova Crysta). The SUV has more luggage space and a smoother ride for elders.",
      },
      {
        q: "Are tolls included?",
        a: "Tolls, parking and the interstate charge are shown separately, so the base fare stays clear.",
      },
    ],
    related: ["routes/deoghar-to-asansol", "cabs/deoghar", "tours/baidyanath-basukinath-twin-temple"],
    prefill: { tripType: "outstation", pickup: "Hotel / Home in Deoghar", drop: "Kolkata" },
    indexable: false,
    sources: [
      "https://cabbazar.com/taxi/cab/deoghar-to-kolkata",
      "https://www.uber.com/in/en/r/intercity/kolkata-west-bengal-to-deoghar-jharkhand",
      "https://cabbazar.com/taxi/kolkata-to-deoghar",
      "https://makemytrip.com/routeplanner/deoghar-kolkata.html",
    ],
    updatedAt: UPDATED,
    seo: {
      title: "Deoghar to Kolkata cab",
      description:
        "Deoghar to Kolkata by cab, about 325–345 km and 7–8 hours via Asansol and NH-19, with drops at home, Howrah, Sealdah or the airport.",
    },
  },
  {
    slug: "sultanganj-to-deoghar",
    from: "Sultanganj",
    to: "Deoghar",
    group: "outstation",
    type: "outstation",
    seasonal: {
      label: "Shravani Mela season",
      note: "Busiest during Sawan. Vehicle restrictions apply near both temples; we plan around them.",
    },
    distanceKm: 112,
    distanceText: "≈ 110–117 km by road",
    durationText: "≈ 3 hrs (longer in Sawan)",
    via: "Usually via Asarganj, Tarapur and Banka district",
    highlights: [
      "For families supporting kanwariyas on the 105 km walk",
      "Luggage and supplies carried ahead to Deoghar",
      "Return pickup after jalabhishek",
    ],
    roadNotes:
      "During the Shravani Mela the kanwariya path runs close to the road and the police divert traffic at many points. Journey times can double on peak days, so we plan early-morning departures and confirm the drop point in Deoghar the day before.",
    fareFrom: { sedan: 3500, mpv: 4400, "suv-premium": 5800, "tempo-traveller": 8200 },
    fareBasis: "One way, Sultanganj to Deoghar (Sawan rates may differ)",
    suitedVehicles: ["sedan", "mpv", "suv-premium", "tempo-traveller"],
    overview:
      "Every Sawan, lakhs of kanwariyas collect Ganga water at Sultanganj, where the river turns north past the Ajgaibinath temple, and walk about 105 km to offer it at Baba Baidyanath Dham. Not everyone in the family walks. Parents, children and people who have completed the walk before often travel by road and meet the kanwariyas in Deoghar. This route is for them. By road Sultanganj is about 110 to 117 km from Deoghar, normally around three hours, but during the Shravani Mela the police divert vehicles away from the pilgrim path and journey times can double. We plan around this: an early start, a driver who has worked the Mela before, and a confirmed drop point in Deoghar agreed the day before. We can also carry bags and supplies ahead, and collect the family after jalabhishek. Sawan demand is very high, so book well ahead; fares in the season may differ from the sample shown here.",
    faqs: [
      {
        q: "How far is Sultanganj from Deoghar?",
        a: "About 110–117 km by road. The kanwariya walking path is about 105 km.",
      },
      {
        q: "When is the Shravani Mela in 2027?",
        a: "It follows the month of Sawan. In 2027 that is expected to run from about 19 July to 17 August, but the Deoghar administration announces the official dates, so check before you travel.",
      },
      {
        q: "Can the car drive alongside the kanwariya path?",
        a: "No. The path is for pilgrims on foot. We follow the permitted road and meet your family at agreed points.",
      },
    ],
    related: ["tours/shravani-mela-special", "cabs/deoghar", "routes/deoghar-to-basukinath"],
    prefill: { tripType: "outstation", pickup: "Sultanganj (Ajgaibinath)", drop: "Hotel near Baba Baidyanath Dham" },
    indexable: false,
    sources: [
      "https://cabbazar.com/taxi/cab/sultanganj-to-deoghar",
      "https://deoghar.co/?p=9770",
      "https://ianslive.in/world-famous-shravani-mela-begins-in-deoghar-lakhs-of-kanwariyas-embark-on-108-km-pilgrimage--20250710133107",
      "https://www.prokerala.com/festivals/kanwar-yatra.html",
    ],
    updatedAt: UPDATED,
    seo: {
      title: "Sultanganj to Deoghar cab for Shravani Mela",
      description:
        "Sultanganj to Deoghar by road, about 110–117 km, for families supporting kanwariyas during the Shravani Mela. Book early for Sawan.",
    },
  },
];

export function getRoute(slug: string): Route | undefined {
  return routes.find((r) => r.slug === slug);
}
