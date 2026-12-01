// ---------------------------------------------------------------------------
// Site content. This is the ONLY file you should need to edit to change
// copy, case studies, images or links. Images live in /public/images.
// ---------------------------------------------------------------------------

export type Img = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  /** CSS object-position for cropped covers, e.g. "right" */
  position?: string;
};

export type CaseStudySection = {
  heading: string;
  body: string[];
  list?: string[];
  images?: Img[];
};

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  company: string;
  platform: string;
  tags: string[];
  cover: Img;
  /** Label/value pairs shown under the title (role, team, tools, timeline…) */
  meta: { label: string; value: string }[];
  /** Headline numbers shown big near the top of the case study */
  metrics: { value: string; label: string }[];
  overview: string[];
  sections: CaseStudySection[];
  learnings: string[];
  nextSteps?: string[];
  nextSlug?: string;
};

export const profile = {
  name: "Nambirajan",
  initials: "N",
  role: "Senior Product Designer",
  location: "Berlin, Germany",
  headline: ["I design user-friendly interfaces that", "scale", "."],
  status: "Senior Product Designer at CARIAD · Berlin",
  intro:
    "Hello! I'm Nambirajan. I've designed for companies of every size — global brands like Volkswagen and Walmart, and startups like Paytm. I also help run UXDX Berlin city chapter events.",
  tagline:
    "Senior Product Designer in Berlin, designing user-friendly interfaces that scale — for Volkswagen Group, Walmart and Paytm.",
  origin: "Worked in Noida & Bengaluru · usability-tested in Mexico City · based in Berlin since 2022",
  aboutHeadline: "Designer, dad, quizzer. Currently living and working in Berlin.",
  longBio: [
    "I have been designing apps and digital experiences for startups and established brands since the days when Adobe Illustrator was used to design mobile apps. Then we moved to Sketch, and now it's all a Figma-nt of your imagination.",
    "After completing my post-graduation in Interaction Design at NID Bangalore, I worked as a Product Designer at a few startups, including Paytm in India. That's where I got to experience the Indian government's demonetisation initiative, and its consequences for the fintech world in India, first hand.",
    "Later I was fortunate to work with Walmart Labs, redesigning the Android and iOS app experience for Sam's Club Mexico. While at Walmart Labs, I travelled to Mexico City to run usability testing studies for the brand.",
    "I moved to Berlin in February 2022 and continued my journey in the Volkswagen digital universe. I currently work as a Senior Product Designer at CARIAD.",
    "In my free time I love reading and practising my German on Duolingo. My current streak is 529 days and growing.",
  ],
  portrait: {
    src: "/images/portrait.webp",
    alt: "Nambirajan standing outside the Bauhaus Design Museum in Weimar",
    width: 759,
    height: 1012,
    caption: "At the Bauhaus Design Museum in Weimar",
  } satisfies Img,
  email: "pudhiaideas@gmail.com",
  /** Add a PDF to /public and set this to e.g. "/resume.pdf" to show résumé buttons. */
  resumeUrl: undefined as string | undefined,
  /** Add your LinkedIn URL here, e.g. "https://www.linkedin.com/in/your-handle". */
  linkedinUrl: "https://www.linkedin.com/in/nambirajanv" as string | undefined,
};

export const social = [
  { label: "Email", href: `mailto:${profile.email}` },
  ...(profile.linkedinUrl ? [{ label: "LinkedIn", href: profile.linkedinUrl }] : []),
  ...(profile.resumeUrl ? [{ label: "Résumé", href: profile.resumeUrl }] : []),
];

export const stats = [
  { value: "10 yrs", label: "Designing products, since 2016" },
  { value: "56k+", label: "VW service appointments booked" },
  { value: "0→40%", label: "Grocery share of Sam's Club MX sales" },
  { value: "529", label: "Day Duolingo streak (auf Deutsch)" },
];

export const community = {
  title: "Bringing Berlin's design community together",
  body: "Alongside product work, I help lead community design events for the UXDX Berlin city chapter: talks, conversations, and a lot of people who care about building better products.",
  image: {
    src: "/images/uxdx-berlin.webp",
    alt: "Photos from UXDX Berlin city chapter events: a speaker presenting and a packed audience",
    width: 1080,
    height: 504,
  } satisfies Img,
};

/** Lessons pulled from the case studies, shown on the home page. */
export const lessons = [
  {
    title: "Adaptive, but still simple",
    body: "Components that flex across brands and dealers are only useful if the experience stays simple for the person booking.",
  },
  {
    title: "Trust drives conversion",
    body: "Addressing security and uncertainty head-on helped more people finish what they started.",
  },
  {
    title: "Clear steps remove anxiety",
    body: "Stepwise guidance turns stressful tasks like returns into something people can do with confidence.",
  },
  {
    title: "Listen beyond analytics",
    body: "Usability tests and user feedback surface the pain points that dashboards miss.",
  },
];

export const skills = {
  focus: [
    "Mobile app design",
    "E-commerce UX",
    "Automotive & connected car",
    "Multi-brand design systems",
    "Usability testing",
    "Competitive research",
  ],
  tools: ["Figma", "Miro", "UserTesting.com"],
};

export const experience: {
  company: string;
  role: string;
  period: string;
  summary?: string;
}[] = [
  {
    company: "CARIAD, Berlin",
    role: "Senior Product Designer",
    period: "2022 — Now",
    summary:
      "Designing service experiences in the Volkswagen Group apps, adapted across Volkswagen, Audi and Škoda.",
  },
  {
    company: "Glance, Bengaluru",
    role: "Lead Product Designer",
    period: "2021",
  },
  {
    company: "Walmart, Bangalore",
    role: "Product Designer",
    period: "2018 — 2021",
    summary:
      "Redesigned the Sam's Club Mexico Android and iOS app experience, including order tracking and returns. Ran usability studies in Mexico City.",
  },
  {
    company: "Creo, Bangalore",
    role: "Product Designer",
    period: "2018",
  },
  {
    company: "Paytm, Noida",
    role: "Product Designer",
    period: "2016 — 2017",
    summary:
      "Designed fintech experiences through India's 2016 demonetisation, a defining moment for digital payments in India.",
  },
];

export const education = [
  { period: "2016", title: "Masters in Interaction Design", place: "National Institute of Design (NID)" },
  { period: "2008", title: "Bachelor of Engineering", place: "" },
];

export const beyondWork = {
  title: "Beyond work",
  body: "A short video I made about German culture crossed 204k views, a blog post reviewing the design of India's new currency notes has around 2k reads, and the Duolingo owl and I are still going strong.",
  image: {
    src: "/images/about-collage.webp",
    alt: "Collage: a short video about German culture with 204k views, a blog post reviewing Indian currency note design with 2k reads, and a 500-day Duolingo streak",
    width: 1600,
    height: 1328,
  } satisfies Img,
};

export const projects: Project[] = [
  {
    slug: "volkswagen-service-booking",
    title: "Simplifying 100k+ service appointment bookings for Volkswagen customers",
    tagline:
      "An adaptive dealer appointment experience for Volkswagen, Audi and Škoda customers. It scales across the European market and is on track to simplify 100k+ customer service interactions a year.",
    company: "CARIAD · Volkswagen Group",
    platform: "iOS & Android",
    tags: ["Automotive", "Mobile app", "Multi-brand"],
    cover: {
      src: "/images/cover-vw.webp",
      alt: "Hand holding a phone showing the VW service appointment time-slot picker",
      width: 1600,
      height: 800,
    },
    meta: [
      { label: "My role", value: "Sole product designer, from concept to testing, dev handover and brand rollout" },
      { label: "Team", value: "1 UX designer, 2 iOS & 2 Android devs, PM, business engineer" },
      { label: "Tools", value: "Figma" },
      { label: "Timeline", value: "Since March 2024" },
    ],
    metrics: [
      { value: "56k+", label: "Service appointments booked so far" },
      { value: "€800", label: "Average dealer revenue per appointment" },
      { value: "400k+", label: "VW users who can book appointments" },
    ],
    overview: [
      "Imagine needing an oil change for your car but having to call your dealer or visit their website, despite having a VW app on your phone. Then getting on a call with the dealership to explain your problem. Then having no idea when the service is completed. And how do you get around while your car is being serviced?",
      "These were some of the problems we solved in this project. Our goal: translate the in-car convenience to a native mobile app experience, while solving for the messy reality that VW's diverse dealer network offered wildly different service catalogues.",
    ],
    sections: [
      {
        heading: "The problem",
        body: [
          "Service appointment booking in the VW mobile app demanded a fundamentally different approach from the in-car experience. VW's dealer network also varied widely, from small partners with 8 services to large centres with 40+ service offerings. That required a flexible solution that worked across both extremes.",
          "Business goal: design an adaptive, mobile-native experience that lets VW Group customers book a service appointment conveniently.",
        ],
        images: [
          {
            src: "/images/vw-screens.webp",
            alt: "Three app screens: choosing services, picking an appointment time, and the booking summary",
            width: 1600,
            height: 1066,
            caption: "Choose services → pick a slot → review and submit.",
          },
        ],
      },
      {
        heading: "Research",
        body: [
          "Volkswagen already had an appointment booking flow on the in-car display, so I used the in-car system as the reference for the initial iterations. Without a defined PR document, I worked from the existing reference screens to derive insights and create the MVP (v1.0).",
        ],
        images: [
          {
            src: "/images/vw-incar.webp",
            alt: "The existing in-car infotainment screen for requesting a workshop appointment",
            width: 1600,
            height: 1617,
            caption: "The in-car screens that served as the starting reference.",
          },
        ],
      },
      {
        heading: "Progressive complexity",
        body: [
          "With the business goal in mind, we first analysed the existing in-car flow. Some interaction patterns needed to be adapted for mobile, so we shipped in stages:",
        ],
        list: [
          "v1.0: an MVP with a static list of available services",
          "v1.5: time-slot selection added after choosing a service",
          "v2.0: a dynamic list of services, sourced from real dealer data",
          "v2.1: service history, plus rescheduling, cancelling and editing appointments",
        ],
        images: [
          {
            src: "/images/vw-v1.webp",
            alt: "The v1.0 appointment booking flow with a static list of services",
            width: 1600,
            height: 1720,
            caption:
              "v1.0: the MVP had a static list of services and no time selection. Later versions added 'Predictive Maintenance' components to tailor the experience.",
          },
        ],
      },
      {
        heading: "One flow, many brands",
        body: [
          "Once the reviews were done and the team was aligned, I finalised the design in Figma. Brand designers from Volkswagen, Audi and Škoda then adapted it to their own brand language, colours and typography. Throughout the process we had weekly calls and feedback rounds.",
          "Working with brand designers across the VW Group taught me how differently each brand approaches design and customisation.",
        ],
        images: [
          {
            src: "/images/vw-brands.webp",
            alt: "The same appointment screen adapted for CARIAD, Volkswagen and Audi brand styles",
            width: 1600,
            height: 974,
            caption: "The same foundation, adapted for CARIAD, Volkswagen and Audi.",
          },
        ],
      },
      {
        heading: "Usability testing",
        body: [
          "I built a fully functional, high-fidelity prototype of the new flows in Figma, wrote a usability test script with tasks, and recruited participants who fit the target audience. Following Steve Krug's method, I ran 6 tests in the first round and 3 in the second.",
          "The tests surfaced minor usability issues, which we fixed. For example, some participants believed closing the service-advisor drawer would lose their selected advisor.",
        ],
      },
    ],
    learnings: [
      "How to create adaptive components and still keep the user experience simple.",
      "Trust-building matters: addressing security concerns helped increase conversions.",
      "Flexibility improves usability: letting users skip steps improved retention.",
    ],
    nextSteps: [
      "Fold further requirements into the same booking flow without adding complexity.",
      "Design the rest of the journey: while the car is being serviced and when it's ready for pickup, with notifications and alerts.",
    ],
    nextSlug: "sams-club-order-tracking",
  },
  {
    slug: "sams-club-order-tracking",
    title: "Increasing grocery orders for Sam's Club Mexico by 40%",
    tagline:
      "Designing 'Where is my order' (WISMO): a home page component that lets members track grocery and general merchandise orders, every step of the way.",
    company: "Walmart Labs · Sam's Club Mexico",
    platform: "Android & iOS",
    tags: ["E-commerce", "Grocery", "Mobile app"],
    cover: {
      src: "/images/cover-wismo.webp",
      alt: "Hand holding a phone showing the Sam's Club Mexico home page with the order tracking card",
      width: 1600,
      height: 800,
    },
    meta: [
      { label: "My role", value: "Product Designer" },
      { label: "Company", value: "Walmart Labs" },
      { label: "Product", value: "Sam's Club Mexico app" },
      { label: "Platform", value: "Android & iOS" },
    ],
    metrics: [
      { value: "0→40%", label: "Grocery orders' share of overall sales" },
      { value: "1", label: "Tracking component for grocery and GM orders" },
      { value: "3", label: "Competitor apps benchmarked" },
    ],
    overview: [
      "WISMO (Where Is My Order) gives Sam's Club members a clear, real-time view of their orders, whether shipped to their home or ready for Club pickup. Customers know exactly where their items are and when to expect them. That reduces uncertainty and cuts down WISMO-related call-centre volume.",
    ],
    sections: [
      {
        heading: "Problem & goal",
        body: [
          "A WISMO that worked for both grocery and GM (general merchandise) orders needed a flexible component that adapted to the kind of order.",
          "We revamped the Order History page along with the WISMO component on the home page. This also made order tracking consistent across the different pages of the Sam's Club Mexico app.",
        ],
      },
      {
        heading: "Competitor analysis",
        body: [
          "I started by looking at how other apps display order tracking, comparing ASDA, Amazon and BigBasket, to understand the patterns people already know.",
        ],
        images: [
          {
            src: "/images/wismo-competitors.webp",
            alt: "Order tracking screens from ASDA, Amazon and BigBasket",
            width: 1600,
            height: 1240,
            caption: "How ASDA, Amazon and BigBasket surface order tracking.",
          },
        ],
      },
      {
        heading: "Exploring the component",
        body: [
          "I explored many iterations of the home page component before landing on a compact tracker that shows the order status, delivery or pickup window and items at a glance.",
        ],
        images: [
          {
            src: "/images/wismo-explorations.webp",
            alt: "Four early iterations of the WISMO home page component",
            width: 1600,
            height: 1235,
            caption: "Initial explorations for the home page component.",
          },
          {
            src: "/images/wismo-iterations.webp",
            alt: "Four refined iterations of the WISMO home page component with delivery status",
            width: 1600,
            height: 1243,
            caption: "Later iterations, refining status, timing and item previews.",
          },
        ],
      },
      {
        heading: "Order history & details",
        body: [
          "Along with the home page component, we redesigned the Order History and Order Details pages. General merchandise tracking was included alongside grocery orders for consistency, and active orders got their own section so recent orders get more emphasis than past ones.",
        ],
      },
    ],
    learnings: [
      "Grocery and GM orders are different, and so is the way people handle them.",
      "A live tracking component works best for quickly fulfilled orders like groceries.",
      "Flexibility improves engagement: a consistent experience across touchpoints matters.",
    ],
    nextSteps: [
      "Use geolocation to track deliveries during the last steps.",
      "Give customers an easy way to reach customer care when an order is delayed.",
    ],
    nextSlug: "sams-club-returns",
  },
  {
    slug: "sams-club-returns",
    title: "Hassle-free returns for Walmart Mexico customers",
    tagline:
      "Redesigned the returns experience at Sam's Club to build trust, boost satisfaction and reduce customer effort, increasing the lifetime value of Walmart customers.",
    company: "Walmart Labs · Sam's Club Mexico",
    platform: "Web & mobile web",
    tags: ["E-commerce", "Returns", "Web"],
    cover: {
      src: "/images/cover-returns.webp",
      alt: "The 'Review and start your return' screen of the redesigned returns flow",
      width: 1600,
      height: 638,
      position: "75% center",
    },
    meta: [
      { label: "My role", value: "One of two designers" },
      { label: "Team", value: "Product manager, 2 engineers, QA, content strategist" },
      { label: "Tools", value: "Figma, Miro, UserTesting.com" },
      { label: "Timeline", value: "12 weeks" },
    ],
    metrics: [
      { value: "70M MXN", label: "Projected incremental GMV per year, from better retention" },
      { value: "6.5M MXN", label: "Call-centre savings when 80% of returns move to web & app" },
      { value: "12 wks", label: "From research to final design" },
    ],
    overview: [
      "Sam's Club, part of the Walmart family, needed a smoother process for handling product returns. I led the UX design efforts, collaborating with product managers and engineering to reimagine the returns feature.",
      "My focus was on reducing frustration, creating an intuitive flow, and making sure returns matched the convenience Sam's Club shoppers expect. This is the story of transforming an essential but often overlooked part of the membership experience.",
    ],
    sections: [
      {
        heading: "The problem",
        body: [
          "Sam's Club members struggled with a confusing, time-consuming returns process. It led to lost trust and unnecessary calls to customer support. Many users found the instructions unclear, and the options for in-store versus mail-in returns hard to navigate.",
        ],
      },
      {
        heading: "Research",
        body: [
          "We used Baymard, an online repository specialising in e-commerce UX research. One finding stood out: on Amazon, people could see a concise refund summary with a timeline of key milestones. Information that clear makes it unlikely they'll need to contact a customer service agent about their return.",
        ],
        images: [
          {
            src: "/images/returns-research.webp",
            alt: "Baymard research example showing Amazon's refund summary with a milestone timeline",
            width: 1600,
            height: 1240,
            caption: "Baymard research: a clear refund summary reduces the need for support.",
          },
        ],
      },
      {
        heading: "The solution",
        body: [
          "I designed a step-by-step guided returns feature that clarifies each stage and offers flexible options. People select items and reasons, choose how to return them, and see their estimated refund and timeline before confirming.",
          "The new flow reduced confusion, made instructions actionable, and restored confidence in shopping with Sam's Club.",
        ],
        images: [
          {
            src: "/images/returns-mobile.webp",
            alt: "Mobile web screens for selecting items to return and viewing order details",
            width: 1600,
            height: 2745,
            caption: "Mobile web: choosing items to return, and order details with per-shipment status.",
          },
          {
            src: "/images/returns-web.webp",
            alt: "Desktop web returns review screen with refund summary",
            width: 1600,
            height: 1609,
            caption: "Desktop web: review and start your return, with the refund estimate up front.",
          },
        ],
      },
    ],
    learnings: [
      "Clear, stepwise guidance removes anxiety from complex tasks.",
      "User feedback surfaces pain points that analytics alone miss.",
      "Cross-functional collaboration speeds up iterations and drives alignment.",
    ],
    nextSlug: "volkswagen-service-booking",
  },
];

export const getProjectBySlug = (slug: string) =>
  projects.find((project) => project.slug === slug);
