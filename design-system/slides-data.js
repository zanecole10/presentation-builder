const SLIDES_DATA = [
  {
    id: 1,
    layout: "cover",
    content: {
      title: "Digital Transformation Programme",
      subtitle: "Web Estate · CRM & Data · MarTech · Customer Experience · AI",
      backgroundImage: "assets/bg-cover-dark.jpeg",
      preparedFor: {
        label: "Prepared for",
        logoSrc: "assets/client-logo.png"
      },
      brandLogo: {
        src: "assets/logo-remarkable-white.svg"
      },
      clientLogo2: {
        src: "assets/client-logo-2.jpeg"
      }
    }
  },
  {
    id: 3,
    layout: "dark-overlay-accent",
    content: {
      backgroundImage: "assets/bg-overlay-dark.png",
      breadcrumb: "The Opportunity",
      headline: "Just Group has everything it needs to lead retirement in the UK.",
      subStatement: "The challenge is not ambition. It is architecture.",
      slideNumber: "3",
      confidential: "March 2026  ·  Confidential",
      accentItems: [
        {
          heading: "A fragmented web estate",
          body: "3 Optimizely CMS instances. Multiple brands. No consistent experience across Consumer, Adviser or Business audiences."
        },
        {
          heading: "No Single Customer View",
          body: "Six CRM instances \u2014 Tulip, Fern, Cosmos, Argus, Crums, Iris \u2014 with siloed data, fragmented consent, and no cross-proposition identity."
        },
        {
          heading: "100+ tools. No joined-up strategy.",
          body: "A MarTech landscape that has grown without strategic oversight. Broadcast-led, manually governed, and disconnected from customer insight."
        },
        {
          heading: "The rebrand is the starting gun.",
          body: "August 2026 is not a finish line \u2014 it is the moment to set the architectural foundations. Decisions made now will define the next decade."
        }
      ]
    }
  },
  {
    id: 4,
    layout: "card-grid",
    content: {
      breadcrumb: "Where you are today",
      title: "Current Landscape Assessment",
      slideNumber: "4",
      confidential: "Confidential",
      cards: [
        {
          col: 1,
          row: 1,
          headerColor: "primary",
          headerText: "Web & CMS",
          body: [
            "3 CMS instances: Optimizely CMS11/12, SaaS (Universe), external sites, adviser portal",
            "No consistent IA, design system or component library across the estate",
            "CMS11 and CMS12 approaching end of practical life",
            "Universe operating as a separate technology strategy with no integration plan"
          ]
        },
        {
          col: 2,
          row: 1,
          headerColor: "grey",
          headerText: "CRM & customer data",
          body: [
            "Six Dynamics 365 instances: Tulip, Fern, Cosmos, Argus, Crums, Iris (extract-only)",
            "Critical policyholder data in Iris not actionable for marketing automation",
            "Consent fragmented by product \u2014 no unified preference centre or cross-proposition identity",
            "No MQL/SQL qualification framework \u2014 \u201ca lead is any enquiry\u201d"
          ]
        },
        {
          col: 3,
          row: 1,
          headerColor: "primary",
          headerText: "MarTech stack",
          body: [
            "100+ core applications; 300+ in wider use \u2014 many duplicated, outdated or unintegrated",
            "No single MarTech roadmap aligning Universe with legacy systems",
            "Analytics in Power BI/GA/Hotjar: reporting-focused, not CX-insight-driven",
            "Experimentation (Optimizely/Hotjar) lightly used without an overarching strategy"
          ]
        },
        {
          col: 1,
          row: 2,
          headerColor: "grey",
          headerText: "Content operations",
          body: [
            "Arc compliance tool: manual, inconsistent and inefficient",
            "No CMP or DAM in operational use \u2014 Optimizely CMP and DAM purchased but unactivated",
            "Ops teams sending customer emails from D365 without templates or governance",
            "Brand assets spread across email, shared drives and Brand Portal without taxonomy"
          ]
        },
        {
          col: 2,
          row: 2,
          headerColor: "primary",
          headerText: "Communications & journeys",
          body: [
            "D365 CIJ in use for broadcast only \u2014 no lifecycle journey management",
            "No multi-channel orchestration: SMS and WhatsApp aspirational, not live",
            "Equity Release funnel: 10% lead-to-appointment conversion \u2014 significant leakage",
            "Annuity journeys taking up to a year \u2014 no nurture or re-engagement automation"
          ]
        },
        {
          col: 3,
          row: 2,
          headerColor: "grey",
          headerText: "Analytics & insight",
          body: [
            "One GA4/GTM/consent config per site \u2014 no cross-estate unified measurement",
            "Power BI focused on operational data, not customer insight or journey performance",
            "No unified attribution model: channel spend cannot be connected to product conversion",
            "Adviser journey analytics underserved \u2014 most commercially valuable audience untracked"
          ]
        }
      ]
    }
  },
  {
    id: 13,
    layout: "two-column",
    content: {
      breadcrumb: "Steps 1-3   ·   Deep Dive",
      breadcrumbVariant: "filled",
      title: "Steps explained \u2014 Web Estate Rebrand",
      slideNumber: "13",
      confidential: "Confidential",
      leftColumn: `<p>We will progress through three stages, starting with an interim CMS11 rebrand, then introducing landing pages on CMS13, before completing a full migration.</p>
<h3>Step 1 \u2014 CMS11 interim rebrand (speed &amp; low risk)</h3>
<p>Apply the new brand styling across existing CMS11 templates only (colours, typography, UI), with no structural or architectural changes. This is the fastest path to a visible rebrand by August 2026.</p>
<h3>Step 2 \u2014 CMS13 landing pages (set the future foundations)</h3>
<p>Upgrade CMS12 to CMS13 and introduce new Consumer, Adviser and Business landing pages on CMS13, utilising a modern component library and design system.</p>`,
      rightColumn: `<h3>Step 3 \u2014 Full migration to CMS13 (consolidation &amp; modernisation)</h3>
<p>Migrate all in-scope CMS11 sites onto CMS13 with updated templates aligned to the new design system, consolidated IA, and decommissioning of legacy CMS instances.</p>
<h3>Outcome \u2014 Modern, scalable, lower-risk estate</h3>
<p>The agreed path avoids a costly full SaaS rebuild, de-risks delivery, and creates a single modern CMS estate with a shared component library, unified design system, and clear governance.</p>`
    }
  },
  {
    id: 37,
    layout: "thank-you",
    content: {
      backgroundImage: "assets/bg-photo-warm.jpeg",
      title: "Thank you",
      brandLogo: {
        src: "assets/logo-remarkable-white.svg"
      },
      confidential: "Confidential",
      slideNumber: "37",
      locations: [
        {
          city: "London",
          detail: "No.2 Phipp Street, London EC2A 3BP, UK"
        },
        {
          city: "Chicago",
          detail: "208 N. Green Street, Chicago IL 60607, US"
        },
        {
          city: "Dubai",
          detail: "Bayan Centre, Dubai Investment Park, Dubai, UAE"
        },
        {
          city: "Manchester",
          detail: "Piccadilly House, 49 Piccadilly, Manchester M1 2AP, UK"
        }
      ]
    }
  }
];
