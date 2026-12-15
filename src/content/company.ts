/* Company facts for search engines and AI assistants: the metadata, the
   structured data, /llms.txt and the manifest. Word for word from the previous
   site (legacyv2/content/site.ts), which took them from adamass.se. */

export const COMPANY = {
  name: "Adamass AB",
  shortName: "Adamass",
  // The address that answers: adamass.se redirects here, so links, the sitemap and the canonical all use it.
  url: "https://www.adamass.se",
  email: "hello@adamass.se",
  phone: "+46 70 917 94 98",
  address: {
    building: "Fridhemsborg",
    street: "Fridhemsvägen 2",
    postalCode: "217 74",
    city: "Malmö",
    country: "Sweden",
    countryCode: "SE",
  },
  orgNumber: "559151-2388",
  founded: "2019",
  linkedin: "https://www.linkedin.com/company/adamass-ab",
  /** The public company record (allabolag.se), for search engines to tie the site to the company. */
  companyRecord: "https://www.allabolag.se/foretag/adamass-ab/malm%C3%B6/f%C3%B6retagsutveckling/2KH1IKKI5YEHU",
  awsMarketplace: "https://aws.amazon.com/marketplace/seller-profile?id=seller-rikosy4e7tpne",
  // What search results and assistants show. AI first: it is what people search for.
  title: "Adamass AB: AI and software engineering in Malmö, Sweden",
  description:
    "AI and software company in Malmö since 2019. We train and fine-tune models and build GenAI, RAG and agent systems on AWS, inside your team or as the whole project.",
} as const;

export const FOUNDERS = [
  { name: "Vlatko Kotevski", role: "CEO", email: "vlatko.kotevski@adamass.se" },
  { name: "Aleksandar Kotevski", role: "Partner, GenAI and ML", email: "aleksandar.kotevski@adamass.se" },
] as const;

/** What the company works with, as search engines and assistants match it. Every item is shown on the site. */
export const KNOWS_ABOUT = [
  "Artificial intelligence",
  "Generative AI",
  "Large language models",
  "Small language models",
  "Fine-tuning",
  "Reinforcement learning",
  "Retrieval-augmented generation (RAG)",
  "AI agents",
  "Machine learning engineering",
  "Amazon Bedrock",
  "Amazon SageMaker",
  "Amazon Web Services (AWS)",
  "Cloud architecture",
  "Cloud migration",
  "Software modernisation",
  "Technical due diligence",
  "SOC 2 readiness",
  "Software engineering",
];
