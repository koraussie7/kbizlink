export interface GooglePlace {
  place_id: string;
  name: string;
  formatted_address: string;
  formatted_phone_number: string;
  website: string;
  rating: number;
  user_ratings_total: number;
  price_level: number;
  business_status: string;
  permanently_closed?: boolean;
  opening_hours?: {
    open_now: boolean;
    weekday_text?: string[];
  };
  geometry?: {
    location: {
      lat: number;
      lng: number;
    };
  };
}

const PLACES_API = "https://maps.googleapis.com/maps/api/place";

export class GooglePlacesClient {
  private readonly apiKey: string;

  constructor(apiKey?: string) {
    this.apiKey = apiKey ?? "";
  }

  private get key(): string {
    if (!this.apiKey) {
      throw new Error("GOOGLE_PLACES_API_KEY is not configured");
    }
    return this.apiKey;
  }

  private async get<T>(path: string, params: Record<string, string>): Promise<T | null> {    const url = new URL(`${PLACES_API}/${path}`);
    url.searchParams.set("key", this.key);
    for (const [k, v] of Object.entries(params)) {
      url.searchParams.set(k, v);
    }
    const res = await fetch(url.toString());
    if (!res.ok) {
      console.error(`[google-places] HTTP ${res.status} on ${path}`);
      return null;
    }
    const json = await res.json();
    if (json.status !== "OK") {
      console.warn(`[google-places] ${path} status=${json.status} msg=${json.error_message ?? ""}`);
      return null;
    }
    return json as T;
  }

  // Find place by name + area (used when we only have a name/address)
  async findPlaceId(nameKo: string, address?: string | null, lat?: number | null, lng?: number | null): Promise<string | null> {
    const query = address ? `${nameKo}, ${address}` : nameKo;
    const params: Record<string, string> = {
      input: query,
      inputtype: "textquery",
      fields: "place_id,name,formatted_address,business_status",
    };
    if (lat != null && lng != null) {
      params.location = `${lat},${lng}`;
      params.radius = "5000";
    }
    const data = await this.get<{ candidates?: { place_id?: string }[] }>("findplacefromtext/json", params);
    return data?.candidates?.[0]?.place_id ?? null;
  }

  // Fetch live place details from Google
  async getPlaceDetails(placeId: string): Promise<GooglePlace | null> {
    const data = await this.get<{ result?: GooglePlace }>("details/json", {
      place_id: placeId,
      fields: [
        "place_id",
        "name",
        "formatted_address",
        "formatted_phone_number",
        "website",
        "rating",
        "user_ratings_total",
        "price_level",
        "business_status",
        "permanently_closed",
        "opening_hours",
        "geometry",
      ].join(","),
      language: "ko",
    });
    return data?.result ?? null;
  }
}
