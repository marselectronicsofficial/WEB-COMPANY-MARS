// Runtime bindings used by the optional Google Maps integration.
declare module "cloudflare:workers" {
  export const env: {
    GOOGLE_PLACES_API_KEY?: string;
    GOOGLE_PLACE_ID?: string;
    RATING_LIMIT?: { limit(options: { key: string }): Promise<{ success: boolean }> };
  };
}
