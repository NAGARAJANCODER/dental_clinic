/**
 * ─────────────────────────────────────────────────────────────
 *  CLINIC CONTENT — edit everything here.
 *  Anything marked PLACEHOLDER must be replaced with the clinic's
 *  real details before launch.
 * ─────────────────────────────────────────────────────────────
 */

export const clinic = {
  name: 'PearlCare', // PLACEHOLDER brand name
  suffix: 'Dental Clinic',
  tagline: 'Gentle, modern dentistry for the whole family.',
  // PLACEHOLDER contact details
  address: {
    line1: '24 Harbour View Road',
    line2: 'Suite 3, Green Park',
    city: 'Your City 600001',
  },
  phone: '+91 98765 43210',
  phoneHref: 'tel:+919876543210',
  whatsapp: '919876543210', // digits only, with country code
  email: 'hello@pearlcare.example',
  hours: [
    { days: 'Monday – Friday', time: '9:00 am – 7:00 pm' },
    { days: 'Saturday', time: '9:00 am – 2:00 pm' },
    { days: 'Sunday', time: 'Emergencies by appointment' },
  ],
  // Machine-readable hours for the live "open now" status. 0 = Sunday … 6 = Saturday, 24-hour clock.
  schedule: {
    0: null,
    1: [9, 19],
    2: [9, 19],
    3: [9, 19],
    4: [9, 19],
    5: [9, 19],
    6: [9, 14],
  },
  timeZone: 'Asia/Kolkata', // PLACEHOLDER: the clinic's own time zone
  // Google Maps: replace the query with the clinic's exact address or place name.
  mapQuery: 'Green Park, Chennai',
  social: {
    instagram: 'https://instagram.com/',
    facebook: 'https://facebook.com/',
    youtube: 'https://youtube.com/',
  },
}

/** Set to false once genuine doctor details and reviews are in place. */
export const sampleContent = true

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Treatments', href: '#services' },
  { label: 'Our Doctors', href: '#doctors' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
]

export const services = [
  {
    id: 'cleaning',
    title: 'Teeth Cleaning & Polishing',
    short: 'Professional scaling and polishing that removes plaque and tartar a brush can’t reach.',
    image: '/images/svc-cleaning.webp',
    alt: 'Dentist using a mirror and scaler during a teeth cleaning',
    duration: '45 minutes',
    details: [
      'Gentle ultrasonic scaling above and below the gum line',
      'Stain removal and polishing for a smooth, bright finish',
      'Gum health check and personalised home-care advice',
    ],
  },
  {
    id: 'whitening',
    title: 'Teeth Whitening',
    short: 'Safe, dentist-supervised whitening that lifts years of coffee and tea stains.',
    image: '/images/svc-whitening.webp',
    alt: 'Close-up of a bright, even smile after whitening',
    duration: '60–90 minutes',
    details: [
      'Shade assessment before and after treatment',
      'In-chair whitening with enamel-safe gels',
      'Take-home trays available for gradual results',
    ],
  },
  {
    id: 'root-canal',
    title: 'Root Canal Treatment',
    short: 'Pain-relieving treatment that saves an infected tooth, done calmly under local anaesthetic.',
    image: '/images/svc-rootcanal.webp',
    alt: 'Dentist reviewing a digital dental scan on a tablet',
    duration: '1–2 visits',
    details: [
      'Digital X-rays to plan treatment precisely',
      'Rotary instruments for faster, more comfortable visits',
      'Crown restoration to protect the treated tooth',
    ],
  },
  {
    id: 'implants',
    title: 'Dental Implants',
    short: 'Permanent, natural-looking replacements for missing teeth that feel like your own.',
    image: '/images/svc-implants.webp',
    alt: 'Dentist examining dental X-rays on a light board',
    duration: 'Planned over 2–4 months',
    details: [
      '3D imaging and a step-by-step treatment plan',
      'Titanium implants with custom ceramic crowns',
      'Options for single teeth, bridges and full arches',
    ],
  },
  {
    id: 'orthodontics',
    title: 'Orthodontics & Braces',
    short: 'Clear aligners and modern braces to straighten teeth for teens and adults.',
    image: '/images/svc-ortho.webp',
    alt: 'Clear aligner and its case held against a soft blue background',
    duration: '6–18 months',
    details: [
      'Clear aligners, ceramic and metal braces',
      'Digital smile preview before you begin',
      'Regular progress reviews and retainers included',
    ],
  },
  {
    id: 'cosmetic',
    title: 'Cosmetic Dentistry',
    short: 'Veneers, bonding and smile design tailored to your face and features.',
    image: '/images/svc-cosmetic.webp',
    alt: 'Patient smiling in the dental chair beside a digital smile design screen',
    duration: 'Varies by plan',
    details: [
      'Porcelain veneers and composite bonding',
      'Gum contouring and smile makeovers',
      'Digital smile design consultation',
    ],
  },
  {
    id: 'extraction',
    title: 'Tooth Extraction',
    short: 'Careful, gentle removal of damaged or wisdom teeth with clear aftercare.',
    image: '/images/svc-extraction.webp',
    alt: 'Dentist holding dental instruments wearing a mask and gloves',
    duration: '30–60 minutes',
    details: [
      'Simple and surgical extractions, including wisdom teeth',
      'Effective local anaesthesia and sedation options',
      'Written aftercare plan and follow-up review',
    ],
  },
  {
    id: 'general',
    title: 'General Dentistry',
    short: 'Check-ups, fillings and preventive care to keep the whole family’s teeth healthy.',
    image: '/images/svc-general.webp',
    alt: 'Dentist explaining a scan to a patient seated in the dental chair',
    duration: '30 minutes',
    details: [
      'Comprehensive check-ups and digital X-rays',
      'Tooth-coloured fillings',
      'Children’s dentistry and fluoride treatments',
    ],
  },
]

/** PLACEHOLDER team — replace names, qualifications and photos with the clinic's own. */
export const doctors = [
  {
    name: 'Dr. Lead Dentist',
    qualification: 'BDS, MDS (qualification placeholder)',
    specialisation: 'Cosmetic & Restorative Dentistry',
    cutout: 'doctor-1',
    bio: 'Short biography placeholder. Describe this dentist’s experience, training and the treatments they focus on. Keep it warm and factual.',
  },
  {
    name: 'Dr. Orthodontist Name',
    qualification: 'BDS, MDS Orthodontics (placeholder)',
    specialisation: 'Orthodontics & Clear Aligners',
    cutout: 'doctor-2',
    bio: 'Short biography placeholder. Describe this dentist’s experience, training and the treatments they focus on. Keep it warm and factual.',
  },
  {
    name: 'Dr. Implantologist Name',
    qualification: 'BDS, Fellowship in Implantology (placeholder)',
    specialisation: 'Dental Implants & Oral Surgery',
    cutout: 'doctor-3',
    bio: 'Short biography placeholder. Describe this dentist’s experience, training and the treatments they focus on. Keep it warm and factual.',
  },
]

/** SAMPLE reviews — replace with genuine, consented patient reviews before launch. */
export const testimonials = [
  {
    name: 'Sample Patient A.',
    treatment: 'Teeth Cleaning',
    rating: 5,
    quote:
      'Sample review. Thorough, gentle and genuinely comfortable.',
  },
  {
    name: 'Sample Patient R.',
    treatment: 'Clear Aligners',
    rating: 5,
    quote:
      'Sample review. I saw my new smile before we even started.',
  },
  {
    name: 'Sample Patient M.',
    treatment: 'Root Canal Treatment',
    rating: 5,
    quote:
      'Sample review. Calm, patient and far easier than I feared.',
  },
]

/** Stock photographs standing in for the clinic's own; replace with real photos of the clinic. */
export const gallery = [
  { src: '/images/gallery-tall.webp', alt: 'Aqua dental chair beside a bright window', shape: 'tall' },
  { pair: [
    { src: '/images/gallery-2.webp', alt: 'Dentist and assistant examining a patient' },
    { src: '/images/gallery-3.webp', alt: 'Calm treatment room with aqua dental chair' },
  ] },
  { src: '/images/gallery-1.webp', alt: 'Bright modern treatment suite', shape: 'wide' },
  { pair: [
    { src: '/images/gallery-4.webp', alt: 'Modern dental chair and instruments' },
    { src: '/images/gallery-5.webp', alt: 'Dentist discussing a treatment plan with a patient' },
  ] },
  { src: '/images/why-dentist.webp', alt: 'Dentist wearing magnifying loupes during an examination', shape: 'tall' },
  { src: '/images/gallery-6.webp', alt: 'Treatment room with city views', shape: 'wide' },
  { src: '/images/film-still.webp', alt: 'A dentist examines a smiling patient', shape: 'wide' },
]

export const timeSlots = [
  '9:00 am', '10:00 am', '11:00 am', '12:00 pm',
  '2:00 pm', '3:00 pm', '4:00 pm', '5:00 pm', '6:00 pm',
]
