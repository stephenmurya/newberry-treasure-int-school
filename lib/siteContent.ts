/**
 * siteContent.ts
 * ============================
 * Central content file for Newberry Treasure International School website.
 *
 * HOW TO USE:
 * - Update text, links, and contact details here.
 * - Fields marked [PLACEHOLDER] are not publicly verified and MUST be
 *   confirmed with the school before publishing.
 * - Fields marked [VERIFIED] are drawn from public information.
 */

// ---------------------------------------------------------------------------
// SCHOOL IDENTITY
// ---------------------------------------------------------------------------
export const school = {
  name: "Newberry Treasure International School", // [VERIFIED]
  shortName: "Newberry Treasure",
  tagline: "Nurturing Young Minds From Crèche to Secondary", // editorial copy
  location: {
    city: "Kubwa, Abuja",
    state: "FCT, Nigeria",
    streetAddress: "[Street address — to be confirmed by school]", // [PLACEHOLDER]
    mapEmbedUrl: "", // [PLACEHOLDER] — paste a Google Maps embed URL
  },
  orientation: "A British/Nigerian day school", // [VERIFIED from public listings]
};

// ---------------------------------------------------------------------------
// CONTACT DETAILS  — all [PLACEHOLDER] until confirmed
// ---------------------------------------------------------------------------
export const contact = {
  phone: "[Phone number — to be confirmed]", // [PLACEHOLDER]
  email: "[Email address — to be confirmed]", // [PLACEHOLDER]
  openingHours: "[Opening hours — to be confirmed]", // [PLACEHOLDER]
  enquiryNote:
    "Please contact the school directly for the latest admissions and location details.",
};

// ---------------------------------------------------------------------------
// NAVIGATION
// ---------------------------------------------------------------------------
export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Admissions", href: "/admissions" },
  { label: "Contact", href: "/contact" },
];

// ---------------------------------------------------------------------------
// HOME PAGE
// ---------------------------------------------------------------------------
export const home = {
  hero: {
    headline: "A Safe Place for Children to Learn and Grow",
    subheadline:
      "Newberry Treasure International School is a British/Nigerian day school in Kubwa, Abuja, providing quality education from crèche through secondary in a structured, caring environment.",
    primaryCta: { label: "Enquire Now", href: "/contact" },
    secondaryCta: { label: "View Admissions", href: "/admissions" },
    // Unsplash image — African classroom / children
    heroImageUrl:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1400&q=80",
    heroImageAlt: "Children learning in a bright classroom",
  },

  welcome: {
    heading: "Welcome to Newberry Treasure",
    body: [
      "Located in Kubwa, Abuja, Newberry Treasure International School is committed to providing a structured, encouraging learning environment for children at every stage of their education.",
      "As a British/Nigerian day school, we bring together international educational values and a deep understanding of the Nigerian context — preparing pupils not just academically, but as well-rounded, confident individuals.",
      "From our youngest crèche learners to our secondary students, every child is known, supported, and given the opportunity to thrive.",
    ],
  },

  schoolLevels: [
    {
      title: "Crèche & Early Years",
      ageRange: "From infancy", // [VERIFIED from public admissions positioning]
      description:
        "A warm, safe beginning where young children develop through play, social interaction, and guided discovery.",
      icon: "🌱",
      imageUrl: "https://images.unsplash.com/photo-1516627145497-ae6968895b74?w=800&q=80",
      imageAlt: "Toddlers and early learners playing and learning",
    },
    {
      title: "Nursery & Primary",
      ageRange: "Ages 3 to 11 (approx.)", // [VERIFIED from public positioning]
      description:
        "Structured learning that builds strong literacy, numeracy, and curiosity — delivered in a supportive class environment.",
      icon: "📚",
      imageUrl: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800&q=80",
      imageAlt: "Primary school students in a classroom setting",
    },
    {
      title: "Secondary",
      ageRange: "Ages 11 and above", // [VERIFIED from public positioning]
      description:
        "A focused secondary programme that prepares older students for examinations and future opportunities.",
      icon: "🎓",
      imageUrl: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=800&q=80",
      imageAlt: "Secondary school students engaged in academics",
    },
  ],

  whyChooseUs: [
    {
      title: "Safe & Secure Environment",
      description:
        "The school maintains a monitored, CCTV-equipped campus — giving parents peace of mind every day.",
    },
    {
      title: "British/Nigerian Orientation",
      description:
        "An educational philosophy that blends international standards with a grounded understanding of the Nigerian context.",
    },
    {
      title: "Caring Staff & Small Classes",
      description:
        "Children benefit from attentive teachers and a school culture where every pupil is recognised and valued.",
    },
    {
      title: "Structured Learning",
      description:
        "Clear routines and structured teaching help children build confidence, discipline, and a love of learning.",
    },
    {
      title: "Day School Convenience",
      description:
        "A day school format that keeps children close to home while still delivering a full, quality education.",
    },
    {
      title: "Accessible Location",
      description:
        "Situated in Kubwa, Abuja, the school is accessible for families across the local area and nearby districts.",
    },
  ],

  environment: {
    heading: "A Place Where Children Feel at Home",
    body: "Our school is designed around the needs of children — with learning spaces that are safe, well-maintained, and organised for focused study. We take the wellbeing of every pupil seriously, and parents tell us that children are happy to come to school each day.",
    note: "Specific facility information to be listed here — please confirm with the school.",
  },

  gallery: {
    heading: "Life at Newberry Treasure",
    images: [
      {
        url: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=600&q=80",
        alt: "Children in a classroom",
      },
      {
        url: "https://images.unsplash.com/photo-1544717305-2782549b5136?w=600&q=80",
        alt: "Teacher working with a student",
      },
      {
        url: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=600&q=80",
        alt: "Books and learning materials",
      },
      {
        url: "https://images.unsplash.com/photo-1601935111741-ae98b2b230b0?w=600&q=80",
        alt: "Students in uniform",
      },
      {
        url: "https://images.unsplash.com/photo-1619380061814-58f03707f082?w=600&q=80",
        alt: "School building exterior",
      },
      {
        url: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&q=80",
        alt: "Group learning activity",
      },
    ],
  },

  admissionsCta: {
    heading: "Ready to Find Out More?",
    body: "We welcome enquiries from parents and guardians considering Newberry Treasure for their child. Please get in touch to speak with our admissions team.",
    cta: { label: "Start an Enquiry", href: "/contact" },
  },
};

// ---------------------------------------------------------------------------
// ABOUT PAGE
// ---------------------------------------------------------------------------
export const about = {
  hero: {
    heading: "About Newberry Treasure",
    subheading:
      "A British/Nigerian day school in the heart of Kubwa, Abuja, built around the needs of children and the confidence of their families.",
  },

  overview: {
    heading: "Who We Are",
    paragraphs: [
      "Newberry Treasure International School is a day school in Kubwa, Abuja, offering education from crèche through secondary. We bring together the structured approach of British schooling and the values of the Nigerian educational context.",
      "We believe every child deserves a school that knows their name, understands their pace, and challenges them in the right measure. That belief shapes everything we do — from how we arrange our classrooms to how we communicate with parents.",
    ],
  },

  mission: {
    heading: "Our Mission",
    statement:
      "To provide every child in our care with a structured, nurturing education that prepares them academically, socially, and as thoughtful individuals ready for the world.",
  },

  values: [
    {
      title: "Integrity",
      description:
        "We are honest and transparent with pupils, parents, and staff — building trust as the foundation of school life.",
    },
    {
      title: "Care",
      description:
        "Every child matters. Our staff know their pupils, respond to their needs, and take seriously the responsibility parents place in us.",
    },
    {
      title: "Excellence",
      description:
        "We set high expectations because we believe every child is capable of more than they know.",
    },
    {
      title: "Safety",
      description:
        "A secure school environment is non-negotiable. Children should feel physically and emotionally safe every day.",
    },
    {
      title: "Community",
      description:
        "We see parents as partners in education. A strong school community benefits every child enrolled.",
    },
  ],

  philosophy: {
    heading: "Our Approach to Learning",
    paragraphs: [
      "We believe learning is most effective when children feel safe, engaged, and respected. Our teachers are trained to understand different learning styles and to adapt their approach to meet each child where they are.",
      "Structure matters — and so does warmth. Our school days are organised and purposeful, but children are never reduced to numbers or statistics. The relationships between staff and pupils are at the heart of what we do.",
    ],
  },

  location: {
    heading: "Our Location",
    body: "We are based in Kubwa, a growing community in the FCT, Abuja. Our location makes us accessible to families across Kubwa and the surrounding districts. For precise location and transport details, please contact the school directly.",
  },
};

// ---------------------------------------------------------------------------
// ADMISSIONS PAGE
// ---------------------------------------------------------------------------
export const admissions = {
  hero: {
    heading: "Admissions",
    subheading:
      "We welcome enquiries from families considering Newberry Treasure for their child. Our admissions team is happy to guide you through the process.",
  },

  intro:
    "Newberry Treasure International School accepts pupils from crèche through secondary. Whether your child is joining for the first time or transferring from another school, we are here to make the process as straightforward as possible.",

  ageGroups: [
    { stage: "Crèche / Early Years", ages: "From infancy" },
    { stage: "Nursery", ages: "Ages 3–5 (approx.)" },
    { stage: "Primary", ages: "Ages 6–11 (approx.)" },
    { stage: "Secondary", ages: "Ages 11 and above" },
  ],

  steps: [
    {
      step: "1",
      title: "Make an Enquiry",
      description:
        "Contact the school by phone or through our online enquiry form to express your interest.",
    },
    {
      step: "2",
      title: "School Visit",
      description:
        "We encourage families to visit the school, meet staff, and see the learning environment first-hand.",
    },
    {
      step: "3",
      title: "Application",
      description:
        "Complete an application form. Our team will let you know what supporting documents are required.",
    },
    {
      step: "4",
      title: "Confirmation",
      description:
        "Once your application is reviewed, we will contact you with next steps and any further requirements.",
    },
  ],

  placeholders: {
    requirementsNote:
      "[Admission requirements — to be confirmed with the school and updated here before publishing]",
    documentsNote:
      "[Documents required — e.g. birth certificate, previous school report, passport photograph — to be confirmed with the school]",
    feesNote:
      "[School fees — to be confirmed and updated here. Please contact the school directly for current fee schedules.]",
    calendarNote:
      "[Academic session calendar — term dates and intake periods to be confirmed with the school]",
  },

  ctaNote:
    "For the most current admissions information, please contact the school directly.",
};

// ---------------------------------------------------------------------------
// CONTACT PAGE
// ---------------------------------------------------------------------------
export const contactPage = {
  hero: {
    heading: "Get in Touch",
    subheading:
      "We are happy to answer your questions. Fill in the form below or reach us on the details provided.",
  },
  note: "Please contact the school directly for the latest admissions and location details.",
};

// ---------------------------------------------------------------------------
// FOOTER
// ---------------------------------------------------------------------------
export const footer = {
  tagline:
    "A British/Nigerian day school in Kubwa, Abuja — nurturing children from crèche to secondary.",
  links: navLinks,
  legal: `© ${new Date().getFullYear()} Newberry Treasure International School. All rights reserved.`,
};

// ---------------------------------------------------------------------------
// SEO / METADATA
// ---------------------------------------------------------------------------
export const seo = {
  siteName: "Newberry Treasure International School",
  defaultDescription:
    "Newberry Treasure International School is a British/Nigerian day school in Kubwa, Abuja, offering quality education from crèche through secondary in a safe, structured environment.",
  keywords: [
    "Newberry Treasure International School",
    "school in Kubwa Abuja",
    "international school Kubwa",
    "nursery school Abuja",
    "primary school Abuja",
    "secondary school Kubwa",
    "day school Abuja FCT",
    "British Nigerian school Abuja",
  ],
};
