import type { Faq } from "./types";

// General FAQs for the home page and contact page.
// Answers describe how the service is planned to work. In prototype mode they are
// shown alongside a note that the business is not taking bookings yet.

export const generalFaqs: Faq[] = [
  {
    q: "How do I book?",
    a: "Fill in the trip form and send it on WhatsApp. The message includes every detail and a booking reference, so we can reply with a fixed fare and confirm the car.",
  },
  {
    q: "When do I get the driver's details?",
    a: "Before pickup, on WhatsApp: the driver's name, photo and car number, so you know exactly who to look for.",
  },
  {
    q: "Is the fare fixed?",
    a: "Yes. Transfers and packages have a fixed fare. Tolls, parking and interstate charges are shown separately so nothing is hidden.",
  },
  {
    q: "Can my family follow my trip?",
    a: "Yes. The driver shares WhatsApp live location with you or a family member when the trip starts.",
  },
  {
    q: "Do you go right up to the temple?",
    a: "Only as close as the police allow. Lanes near Baba Baidyanath Dham close to vehicles at busy times, so we drop you at the nearest permitted point and help elders to it.",
  },
  {
    q: "Can I add a local guide?",
    a: "Yes. Tick 'Add local tourist guide' in the booking form and we arrange one with the cab.",
  },
  {
    q: "What about the Shravani Mela?",
    a: "Sawan is our busiest month. Book six to eight weeks ahead; we plan drops and pickups around the Mela's vehicle restrictions.",
  },
];
