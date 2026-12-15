/* What search engines and AI assistants read: the structured data (schema.org)
   in the page, and /llms.txt and /llms-full.txt (llmstxt.org). Built from the
   same content as the page (content/site.ts) and the company facts
   (content/company.ts), so it never drifts from what the page says. */

import { COMPANY, FOUNDERS, KNOWS_ABOUT } from "@/content/company";
import {
  AWS,
  AWS_NOTES,
  CASES,
  CONTACT,
  DURATIONS,
  FAQ,
  FEATURE_PROOF,
  HERO,
  KIND,
  PHASE_TEXT,
  SERVICES,
  STUDIO,
  WAYS_IN,
  WORK_HEAD,
  type AwsService,
  type Service,
} from "@/content/site";

const home = `${COMPANY.url}/`;
const at = (anchor: string) => `${home}#${anchor}`;

/** The four phases every way in runs through, named as the page names them. */
const PHASES = WAYS_IN[0].phases.map(([name]) => name);

const awsText = (s: AwsService) => `${s.lead}${s.rest}`;
const awsUrl = (s: AwsService) => (s.link.external ? s.link.href : at("aws"));
/** A service's facts as one line: "Starts with a test on your own data. Builds …". */
const specLine = (s: Service) => s.spec.map(([label, value]) => `${label}: ${value}`).join(". ");
/** An answer as the page shows it: the first one carries the table of durations. */
const answer = (item: (typeof FAQ)[number]) =>
  item.table ? `${DURATIONS.map(([name, length]) => `${name}: ${length}`).join(". ")}. ${item.a}` : item.a;

/* ---- Structured data ---- */

export function siteJsonLd() {
  const org = `${COMPANY.url}/#organization`;
  const offers = [
    ...SERVICES.map((s) => ({ name: s.name, description: s.desc, url: at("services") })),
    ...AWS.map((s) => ({ name: s.name, description: awsText(s), url: awsUrl(s) })),
  ];

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "ProfessionalService"],
        "@id": org,
        name: COMPANY.name,
        legalName: COMPANY.name,
        alternateName: COMPANY.shortName,
        url: home,
        logo: { "@type": "ImageObject", url: `${COMPANY.url}/icons/icon-512.png`, width: 512, height: 512 },
        image: `${COMPANY.url}/icons/icon-512.png`,
        description: COMPANY.description,
        email: COMPANY.email,
        telephone: COMPANY.phone,
        foundingDate: COMPANY.founded,
        identifier: { "@type": "PropertyValue", propertyID: "Organisationsnummer", value: COMPANY.orgNumber },
        address: {
          "@type": "PostalAddress",
          streetAddress: COMPANY.address.street,
          postalCode: COMPANY.address.postalCode,
          addressLocality: COMPANY.address.city,
          addressCountry: COMPANY.address.countryCode,
        },
        knowsAbout: KNOWS_ABOUT,
        knowsLanguage: ["en", "sv"],
        founder: FOUNDERS.map((person) => ({ "@type": "Person", name: person.name, jobTitle: person.role, email: person.email })),
        contactPoint: { "@type": "ContactPoint", contactType: "sales", email: COMPANY.email, telephone: COMPANY.phone },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Services",
          itemListElement: offers.map((offer) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: offer.name, description: offer.description, url: offer.url, provider: { "@id": org } },
          })),
        },
        sameAs: [COMPANY.linkedin, COMPANY.awsMarketplace, COMPANY.companyRecord],
      },
      {
        "@type": "WebSite",
        "@id": `${COMPANY.url}/#website`,
        url: home,
        name: COMPANY.shortName,
        alternateName: [COMPANY.name, "adamass.se"],
        inLanguage: "en",
        publisher: { "@id": org },
      },
      {
        "@type": "WebPage",
        "@id": `${home}#webpage`,
        url: home,
        name: COMPANY.title,
        description: COMPANY.description,
        inLanguage: "en",
        isPartOf: { "@id": `${COMPANY.url}/#website` },
        about: { "@id": org },
      },
      // The page's own questions and answers, word for word.
      {
        "@type": "FAQPage",
        "@id": `${home}#questions`,
        mainEntity: FAQ.map((item) => ({ "@type": "Question", name: item.q, acceptedAnswer: { "@type": "Answer", text: answer(item) } })),
      },
    ],
  };
}

/** JSON for a <script type="application/ld+json">, with "<" escaped as the Next docs advise. */
export function serializeJsonLd(data: object) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

/* ---- /llms.txt and /llms-full.txt ---- */

function facts() {
  const { address } = COMPANY;
  return [
    `- Legal name: ${COMPANY.name} (organisation number ${COMPANY.orgNumber})`,
    `- Based in: ${address.city}, ${address.country}. Office: ${address.building}, ${address.street}, ${address.postalCode} ${address.city}`,
    `- Working since: ${COMPANY.founded}`,
    `- Email: ${COMPANY.email}`,
    `- Phone: ${COMPANY.phone}`,
    `- Website: ${home}`,
    `- LinkedIn: ${COMPANY.linkedin}`,
    `- AWS Marketplace: ${COMPANY.awsMarketplace}`,
    `- People: ${FOUNDERS.map((person) => `${person.name}, ${person.role} (${person.email})`).join("; ")}`,
  ].join("\n");
}

/** The short version: who, what, and where to read more. */
export function llmsIndex() {
  return `# ${COMPANY.name}

> ${COMPANY.description}

${HERO.lead} ${STUDIO.cols.map((col) => col.text).join(" ")}

## Facts

${facts()}

## Services

${SERVICES.map((s) => `- [${s.name}](${at("services")}): ${s.desc} ${specLine(s)}.`).join("\n")}

## AWS

${AWS.map((s) => `- [${s.name}](${awsUrl(s)})${s.marketplace ? " (AWS Marketplace)" : ""}: ${awsText(s)}`).join("\n")}

## Selected work

${CASES.map((c) => `- [${c.name}](${at(`work/${c.id}`)}) (${KIND[c.kind]}): ${c.line}`).join("\n")}
- ${FEATURE_PROOF.value} ${FEATURE_PROOF.unit} ${FEATURE_PROOF.caption} (Compliance SLM).

## How an engagement runs

${PHASE_TEXT.map((text, i) => `${i + 1}. ${PHASES[i]}: ${text}`).join("\n")}

## Optional

- [Full text](${COMPANY.url}/llms-full.txt): every service, AWS service, piece of work and question on the site, in full
`;
}

/** Everything the page says, section by section. */
export function llmsFull() {
  const services = SERVICES.map(
    (s) => `### ${s.name}

${s.desc}

${s.spec.map(([label, value]) => `- ${label}: ${value}`).join("\n")}
${s.steps.map(([title, text]) => `- ${title}: ${text}`).join("\n")}`,
  ).join("\n\n");

  const aws = AWS.map(
    (s) => `### ${s.name}${s.marketplace ? " (AWS Marketplace)" : ""}

${awsText(s)}

What it puts in place:
${s.includes.map((item) => `- ${item}`).join("\n")}

${s.spec.map(([label, value]) => `- ${label}: ${value}`).join("\n")}

How it runs:
${s.phases.map(([when, text]) => `- ${when}: ${text}`).join("\n")}${s.marketplace ? `\n\nListing: ${s.link.href}` : ""}`,
  ).join("\n\n");

  const work = CASES.map((c) => {
    const parts = [`### ${c.name} (${KIND[c.kind]})`, "", c.line, "", c.overview, "", ...c.facts.map((f) => `- ${f.value}: ${f.caption}`), "", c.model.text];
    if (c.model.facts) parts.push("", ...c.model.facts.map((f) => `- ${f.value}: ${f.caption}`));
    if (c.model.does) parts.push("", ...c.model.does.map(([text, value]) => `- ${text}: ${value}`));
    if (c.model.closing) parts.push("", c.model.closing);
    parts.push("", "Stack:", ...c.stack.map(([group, items]) => `- ${group}: ${items.join(", ")}`));
    if (c.cta.external) parts.push("", `Link: ${c.cta.href}`);
    return parts.join("\n");
  }).join("\n\n");

  const ways = WAYS_IN.map(
    (w) => `### ${w.name} (typically ${w.typically})

${w.moments.map(([, when, text]) => `- ${when}: ${text}`).join("\n")}`,
  ).join("\n\n");

  return `${llmsIndex()}
---

# ${COMPANY.name}: full text

## Services

${services}

## AWS

${aws}

${AWS_NOTES.map((note) => `- ${note.title}: ${note.text}`).join("\n")}

## Selected work

${WORK_HEAD.lead}

${work}

## How an engagement runs

${PHASE_TEXT.map((text, i) => `${i + 1}. ${PHASES[i]}: ${text}`).join("\n")}

${ways}

## Questions

${FAQ.map((item) => `### ${item.q}\n\n${answer(item)}`).join("\n\n")}

## Getting in touch

${CONTACT.line} ${CONTACT.form.text} Email ${COMPANY.email} or call ${COMPANY.phone}.
`;
}
