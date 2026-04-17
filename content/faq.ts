export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ: FaqItem[] = [
  {
    question: "How can I book an appointment?",
    answer:
      "Tattoo appointments can be booked directly with our artists over Instagram. Visit our Artists page for links to each artist's Instagram. Piercing appointments can be made by clicking on the \"Piercing\" link in our main menu.",
  },
  {
    question: "How much will an appointment cost?",
    answer:
      "Our shop minimum is $150 for a tattoo appointment. Please contact our artists to get an estimate based on the specific piece that you want done.",
  },
  {
    question: "Is there an age requirement for tattoos?",
    answer:
      "We can tattoo minors who are 16 years or older with the consent of a legal guardian.",
  },
  {
    question: "Can you accommodate walk-ins?",
    answer:
      "Yes! We do our best to accommodate walk-in customers. Please feel free to come visit us during our open hours.",
  },
];

export const PIERCING_FAQ: FaqItem[] = [
  {
    question: "Is there an age requirement for piercings?",
    answer:
      "Clients 16 and older with a legal guardian's consent are welcome. Please bring valid ID for any age-verification situations.",
  },
  {
    question: "What jewelry options are available?",
    answer:
      "We use high-quality implant-grade titanium, surgical steel, and solid gold jewelry. Our piercer Sasha will recommend the best option for your anatomy and the piercing style you want.",
  },
  {
    question: "Can I walk in for a piercing?",
    answer:
      "Yes — walk-ins are welcome! For the best experience, you can also book ahead using the online booking link so Sasha can prepare for your visit.",
  },
  {
    question: "How do I care for my new piercing?",
    answer:
      "Clean twice daily with sterile saline spray. Avoid touching with unwashed hands, submerging in pools or hot tubs, and rotating the jewelry. Healing times vary by placement — Sasha will walk you through everything after your appointment.",
  },
];
