import type { City } from "./types";

// Location pages. In the prototype these show the vision of a multi-city network.
// At Phase 2 only cities with cars actually stationed there stay as city pages
// (see docs/DECISIONS.md and the Phase 2 spec §0.2 step 5).

const UPDATED = "2026-12-15";

export const cities: City[] = [
  {
    slug: "deoghar",
    name: "Deoghar",
    nameHi: "देवघर",
    state: "Jharkhand",
    isBase: true,
    indexable: true,
    tagline: "Home of Baba Baidyanath Dham, and our base.",
    hubs: [
      { name: "Deoghar Airport", code: "DGH", type: "airport", distanceToCentreKm: 8.5, note: "About 7–9 km to most hotels near the temple; 20–30 min." },
      { name: "Jasidih Junction", code: "JSME", type: "railway", distanceToCentreKm: 7, note: "Main-line station for most long-distance trains." },
      { name: "Baidyanathdham station", code: "BDME", type: "railway", distanceToCentreKm: 2, note: "Closest station to the temple, fewer trains." },
      { name: "Deoghar Junction", code: "DGHR", type: "railway", distanceToCentreKm: 3, note: "Connects towards Bhagalpur and Dumka." },
      { name: "Deoghar bus stand", type: "bus", distanceToCentreKm: null, note: "Tell us which stand your bus uses; we meet you there." },
    ],
    intro:
      "Deoghar, the 'abode of the gods', is built around Baba Baidyanath Dham, one of the twelve Jyotirlingas and the reason most visitors come. The town sits in the Santhal Parganas of Jharkhand and has grown quickly since Deoghar Airport opened for scheduled flights in July 2022 and AIIMS Deoghar began treating patients. Visitors arrive by three main routes: by air at DGH, by train at Jasidih Junction on the Howrah–Delhi main line, or by road from Bihar, Bengal and the rest of Jharkhand. Getting around is where trips often go wrong. Lanes near the temple are narrow and closed to vehicles at busy times, autos and e-rickshaws work in zones, and rates are rarely written down. As our base, Deoghar is where every car and driver is planned to start: airport and station pickups, local darshan, the twin-temple day to Basukinath and outstation trips to Ranchi, Patna, Bodh Gaya, Rajgir and Kolkata. Everything is agreed in one WhatsApp message before you travel, including the fare, the car and the driver's details.",
    landmarks: [
      { name: "Baba Baidyanath Dham", note: "One of the twelve Jyotirlingas; the temple complex holds the main shrine and many smaller temples." },
      { name: "Naulakha Mandir", note: "Radha-Krishna temple about 2 km from Baidyanath, built by Rani Charushila." },
      { name: "Satsang Ashram", note: "Ashram of Sri Sri Thakur Anukulchandra's followers, with a museum." },
      { name: "Nandan Pahar", note: "Hill on the edge of town with a Nandi temple and a children's park." },
      { name: "Tapovan", note: "Caves and the Taponath Mahadev temple, about 8–10 km out." },
      { name: "Trikut Pahar", note: "Three-peaked hill about 15–20 km away; ropeway closed since April 2022, check locally." },
    ],
    localTips: [
      "Mondays and every day of the Shravani Mela are the busiest temple days. Start before dawn.",
      "Vehicles cannot reach the temple gate at busy times. Plan to walk the last few hundred metres.",
      "For long-distance trains, book to Jasidih Junction (JSME); Baidyanathdham (BDME) is closer to the temple but has few trains.",
      "Temple timings change on festival days. Confirm on the day rather than relying on old lists.",
    ],
    faqs: [
      {
        q: "Which is closer to the temple: the airport or Jasidih station?",
        a: "Both are similar. Jasidih Junction is about 7 km from the city and the airport about 7–9 km from most hotels near the temple. Either way, allow 20–30 minutes.",
      },
      {
        q: "Do you offer local sightseeing in Deoghar?",
        a: "Yes. Our local darshan package covers Baidyanath, Naulakha Mandir, Satsang Ashram and Nandan Pahar in half a day, and adds Tapovan and Trikut Pahar in a full day.",
      },
      {
        q: "Can you arrange a car for AIIMS Deoghar visits?",
        a: "Yes. Choose 'Other' as the drop and enter AIIMS Deoghar. The campus is outside town, so tell us your appointment time.",
      },
    ],
    routes: [
      "deoghar-airport-to-baba-baidyanath-dham",
      "jasidih-junction-to-deoghar",
      "deoghar-to-basukinath",
      "deoghar-to-ranchi",
      "deoghar-to-gaya-bodh-gaya",
      "deoghar-to-rajgir-nalanda",
      "deoghar-to-patna",
      "deoghar-to-dhanbad",
      "deoghar-to-asansol",
      "deoghar-to-kolkata",
    ],
    tours: ["deoghar-local-darshan", "baidyanath-basukinath-twin-temple", "shravani-mela-special"],
    sources: [
      "https://deoghar.nic.in/how-to-reach/",
      "https://deoghar.nic.in/tourist-places/",
      "https://www.hexahome.in/blog/guides/baidyanath-dham-deoghar-nearest-railway-station/",
      "https://en.wikipedia.org/wiki/Baidyanathdham_Deoghar_railway_station",
      "https://www.aiimsdeoghar.edu.in/aboutus/howtoreach",
    ],
    updatedAt: UPDATED,
    seo: {
      title: "Cab service in Deoghar: airport, station, darshan",
      description:
        "Chauffeur-driven cabs in Deoghar for DGH airport and Jasidih station pickups, local darshan, Basukinath and outstation trips.",
    },
  },
  {
    slug: "jasidih",
    name: "Jasidih",
    nameHi: "जसीडीह",
    state: "Jharkhand",
    isBase: false,
    indexable: false,
    tagline: "Deoghar's main-line railway gateway.",
    hubs: [
      { name: "Jasidih Junction", code: "JSME", type: "railway", distanceToCentreKm: 7, note: "About 7 km from Deoghar city." },
      { name: "Deoghar Airport", code: "DGH", type: "airport", distanceToCentreKm: 15, note: "About 15 km from Jasidih." },
    ],
    intro:
      "For most rail travellers, Deoghar begins at Jasidih. Jasidih Junction, opened in 1871 on the old East Indian Railway, sits on the Howrah–Delhi main line and is one of the busiest stations in Jharkhand by train frequency. Express trains from Delhi, Patna, Kolkata, Varanasi and beyond stop here, while the branch to Baidyanathdham and Deoghar Junction carries only a handful of local services. That makes Jasidih the real gateway for pilgrims, students and families visiting AIIMS Deoghar, which lies about 13–14 km from the station. The station area is busy at all hours, with autos, e-rickshaws and touts competing for passengers as each train arrives. A pre-booked car removes that uncertainty: the driver tracks your train, waits at a meeting point we send on WhatsApp, and takes you straight to your hotel, a dharamshala, the temple drop point or the hospital. Departing travellers can be collected from anywhere in Deoghar with time to spare for the train.",
    landmarks: [
      { name: "Jasidih Junction", note: "Main-line station on the Howrah–Delhi route, opened 1871." },
      { name: "AIIMS Deoghar", note: "About 13–14 km from Jasidih, per the hospital's own directions." },
      { name: "Deoghar town", note: "About 7 km away, 10–25 minutes depending on traffic." },
    ],
    localTips: [
      "Early-morning arrivals are common. Share your train number so the driver can track it.",
      "During the Shravani Mela the forecourt is very crowded; we confirm a fixed meeting point in advance.",
      "Leaving Deoghar? Allow at least 45 minutes from the town centre to the platform at busy times.",
    ],
    faqs: [
      {
        q: "How far is Jasidih from Deoghar?",
        a: "About 7 km, usually 10–15 minutes and up to 25 minutes at busy times.",
      },
      {
        q: "How far is AIIMS Deoghar from Jasidih?",
        a: "About 13–14 km by road, according to the hospital's own directions.",
      },
      {
        q: "Do you pick up from Jasidih at night?",
        a: "Yes. Night and early-morning pickups are planned around your train's actual arrival.",
      },
    ],
    routes: ["jasidih-junction-to-deoghar", "deoghar-to-patna", "deoghar-to-basukinath"],
    tours: ["deoghar-local-darshan", "baidyanath-basukinath-twin-temple"],
    sources: [
      "https://en.wikipedia.org/wiki/Jasidih_Junction_railway_station",
      "https://deoghar.nic.in/how-to-reach/",
      "https://www.aiimsdeoghar.edu.in/aboutus/howtoreach",
    ],
    updatedAt: UPDATED,
    seo: {
      title: "Jasidih Junction cab: station pickups to Deoghar",
      description:
        "Pre-booked cabs at Jasidih Junction (JSME) for Deoghar hotels, the temple drop point and AIIMS Deoghar, with train tracking.",
    },
  },
  {
    slug: "basukinath",
    name: "Basukinath",
    nameHi: "बासुकीनाथ",
    state: "Jharkhand",
    isBase: false,
    indexable: false,
    tagline: "The second half of the Baidyanath pilgrimage.",
    hubs: [
      { name: "Basukinath station", code: "BSKH", type: "railway", distanceToCentreKm: null, note: "On the Jasidih–Dumka line; few trains." },
      { name: "Deoghar", type: "bus", distanceToCentreKm: 43, note: "About 42–45 km on NH-114A." },
    ],
    intro:
      "Basukinath, in Jarmundi block of Dumka district, is home to Baba Basukinath Dham, a Shiva temple that pilgrims traditionally visit after Baba Baidyanath. Together with Ajgaibinath at Sultanganj, it is counted among the three great Shiva temples of the Bihar–Jharkhand pilgrim belt. The temple town is about 42 to 45 km from Deoghar and about 25 km from Dumka. Until recently the road was a slow two-lane highway, but the Deoghar–Basukinath stretch of NH-114A has been rebuilt as four lanes with a separate path for kanwariyas, so most drives now take 45 minutes to an hour. Basukinath also has a small railway station (BSKH) on the Jasidih–Dumka line, opened in 2011, though trains are infrequent. Most visitors come on a day trip from Deoghar, which is what we recommend: an early start for Baidyanath, darshan at Basukinath before the afternoon crowds, and back to Deoghar by evening. Families with elders usually prefer a car that waits through darshan.",
    landmarks: [
      { name: "Baba Basukinath Dham", note: "Shiva temple traditionally visited after Baidyanath." },
      { name: "Basukinath station (BSKH)", note: "Small station on the Jasidih–Dumka line, opened 2011." },
      { name: "Dumka", note: "District headquarters, about 25 km away." },
    ],
    localTips: [
      "Mondays and Sawan bring the largest crowds; start early.",
      "The four-lane NH-114A has a separate kanwariya path. Cars stay on the main carriageway.",
      "Agree a pickup spot with the driver before you walk to the temple; parking areas change with crowds.",
    ],
    faqs: [
      {
        q: "How far is Basukinath from Deoghar?",
        a: "About 42–45 km, usually 45 minutes to an hour on the four-lane NH-114A.",
      },
      {
        q: "Can I visit Basukinath and Baidyanath on the same day?",
        a: "Yes. Our twin-temple package does both in a day with an early start.",
      },
      {
        q: "Is there a direct train?",
        a: "Basukinath station (BSKH) is on the Jasidih–Dumka line, but services are few. A cab is more flexible for a day trip.",
      },
    ],
    routes: ["deoghar-to-basukinath"],
    tours: ["baidyanath-basukinath-twin-temple", "shravani-mela-special"],
    sources: [
      "https://en.wikipedia.org/wiki/Basukinath",
      "https://en.wikipedia.org/wiki/Basukinath_railway_station",
      "https://www.bhaktibharat.com/amp/en/mandir/basukinath-temple",
      "https://www.thedailyjagran.com/india/jharkhand-deoghar-basukinath-four-lane-highway-to-open-ahead-of-shravani-mela-cut-travel-time-to-45-minutes-10321196",
    ],
    updatedAt: UPDATED,
    seo: {
      title: "Basukinath cab from Deoghar",
      description:
        "Cabs between Deoghar and Basukinath Dham on the four-lane NH-114A, as a return trip or a one-day twin-temple package.",
    },
  },
  {
    slug: "ranchi",
    name: "Ranchi",
    nameHi: "रांची",
    state: "Jharkhand",
    isBase: false,
    indexable: false,
    tagline: "Jharkhand's capital and a major arrival point for Deoghar.",
    hubs: [
      { name: "Birsa Munda Airport", code: "IXR", type: "airport", distanceToCentreKm: 5.5, note: "In Hinoo, about 5.5 km from Albert Ekka Chowk." },
      { name: "Ranchi Junction", code: "RNC", type: "railway", distanceToCentreKm: null },
      { name: "Hatia", code: "HTE", type: "railway", distanceToCentreKm: null },
    ],
    intro:
      "Ranchi, Jharkhand's capital, matters to Deoghar travellers mainly as an arrival point. Birsa Munda Airport (IXR) in Hinoo, about 5.5 km from the city centre at Albert Ekka Chowk, has many more flights than Deoghar, and Ranchi Junction and Hatia connect the city to most of India by rail. From Ranchi, Deoghar is roughly 250 to 275 km by road, usually six to seven hours. The drive is long enough that planning matters: a comfortable car, a driver who knows the road, a proper meal stop and, ideally, a daytime start. Many families also spend a day in Ranchi itself, at the hilltop Pahari Mandir, the Jagannath temple on the city's edge or the waterfalls outside town such as Hundru. In the prototype network shown here, Ranchi appears as a pickup point for transfers and darshan packages to Deoghar rather than a base with its own local taxis. Pickups from Ranchi Junction and Hatia work the same way as the airport.",
    landmarks: [
      { name: "Pahari Mandir", note: "Hilltop Shiva temple with views over the city." },
      { name: "Jagannath temple", note: "Seventeenth-century temple on a hillock on the city's south-west edge." },
      { name: "Hundru Falls", note: "Waterfall on the Subarnarekha river outside the city." },
    ],
    localTips: [
      "For evening flights into Ranchi, stay overnight and start for Deoghar at dawn.",
      "Ranchi's airport and stations are 15–30 minutes from most hotels; add buffer at office hours.",
      "Pure-vegetarian meal stops can be planned on the way; mention it when booking.",
    ],
    faqs: [
      {
        q: "Do you offer local cabs inside Ranchi?",
        a: "Not in this plan. Ranchi is a pickup and drop point for trips to and from Deoghar. Local Ranchi rides would come later as the network grows.",
      },
      {
        q: "How long is the drive from Ranchi to Deoghar?",
        a: "About 250–275 km, usually 6–7 hours including a meal stop.",
      },
      {
        q: "Can I be picked up at Hatia instead of Ranchi Junction?",
        a: "Yes. Enter Hatia as your pickup and share the train number.",
      },
    ],
    routes: ["ranchi-airport-to-deoghar", "deoghar-to-ranchi"],
    tours: ["ranchi-arrival-deoghar-darshan"],
    sources: [
      "https://www.ixigo.com/flights/airport/birsa-munda-airport-pune-ixr",
      "https://www.uber.com/in/en/r/intercity/ranchi-jharkhand-to-deoghar-jharkhand/",
      "https://en.wikipedia.org/wiki/Ranchi",
    ],
    updatedAt: UPDATED,
    seo: {
      title: "Ranchi to Deoghar cabs and darshan packages",
      description:
        "Pickups at Ranchi Airport (IXR), Ranchi Junction and Hatia for the 250–275 km drive to Deoghar, with darshan packages.",
    },
  },
  {
    slug: "gaya",
    name: "Gaya",
    nameHi: "गया",
    state: "Bihar",
    isBase: false,
    indexable: false,
    tagline: "Pind daan at Vishnupad, and the gateway to Bodh Gaya.",
    hubs: [
      { name: "Gaya Airport", code: "GAY", type: "airport", distanceToCentreKm: 10, note: "About 10 km from Gaya town; closer to Bodh Gaya." },
      { name: "Gaya Junction", code: "GAYA", type: "railway", distanceToCentreKm: null, note: "About 17 km from the Mahabodhi Temple." },
    ],
    intro:
      "Gaya, on the banks of the Phalgu river in Bihar, is one of Hinduism's most important places for honouring ancestors. Families come from across India to perform pind daan at the Vishnupad temple, especially during Pitru Paksha, and many combine the journey with darshan at Baba Baidyanath in Deoghar, about 215 km away by road. Gaya is also the transport hub for Bodh Gaya: Gaya Junction (GAYA) is the main railway station, about 17 km from the Mahabodhi Temple, and Gaya Airport (GAY) lies between the two towns, about 10 km from Gaya. Because pind daan rituals can take several hours, a car that waits rather than a taxi you must find again afterwards makes the day far easier, particularly for elderly family members. In the network shown in this prototype, Gaya is served by outstation trips from Deoghar and by the Bodh Gaya–Rajgir–Nalanda circuit. Pind daan families often add Bodh Gaya on the same day.",
    landmarks: [
      { name: "Vishnupad temple", note: "Temple built around a footprint attributed to Vishnu; centre of pind daan rituals." },
      { name: "Phalgu river ghats", note: "Where many pind daan rituals take place." },
      { name: "Barabar Caves", note: "Ancient rock-cut caves north of Gaya, among the oldest in India." },
    ],
    localTips: [
      "Pitru Paksha (September–October) is Gaya's busiest season; book cars and priests early.",
      "Pind daan can take several hours. Book a car that waits, not a one-way drop.",
      "Gaya Airport is closer to Bodh Gaya than to Gaya town.",
    ],
    faqs: [
      {
        q: "How far is Gaya from Deoghar?",
        a: "About 215 km by road, usually 5–6 hours.",
      },
      {
        q: "Can the driver wait during pind daan?",
        a: "Yes. Book a return trip or a day package and the driver waits while you complete the rituals.",
      },
      {
        q: "Is Gaya Airport near Bodh Gaya?",
        a: "Yes, it lies between the two towns, about 10 km from Gaya and roughly 7–11 km from the Mahabodhi Temple.",
      },
    ],
    routes: ["deoghar-to-gaya-bodh-gaya"],
    tours: ["bodh-gaya-rajgir-nalanda-circuit"],
    sources: [
      "https://www.ixigo.com/flights/airport/gaya-nashik-gay",
      "https://www.hexahome.in/blog/guides/bodh-gaya-mahabodhi-temple-nearest-railway-station/",
      "https://incredibleindia.gov.in/en/bihar/gaya",
      "https://cabbazar.com/taxi/cab/deoghar-to-gaya",
    ],
    updatedAt: UPDATED,
    seo: {
      title: "Gaya cabs from Deoghar for pind daan",
      description:
        "Cabs from Deoghar to Gaya for pind daan at Vishnupad, about 215 km, with waiting during rituals and Bodh Gaya connections.",
    },
  },
  {
    slug: "bodh-gaya",
    name: "Bodh Gaya",
    nameHi: "बोधगया",
    state: "Bihar",
    isBase: false,
    indexable: false,
    tagline: "Where the Buddha attained enlightenment.",
    hubs: [
      { name: "Gaya Airport", code: "GAY", type: "airport", distanceToCentreKm: 7, note: "About 7–11 km to the Mahabodhi Temple." },
      { name: "Gaya Junction", code: "GAYA", type: "railway", distanceToCentreKm: 17, note: "About 17 km by road." },
    ],
    intro:
      "Bodh Gaya is the most sacred place in the Buddhist world: the site where Siddhartha Gautama attained enlightenment under the Bodhi tree. The Mahabodhi Temple Complex, listed by UNESCO as a World Heritage Site, stands at its centre, surrounded by monasteries built by Buddhist communities from Thailand, Japan, Bhutan, Tibet, Myanmar and beyond. The temple opens early, around 5 AM, and the hours around dawn are the most peaceful. For travellers from Deoghar, Bodh Gaya is about 235 km by road, usually five to six hours. The nearest railway station is Gaya Junction, about 17 km away, and Gaya Airport is closer still at about 7 to 11 km. The best season is October to March, when international pilgrims fill the monasteries and the weather is mild. In the network shown in this prototype, Bodh Gaya is the first stop of the Bodh Gaya–Rajgir–Nalanda circuit and a direct outstation trip from Deoghar.",
    landmarks: [
      { name: "Mahabodhi Temple Complex", note: "UNESCO World Heritage Site with the Bodhi tree; opens around 5 AM." },
      { name: "Great Buddha Statue", note: "Large seated Buddha statue near the temple." },
      { name: "International monasteries", note: "Temples built by Thai, Japanese, Bhutanese and other Buddhist communities." },
    ],
    localTips: [
      "Visit the Mahabodhi Temple at dawn for the calmest experience.",
      "Phones and cameras may carry fees or restrictions inside the temple; check rules at the entrance.",
      "Winter (October–March) is peak season; book hotels well ahead.",
    ],
    faqs: [
      {
        q: "How far is Bodh Gaya from Deoghar?",
        a: "About 235 km by road, usually 5–6 hours.",
      },
      {
        q: "What is the nearest station to the Mahabodhi Temple?",
        a: "Gaya Junction (GAYA), about 17 km by road.",
      },
      {
        q: "Can I continue to Rajgir and Nalanda?",
        a: "Yes. Rajgir is about 75–80 km from Bodh Gaya. Our circuit package keeps the same car for the whole trip.",
      },
    ],
    routes: ["deoghar-to-gaya-bodh-gaya"],
    tours: ["bodh-gaya-rajgir-nalanda-circuit"],
    sources: [
      "https://www.hexahome.in/blog/guides/bodh-gaya-mahabodhi-temple-nearest-railway-station/",
      "https://www.cleartrip.com/flight-booking/gaya-airport-gay.html",
      "https://wanderlog.com/drive/between/2121/1365/deoghar-to-bodh-gaya-drive",
    ],
    updatedAt: UPDATED,
    seo: {
      title: "Bodh Gaya cab from Deoghar and circuit tours",
      description:
        "Cabs from Deoghar to Bodh Gaya and the Mahabodhi Temple, about 235 km, with the Bodh Gaya–Rajgir–Nalanda circuit.",
    },
  },
  {
    slug: "rajgir",
    name: "Rajgir",
    nameHi: "राजगीर",
    state: "Bihar",
    isBase: false,
    indexable: false,
    tagline: "Hills, hot springs and the road to Nalanda.",
    hubs: [
      { name: "Rajgir station", code: "RGD", type: "railway", distanceToCentreKm: null },
      { name: "Patna Airport", code: "PAT", type: "airport", distanceToCentreKm: null, note: "The nearest major airport, roughly 100–110 km away." },
    ],
    intro:
      "Rajgir, the ancient Magadhan capital of Rajagriha, is ringed by hills that are sacred to Buddhists, Jains and Hindus alike. The white Vishwa Shanti Stupa, built in 1969 and the oldest of India's peace pagodas, sits on Ratnagiri hill and is reached by ropeway; the Brahmakund hot springs draw bathers year-round; and the glass bridge and nature safari, opened in 2021, have made the town popular with families. About 12 to 15 km away lie the ruins of Nalanda Mahavihara, the ancient university now on UNESCO's World Heritage list, with the modern Nalanda University campus nearby. Pawapuri, where Lord Mahavira is believed to have attained nirvana, is a short detour with its marble Jal Mandir in a lotus pond. From Deoghar, Rajgir is about 185 km by road. In the network shown in this prototype, Rajgir is reached by outstation trips from Deoghar and is the middle stop of the Bodh Gaya–Rajgir–Nalanda circuit.",
    landmarks: [
      { name: "Vishwa Shanti Stupa", note: "1969 peace pagoda on Ratnagiri hill, reached by ropeway." },
      { name: "Brahmakund hot springs", note: "Natural hot springs used for bathing." },
      { name: "Nalanda Mahavihara", note: "UNESCO-listed ruins, about 12–15 km away." },
      { name: "Pawapuri Jal Mandir", note: "Marble Jain temple in a lotus pond." },
    ],
    localTips: [
      "Ropeway and safari timings change and close for maintenance; check locally on the day.",
      "Stay a night in Rajgir and see Nalanda in the morning before the heat.",
      "Winter weekends are crowded; book hotels early.",
    ],
    faqs: [
      {
        q: "How far is Rajgir from Deoghar?",
        a: "About 185 km by road, usually 4.5–5 hours.",
      },
      {
        q: "How far is Nalanda from Rajgir?",
        a: "About 12–15 km, roughly half an hour.",
      },
      {
        q: "Which airport is closest to Rajgir?",
        a: "Patna Airport (PAT) is the usual choice. Gaya Airport (GAY) also works if you start the circuit in Bodh Gaya.",
      },
    ],
    routes: ["deoghar-to-rajgir-nalanda"],
    tours: ["bodh-gaya-rajgir-nalanda-circuit"],
    sources: [
      "https://en.wikipedia.org/wiki/Rajgir",
      "https://tourism.bihar.gov.in/en/destinations/nalanda/vishwa-shanti-stupa",
      "https://housing.com/news/rajgir-glass-bridge-bihar",
      "https://trawell.in/bihar/nalanda/pawapuri",
      "https://cabbazar.com/taxi/cab/deoghar-to-rajgir",
    ],
    updatedAt: UPDATED,
    seo: {
      title: "Rajgir and Nalanda cabs from Deoghar",
      description:
        "Cabs from Deoghar to Rajgir and Nalanda, about 185 km, for the Vishwa Shanti Stupa, hot springs, Nalanda ruins and Pawapuri.",
    },
  },
  {
    slug: "patna",
    name: "Patna",
    nameHi: "पटना",
    state: "Bihar",
    isBase: false,
    indexable: false,
    tagline: "Bihar's capital, airport and hospital hub.",
    hubs: [
      { name: "Jay Prakash Narayan Airport", code: "PAT", type: "airport", distanceToCentreKm: 6, note: "About 6–7 km from the city centre." },
      { name: "Patna Junction", code: "PNBE", type: "railway", distanceToCentreKm: null },
      { name: "Rajendra Nagar Terminal", code: "RJPB", type: "railway", distanceToCentreKm: null },
      { name: "Patliputra Junction", code: "PPTA", type: "railway", distanceToCentreKm: null },
    ],
    intro:
      "Patna, Bihar's capital on the south bank of the Ganga, connects Deoghar travellers to flights, trains and some of the region's largest hospitals. Jay Prakash Narayan Airport (PAT) is about 6 to 7 km from the city centre, and the city has several major stations: Patna Junction, Rajendra Nagar Terminal and Patliputra Junction. Patna is also a pilgrimage city in its own right. Mahavir Mandir stands beside Patna Junction; Takht Sri Harimandir Ji Patna Sahib marks the birthplace of Guru Gobind Singh; and the Bihar Museum and the old Golghar granary draw visitors with time to spare. From Deoghar the road distance is about 240 to 250 km, six to seven hours, while express trains from Jasidih take under four. We say so openly, because the right choice depends on your group, luggage and destination. In the network shown in this prototype, Patna is a drop and pickup point for outstation trips, and the usual airport at the end of the Nalanda circuit.",
    landmarks: [
      { name: "Mahavir Mandir", note: "Hanuman temple next to Patna Junction." },
      { name: "Takht Sri Harimandir Ji Patna Sahib", note: "Birthplace of Guru Gobind Singh." },
      { name: "Bihar Museum", note: "Modern museum of Bihar's history and art." },
      { name: "Golghar", note: "Eighteenth-century granary with views over the Ganga." },
    ],
    localTips: [
      "Patna traffic peaks at office hours; add an hour of buffer for flights.",
      "For speed, the Jasidih–Patna express trains are faster than the road.",
      "Hospital drops can be timed to appointment slots; share the time when booking.",
    ],
    faqs: [
      {
        q: "How far is Patna from Deoghar by road?",
        a: "About 240–250 km, usually 6–7 hours.",
      },
      {
        q: "Should I take the train instead?",
        a: "If you travel light with a confirmed ticket, express trains from Jasidih take under four hours. For elders, luggage or a specific address, the cab is easier.",
      },
      {
        q: "Can you collect me from Patna Airport?",
        a: "Yes. Choose 'Other' as pickup, enter Patna Airport (PAT) and your flight number.",
      },
    ],
    routes: ["deoghar-to-patna"],
    tours: ["bodh-gaya-rajgir-nalanda-circuit"],
    sources: [
      "https://www.cleartrip.com/tourism/airports/patna-airport.html",
      "https://www.rome2rio.com/s/Deoghar/Patna",
      "https://en.wikipedia.org/wiki/Patna",
    ],
    updatedAt: UPDATED,
    seo: {
      title: "Patna to Deoghar cabs: airport, station, hospital",
      description:
        "Cabs between Patna and Deoghar, about 240–250 km, with pickups and drops at PAT airport, the main stations, homes and hospitals.",
    },
  },
];

export function getCity(slug: string): City | undefined {
  return cities.find((c) => c.slug === slug);
}
