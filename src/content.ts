export const nav = [
  ["/", "Home"],
  ["/about", "About Ricks"],
  ["/education", "Education"],
  ["/market-insights", "Market Insights"],
  ["/results", "Results & Testimonials"],
  ["/community", "Community"],
  ["/contact", "Contact"],
] as const;

export const legalNav = [
  ["/privacy", "Privacy Policy"],
  ["/terms", "Terms & Conditions"],
  ["/risk-disclosure", "Financial Risk Disclosure"],
] as const;

export const riskNotice =
  "Forex trading involves substantial risk of loss. Educational content is not personalised financial advice. Past performance does not guarantee future results.";

export type LearningPath = {
  slug: string;
  title: string;
  level: string;
  description: string;
  audience: string;
  objectives: string[];
  visual: "grid" | "chart" | "shield";
  programme?: {
    format: string;
    duration?: string;
    price?: string;
    resources?: string;
    faq?: { question: string; answer: string }[];
  };
};

// Add programme details only once the offering has been approved. Until then these are learning topics.
export const learningPaths: LearningPath[] = [
  {
    slug: "forex-fundamentals",
    title: "Forex Fundamentals",
    level: "FOUNDATIONS",
    visual: "grid",
    description:
      "Understand how the forex market works, from currency pairs and pips to the role of leverage.",
    audience: "New learners and anyone looking to revisit the foundations of currency markets.",
    objectives: [
      "Read a currency pair and distinguish its base and quote currencies.",
      "Understand pips, spreads, market sessions and order types.",
      "Identify how leverage and margin affect exposure.",
    ],
  },
  {
    slug: "technical-analysis",
    title: "Technical Analysis",
    level: "MARKET STRUCTURE",
    visual: "chart",
    description:
      "Learn to read price behaviour, identify market structure and interpret charts with context.",
    audience:
      "Learners who understand basic forex terms and want to approach charts more systematically.",
    objectives: [
      "Recognise trends, ranges and common market structure patterns.",
      "Use support and resistance as context rather than as guarantees.",
      "Record chart observations and identify alternative scenarios.",
    ],
  },
  {
    slug: "risk-management",
    title: "Risk Management",
    level: "RISK & DISCIPLINE",
    visual: "shield",
    description:
      "Explore position sizing, risk limits and the habits that support more deliberate decisions.",
    audience:
      "Learners at any stage who want to understand exposure before considering a position.",
    objectives: [
      "Identify potential losses under different levels of exposure.",
      "Understand the limitations of stop orders in fast-moving markets.",
      "Set study goals and review decisions systematically.",
    ],
  },
  {
    slug: "price-action",
    title: "Price Action",
    level: "MARKET STRUCTURE",
    visual: "chart",
    description:
      "Study the relationship between candles, price levels and context without treating patterns as predictions.",
    audience: "Learners familiar with chart basics who want to make more structured observations.",
    objectives: [
      "Distinguish candle bodies from wicks.",
      "Describe how price interacts with key levels.",
      "Compare interpretations across timeframes.",
    ],
  },
  {
    slug: "trading-psychology",
    title: "Trading Psychology",
    level: "RISK & DISCIPLINE",
    visual: "shield",
    description: "Recognise common decision-making biases and build a reflective practice.",
    audience: "Learners looking to improve their decision-making process under uncertainty.",
    objectives: [
      "Recognise recency bias and confirmation bias.",
      "Use a decision journal to separate process from outcomes.",
      "Develop a repeatable review routine.",
    ],
  },
];

export const insightCategories = [
  "Market Analysis",
  "Forex Education",
  "Trading Psychology",
  "Weekly Outlook",
  "Trading Strategies",
  "Risk Management",
];
export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  publishedAt: string;
  readingMinutes: number;
  status: "draft" | "published";
  image?: { src: string; alt: string };
  sections: { title: string; paragraphs: string[] }[];
  related?: string[];
};
export const articles: Article[] = [];
export const publishedArticles = () =>
  articles
    .filter(
      (item) => item.status === "published" && new Date(item.publishedAt).getTime() <= Date.now(),
    )
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

export const founder: {
  name?: string;
  photo?: { src: string; alt: string };
  sections: { title: string; text: string }[];
} = { sections: [] };

export const testimonials: {
  quote: string;
  attribution: string;
  programme?: string;
  photo?: { src: string; alt: string };
  approved: boolean;
}[] = [];

export const communityChannels: {
  name: string;
  description: string;
  participation: string;
  kind: "Free community" | "Paid education";
  url: string;
}[] = [];

export function secureUrl(value?: string) {
  if (!value) return undefined;
  try {
    const url = new URL(value);
    return url.protocol === "https:" && !url.username && !url.password ? url : undefined;
  } catch {
    return undefined;
  }
}

export const siteUrl = secureUrl(import.meta.env?.VITE_SITE_URL);
export function whatsAppLink(topic?: string) {
  const number = import.meta.env.VITE_WHATSAPP_NUMBER?.trim();
  if (!number || !/^\+?[1-9]\d{6,14}$/.test(number)) return undefined;
  const message =
    import.meta.env.VITE_WHATSAPP_MESSAGE?.trim() ||
    "Hello Ricksfxhub, I have an education enquiry.";
  const subject = learningPaths.find((item) => item.slug === topic)?.title;
  return `https://wa.me/${number.replace(/^\+/, "")}?text=${encodeURIComponent(subject ? `${message} I’m interested in ${subject}.` : message)}`;
}

export const pageMeta: Record<string, [string, string]> = {
  "/": [
    "Forex Education, Trading Strategies & Market Insights",
    "Develop your understanding of the financial markets through structured forex education, practical market insights and a disciplined approach to trading.",
  ],
  "/about": ["About Ricks", "The purpose and educational principles behind Ricksfxhub."],
  "/education": [
    "Trading Education",
    "Explore forex learning pathways in market fundamentals, technical analysis, risk management and more.",
  ],
  "/market-insights": [
    "Market Insights",
    "Discover the Ricksfxhub editorial hub for forex education, market context and trading psychology.",
  ],
  "/results": [
    "Results & Testimonials",
    "The Ricksfxhub approach to sharing authentic educational feedback and learner experiences.",
  ],
  "/community": [
    "Community",
    "Find verified opportunities to connect with the Ricksfxhub learning community.",
  ],
  "/contact": [
    "Contact",
    "Find the right enquiry path for forex education, mentorship or community questions.",
  ],
  "/privacy": [
    "Privacy Policy",
    "Read the Ricksfxhub privacy notice and how this website handles information.",
  ],
  "/terms": ["Terms & Conditions", "Read the terms for using the Ricksfxhub educational website."],
  "/risk-disclosure": [
    "Financial Risk Disclosure",
    "Understand the risks of forex, leverage and the limits of educational material.",
  ],
};

export const legalContent: Record<
  string,
  { label: string; intro: string; sections: [string, string][] }
> = {
  "/privacy": {
    label: "Privacy Policy",
    intro:
      "How this website handles information and what will change before online submissions are enabled.",
    sections: [
      [
        "Information and form submissions",
        "The enquiry form is a preview. Details entered there are not sent or saved by this website. Hosting infrastructure may process basic connection information to deliver the site.",
      ],
      [
        "Communication and third-party services",
        "If you choose to use an enabled external contact or community link, its provider’s terms and privacy practices apply. Only share information relevant to your enquiry.",
      ],
      [
        "Cookies and analytics",
        "This frontend does not enable marketing analytics or newsletter tracking. Any future service will require an updated notice and, where applicable, a consent mechanism.",
      ],
      [
        "Retention, rights and contact",
        "The operator’s identity, contact details, retention periods and applicable privacy rights must be confirmed before this policy is finalised.",
      ],
    ],
  },
  "/terms": {
    label: "Terms & Conditions",
    intro: "Important information about using Ricksfxhub and its educational material.",
    sections: [
      [
        "Website use and education",
        "This site provides general educational information, not investment advice, brokerage services or trade execution. An enquiry does not create an enrolment or a contract for a programme.",
      ],
      [
        "Intellectual property",
        "Respect any copyright or licence notices attached to text, illustrations and other material. Do not republish material without the relevant permission.",
      ],
      [
        "Third-party links",
        "External services operate under their own terms. A link does not imply endorsement or verification of investment claims.",
      ],
      [
        "Responsibility and applicable law",
        "Visitors are responsible for their own decisions. Nothing on this page is intended to limit rights that cannot lawfully be limited. Operator details, applicable jurisdiction and any final terms require confirmation.",
      ],
    ],
  },
  "/risk-disclosure": {
    label: "Financial Risk Disclosure",
    intro:
      "Understand the risks of participating in forex markets before making any financial decisions.",
    sections: [
      [
        "Risk of loss",
        "Forex trading involves substantial risk. Volatility, spreads, slippage and liquidity can affect pricing and execution. Losses can be greater than expected and, depending on the instrument, leverage and protections available, may exceed the funds initially committed.",
      ],
      [
        "Leverage and margin",
        "Leverage magnifies both gains and losses. Margin requirements can change, and adverse price moves may lead to forced liquidation. A stop order does not guarantee execution at a specified price.",
      ],
      [
        "Education is not advice",
        "Ricksfxhub material is for general information and learning. It is not personalised financial advice, a recommendation to trade or a statement of regulatory authorisation. Seek independent advice if you need help assessing suitability.",
      ],
      [
        "No guaranteed outcomes",
        "Past performance does not guarantee future results. Illustrative data, hypothetical examples and educational experiences are not evidence of future trading outcomes. No profit or financial result is guaranteed.",
      ],
    ],
  },
};
