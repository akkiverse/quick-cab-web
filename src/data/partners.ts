// Content for /partner-with-us. Written for the people the owner is recruiting:
// car owners, drivers, guides, hotels and investors.
// Commission percentages and payout amounts are deliberately NOT shown:
// they will be agreed individually and published only with the owner's real numbers.

export interface PartnerRole {
  id: "car-owner" | "driver" | "guide" | "hotel" | "investor";
  title: string;
  titleHi: string;
  lineHi: string;
  intro: string;
  get: string[];
  expect: string[];
  interestLabel: string; // used in the pre-filled WhatsApp message
  fields: string[]; // blank lines the person fills in before sending
}

export const partnerRoles: PartnerRole[] = [
  {
    id: "car-owner",
    title: "Car owners: attach your vehicle",
    titleHi: "गाड़ी मालिक",
    lineHi: "अपनी गाड़ी जोड़ें, हर हफ्ते पक्की बुकिंग और साफ़ हिसाब पाएँ।",
    intro:
      "Own a clean AC sedan, Ertiga, Innova or Tempo Traveller with a commercial permit? Attach it to the network and get steady bookings without chasing customers at the station.",
    get: [
      "Pre-booked trips with fixed fares, sent to you on WhatsApp",
      "A clear trip sheet for every booking and a weekly settlement",
      "Our brand, website and marketing bringing pilgrims and families to you",
      "Fewer empty return trips as the network grows across routes",
    ],
    expect: [
      "Clean, well-maintained AC vehicle, cleaned before every trip",
      "Commercial (yellow-plate) registration, valid permit and insurance",
      "Vehicle papers checked and kept on file",
      "Punctual drivers who follow the dress code and the booking details",
    ],
    interestLabel: "Car owner (attach my vehicle)",
    fields: ["Name:", "City:", "Vehicle model and year:", "Commercial permit (yes/no):"],
  },
  {
    id: "driver",
    title: "Professional drivers",
    titleHi: "ड्राइवर",
    lineHi: "इज़्ज़त का काम, तय कमाई, और समय पर भुगतान।",
    intro:
      "Experienced on the Deoghar, Basukinath and Ranchi roads? Drive with a team that plans your trips, pays on time and treats customers and drivers with respect.",
    get: [
      "Planned trips with clear pickup details and customer contact",
      "Uniform and name badge provided",
      "On-time payment for every trip, with allowances on outstation days",
      "Priority for drivers with good reviews and a clean record",
    ],
    expect: [
      "Valid commercial driving licence and police verification",
      "Polite behaviour, especially with elderly passengers and solo women travellers",
      "Sharing live location with customers on request",
      "No smoking, no alcohol, safe driving at all times",
    ],
    interestLabel: "Professional driver",
    fields: ["Name:", "City:", "Years of driving:", "Licence type:"],
  },
  {
    id: "guide",
    title: "Local tourist guides",
    titleHi: "स्थानीय गाइड",
    lineHi: "दर्शन और विरासत यात्राओं के लिए हमारे साथ जुड़ें।",
    intro:
      "Know the stories of Baidyanath, Basukinath, Tapovan or Bodh Gaya and Nalanda? Guests who book a cab with us can add a guide in one tap.",
    get: [
      "Guide bookings that come with the cab, already planned",
      "A fixed fee agreed in advance, paid on time",
      "Your name and languages shown to guests before the trip",
    ],
    expect: [
      "Accurate, respectful information, with no pressure to buy puja services",
      "Punctuality and patience with elders and families",
      "Certification or a strong local reference",
    ],
    interestLabel: "Local tourist guide",
    fields: ["Name:", "Places you guide:", "Languages:", "Certification (if any):"],
  },
  {
    id: "hotel",
    title: "Hotels and dharamshalas",
    titleHi: "होटल और धर्मशाला",
    lineHi: "अपने मेहमानों को भरोसेमंद गाड़ी दें।",
    intro:
      "Give your guests a reliable car for station pickups, darshan and onward trips, booked through your front desk with one WhatsApp message.",
    get: [
      "A dependable cab partner for your guests at fixed fares",
      "Printed QR cards for your front desk that open the booking form",
      "Driver details sent to the guest and to your desk before pickup",
      "A referral arrangement agreed with you in writing",
    ],
    expect: [
      "Recommending us honestly to guests who need a cab",
      "Sharing guest feedback so we keep improving",
    ],
    interestLabel: "Hotel / dharamshala partner",
    fields: ["Property name:", "Area in Deoghar:", "Rooms:", "Contact person:"],
  },
  {
    id: "investor",
    title: "Investors and co-founders",
    titleHi: "निवेशक और सह-संस्थापक",
    lineHi: "देवघर की सबसे भरोसेमंद यात्रा सेवा बनाने में साथ दें।",
    intro:
      "We are building a trust-first transport brand for one of India's busiest pilgrimage towns. If you can bring capital, vehicles, operations experience or local relationships, let's talk.",
    get: [
      "A clear plan: Deoghar first, then Basukinath, Jasidih, Ranchi and the Bodh Gaya circuit",
      "A brand built on safety and fixed fares rather than price wars",
      "Year-round demand from pilgrims, AIIMS Deoghar visitors and business travel, with a large Sawan peak",
    ],
    expect: [
      "Patience to build trust before scale",
      "Commitment to verified drivers, honest pricing and real reviews",
    ],
    interestLabel: "Investor / co-founder",
    fields: ["Name:", "City:", "How you would like to be involved:"],
  },
];

export const growthRoadmap = [
  {
    title: "Deoghar launch",
    detail: "Airport and station transfers, local darshan and the twin-temple day, run from a single base in Deoghar.",
  },
  {
    title: "Basukinath and Jasidih coverage",
    detail: "Cars positioned for Jasidih trains and the Basukinath run, with Shravani Mela planning.",
  },
  {
    title: "Ranchi and Bodh Gaya circuits",
    detail: "Ranchi arrivals and the Bodh Gaya–Rajgir–Nalanda circuit with partner cars and guides.",
  },
  {
    title: "More cities",
    detail: "New bases only where real demand and reliable local partners exist.",
  },
];
