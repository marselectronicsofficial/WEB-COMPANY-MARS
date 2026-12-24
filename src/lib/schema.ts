import { site, type Lang } from "@/config/site";
import { services } from "@/config/services";
import { serviceHref } from "@/i18n/routes";

const ORG_ID = `${site.url}/#organization`;
const BUSINESS_ID = `${site.url}/#localbusiness`;

function postalAddress() {
  const a = site.address;
  return {
    "@type": "PostalAddress",
    streetAddress: a.street,
    addressLocality: `${a.village}, ${a.district}, ${a.city}`,
    addressRegion: a.province,
    postalCode: a.postalCode,
    addressCountry: a.country,
  };
}

const knowsAbout = {
  id: [
    "Servis laptop dan komputer",
    "Servis smartphone",
    "Servis TV LED dan LCD",
    "Servis elektronik rumah tangga",
    "Servis dan cuci AC",
    "Servis perangkat elektronik kantor",
  ],
  en: [
    "Laptop and computer repair",
    "Smartphone repair",
    "LED and LCD TV repair",
    "Home appliance repair",
    "Air conditioner servicing and cleaning",
    "Office electronics repair",
  ],
};

const blurb = {
  id: "Bengkel servis elektronik di Cilodong, Depok sejak 2011 (CV Mars Electronics sejak 2021). Memperbaiki laptop, komputer, smartphone, TV, elektronik rumah tangga, AC dan perangkat kantor. Perangkat diperiksa dulu, biaya disepakati, baru dikerjakan. Bergaransi.",
  en: "Electronics repair workshop in Cilodong, Depok, operating since 2011 (registered as CV Mars Electronics in 2021). Repairs laptops, computers, smartphones, TVs, home appliances, air conditioners and office electronics. Devices are inspected first, the cost is agreed, then the work starts. Warranty included.",
};

const logo = () => ({
  "@type": "ImageObject",
  url: `${site.url}/brand/logo-horizontal-dark.png`,
  width: site.logo.width,
  height: site.logo.height,
});

export function organizationSchema(lang: Lang) {
  return {
    "@type": "Organization",
    "@id": ORG_ID,
    name: site.brand,
    alternateName: ["Mars Electronics (Official)", site.legalName],
    legalName: site.legalName,
    mainEntityOfPage: site.url + (lang === "id" ? "/tentang/" : "/en/about/"),
    description: blurb[lang],
    url: site.url,
    email: site.contact.email,
    telephone: site.contact.phoneE164,
    foundingDate: String(site.legalSince),
    subjectOf: { "@type":"DigitalDocument", name:"Profil CV Mars Electronics", inLanguage:"id", encodingFormat:"application/pdf", url:site.url+"/profil-cv-mars-electronics.pdf" },
    slogan: site.tagline,
    address: postalAddress(),
    knowsAbout: knowsAbout[lang],
    contactPoint: [
      { "@type":"ContactPoint", contactType:"sales", url:site.url+(lang==="id"?"/korporat/":"/en/corporate/")+"#quotation", availableLanguage:["id","en"], email:site.contact.email, telephone:site.contact.phoneE164, areaServed:"Depok" },
      {
        "@type": "ContactPoint",
        contactType: "customer service",
        telephone: site.contact.phoneE164,
        email: site.contact.email,
        areaServed: "ID",
        availableLanguage: ["Indonesian", "English"],
      },
    ],
    sameAs: [site.social.instagram, site.social.linkedin, site.social.crunchbase, site.social.googleMaps],
    logo: logo(),
    image: `${site.url}/og-default.png`,
  };
}

export function localBusinessSchema(lang: Lang) {
  const days = site.hours.days;
  return {
    "@type": "LocalBusiness",
    "@id": BUSINESS_ID,
    name: site.brand,
    alternateName: "Mars Electronics (Official)",
    legalName: site.legalName,
    description: blurb[lang],
    url: lang === "id" ? `${site.url}/` : `${site.url}/en/`,
    telephone: site.contact.phoneE164,
    email: site.contact.email,
    image: `${site.url}/og-default.png`,
    logo: logo(),
    address: postalAddress(),
    geo: { "@type": "GeoCoordinates", latitude: site.address.geo.lat, longitude: site.address.geo.lng },
    hasMap: site.address.mapsUrl,
    areaServed: [
      { "@type": "City", name: "Depok", containedInPlace: { "@type": "AdministrativeArea", name: "Jawa Barat" } },
      ...site.onsite.districts.map((d) => ({ "@type": "AdministrativeArea", name: `Kecamatan ${d}, Depok` })),
    ],
    foundingDate: String(site.since),
    slogan: site.tagline,
    knowsAbout: knowsAbout[lang],
    knowsLanguage: ["id", "en"],
    parentOrganization: { "@id": ORG_ID },
    sameAs: [site.social.instagram, site.social.linkedin, site.social.crunchbase, site.social.googleMaps],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: lang === "id" ? "Layanan servis elektronik" : "Electronics repair services",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: s.name[lang],
          description: s.summary[lang],
          url: new URL(serviceHref(s.slug, lang), site.url).href,
        },
      })),
    },
    ...(days.length
      ? {
          openingHoursSpecification: [
            {
              "@type": "OpeningHoursSpecification",
              dayOfWeek: days.map((d) => `https://schema.org/${d}`),
              opens: site.hours.open,
              closes: site.hours.close,
            },
          ],
        }
      : {}),
  };
}

export function servicesSchema(lang: Lang) {
  return services.map((s) => ({
    "@type": "Service",
    "@id": `${new URL(serviceHref(s.slug, lang), site.url).href}#service`,
    name: s.name[lang],
    description: s.summary[lang],
    serviceType: s.name.en,
    url: new URL(serviceHref(s.slug, lang), site.url).href,
    provider: { "@id": BUSINESS_ID },
    areaServed: { "@type": "City", name: "Depok" },
  }));
}

export function websiteSchema() {
  return {
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    url: site.url,
    name: site.brand,
    alternateName: site.legalName,
    inLanguage: ["id-ID", "en"],
    publisher: { "@id": ORG_ID },
  };
}

export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function graph(nodes: object[]) {
  return { "@context": "https://schema.org", "@graph": nodes };
}
