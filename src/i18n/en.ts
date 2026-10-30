import type { Dict } from "./id";

export const en: Dict = {
  langName: "English",
  langShort: "EN",
  skipToContent: "Skip to content",
  menu: "Menu",
  closeMenu: "Close menu",
  switchLang: "Bahasa Indonesia",
  switchLangLabel: "View this site in Indonesian",

  nav: {
    home: "Home",
    about: "About",
    services: "Services",
    corporate: "Corporate",
    portfolio: "Portfolio",
    warranty: "Warranty",
    contact: "Contact",
    request: "Request Service",
  },

  cta: {
    request: "Request Service",
    whatsapp: "WhatsApp Us",
    services: "View Services",
    profile: "Company Profile",
    directions: "Get Directions",
    pickup: "Pickup & Delivery",
    corporate: "Discuss a Partnership",
  },

  wa: {
    general: "Hello Mars Electronics, I would like to ask about an electronics repair.\n\nDevice: \nIssue: ",
    corporate:
      "Hello Mars Electronics, I am contacting you on behalf of a company/institution about electronic device repairs.\n\nOrganisation: \nDevice types and quantity: ",
    ac: "Hello Mars Electronics, I would like to ask about AC cleaning/servicing.\n\nNumber of units: \nLocation: ",
    pickup: "Hello Mars Electronics, I would like to use your pickup and delivery service.\n\nDevice: \nPickup address: ",
    warranty: "Hello Mars Electronics, I would like to make a warranty claim.\n\nName: \nDevice: \nService date: ",
  },

  common: {
    since: "Since",
    hours: "Opening hours",
    hoursValue: (open: string, close: string) => `${open} to ${close} WIB (UTC+7)`,
    address: "Workshop address",
    email: "Email",
    whatsapp: "WhatsApp",
    legalEntity: "Legal entity",
    warranty: "Service warranty",
    warrantyValue: "1 month",
    location: "Location",
    priceNote: "Pricing or repair estimates are provided after the device has been inspected or diagnosed.",
    reviewsLabel: (rating: string, count: number) => `Rated ${rating} out of 5 from ${count} Google reviews`,
    readMore: "Learn more",
    breadcrumbHome: "Home",
    photoPending: "Photo coming soon",
    openMap: "Open in Google Maps",
    mapTitle: "Map showing the Mars Electronics workshop",
    original: "Original review",
    periodic: "Scheduled service available",
    onRepair: "Repaired when issues arise",
  },

  footer: {
    about:
      "An electronics repair company in Cilodong, Depok. Trusted by customers since 2011 and now open to partnerships with companies and institutions.",
    company: "Company",
    services: "Services",
    contact: "Contact",
    rights: "All rights reserved.",
    social: "Social media",
  },

  home: {
    title: "Mars Electronics | Electronics Repair in Depok Since 2011",
    description:
      "CV Mars Electronics is an electronics repair company in Cilodong, Depok, Indonesia, operating since 2011. Laptop, smartphone, TV, AC and office equipment repairs for individuals and organisations, with a one-month warranty.",
    hero: {
      eyebrow: "Electronics repair · Depok, Indonesia",
      title: "Honest, accountable electronics repair, since 2011.",
      lead:
        "Mars Electronics repairs laptops, smartphones, TVs, air conditioners and office equipment for individuals, companies and institutions. Every device is inspected first, the estimate is explained, and only then does the work begin.",
      audience: "Serving households, offices and institutions in Depok and the surrounding area.",
    },
    factsheet: {
      title: "Company data",
      rows: {
        entity: "Legal entity",
        since: "Operating since",
        registered: "Incorporated",
        workshop: "Workshop",
        warranty: "Service warranty",
        hours: "Opening hours",
      },
      workshopValue: "Cilodong, Depok",
    },
    trust: [
      { title: "Inspected before repair", text: "We explain the diagnosis and estimated cost first. Work starts only once you approve." },
      { title: "One-month warranty", text: "Every completed repair is covered by a one-month warranty, subject to our terms." },
      { title: "Registered company", text: "Operating since 2011 and registered as CV Mars Electronics since 2021." },
      { title: "Pickup and delivery", text: "Bring your device to the workshop, or have it collected within Depok and nearby areas." },
    ],
    about: {
      eyebrow: "01 · About us",
      title: "An electronics workshop built on hands-on work.",
      body: [
        "Mars Electronics started in 2011 as an electronics repair workshop in Depok. Over the years, customers brought in devices that other shops had often given up on, and left with devices that worked again.",
        "In 2021 the business was formally incorporated as CV Mars Electronics. 2026 marks a new chapter: we are rebuilding the service with tidier processes, clearer communication and a direction towards serving companies and institutions.",
      ],
    },
    services: {
      eyebrow: "02 · Services",
      title: "What we work on",
      lead: "Our focus is repair. For air conditioners we also offer cleaning and scheduled servicing.",
    },
    why: {
      eyebrow: "03 · Why Mars",
      title: "A way of working you can rely on.",
      items: [
        { title: "Technical experience since 2011", text: "Led directly by Hartoyo, who has handled electronics repairs since the business began and has trained other technicians." },
        { title: "Honest about your device", text: "We explain what is broken and what needs replacing. If a device is not worth repairing, we will say so." },
        { title: "Costs approved up front", text: "No work goes ahead without your approval of the estimate." },
        { title: "Tested before handover", text: "Devices are re-tested after repair and returned with a one-month warranty." },
      ],
    },
    corporate: {
      eyebrow: "04 · Companies & institutions",
      title: "An electronics repair partner for offices and institutions.",
      body:
        "We are open to working with companies, schools, universities, hotels, healthcare facilities and organisations that need electronic equipment repaired. Quotations are based on the diagnosis, and devices can be collected from your site.",
      points: ["Diagnosis and written quotation", "Device pickup and delivery", "Scheduled AC cleaning and servicing", "Quotations issued by the registered CV"],
    },
    documentation: {
      eyebrow: "05 · Documentation",
      title: "From the workshop bench.",
      empty:
        "Photos of our workshop and repair process are being prepared. We would rather show real photos than stock images, so this section will fill up over time.",
    },
    journey: {
      eyebrow: "06 · Our journey",
      title: "The Mars Electronics journey",
    },
    reviews: {
      eyebrow: "07 · Customer feedback",
      title: "Trusted by customers, on record at Google.",
      note: "Excerpts from Google Maps reviews written by customers between 2021 and 2023, before our rebuilding phase. Shown in English translation.",
      seeAll: "See all reviews on Google Maps",
    },
    pickup: {
      eyebrow: "Pickup & delivery",
      title: "Can't make it to the workshop? We can collect your device.",
      body: "Within Depok and nearby areas, devices can be collected and returned once the repair is complete. Availability and any charges are confirmed when you contact us.",
    },
    ac: {
      eyebrow: "AC service",
      title: "AC cleaning and scheduled servicing.",
      body: "Air conditioning is the only service we offer on a recurring schedule: cleaning, routine inspection, and repair whenever a fault is found. Suitable for homes and offices alike.",
    },
    warranty: {
      eyebrow: "Warranty",
      title: "Every repair comes with a one-month warranty.",
      body: "If the same issue returns within the warranty period, we will inspect and address it again in line with our warranty terms.",
      link: "Read the warranty terms",
    },
    location: {
      eyebrow: "Location",
      title: "Visit our workshop.",
      body: "Visit our workshop in Cilodong, or book a technician visit to your location within Depok and the surrounding area.",
    },
    final: {
      title: "Tell us what's wrong with your device.",
      body: "Fill in a short form or message us on WhatsApp. We'll get back to you to arrange an inspection.",
    },
  },

  timeline: [
    { year: "2011", title: "Business established", text: "Mars Electronics begins operating as an electronics repair business in Depok." },
    { year: "2021", title: "Formally incorporated", text: "The business is registered as CV Mars Electronics." },
    { year: "2026", title: "Rebuilding", text: "A relaunch phase: services are reorganised, the digital presence is strengthened, and partnerships with companies and institutions are opened up." },
  ],

  about: {
    title: "About Mars Electronics | CV Mars Electronics, Depok",
    description:
      "Company profile of CV Mars Electronics: an electronics repair business in Cilodong, Depok, operating since 2011, incorporated in 2021 and led by Managing Director Hartoyo.",
    heading: "About Mars Electronics",
    lead: "An electronics repair business from Depok, rebuilding itself into a more professional service partner.",
    overview: {
      eyebrow: "Overview",
      body: [
        "CV Mars Electronics is an electronics repair company based in Sukamaju, Cilodong, Depok, West Java. We repair laptops and computers, smartphones, TVs, household electronics, air conditioners and office equipment.",
        "Repair operations are currently led directly by Hartoyo. Recruiting new technicians is planned as the business grows.",
      ],
    },
    story: {
      eyebrow: "Our story",
      title: "Started as a workshop, sustained by trust.",
      body: [
        "Since 2011, Mars Electronics has grown largely through word of mouth. Many customers found us after being told elsewhere that their device could not be fixed. Some travelled from Bekasi, Tangerang and Bogor to give their device a second chance.",
        "That track record is our foundation. In 2021 the business was incorporated as a CV so it could operate to a higher administrative standard.",
        "We are now rebuilding: reorganising how we work, improving how we communicate with customers, and preparing to serve companies and institutions.",
      ],
    },
    timelineTitle: "Milestones",
    owner: {
      eyebrow: "Leadership",
      bio: [
        "Hartoyo has led Mars Electronics since it was founded in 2011. He carries out repair work in the workshop himself, from diagnosis through to final testing.",
        "Beyond hands-on repairs, Hartoyo has experience training electronics technicians, which underpins the company's plan to rebuild its technical team.",
      ],
      strengths: ["Hands-on electronics repair since 2011", "Technical electronics expertise", "Experience training technicians"],
    },
    legal: {
      eyebrow: "Company information",
      title: "Legal information",
      rows: {
        name: "Registered name",
        form: "Legal form",
        formValue: "Limited partnership (CV, Persekutuan Komanditer)",
        registered: "Ministry of Law registration (AHU)",
        nib: "Business Identification Number (OSS)",
        nibValue: "Issued 18 November 2021",
        npwp: "Corporate tax ID (NPWP)",
        npwpValue: "Registered 18 November 2021",
        field: "Line of business (KBLI)",
        fieldValue: "95110 Repair of computers and similar equipment; 95120 Repair of communication equipment",
        address: "Workshop address",
      },
      note: "Full legal documentation is available to prospective business partners on request.",
    },
    values: {
      eyebrow: "Our values",
      title: "Safe, transparent, guaranteed.",
      items: [
        { title: "Safe", text: "Your device is handled with care, and any data on it is treated as yours alone." },
        { title: "Transparent", text: "We explain the fault, the repair options and the cost before any work begins." },
        { title: "Guaranteed", text: "Completed repairs are covered by a one-month warranty, subject to our terms." },
      ],
    },
    workshop: {
      eyebrow: "Workshop",
      title: "Where every repair happens.",
      body: "Repairs are carried out at our workshop in Cilodong, and for Depok and nearby areas a technician can also come to you. You are welcome to visit in person for a consultation.",
    },
  },

  services: {
    title: "Electronics Repair Services in Depok | Mars Electronics",
    description:
      "Laptop, computer, smartphone, TV, household electronics, air conditioner and office equipment repairs in Cilodong, Depok. Diagnosis first, clear estimates, one-month warranty.",
    heading: "Services",
    lead: "We repair devices that develop problems. For air conditioners, we also offer cleaning and scheduled servicing.",
    process: {
      eyebrow: "How it works",
      title: "From first contact to handover.",
      steps: [
        { title: "Get in touch", text: "Submit a service request or message us on WhatsApp describing the device and the issue." },
        { title: "Drop off, pickup or visit", text: "Bring the device to our workshop, use pickup and delivery, or book a technician visit within Depok." },
        { title: "Inspection", text: "The device is inspected and diagnosed to find the source of the problem." },
        { title: "Estimate & approval", text: "We explain the fault and the estimated cost. Work starts once you approve." },
        { title: "Repair & testing", text: "The device is repaired and re-tested to confirm it works properly." },
        { title: "Handover & warranty", text: "Your device is returned with a one-month service warranty." },
      ],
    },
    acTitle: "Scheduled AC servicing",
    acBody:
      "For homes and offices we provide AC cleaning, scheduled servicing and inspections. If a fault is found, repairs proceed once the estimate is approved. Schedules and unit numbers can be discussed.",
    acList: ["AC cleaning", "Scheduled servicing", "Condition inspection", "Repair when required"],
    pricing: {
      eyebrow: "Pricing",
      title: "Why don't we publish prices?",
      body: "Repair costs depend heavily on the device type, model, diagnosis and extent of the damage. To avoid misleading you, we always provide pricing or an estimate after the device has been inspected.",
    },
  },

  corporate: {
    title: "Electronics Repair for Companies & Institutions in Depok | Mars Electronics",
    description:
      "Mars Electronics is open to electronics repair and scheduled AC servicing partnerships with offices, schools, universities, hotels, healthcare facilities and institutions in Depok.",
    heading: "For companies & institutions",
    lead: "Electronic equipment repair with a clear diagnosis, written quotations and communication you can rely on.",
    intro: [
      "Mars Electronics is expanding from individual customers to companies and institutions. We are ready to discuss your organisation's electronic equipment repair and AC servicing needs.",
      "We do not yet hold long-term maintenance contracts with companies, and we would rather be upfront about that. What we offer is technical experience dating back to 2011, a clear way of working, and a genuine commitment to building a good working relationship.",
    ],
    who: {
      eyebrow: "Who we can serve",
      items: ["Companies & offices", "Schools", "Universities", "Hotels", "Healthcare facilities", "Institutions & organisations"],
    },
    available: {
      eyebrow: "Available services",
      title: "What we can take on today",
      items: [
        { title: "Electronic equipment repair", text: "Laptops, computers, presentation equipment, TVs and other operational electronics." },
        { title: "Device diagnosis", text: "Inspection to identify the cause of a fault before any repair decision is made." },
        { title: "Repair consultation", text: "Technical advice on whether a device is worth repairing or should be replaced." },
        { title: "Pickup and delivery", text: "Devices collected from your site and returned once complete." },
        { title: "Scheduled AC cleaning & servicing", text: "Regular cleaning and inspection of air conditioning in your workplace." },
      ],
      bulkBadge: "In development",
      bulkNote:
        "Handling larger volumes of devices is a capability we are still developing. For needs like this, let's first discuss capacity and scheduling together.",
    },
    flow: {
      eyebrow: "How a partnership works",
      steps: [
        "Discuss requirements and device types",
        "Device drop-off or pickup",
        "Diagnosis",
        "Written quotation or service proposal",
        "Approval",
        "Repair and testing",
        "Handover",
      ],
    },
    experience: {
      eyebrow: "Experience",
      text: "Experience handling electronic equipment repairs for a healthcare facility in Depok.",
      note: "The institution is not named in order to respect client confidentiality.",
    },
    partnership: {
      eyebrow: "Partnership opportunity",
      title: "Let's start with a conversation.",
      body: "We are open to discussing repair and electronics service partnerships with companies and institutions. Tell us what you need and we will prepare a suitable proposal.",
    },
  },

  portfolio: {
    title: "Portfolio & Repair Track Record | Mars Electronics",
    description:
      "Mars Electronics repair track record drawn from customers' Google reviews: dead smartphones, boot loops, constant restarts and more, since 2011.",
    heading: "Portfolio",
    lead: "Our repair track record, drawn from experiences customers shared themselves on Google.",
    cases: {
      eyebrow: "Repair cases",
      title: "Cases we have handled",
      note: "Compiled from Google Maps reviews of Mars Electronics written between 2021 and 2023. This is a historical record, not a statement of current capacity.",
      problem: "Issue",
      outcome: "Result",
    },
    documentation: {
      eyebrow: "Documentation",
      title: "Workshop & before-and-after photos",
      empty:
        "Original documentation photos are being collected and will appear here, including before-and-after repair photos where available.",
    },
  },

  warranty: {
    title: "One-Month Service Warranty | Mars Electronics",
    description:
      "Mars Electronics warranty terms: every repair is covered by a one-month warranty. Learn how to make a warranty claim.",
    heading: "Service warranty",
    lead: "Every repair carried out by Mars Electronics is covered by a one-month warranty.",
    overview: {
      eyebrow: "At a glance",
      items: [
        { label: "Warranty period", value: "1 month from handover" },
        { label: "Coverage", value: "The same issue that was repaired" },
        { label: "How to claim", value: "Contact us and bring the device to the workshop" },
      ],
    },
    process: {
      eyebrow: "Claim process",
      steps: [
        { title: "Contact us", text: "Tell us about the issue via WhatsApp or email, including your name and service date." },
        { title: "Bring the device", text: "Bring the device to the workshop for re-inspection." },
        { title: "Inspection", text: "We check whether the issue falls within warranty coverage." },
        { title: "Resolution", text: "If covered, the repair is redone in line with the warranty terms." },
      ],
    },
    terms: {
      eyebrow: "Terms",
      title: "Warranty terms",
      intro: "The following terms apply in general. Details for specific devices are given at handover.",
      items: [
        "The warranty is valid for one month from the date the device is handed back.",
        "It covers recurrence of the same fault or issue that was repaired.",
        "It does not cover new damage caused by drops, liquid exposure, physical pressure or improper use.",
        "It does not apply if the device has been opened or repaired by another party after servicing at Mars Electronics.",
        "Please keep your service receipt, as it is required to make a claim.",
      ],
    },
  },

  contact: {
    title: "Contact & Workshop Location | Mars Electronics, Depok",
    description:
      "Contact Mars Electronics on WhatsApp +62 851-7673-0848 or at mars@marselectronics.co.id. Workshop in Sukamaju, Cilodong, Depok, open 09:00 to 16:00 WIB.",
    heading: "Contact",
    lead: "Ask us about your device, or visit our workshop in Cilodong in person.",
    mapTitle: "Workshop location",
    requestTitle: "Prefer to fill in a form?",
    requestBody: "Submit a service request online and we will get back to you.",
  },

  request: {
    title: "Request a Repair Service | Mars Electronics",
    description:
      "Mars Electronics service request form. Describe your device and the issue, choose workshop drop-off or pickup, and we will contact you.",
    heading: "Request service",
    lead: "Fill in the details below. We will contact you on WhatsApp to arrange an inspection.",
    aside: {
      title: "What happens next",
      steps: [
        "We contact you during opening hours.",
        "Your device is inspected and diagnosed.",
        "We explain the estimated cost for your approval.",
        "Repair, testing, then handover with a one-month warranty.",
      ],
    },
  },

  form: {
    sections: { you: "Your details", device: "Device", method: "Service method" },
    name: "Full name",
    phone: "WhatsApp number",
    phoneHint: "Example: +62 812 3456 7890",
    email: "Email (optional)",
    company: "Company / institution (optional)",
    category: "Device category",
    categoryPlaceholder: "Select a category",
    brandModel: "Brand and model",
    brandModelHint: "Example: Samsung UA43, Lenovo IdeaPad 3",
    problem: "Describe the issue",
    problemHint: "Tell us the symptoms, when they started and anything you have already tried.",
    method: "Service method",
    methods: { workshop: "Visit the workshop", pickup: "Pickup & delivery" },
    pickupAddress: "Pickup address",
    pickupHint: "Pickup availability and any charges will be confirmed with you on WhatsApp.",
    attachment: "Photo of the device or damage (optional)",
    attachmentHint: "JPG, PNG, WEBP or PDF, up to 5 MB.",
    consent: "I agree that Mars Electronics may use this information to follow up on my service request.",
    submit: "Send request",
    sending: "Sending…",
    required: "required",
    successTitle: "Request sent",
    successBody: "Thank you. We will contact you on WhatsApp during opening hours.",
    successWa: "Continue on WhatsApp",
    errorTitle: "Your request was not sent",
    errorGeneric: "Something went wrong while sending. Please try again or contact us directly on WhatsApp.",
    errorWa: "Send via WhatsApp",
    turnstileNote: "This form is protected by Cloudflare Turnstile.",
    errors: {
      name: "Please enter your name.",
      phone: "Please enter a valid WhatsApp number.",
      email: "That email address doesn't look right.",
      category: "Please select a device category.",
      brandModel: "Please enter the device brand and model.",
      problem: "Please describe the issue (at least 10 characters).",
      method: "Please choose a service method.",
      pickupAddress: "Please enter the pickup address.",
      attachment: "Attachments must be an image or PDF, up to 5 MB.",
      consent: "Please tick the consent box.",
      turnstile: "Security check failed. Please reload the page and try again.",
    },
    waSummary: "Hello Mars Electronics, I have just submitted a service request on your website.",
  },

  notFound: {
    title: "Page not found | Mars Electronics",
    heading: "Page not found",
    body: "The page you are looking for may have moved or is no longer available.",
    back: "Back to home",
  },
};
