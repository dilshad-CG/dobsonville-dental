/**
 * Single source of truth for all business data.
 * Used across UI components, schema markup, and SEO pages.
 */

export const SITE = {
  name: "Dobsonville Dental Surgery",
  shortName: "Dobsonville Dental",
  tagline: "Your Trusted Family Dentist in Soweto",
  description:
    "Professional dental care in Dobsonville, Soweto. Affordable consultations, tooth extractions, fillings, teeth cleaning and family dentistry. Call or WhatsApp today.",
  url: "https://dobsonvilledental.co.za",
  rating: 4.8,
  reviewCount: 100,
  phoneDisplay: "+27 60 415 6227",
  phoneRaw: "+27604156227",
  whatsappRaw: "27604156227",
  whatsappMessage:
    "Hello Dobsonville Dental Surgery, I would like to book a dental appointment.",
  email: "info@dobsonvilledental.co.za",
  address: {
    street: "3 Jabulani Street",
    suburb: "Dobsonville",
    city: "Soweto",
    region: "Gauteng",
    postalCode: "1863",
    country: "South Africa",
    countryCode: "ZA",
    // Approximate coordinates for Dobsonville, Soweto
    latitude: -26.2333,
    longitude: 27.8667,
  },
  hours: [
    { day: "Monday – Friday", time: "08:00 – 17:00" },
    { day: "Saturday", time: "08:00 – 13:00" },
    { day: "Sunday & Public Holidays", time: "Emergency Only" },
  ],
  openingHoursSpec: [
    {
      days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "17:00",
    },
    { days: ["Saturday"], opens: "08:00", closes: "13:00" },
  ],
  serviceAreas: [
    "Dobsonville",
    "Soweto",
    "Protea Glen",
    "Meadowlands",
    "Roodepoort",
    "Johannesburg",
  ],
  social: {
    google: "https://www.google.com/search?q=Dobsonville+Dental+Surgery",
    facebook: "https://www.facebook.com/",
    instagram: "https://www.instagram.com/",
  },
} as const;

/** Pre-built href helpers */
export const whatsappHref = `https://wa.me/${SITE.whatsappRaw}?text=${encodeURIComponent(
  SITE.whatsappMessage
)}`;

export function whatsappHrefWith(message: string) {
  return `https://wa.me/${SITE.whatsappRaw}?text=${encodeURIComponent(message)}`;
}

export const telHref = `tel:${SITE.phoneRaw}`;

export const mapsDirectionsHref =
  "https://www.google.com/maps/dir/?api=1&destination=" +
  encodeURIComponent(
    `${SITE.address.street}, ${SITE.address.suburb}, ${SITE.address.city}, ${SITE.address.postalCode}`
  );

export const mapsEmbedHref =
  "https://www.google.com/maps?q=" +
  encodeURIComponent(
    `${SITE.address.street}, ${SITE.address.suburb}, ${SITE.address.city}, ${SITE.address.postalCode}, South Africa`
  ) +
  "&output=embed";

/* ------------------------------------------------------------------ */
/* Services                                                            */
/* ------------------------------------------------------------------ */

export type Service = {
  slug: string;
  title: string;
  icon: string; // lucide-react icon name
  blurb: string;
};

export const SERVICES: Service[] = [
  {
    slug: "dental-consultations",
    title: "Dental Consultations",
    icon: "Stethoscope",
    blurb:
      "A thorough examination and personalised treatment plan so you always know exactly where your oral health stands.",
  },
  {
    slug: "tooth-extractions",
    title: "Tooth Extractions",
    icon: "Pickaxe",
    blurb:
      "Gentle, virtually painless removal of damaged or decayed teeth using modern numbing techniques and careful aftercare.",
  },
  {
    slug: "dental-fillings",
    title: "Dental Fillings",
    icon: "CircleDot",
    blurb:
      "Tooth-coloured and durable fillings that restore decayed teeth, stop pain and protect your smile for years.",
  },
  {
    slug: "teeth-cleaning",
    title: "Teeth Cleaning",
    icon: "Sparkles",
    blurb:
      "Professional scaling and polishing to remove plaque and tartar, freshen breath and prevent gum disease.",
  },
  {
    slug: "wisdom-teeth-removal",
    title: "Wisdom Teeth Removal",
    icon: "Brain",
    blurb:
      "Safe surgical and simple extraction of problematic wisdom teeth to relieve pain, swelling and crowding.",
  },
  {
    slug: "childrens-dentistry",
    title: "Children's Dentistry",
    icon: "Baby",
    blurb:
      "A friendly, caring approach that helps little ones feel relaxed while building healthy dental habits for life.",
  },
  {
    slug: "emergency-dental-care",
    title: "Emergency Dental Care",
    icon: "Siren",
    blurb:
      "Fast relief for severe toothache, broken teeth, swelling and dental trauma — WhatsApp us and we'll fit you in.",
  },
  {
    slug: "cosmetic-dentistry",
    title: "Cosmetic Dentistry",
    icon: "Gem",
    blurb:
      "Brighten and reshape your smile with whitening, bonding and aesthetic treatments tailored to you.",
  },
  {
    slug: "oral-health-assessments",
    title: "Oral Health Assessments",
    icon: "ClipboardCheck",
    blurb:
      "Comprehensive checks that catch problems early — from cavities to gum health — keeping costly treatment away.",
  },
  {
    slug: "preventative-dentistry",
    title: "Preventative Dentistry",
    icon: "ShieldCheck",
    blurb:
      "Routine care, fluoride and education designed to keep your whole family's teeth strong and decay-free.",
  },
];

/* ------------------------------------------------------------------ */
/* Pricing                                                             */
/* ------------------------------------------------------------------ */

export type PriceItem = { label: string; price: string };
export type PriceGroup = {
  title: string;
  icon: string;
  featured?: boolean;
  items: PriceItem[];
};

export const PRICING: PriceGroup[] = [
  {
    title: "Consultation",
    icon: "Stethoscope",
    items: [{ label: "Consultation", price: "R300" }],
  },
  {
    title: "Extractions",
    icon: "Pickaxe",
    featured: true,
    items: [
      { label: "Incisors & Premolars", price: "R450" },
      { label: "Fractured Incisors & Premolars", price: "R550" },
      { label: "Molars", price: "R550" },
      { label: "Fractured Molars", price: "R650" },
      { label: "Wisdom Teeth", price: "R650" },
      { label: "Fractured Wisdom Teeth", price: "R750" },
      { label: "Impacted Teeth", price: "R800 – R1200" },
      { label: "Pensioners & Children Under 10", price: "R400" },
      { label: "Infection & Dry Socket Treatment", price: "R450" },
    ],
  },
  {
    title: "Fillings",
    icon: "CircleDot",
    items: [
      { label: "Small Filling", price: "R650" },
      { label: "Large Filling", price: "R800" },
      { label: "Reconstruction", price: "R1000" },
      { label: "Temporary Filling", price: "R500" },
    ],
  },
  {
    title: "Teeth Cleaning",
    icon: "Sparkles",
    items: [
      { label: "Moderate Cleaning", price: "R600" },
      { label: "Severe Cleaning", price: "R800" },
    ],
  },
  {
    title: "Gold / Silver / Platinum",
    icon: "Crown",
    items: [
      { label: "L Shape", price: "R700" },
      { label: "U Shape", price: "R750" },
      { label: "Full", price: "R800" },
      { label: "Star", price: "R650" },
      { label: "Recementation", price: "R400" },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Why choose us                                                       */
/* ------------------------------------------------------------------ */

export const WHY_CHOOSE_US: { icon: string; title: string }[] = [
  { icon: "Wallet", title: "Affordable Pricing" },
  { icon: "Award", title: "Experienced Professionals" },
  { icon: "MapPin", title: "Trusted Local Clinic" },
  { icon: "Users", title: "Family Friendly Environment" },
  { icon: "MessageCircle", title: "WhatsApp Appointment Booking" },
  { icon: "Siren", title: "Emergency Dental Services" },
  { icon: "Microscope", title: "Modern Equipment" },
  { icon: "Navigation", title: "Convenient Location" },
];

/* ------------------------------------------------------------------ */
/* Testimonials                                                        */
/* ------------------------------------------------------------------ */

export type Testimonial = {
  quote: string;
  name: string;
  detail: string;
};

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "My extraction was painless and the dentist made me feel comfortable throughout. I genuinely didn't feel a thing.",
    name: "Thandeka M.",
    detail: "Tooth Extraction · Dobsonville",
  },
  {
    quote:
      "Very professional staff and excellent service. The clinic is clean, modern and the prices are honest. Highly recommended.",
    name: "Sipho K.",
    detail: "Teeth Cleaning · Soweto",
  },
  {
    quote:
      "Fantastic experience for my children. Friendly and caring team who knew exactly how to keep the kids calm and smiling.",
    name: "Lerato D.",
    detail: "Children's Dentistry · Meadowlands",
  },
  {
    quote:
      "I had a dental emergency on a Saturday and they sorted me out quickly. Booking on WhatsApp could not have been easier.",
    name: "Bongani N.",
    detail: "Emergency Care · Protea Glen",
  },
];

/* ------------------------------------------------------------------ */
/* FAQ                                                                 */
/* ------------------------------------------------------------------ */

export type Faq = { q: string; a: string };

export const FAQS: Faq[] = [
  {
    q: "Do you accept walk-ins?",
    a: "Yes, we welcome walk-in patients whenever we have availability. To avoid waiting we strongly recommend booking ahead via WhatsApp or phone — especially for extractions and emergencies.",
  },
  {
    q: "How do I book an appointment?",
    a: "The fastest way is to WhatsApp us on +27 60 415 6227 — simply send a message and we'll confirm your slot. You can also call us directly or complete the booking form on this website.",
  },
  {
    q: "Do you offer emergency dental treatment?",
    a: "Absolutely. We prioritise dental emergencies such as severe toothache, swelling, broken teeth and trauma. Message us on WhatsApp and we'll do everything we can to see you the same day.",
  },
  {
    q: "Do you treat children?",
    a: "Yes. Our team has a gentle, friendly approach to children's dentistry and we offer reduced pricing for children under 10. We help kids feel relaxed while building healthy habits for life.",
  },
  {
    q: "Do you perform tooth extractions?",
    a: "We perform the full range of extractions — from simple incisors and molars to wisdom teeth and impacted teeth — using modern numbing techniques for a comfortable, virtually painless experience.",
  },
  {
    q: "Can I contact the clinic via WhatsApp?",
    a: "Yes! WhatsApp is our preferred and quickest booking channel. Message us on +27 60 415 6227 to book, ask about pricing, or get advice on a dental concern.",
  },
  {
    q: "How much is a consultation?",
    a: "A standard dental consultation is R300. This includes a thorough examination and a personalised treatment plan with transparent, upfront pricing — no hidden costs.",
  },
  {
    q: "Do you offer affordable dental care?",
    a: "Yes. Affordability is at the heart of our practice. We publish transparent prices, offer reduced rates for pensioners and children, and will always discuss costs with you before any treatment begins.",
  },
];

/* ------------------------------------------------------------------ */
/* Treatment options for the booking form                             */
/* ------------------------------------------------------------------ */

export const TREATMENT_OPTIONS = [
  "Dental Consultation",
  "Tooth Extraction",
  "Dental Filling",
  "Teeth Cleaning",
  "Wisdom Teeth Removal",
  "Children's Dentistry",
  "Emergency Dental Care",
  "Cosmetic Dentistry",
  "Other / Not Sure",
];
