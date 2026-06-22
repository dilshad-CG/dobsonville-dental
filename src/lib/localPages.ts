/** Content for the local-SEO landing pages. */

export type LocalPage = {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  intro: string;
  /** Long-form supporting paragraphs */
  body: string[];
  /** Bullet highlights */
  highlights: string[];
  /** Service slugs (titles) to feature */
  serviceFilter?: string[];
  primaryKeyword: string;
};

export const LOCAL_PAGES: Record<string, LocalPage> = {
  "dentist-soweto": {
    slug: "dentist-soweto",
    primaryKeyword: "Dentist in Soweto",
    metaTitle: "Dentist in Soweto | Affordable Family Dental Care",
    metaDescription:
      "Looking for a trusted dentist in Soweto? Dobsonville Dental Surgery offers affordable consultations, extractions, fillings & emergency care. Call or WhatsApp today.",
    eyebrow: "Dentist in Soweto",
    h1: "Your Trusted Dentist in Soweto",
    intro:
      "Dobsonville Dental Surgery is a welcoming, modern dental clinic serving families across Soweto with professional, gentle and genuinely affordable care.",
    body: [
      "Finding a dentist in Soweto you can trust shouldn't be complicated. At Dobsonville Dental Surgery we combine experienced clinicians, modern equipment and honest, upfront pricing so every patient feels confident and cared for — from your very first consultation.",
      "Whether you need a routine checkup, a painful tooth removed, a filling, professional cleaning or urgent emergency treatment, our team is here to help residents of Soweto and the surrounding suburbs. Booking is quick and easy on WhatsApp, and we'll always confirm the cost of treatment before we begin.",
    ],
    highlights: [
      "4.8★ Google rating from 100+ Soweto patients",
      "Consultations from just R300 — no hidden costs",
      "Same-day emergency appointments available",
      "Gentle, virtually painless treatment",
      "Easy WhatsApp booking",
    ],
  },
  "dentist-dobsonville": {
    slug: "dentist-dobsonville",
    primaryKeyword: "Dentist in Dobsonville",
    metaTitle: "Dentist in Dobsonville | Dobsonville Dental Surgery",
    metaDescription:
      "Your local dentist in Dobsonville. Affordable extractions, fillings, cleaning, children's & emergency dentistry at 3 Jabulani Street. Call or WhatsApp to book.",
    eyebrow: "Dentist in Dobsonville",
    h1: "Your Local Dentist in Dobsonville",
    intro:
      "Conveniently located at 3 Jabulani Street, Dobsonville Dental Surgery is the friendly neighbourhood dental clinic the community trusts.",
    body: [
      "As a dedicated dentist in Dobsonville, we're proud to care for our local community with treatments that are affordable, professional and delivered with a gentle touch. Our central location makes it easy to pop in for a checkup, a cleaning or urgent care.",
      "From children's first visits to wisdom-teeth removal and cosmetic treatments, our team looks after the whole family. Send us a WhatsApp message and we'll find a time that suits you.",
    ],
    highlights: [
      "Right here at 3 Jabulani Street, Dobsonville",
      "Trusted local clinic with 100+ reviews",
      "Reduced rates for pensioners & children under 10",
      "Family-friendly, welcoming environment",
      "Walk-ins welcome subject to availability",
    ],
  },
  "tooth-extraction-soweto": {
    slug: "tooth-extraction-soweto",
    primaryKeyword: "Tooth Extraction Soweto",
    metaTitle: "Tooth Extraction in Soweto | Gentle & Affordable",
    metaDescription:
      "Need a tooth extraction in Soweto? Gentle, virtually painless extractions from R450 at Dobsonville Dental Surgery. Wisdom & impacted teeth too. Book on WhatsApp.",
    eyebrow: "Tooth Extraction Soweto",
    h1: "Gentle Tooth Extractions in Soweto",
    intro:
      "Painful or damaged tooth? Our experienced team performs comfortable, virtually painless extractions for patients across Soweto — from simple removals to wisdom and impacted teeth.",
    body: [
      "Nobody looks forward to having a tooth removed, but at Dobsonville Dental Surgery we make the experience as calm and comfortable as possible. Using modern numbing techniques and careful aftercare, most patients are surprised by how painless their extraction is.",
      "We handle the full range — incisors, premolars, molars, fractured teeth, wisdom teeth and impacted teeth — with clear, upfront pricing starting from just R450. Pensioners and children under 10 enjoy reduced rates.",
    ],
    highlights: [
      "Extractions from R450 — wisdom teeth from R650",
      "Virtually painless, modern numbing techniques",
      "Infection & dry socket treatment available",
      "Same-day emergency extractions",
      "Reduced rates for pensioners & children",
    ],
    serviceFilter: ["tooth-extractions", "wisdom-teeth-removal", "emergency-dental-care"],
  },
  "dental-fillings-soweto": {
    slug: "dental-fillings-soweto",
    primaryKeyword: "Dental Fillings Soweto",
    metaTitle: "Dental Fillings in Soweto | Tooth-Coloured & Durable",
    metaDescription:
      "Affordable dental fillings in Soweto from R650. Tooth-coloured, durable fillings that stop pain and protect your smile. Book at Dobsonville Dental Surgery on WhatsApp.",
    eyebrow: "Dental Fillings Soweto",
    h1: "Affordable Dental Fillings in Soweto",
    intro:
      "Restore decayed or damaged teeth with durable, natural-looking fillings — stopping pain and protecting your smile for years to come.",
    body: [
      "A small cavity left untreated can quickly become a big, painful problem. Our dental fillings in Soweto repair decay early, relieve sensitivity and restore the strength of your tooth using durable, tooth-coloured materials that blend in naturally.",
      "From small fillings at R650 to full reconstructions, we offer transparent pricing and gentle treatment. Not sure if you need a filling? Book a R300 consultation and we'll assess your teeth and give you honest advice.",
    ],
    highlights: [
      "Small fillings from R650, large from R800",
      "Natural, tooth-coloured materials",
      "Temporary fillings & reconstructions available",
      "Gentle, comfortable treatment",
      "Honest assessment at every visit",
    ],
    serviceFilter: ["dental-fillings", "dental-consultations", "preventative-dentistry"],
  },
  "emergency-dentist-soweto": {
    slug: "emergency-dentist-soweto",
    primaryKeyword: "Emergency Dentist Soweto",
    metaTitle: "Emergency Dentist in Soweto | Same-Day Dental Care",
    metaDescription:
      "Dental emergency in Soweto? Get fast relief for toothache, swelling & broken teeth at Dobsonville Dental Surgery. Same-day appointments. WhatsApp us now.",
    eyebrow: "Emergency Dentist Soweto",
    h1: "Emergency Dentist in Soweto",
    intro:
      "Severe toothache, swelling or a broken tooth? Don't wait in pain. Our emergency dental service offers fast, same-day relief for patients across Soweto.",
    body: [
      "Dental emergencies are stressful and painful — and they rarely happen at a convenient time. At Dobsonville Dental Surgery we prioritise urgent cases so you can get out of pain quickly. Just send us a WhatsApp message describing your problem and we'll do everything we can to see you the same day.",
      "We treat severe toothache, dental abscesses and infection, broken or knocked-out teeth, lost fillings, dry socket and trauma. Fast, affordable, compassionate care when you need it most.",
    ],
    highlights: [
      "Same-day emergency appointments",
      "Fast relief for toothache & swelling",
      "Broken & knocked-out tooth treatment",
      "Infection & dry socket care from R450",
      "WhatsApp us for the quickest response",
    ],
    serviceFilter: ["emergency-dental-care", "tooth-extractions", "dental-fillings"],
  },
  "teeth-cleaning-soweto": {
    slug: "teeth-cleaning-soweto",
    primaryKeyword: "Teeth Cleaning Soweto",
    metaTitle: "Teeth Cleaning in Soweto | Professional Scaling & Polishing",
    metaDescription:
      "Professional teeth cleaning in Soweto from R600. Remove plaque & tartar, freshen breath and prevent gum disease at Dobsonville Dental Surgery. Book on WhatsApp.",
    eyebrow: "Teeth Cleaning Soweto",
    h1: "Professional Teeth Cleaning in Soweto",
    intro:
      "Keep your smile fresh, bright and healthy with professional scaling and polishing that removes plaque and tartar your toothbrush can't reach.",
    body: [
      "Even with great brushing habits, plaque and tartar build up over time and can lead to gum disease, bad breath and staining. Our professional teeth cleaning in Soweto removes this build-up, leaving your teeth smooth, clean and noticeably brighter.",
      "Regular cleaning is one of the most affordable ways to protect your long-term oral health and avoid costly treatment down the line. Moderate cleaning starts at R600, with deeper cleaning available for heavier build-up.",
    ],
    highlights: [
      "Moderate cleaning from R600",
      "Removes plaque, tartar & surface stains",
      "Fresher breath & healthier gums",
      "Prevents gum disease & decay",
      "Gentle, thorough and affordable",
    ],
    serviceFilter: ["teeth-cleaning", "preventative-dentistry", "oral-health-assessments"],
  },
};

export const LOCAL_PAGE_SLUGS = Object.keys(LOCAL_PAGES);
