import { site, type Lang } from "@/config/site";
import { services } from "@/config/services";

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

export function organizationSchema(lang: Lang) {
  return {
    "@type": "Organization",
    "@id": ORG_ID,
    name: site.brand,
    legalName: site.legalName,
    url: site.url,
    email: site.contact.email,
    telephone: site.contact.phoneE164,
    foundingDate: String(site.since),
    slogan: site.tagline,
    address: postalAddress(),
    founder: { "@type": "Person", name: site.owner.name, jobTitle: site.owner.role[lang] },
    sameAs: [site.social.instagram, site.social.googleMaps],
    ...(site.logo.src ? { logo: `${site.url}${site.logo.src}` } : {}),
  };
}

export function localBusinessSchema(lang: Lang) {
  const days = site.hours.days;
  return {
    "@type": "LocalBusiness",
    "@id": BUSINESS_ID,
    name: site.brand,
    legalName: site.legalName,
    url: lang === "id" ? `${site.url}/` : `${site.url}/en/`,
    telephone: site.contact.phoneE164,
    email: site.contact.email,
    image: `${site.url}/og-default.png`,
    address: postalAddress(),
    geo: { "@type": "GeoCoordinates", latitude: site.address.geo.lat, longitude: site.address.geo.lng },
    hasMap: site.address.mapsUrl,
    areaServed: { "@type": "City", name: "Depok" },
    parentOrganization: { "@id": ORG_ID },
    knowsLanguage: ["id", "en"],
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
    name: s.name[lang],
    description: s.summary[lang],
    serviceType: s.name.en,
    provider: { "@id": BUSINESS_ID },
    areaServed: { "@type": "City", name: "Depok" },
  }));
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
