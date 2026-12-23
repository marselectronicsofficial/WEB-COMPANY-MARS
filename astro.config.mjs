// @ts-check
import {defaultContainer} from "./analytics-config.mjs";
import {manifest} from "./scripts/search-manifest.mjs";
import { loadEnv } from "vite";
import { defineConfig, envField } from "astro/config";
import {publishPolicy} from "./scripts/security-headers.mjs";
import { socialCards } from "./scripts/social-cards.mjs";
import cloudflare from "@astrojs/cloudflare";
import tailwindcss from "@tailwindcss/vite";

const ids=loadEnv(process.env.NODE_ENV || "production",process.cwd(),"PUBLIC_");
const gtm=ids.PUBLIC_GTM_ID??defaultContainer;
if(gtm&&!/^GTM-[A-Z0-9]+$/.test(gtm))throw Error("Invalid GTM container");
const ga=ids.PUBLIC_GA4_ID;
const cl=ids.PUBLIC_CLARITY_ID;
if(ga&&!/^G-[A-Z0-9]+$/.test(ga))throw Error("Invalid GA4 ID");
if(cl&&!/^[a-z0-9]+$/i.test(cl))throw Error("Invalid Clarity ID");
const analyticsHosts=[(ga||gtm)&&"https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com",cl&&"https://*.clarity.ms https://c.bing.com"].filter(Boolean).join(" ");
const TURNSTILE = "https://challenges.cloudflare.com";
// Cloudflare Web Analytics, injected automatically at the edge.
const CF_BEACON = "https://static.cloudflareinsights.com";
const CF_RUM = "https://cloudflareinsights.com";

export default defineConfig({
  site: "https://marselectronics.co.id",
  integrations: [{name:"mars-social-cards",hooks:{"astro:build:done":async()=>{await manifest();await socialCards();await publishPolicy();}}}],
  trailingSlash: "always",
  output: "static",
  adapter: cloudflare({
    imageService: "compile",
  }),
  // No sessions in V1, so no KV namespace gets provisioned.
  session: false,
  markdown: { syntaxHighlight: false },
  build: {
    format: "directory",
  },
  env: {
    schema: {
      // Public by design (it is printed in the page). The default keeps the widget on every deploy.
      PUBLIC_TURNSTILE_SITE_KEY: envField.string({ context: "client", access: "public", default: "0x4AAAAAAFtqyMn0wobAa82L" }),
      TURNSTILE_SECRET_KEY: envField.string({ context: "server", access: "secret", optional: true }),
      RESEND_API_KEY: envField.string({ context: "server", access: "secret", optional: true }),
      MAIL_FROM: envField.string({
        context: "server",
        access: "public",
        default: "Website Mars Electronics <website@marselectronics.co.id>",
      }),
      MAIL_TO: envField.string({ context: "server", access: "public", default: "mars@marselectronics.co.id" }),
      // Optional: live Google rating via Places API (New). Without these the site shows the numbers in site.ts.
      STOCK_CSV_URL: envField.string({ context:"server", access:"secret", optional:true }),
      GOOGLE_PLACES_API_KEY: envField.string({ context: "server", access: "secret", optional: true }),
      GOOGLE_PLACE_ID: envField.string({ context: "server", access: "public", optional: true }),
    },
  },
  security: {
    checkOrigin: true,
    csp: {
      algorithm: "SHA-256",
      directives: [
        "default-src 'self'",
        `img-src 'self' data: ${analyticsHosts}`,
        "font-src 'self'",
        `connect-src 'self' ${TURNSTILE} ${CF_RUM} ${analyticsHosts}`,
        `frame-src 'self' https://www.instagram.com ${TURNSTILE} https://www.google.com https://maps.google.com`,
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self'",
        "upgrade-insecure-requests",
      ],
      scriptDirective: {
        resources: ["'self'", TURNSTILE, CF_BEACON,...((ga||gtm)?["https://www.googletagmanager.com"]:[]),...(cl?["https://www.clarity.ms","https://scripts.clarity.ms"]:[])],
      },
      styleDirective: {
        resources: ["'self'"],
      },
    },
  },
  vite: {
    plugins: [tailwindcss()],
    // Never inline fonts as data: URIs; the CSP only allows same-origin fonts.
    build: { assetsInlineLimit: (file) => (/\.(woff2?|ttf|otf)$/.test(file) ? false : undefined) },
  },
});
