// src/data/site.ts
// ---------------------------------------------------------------------------
// ALL EDITABLE COMPANY DETAILS AND WEBSITE CONTENT LIVE IN THIS FILE.
// Change text here and every section of the website updates automatically.
// ---------------------------------------------------------------------------

/**
 * Icon names are stored as text here. Later, our components will convert each
 * name into the matching Lucide React icon. All names below are real Lucide icons.
 */
export type IconName =
  | "GraduationCap" | "Code" | "Globe" | "LayoutDashboard" | "Megaphone"
  | "ShieldCheck" | "Layers" | "LifeBuoy" | "TrendingUp" | "Handshake"
  | "Smartphone" | "BrainCircuit" | "Cloud" | "Crown" | "Receipt"
  | "ShoppingCart" | "Wallet" | "Coins" | "Headset" | "Rocket"
  | "FileText" | "MessagesSquare" | "ClipboardCheck" | "FileSignature"
  | "Phone" | "Mail" | "MapPin";

/* ------------------------------ Company ---------------------------------- */

export const siteConfig = {
  name: "SBS Technologies",
  shortName: "SBS",
  tagline: "Franchise Business Opportunity",
  url: "https://sbstechnologies.in",
  description:
    "Become a partner in the growing SBS Technologies IT franchise network. Explore franchise opportunities in IT training, software development, digital solutions, business applications and digital marketing.",
  keywords: [
    "SBS Technologies",
    "IT franchise",
    "franchise opportunity",
    "IT training franchise",
    "software development",
    "digital marketing",
    "Erode",
    "Tamil Nadu",
  ],

  phones: [
    { display: "81440 65688", tel: "+918144065688" },
    { display: "96985 29560", tel: "+919698529560" },
  ],

  // TODO: Add the company email. The Contact section hides it while empty.
  email: "",

  address: {
    street: "1/166 Vallalar Street, Municipal Colony Road",
    city: "Erode",
    state: "Tamil Nadu",
    postalCode: "638004",
    country: "IN",
  },

  // TODO: Add the real social media page links. Empty links are hidden.
  social: [
    { name: "Facebook", href: "" },
    { name: "Instagram", href: "" },
    { name: "LinkedIn", href: "" },
    { name: "YouTube", href: "" },
  ],
} as const;

/** Full address on one line, built from the pieces above. */
export const fullAddress = `${siteConfig.address.street}, ${siteConfig.address.city}, ${siteConfig.address.state} – ${siteConfig.address.postalCode}`;

/* ---------------------------- Navigation --------------------------------- */
// The href must match the id of the section it scrolls to.
//   #home                   -> Hero
//   #about                  -> About SBS Technologies
//   #franchise-opportunities-> Franchise Benefits + How It Works
//   #services               -> Franchise Focus Areas
//   #why-choose-us          -> Why Choose SBS Franchise
//   #contact                -> Contact Us
//   #apply                  -> Franchise Application Form

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Franchise Opportunities", href: "#franchise-opportunities" },
  { label: "Services", href: "#services" },
  { label: "Why Choose Us", href: "#why-choose-us" },
  { label: "Contact Us", href: "#contact" },
] as const;

export const applyCta = { label: "Apply for Franchise", href: "#apply" } as const;

/* ------------------------------- Hero ------------------------------------ */

export const hero = {
  titleStart: "Start Your Own Business with",
  titleHighlight: "SBS Technologies",
  subtitle: "Become a Partner in Our Growing IT Franchise Network.",
  primaryCta: { label: "Explore Franchise", href: "#franchise-opportunities" },
  secondaryCta: { label: "Apply Now", href: "#apply" },
} as const;

/* ------------------------------- About ----------------------------------- */

export const about = {
  eyebrow: "About SBS Technologies",
  title: "An IT and Digital Solutions Company",
  description:
    "SBS Technologies is an IT and digital solutions company based in Erode, Tamil Nadu. We work across training, software and digital services, and we are opening a franchise network for entrepreneurs who want to build a business in the technology space.",
  offerings: [
    { icon: "GraduationCap", title: "IT Training", description: "Skill-based technology training programs." },
    { icon: "Code", title: "Software Development", description: "Custom software built for business needs." },
    { icon: "Globe", title: "Digital Solutions", description: "Websites and online solutions for businesses." },
    { icon: "LayoutDashboard", title: "Business Applications", description: "Tools that help businesses run day to day." },
    { icon: "Megaphone", title: "Digital Marketing", description: "Online promotion and brand visibility services." },
  ],
} as const satisfies {
  eyebrow: string;
  title: string;
  description: string;
  offerings: readonly { icon: IconName; title: string; description: string }[];
};

/* --------------------------- Why Choose Us ------------------------------- */

export const whyChoose = {
  eyebrow: "Why Choose SBS Franchise?",
  title: "Everything You Need to Start with Confidence",
  description:
    "Join a brand that focuses on IT training, software and digital solutions, with guidance at every stage of your franchise journey.",
  features: [
    { icon: "ShieldCheck", title: "Trusted Brand", description: "Operate under the SBS Technologies name and build credibility in your local market." },
    { icon: "Layers", title: "Proven Business Model", description: "Follow a structured way of running your franchise instead of starting from scratch." },
    { icon: "GraduationCap", title: "Comprehensive Training & Support", description: "Get training and ongoing guidance so your team knows how to deliver." },
    { icon: "Megaphone", title: "Marketing Support", description: "Get help promoting your franchise and reaching customers in your area." },
    { icon: "TrendingUp", title: "High Growth Opportunity", description: "Work in the IT and digital sector, where demand for skills and services keeps growing." },
    { icon: "Handshake", title: "Long-Term Partnership", description: "We aim to grow together with our franchise partners over the long run." },
  ],
} as const satisfies {
  eyebrow: string;
  title: string;
  description: string;
  features: readonly { icon: IconName; title: string; description: string }[];
};

/* --------------------------- Franchise Focus Areas ----------------------- */

export const focusAreas = {
  eyebrow: "Franchise Focus Areas",
  title: "Choose the Business That Fits You",
  description: "Explore the areas in which you can build your SBS Technologies franchise.",
  items: [
    { icon: "GraduationCap", title: "IT Training & Certification", description: "Run a training center that helps students and professionals learn job-ready IT skills." },
    { icon: "Smartphone", title: "Web & Mobile Development", description: "Offer website and mobile app development services to local businesses." },
    { icon: "BrainCircuit", title: "AI & Data Science", description: "Provide training and solutions in artificial intelligence and data analytics." },
    { icon: "Cloud", title: "Cloud & DevOps", description: "Teach and deliver modern cloud and DevOps skills and services." },
    { icon: "Crown", title: "SBS Chess Academy", description: "Offer structured chess coaching for children and enthusiasts." },
    { icon: "Receipt", title: "SBS POS & Business Apps", description: "Provide billing and business management software to shops and enterprises." },
    { icon: "ShoppingCart", title: "SBS Market & E-Commerce", description: "Help sellers and businesses get online and sell through e-commerce." },
    { icon: "Megaphone", title: "Digital Marketing", description: "Offer social media, search and online advertising services to businesses." },
  ],
} as const satisfies {
  eyebrow: string;
  title: string;
  description: string;
  items: readonly { icon: IconName; title: string; description: string }[];
};

/* ----------------------------- Franchise Benefits ------------------------ */

export const benefits = {
  eyebrow: "Franchise Benefits",
  title: "Why Partner with SBS Technologies",
  description: "Key advantages of starting your business as an SBS franchise partner.",
  items: [
    { icon: "Wallet", title: "Low Investment", description: "Start with a franchise model designed to keep your entry cost manageable." },
    { icon: "Coins", title: "High Returns", description: "Multiple revenue streams are possible across training, software and digital services." },
    { icon: "Headset", title: "Full Support", description: "Receive training, marketing help and ongoing guidance from our team." },
    { icon: "Rocket", title: "Growing Demand", description: "IT skills and digital services are in demand across businesses and students." },
  ],
  // Shown below this section. Keep it unless you add verified numbers.
  disclaimer:
    "Investment and returns depend on the franchise type, location and individual effort. No income or profit is guaranteed. Exact figures are shared by SBS Technologies during the initial discussion.",
} as const satisfies {
  eyebrow: string;
  title: string;
  description: string;
  items: readonly { icon: IconName; title: string; description: string }[];
  disclaimer: string;
};

/* ------------------------------- How It Works ---------------------------- */

export const howItWorks = {
  eyebrow: "How It Works",
  title: "Your Franchise Journey in 5 Simple Steps",
  steps: [
    { icon: "FileText", title: "Submit Application", description: "Fill in the franchise application form with your details." },
    { icon: "MessagesSquare", title: "Initial Discussion", description: "Our team contacts you to discuss your goals and questions." },
    { icon: "ClipboardCheck", title: "Business Evaluation", description: "We review your location, budget and franchise preference together." },
    { icon: "FileSignature", title: "Agreement & Training", description: "Complete the franchise agreement and begin training." },
    { icon: "Rocket", title: "Launch Your Franchise", description: "Open your franchise with guidance from the SBS team." },
  ],
} as const satisfies {
  eyebrow: string;
  title: string;
  steps: readonly { icon: IconName; title: string; description: string }[];
};

/* ---------------------------- Application Form --------------------------- */

export const applicationForm = {
  eyebrow: "Apply for Franchise",
  title: "Start Your Franchise Application",
  description: "Fill in the form below and our team will get in touch with you.",
  successTitle: "Application Received!",
  successMessage:
    "Thank you for your interest in SBS Technologies. Our team will contact you soon to discuss the next steps.",

  // Ranges the applicant can pick from. These are NOT SBS pricing; edit freely.
  investmentBudgets: [
    "Below ₹2 Lakhs",
    "₹2 – 5 Lakhs",
    "₹5 – 10 Lakhs",
    "Above ₹10 Lakhs",
    "Not sure yet – need guidance",
  ],

  // Reuses the focus-area titles so the two lists never go out of sync.
  franchiseTypes: [...focusAreas.items.map((item) => item.title), "Not sure yet – need guidance"],
} as const;

/* ---------------------------------- FAQ ---------------------------------- */
// Answers avoid exact numbers on purpose. Replace them with real details
// once SBS Technologies confirms them.

export const faq = {
  eyebrow: "FAQ",
  title: "Frequently Asked Questions",
  description: "Quick answers to common questions about the SBS franchise.",
  items: [
    {
      question: "How much investment is required?",
      answer:
        "The investment depends on the franchise type and location you choose. Our team shares the complete details during the initial discussion. Please contact SBS Technologies for current information.",
    },
    {
      question: "Who is eligible to apply for a franchise?",
      answer:
        "Entrepreneurs, working professionals, educators and business owners who are interested in the IT and digital sector can apply. Final eligibility is confirmed after the business evaluation.",
    },
    {
      question: "Will I receive training?",
      answer:
        "Yes. Franchise partners receive training and guidance as part of the onboarding process. Our team will explain the training details during the discussion.",
    },
    {
      question: "What infrastructure do I need?",
      answer:
        "Infrastructure requirements vary by franchise type. We will explain the space, equipment and setup needed for your chosen focus area during the discussion.",
    },
    {
      question: "What support will SBS Technologies provide?",
      answer:
        "Support includes training, marketing guidance and ongoing assistance from our team. The exact support package is shared during the initial discussion.",
    },
    {
      question: "How does the application process work?",
      answer:
        "Submit the application form, and our team will contact you for an initial discussion. This is followed by a business evaluation, the agreement and training, and then your franchise launch.",
    },
  ],
} as const;

/* -------------------------------- Contact -------------------------------- */

export const contact = {
  eyebrow: "Contact Us",
  title: "Let's Talk About Your Franchise",
  description: "Have a question? Call us, visit our office or send a message.",
  // Used by the map placeholder now and a real map embed later.
  mapQuery: fullAddress,
} as const;

/* -------------------------------- Footer --------------------------------- */

export const footer = {
  about:
    "SBS Technologies is an IT and digital solutions company offering franchise opportunities in training, software and digital services.",
  copyrightHolder: siteConfig.name,
} as const;